/* Lessogro v30: ortak Supabase v2 istemcisi, Auth hataları/recovery ve bulut ligi. */
(() => {
    'use strict';
    const cfg=window.LessogroConfig || {}, FIELDS='id,user_id,username,score,league,week,updated_at';
    const TIMEOUT=10000, AUTH_CACHE='Lessogro_CloudUser_v1', AUTH_STORAGE='Lessogro_SupabaseAuth_v1';
    const RECOVERY_STORAGE='Lessogro_PasswordRecovery_v1';
    // SDK URL'yi tüketmeden önce akış türünü al; yalnız iki boolean saklanır.
    const {recoveryArrival,recoveryLinkError}=(()=>{
        const hash=new URLSearchParams(window.location.hash.slice(1)), query=new URLSearchParams(window.location.search);
        return {recoveryArrival:hash.get('type')==='recovery' || query.get('type')==='recovery',
            recoveryLinkError:!!(hash.get('error') || hash.get('error_code') || query.get('error') || query.get('error_code'))};
    })();
    let recoveryMarker=null;
    try {recoveryMarker=JSON.parse(sessionStorage.getItem(RECOVERY_STORAGE));}catch{}
    // Yeni bağlantı eski oturumun recovery işaretini kullanamaz.
    if(recoveryArrival || recoveryLinkError)recoveryMarker=null;
    let recoveryPending=recoveryArrival || recoveryLinkError || !!recoveryMarker?.userId;
    let recoveryReady=false, recoveryUserId=recoveryMarker?.userId || null;
    function passwordRecoveryState() {
        return {pending:recoveryPending,ready:recoveryReady,userId:recoveryUserId,
            fromUrl:recoveryArrival,linkError:recoveryLinkError};
    }
    function finishPasswordRecovery() {
        recoveryPending=false;recoveryReady=false;recoveryUserId=null;recoveryMarker=null;
        try {sessionStorage.removeItem(RECOVERY_STORAGE);}catch{}
    }
    function invalidatePasswordRecovery() {
        finishPasswordRecovery();recoveryPending=true;
    }
    function rememberRecovery(userId) {
        recoveryPending=true;recoveryReady=true;recoveryUserId=userId;
        recoveryMarker={userId};
        // Aynı sekmedeki yenilemede modal geri gelir; burada kimlik dışında veri yok.
        try {sessionStorage.setItem(RECOVERY_STORAGE,JSON.stringify(recoveryMarker));}catch{}
    }
    let client=null, sdkJob=null, profile=null, channel=null, retryTimer=0, realtimeState='CLOSED';
    let anonymousJob=null, anonymousDisabled=false;
    const GUEST='Lessogro_Guest_v1', UPSERTS='Lessogro_UpsertPending_v1';
    let weekCache=null;
    const read=(key,fallback=null)=>{try{return JSON.parse(StudyStorage.getItem(key)) || fallback;}catch{return fallback;}};
    const write=(key,value)=>{try{return StudyStorage.setItem(key,JSON.stringify(value));}catch{return false;}};
    function weekHint() {
        const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
        const value=Object.fromEntries(parts.map(p=>[p.type,p.value]));
        const d=new Date(Date.UTC(Number(value.year),Number(value.month)-1,Number(value.day)));
        d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);
    }
    async function currentWeek() {
        if(weekCache && weekCache.week===weekHint() && Date.now()-weekCache.at<30000)return weekCache.week;
        const c=await getClient(),r=await c.rpc('lessogro_current_week');if(r.error)throw r.error;
        weekCache={week:r.data,at:Date.now()};return r.data;
    }
    const softError=e=>/fetch|network|timeout|abort|schema cache|permission denied|relation .* does not exist|column .* does not exist|function .* does not exist|PROFILE_REQUIRED/i.test(String(e?.message || '')) ||
        ['SDK_UNAVAILABLE','CONFIG_REQUIRED','PGRST202','PGRST204','PGRST205','42501','42P01','42703','42883'].includes(e?.code);
    function provisional(user) {
        const saved=cachedIdentity(),name=nameOf(user.user_metadata?.username || (saved?.ownerId===user.id?saved.username:''));
        if(!/^[a-z0-9_]{3,20}$/.test(name))throw error('PROFILE_REQUIRED','Hesabın için kullanıcı adı seçmelisin.');
        return remember(user,{username:name,score:0,league:saved?.ownerId===user.id?saved.league || 'Tahta':'Tahta',week:weekHint(),pending:true});
    }
    const listeners=new Set(), statusListeners=new Set();
    const error=(code,message)=>Object.assign(new Error(message),{code});
    const nameOf=value=>String(value || '').trim().toLowerCase();
    function cachedIdentity() {try{return JSON.parse(StudyStorage.getItem(AUTH_CACHE));}catch{return null;}}
    function remember(user,row) {
        profile={...row,ownerId:user.id};
        try{StudyStorage.setItem(AUTH_CACHE,JSON.stringify({username:row.username,ownerId:user.id,league:row.league,week:row.week}));}catch{}
        return profile;
    }
    function sdk() {
        if(window.supabase?.createClient)return Promise.resolve(window.supabase);
        if(sdkJob)return sdkJob;
        sdkJob=new Promise((resolve,reject)=>{
            const script=document.getElementById('supabase-sdk');
            const cleanup=()=>{clearTimeout(timer);script?.removeEventListener('load',done);script?.removeEventListener('error',fail);};
            const done=()=>{cleanup();if(script)delete script.dataset.failed;window.supabase?.createClient?resolve(window.supabase):reject(error('SDK_UNAVAILABLE','Bulut bağlantısı hazırlanamadı.'));};
            const fail=()=>{cleanup();if(script)script.dataset.failed='1';reject(error('SDK_UNAVAILABLE','Bulut bağlantısı için internet gerekiyor.'));};
            const timer=setTimeout(fail,TIMEOUT);script?.addEventListener('load',done);script?.addEventListener('error',fail);
            // İlk CDN isteği kesildiyse sonraki bağlantıda aynı etiketi yeniden yükle.
            if(script?.dataset.failed && navigator.onLine){delete script.dataset.failed;script.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';}
        }).catch(e=>{sdkJob=null;throw e;});
        return sdkJob;
    }
    async function timedFetch(input,init={}) {
        const abort=new AbortController(), original=init.signal;
        const cancel=()=>abort.abort(original?.reason);
        if(original?.aborted)cancel();else original?.addEventListener('abort',cancel,{once:true});
        const timer=setTimeout(()=>abort.abort(),TIMEOUT);
        try{return await fetch(input,{...init,signal:abort.signal});}
        finally{clearTimeout(timer);original?.removeEventListener('abort',cancel);}
    }
    async function getClient() {
        if(client)return client;
        const key=String(cfg.supabasePublishableKey || '');
        if(key.startsWith('sb_secret_'))throw error('UNSAFE_KEY','Gizli sunucu anahtarı tarayıcıda kullanılamaz.');
        if(!cfg.supabaseUrl || !key)throw error('CONFIG_REQUIRED','Bulut bağlantısı henüz yapılandırılmadı.');
        const api=await sdk();
        // SDK bekleyen eşzamanlı çağrılar tek istemci ve tek Auth oturumu kullanır.
        if(client)return client;
        client=api.createClient(cfg.supabaseUrl,key,{global:{fetch:timedFetch},
            auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:AUTH_STORAGE,storage:StudyStorage},
            realtime:{params:{eventsPerSecond:5}}});
        client.auth.onAuthStateChange((event,session)=>{
            const userId=session?.user?.id || null;
            if(event==='PASSWORD_RECOVERY' && userId)rememberRecovery(userId);
            else if(event==='INITIAL_SESSION' && recoveryMarker?.userId===userId && userId && !recoveryArrival && !recoveryLinkError)rememberRecovery(userId);
            else if(event==='SIGNED_OUT' || (recoveryUserId && userId!==recoveryUserId))finishPasswordRecovery();
            if(profile && userId!==profile.ownerId)profile=null;
            if(event==='SIGNED_OUT') {profile=null;try{StudyStorage.removeItem(AUTH_CACHE);}catch{}}
            // Callback içinde Auth/API çağrısı yapma; SDK kilidinden çıkınca uygulamaya bildir.
            const recovering=recoveryPending;
            setTimeout(()=>window.dispatchEvent(new CustomEvent('lessogro:cloud-auth',{detail:{event,userId,recovering}})),0);
        });
        return client;
    }
    async function requireUser() {
        const c=await getClient(), {data,error:e}=await startupSession(c);if(e)throw e;
        if(!data.session?.user)throw error('AUTH_REQUIRED','Bulut hesabına giriş yapmalısın.');
        return {c,user:data.session.user};
    }
    async function myProfile(create=false,refresh=false,strict=false) {
        const {c,user}=await requireUser();
        if(!refresh && !profile?.pending && profile?.week===weekHint() && profile?.ownerId===user.id)return profile;
        try {
        const {data,error:e}=await c.rpc('lessogro_my_profile');if(e)throw e;
        if(data)return remember(user,data);
        if(!create)return null;
        const username=nameOf(user.user_metadata?.username);
        if(!/^[a-z0-9_]{3,20}$/.test(username))throw error('PROFILE_REQUIRED','Hesabın için kullanıcı adı tanımlanmalı.');
        const result=await c.rpc('lessogro_claim_profile',{p_username:username});if(result.error)throw result.error;
        return remember(user,result.data);
        } catch(e) {if(!strict && softError(e))return provisional(user);throw e;}
    }
    async function assertUser(username,refresh=false) {
        const p=await myProfile(true,refresh,true);
        if(!p || p.username!==nameOf(username))throw error('AUTH_REQUIRED','Bu oyuncunun bulut oturumu açık değil.');
        return p;
    }
    async function signUp(username,email,password) {
        username=nameOf(username);
        if(!/^[a-z0-9_]{3,20}$/.test(username))throw error('INVALID_USERNAME','Kullanıcı adı 3-20 karakter; a-z, 0-9 ve _ kullan.');
        return window.StudyAuthMail.run(async()=>{
            const c=await getClient();
            const {data,error:e}=await c.auth.signUp({email:email.trim(),password,options:{
                data:{username},emailRedirectTo:new URL('./',location.href).href}});
            if(e)throw e;
            if(!data?.user)throw error('AUTH_RESPONSE_INVALID','Hesap yanıtı doğrulanamadı.');
            if(!data.session)return {confirmationRequired:true};
            return {profile:await myProfile(true)};
        });
    }
    async function resendConfirmation(email) {
        return window.StudyAuthMail.run(async()=>{
            const c=await getClient();
            const {error:e}=await c.auth.resend({type:'signup',email:email.trim(),options:{
                emailRedirectTo:new URL('./',location.href).href}});
            if(e)throw e;
            // Auth hesap varlığını gizleyebilir. Teslim edildi / yeni hesap açıldı iddiası yok.
            return {confirmationRequested:true};
        });
    }
    async function signIn(email,password,username=null) {
        const c=await getClient(), {error:e}=await c.auth.signInWithPassword({email:email.trim(),password});if(e)throw e;
        if(username && !await myProfile(false,true)) {
            const value=nameOf(username);
            if(!/^[a-z0-9_]{3,20}$/.test(value))throw error('INVALID_USERNAME','Kullanıcı adı 3-20 karakter; a-z, 0-9 ve _ kullan.');
            const change=await c.auth.updateUser({data:{username:value}});if(change.error)throw change.error;
        }
        return {profile:await myProfile(true)};
    }
    async function startupSession(c) {
        let timer;
        try {return await Promise.race([c.auth.getSession(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(error('AUTH_LOAD_TIMEOUT','Oturum kontrolü zaman aşımına uğradı. Yeniden dene.')),15000);})]);}
        finally {clearTimeout(timer);}
    }
    async function restore() {
        if(recoveryPending)return null;
        function offlineProfile() {
            const cached=cachedIdentity(),saved=read(AUTH_STORAGE),user=saved?.user || saved?.currentSession?.user;
            if(cached?.ownerId && user?.id===cached.ownerId && !user.is_anonymous && /^[a-z0-9_]{3,20}$/.test(cached.username || '')) {
                // Yalnız daha önce aynı Auth UID ile saklanan görünüm. Hesap
                // modülü bunu salt okunur tutar; sunucu izni olarak kullanmaz.
                profile={...cached,pending:true,offline:true};return profile;
            }
            return read(GUEST);
        }
        if(!navigator.onLine){const cached=offlineProfile();if(cached)return cached;}
        let c,session;
        try {c=await getClient();session=await startupSession(c);if(session.error)throw session.error;}
        catch(e){if(softError(e)){const cached=offlineProfile();if(cached)return cached;}throw e;}
        const data=session.data;
        // Recovery tamamlanmadan lig profili oluşturma / normal giriş ekranına geçme.
        if(recoveryPending)return null;
        if(!data.session){profile=null;try{StudyStorage.removeItem(AUTH_CACHE);}catch{}return read(GUEST);}
        return myProfile(true);
    }
    async function ensureAnonymousSession(username) {
        const c=await getClient(), session=await c.auth.getSession();if(session.error)throw session.error;
        if(session.data.session?.user)return session.data.session.user;
        if(anonymousDisabled)throw error('anonymous_provider_disabled','Anonymous sign-ins are disabled');
        if(!anonymousJob) {
            anonymousJob=(async()=>{
                const result=await c.auth.signInAnonymously({options:{data:{username:nameOf(username)}}});
                if(result.error)throw result.error;
                if(!result.data.user)throw error('INVALID_AUTH_RESPONSE','Misafir oturumu oluşturulamadı.');
                return result.data.user;
            })().catch(e=>{
                if(e.code==='anonymous_provider_disabled' || /anonymous.*disabled/i.test(String(e.message)))anonymousDisabled=true;
                throw e;
            }).finally(()=>{anonymousJob=null;});
        }
        return anonymousJob;
    }
    async function enterGuest() {
        let guest=read(GUEST);
        if(!guest){guest={username:'misafir_'+(crypto.randomUUID?.() || Math.random().toString(36).slice(2)).replace(/-/g,'').slice(0,10),localGuest:true,ownerId:null};write(GUEST,guest);}
        if(!navigator.onLine)return guest;
        try {
            await ensureAnonymousSession(guest.username);
            const result=await myProfile(true);
            try{StudyStorage.removeItem(GUEST);}catch{}return result;
        } catch(e) {return {...guest,reason:e.code==='anonymous_provider_disabled'?'anonymous_provider_disabled':null};} // Dersler cihazda açılır.
    }
    async function signOut() {
        try {
            const c=await getClient(), {error:e}=await c.auth.signOut({scope:'local'});if(e)throw e;
        } finally {
            profile=null;
            try{StudyStorage.removeItem(GUEST);StudyStorage.removeItem(AUTH_CACHE);StudyStorage.removeItem(AUTH_STORAGE);StudyStorage.removeItem(AUTH_STORAGE+'-code-verifier');}catch{}
        }
    }
    // Eski toplam UPSERT'i bir testin 100 puan sınırını atlayamaz.
    async function submitScore() {
        throw error('TOTAL_SCORE_DISABLED','Toplam lig puanı doğrudan değiştirilemez. Sabit kimliği olan test sonucunu gönder.');
    }
    async function flushScores() {
        // Kimliği bilinmeyen eski toplamlar gönderilmez; kayıtlar silinmez veya değiştirilmez.
        const raw=read(UPSERTS,[]),saved=identity();
        const entries=Array.isArray(raw)?raw.filter(entry=>entry && entry.username===saved?.username &&
            (!entry.ownerId || entry.ownerId===saved?.ownerId)):[];
        return {saved:false,pending:entries.length>0,retained:true,modified:false,
            code:'TOTAL_SCORE_DISABLED',count:entries.length};
    }
    // Liste okuma: eski/yeni tablo şemasını destekler; Auth ve RPC beklemez.
    const getLeague=(name='Tahta')=>StudyLeaderboard.getLeague(name);
    const getLeaderboard=()=>StudyLeaderboard.getLeaderboard();
    const getView=(username,scope='league')=>StudyLeaderboard.getView(username,scope,profile || cachedIdentity() || {});
    async function submitRound(entry) {
        if(!window.backendLeague?.submitRound)throw error('SCORE_BRIDGE_UNAVAILABLE','Test sonucu köprüsü hazırlanamadı. Yeniden dene.');
        return backendLeague.submitRound(entry);
    }
    async function getTestBest(testId) {
        if(typeof testId!=='string' || testId.length>512 || !/^(lesson|quick):[a-zA-Z0-9_.:-]+$/.test(testId))
            throw error('INVALID_TEST_ID','Test kimliği geçersiz.');
        const {c,user}=await requireUser();
        const {data,error:e}=await c.rpc('lessogro_get_test_best',{p_test_id:testId});
        if(e)throw e;
        const latest=await c.auth.getSession();
        if(latest.error || latest.data?.session?.user?.id!==user.id)throw error('AUTH_REQUIRED','Hesap değişti. Test sonucunu kendi hesabından yeniden aç.');
        if(!data || data.testId!==testId || !Number.isInteger(data.bestPoints) || data.bestPoints<0 || data.bestPoints>100 ||
            (data.ownerId && data.ownerId!==user.id))throw error('INVALID_RESPONSE','Testin en iyi puanı doğrulanamadı.');
        return {...data,ownerId:user.id};
    }
    function notifyStatus(state) {
        realtimeState=state;for(const fn of statusListeners)try{fn(state);}catch{}
    }
    async function connectRealtime() {
        if(!listeners.size || channel)return;
        try {
            const c=await getClient();if(!listeners.size || channel)return;
            const current=c.channel('public:leaderboard');channel=current;
            current.on('postgres_changes',{
                event:'*',schema:'public',table:'leaderboard'
            },payload=>{
                if(channel!==current || !listeners.size)return;
                // Lig değişimi/silme de güncel sorguyla değerlendirilir; eksik payload birleştirilmez.
                profile=null;for(const fn of listeners)try{fn(payload);}catch{}
            }).subscribe(state=>{
                if(channel!==current || !listeners.size)return;
                notifyStatus(state);
                if(state==='SUBSCRIBED'){profile=null;for(const fn of listeners)try{fn({eventType:'RESYNC'});}catch{}}
                if(['CHANNEL_ERROR','TIMED_OUT','CLOSED'].includes(state))retryRealtime();
            });
        } catch {notifyStatus('CHANNEL_ERROR');retryRealtime();}
    }
    function retryRealtime() {
        if(retryTimer || !listeners.size)return;
        retryTimer=setTimeout(async()=>{
            retryTimer=0;if(!listeners.size)return;
            const old=channel;channel=null;if(old && client)await client.removeChannel(old).catch(()=>{});
            connectRealtime();
        },5000);
    }
    function subscribeLeaderboard(onChange,onStatus=()=>{}) {
        listeners.add(onChange);statusListeners.add(onStatus);onStatus(realtimeState);connectRealtime();
        return ()=>{
            listeners.delete(onChange);statusListeners.delete(onStatus);
            if(!listeners.size) {
                clearTimeout(retryTimer);retryTimer=0;const old=channel;channel=null;
                if(old && client)client.removeChannel(old).catch(()=>{});
                realtimeState='CLOSED';
            }
        };
    }
    window.addEventListener('online',()=>{
        if(read(GUEST))enterGuest().then(p=>window.dispatchEvent(new CustomEvent('lessogro:guest-ready',{detail:p})));
        else if(!client)getClient().catch(()=>{});
        flushScores();
        if(listeners.size && !channel)connectRealtime();
    });
    // Auth HTTP yanıtını ağ hatası gibi gösterme. Ham sunucu mesajını/kişisel veriyi UI'ye yazma.
    function authMessage(e,{technical=true}={}) {
        const code=String(e?.code || ''), text=String(e?.message || ''), status=Number(e?.status) || 0;
        const safeCode=/^[a-zA-Z0-9_]{1,64}$/.test(code)?code:'';
        const reference=[safeCode,status>=400 && status<=599?'HTTP '+status:''].filter(Boolean).join(' · ');
        const result=value=>value+(technical && reference?' ['+reference+']':'');
        if(code==='AUTH_MAIL_BUSY')return 'Bir hesap isteği sürüyor. Tamamlanmasını bekle.';
        if(code==='AUTH_MAIL_COOLDOWN')return 'Yeni bir e-posta isteği için '+Math.max(1,Math.ceil(Number(e.retryAfter)||60))+' saniye bekle.';
        if(code==='AUTH_RESPONSE_INVALID')return 'Hesap isteğinin sonucu doğrulanamadı. E-posta kutunu kontrol et; hemen yeniden kayıt olma.';
        if(code==='invalid_credentials' || code==='invalid_login_credentials' || /Invalid login credentials/i.test(text))return result('E-posta veya şifre hatalı.');
        if(code==='email_not_confirmed' || /Email not confirmed/i.test(text))return result('E-postandaki doğrulama bağlantısını açıp yeniden giriş yap.');
        if(code==='email_address_not_authorized')return result('Bu adrese doğrulama e-postası gönderilemiyor. E-posta hizmetinin yapılandırılması gerekiyor.');
        if(/Error sending (confirmation|recovery|magic link|email)|smtp|gomail|mailer.*(error|fail)/i.test(text))return result('E-posta gönderilemedi. E-posta hizmeti işlemi tamamlayamadı; biraz sonra yeniden dene.');
        if(code==='over_email_send_rate_limit')return result('E-posta gönderim sınırına ulaşıldı. Biraz bekleyip yeniden dene.');
        if(code==='over_request_rate_limit' || status===429 || /rate limit|too many/i.test(text))return result('Çok fazla deneme yapıldı. Biraz bekleyip yeniden dene.');
        if(code==='email_address_invalid' || /Unable to validate email address|invalid email/i.test(text))return result('Geçerli bir e-posta adresi yaz.');
        if(code==='user_already_exists' || /User already registered/i.test(text))return result('Bu hesap zaten kayıtlı. Giriş Yap veya Şifremi Unuttum seçeneğini kullan.');
        if(code==='signup_disabled')return result('Yeni hesap kaydı şu anda kapalı.');
        if(code==='email_provider_disabled')return result('E-postayla giriş şu anda kullanılamıyor.');
        if(code==='anonymous_provider_disabled')return result('Bulut misafir girişi şu anda kapalı. Bulut ligi için hesabına giriş yap.');
        if(code==='same_password')return result('Yeni şifren önceki şifrenden farklı olmalı.');
        if(code==='weak_password' || /password.*(least|weak|characters|strength)/i.test(text)) {
            const minimum=text.match(/(?:at least|minimum)\s+(\d+)\s+characters/i)?.[1];
            return result(minimum?'Şifren en az '+minimum+' karakter olmalı.':'Daha güçlü bir şifre seç; hesabın şifre kurallarını karşılamalı.');
        }
        if(code==='captcha_failed')return result('Güvenlik doğrulaması tamamlanamadı. Biraz sonra yeniden dene.');
        if(/Database error (saving new user|querying schema|updating user)/i.test(text))return result('Hesap işlemi sunucuda tamamlanamadı. Destek için bu hata kodunu paylaş.');
        if(status>=500 || code==='unexpected_failure' || code==='server_error')return result('Hesap servisi işlemi tamamlayamadı. Destek için bu hata kodunu paylaş.');
        if(status===401 && /api.?key|apikey/i.test(text))return result('Bulut kimlik ayarı doğrulanamadı. Destek için bu hata kodunu paylaş.');
        if(code==='validation_failed' || status===422)return result('Hesap bilgileri kabul edilmedi. E-posta ve şifreni kontrol et.');
        if(status>=400)return result('Hesap işlemi tamamlanamadı. Destek için bu hata kodunu paylaş.');
        if(['AUTH_REQUIRED','CONFIG_REQUIRED','UNSAFE_KEY','INVALID_USERNAME','SDK_UNAVAILABLE'].includes(code))return result(message(e));
        if(/USERNAME_TAKEN|USERNAME_LOCKED|duplicate key|PROFILE_REQUIRED/i.test(text))return message(e);
        if(/fetch|network|timeout|abort/i.test(text) || ['AbortError','TimeoutError','AuthRetryableFetchError'].includes(e?.name))return 'İsteğin yanıtı alınamadı. İnternetini ve e-posta kutunu kontrol edip biraz sonra yeniden dene.';
        return result('Hesap işlemi tamamlanamadı. Biraz sonra yeniden dene.');
    }
    function message(e) {
        const text=String(e?.message || '');
        if(/USERNAME_TAKEN|duplicate key|USERNAME_LOCKED/.test(text))return 'Bu kullanıcı adı başka bir hesaba ait. Farklı bir ad seç veya kendi hesabına giriş yap.';
        if(/Invalid login credentials/.test(text))return 'E-posta veya şifre hatalı.';
        if(/Email not confirmed/.test(text))return 'E-postandaki doğrulama bağlantısını açıp yeniden giriş yap.';
        if(/PROFILE_REQUIRED|function .* does not exist|schema cache|permission denied|42501|relation .* does not exist/i.test(text))return 'Lig bağlantısı hazır olunca puanların gönderilecek; derslere devam edebilirsin.';
        if(e?.code==='AUTH_REQUIRED')return e.message;
        if(e?.code==='UNSAFE_KEY' || e?.code==='CONFIG_REQUIRED' || e?.code==='INVALID_USERNAME')return e.message;
        if(/rate limit|too many/i.test(text))return 'Çok fazla deneme yapıldı; biraz sonra tekrar dene.';
        if(/password/i.test(text))return 'Şifre en az 8 karakter olmalı; proje şifre kurallarını da karşılamalı.';
        return 'Bulut bağlantısı kurulamadı. İnternetini kontrol edip yeniden dene.';
    }
    const identity=()=>profile?{username:profile.username,ownerId:profile.ownerId,offline:!!profile.offline}:read(GUEST) || cachedIdentity();
    window.SupabaseLeague={getClient,submitScore,getLeague,getLeaderboard,getView,submitRound,getTestBest,currentWeek,enterGuest,flushScores,
        subscribeLeaderboard,signUp,resendConfirmation,signIn,restore,signOut,message,authMessage,
        identity,passwordRecoveryState,finishPasswordRecovery,invalidatePasswordRecovery,ensureAnonymousSession};
})();
