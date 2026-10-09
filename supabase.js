/* Lessogro: Supabase v2 istemcisi, Auth, bulut puanları ve tek Realtime kanalı. */
(() => {
    'use strict';
    const cfg=window.LessogroConfig || {}, FIELDS='id,user_id,username,score,league,week,updated_at';
    const TIMEOUT=10000, AUTH_CACHE='Lessogro_CloudUser_v1', AUTH_STORAGE='Lessogro_SupabaseAuth_v1';
    let client=null, sdkJob=null, profile=null, channel=null, retryTimer=0, realtimeState='CLOSED';
    const GUEST='Lessogro_Guest_v1', UPSERTS='Lessogro_UpsertPending_v1', SNAPSHOT='Lessogro_CloudRead_v2::';
    let weekCache=null, upsertJob=null;
    const upsertResults=new Map();
    const read=(key,fallback=null)=>{try{return JSON.parse(localStorage.getItem(key)) || fallback;}catch{return fallback;}};
    const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}};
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
    function cachedIdentity() {try{return JSON.parse(localStorage.getItem(AUTH_CACHE));}catch{return null;}}
    function remember(user,row) {
        profile={...row,ownerId:user.id};
        try{localStorage.setItem(AUTH_CACHE,JSON.stringify({username:row.username,ownerId:user.id,league:row.league,week:row.week}));}catch{}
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
            auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:AUTH_STORAGE},
            realtime:{params:{eventsPerSecond:5}}});
        client.auth.onAuthStateChange((event,session)=>{
            if(profile && session?.user.id!==profile.ownerId)profile=null;
            if(event==='SIGNED_OUT') {profile=null;try{localStorage.removeItem(AUTH_CACHE);}catch{}}
            // Callback içinde Auth/API çağrısı yapma; SDK kilidinden çıkınca uygulamaya bildir.
            setTimeout(()=>window.dispatchEvent(new CustomEvent('lessogro:cloud-auth',{detail:{event,userId:session?.user.id || null}})),0);
        });
        return client;
    }
    async function requireUser() {
        const c=await getClient(), {data,error:e}=await c.auth.getSession();if(e)throw e;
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
        const c=await getClient();
        const {data,error:e}=await c.auth.signUp({email:email.trim(),password,options:{
            data:{username},emailRedirectTo:new URL('./',location.href).href}});
        if(e)throw e;
        if(!data.session)return {confirmationRequired:true};
        return {profile:await myProfile(true)};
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
    async function restore() {
        const c=await getClient(), {data,error:e}=await c.auth.getSession();if(e)throw e;
        if(!data.session){profile=null;try{localStorage.removeItem(AUTH_CACHE);}catch{}return read(GUEST);}
        return myProfile(true);
    }
    async function enterGuest() {
        let guest=read(GUEST);
        if(!guest){guest={username:'misafir_'+(crypto.randomUUID?.() || Math.random().toString(36).slice(2)).replace(/-/g,'').slice(0,10),localGuest:true,ownerId:null};write(GUEST,guest);}
        if(!navigator.onLine)return guest;
        try {
            const c=await getClient(),session=await c.auth.getSession();
            if(!session.data.session) {
                const result=await c.auth.signInAnonymously({options:{data:{username:guest.username}}});if(result.error)throw result.error;
            }
            const result=await myProfile(true);
            try{localStorage.removeItem(GUEST);}catch{}return result;
        } catch {return guest;} // Anonim Auth kapalı veya ağ yok: dersler cihazda açılır.
    }
    async function signOut() {
        try {
            const c=await getClient(), {error:e}=await c.auth.signOut({scope:'local'});if(e)throw e;
        } finally {
            profile=null;
            try{localStorage.removeItem(GUEST);localStorage.removeItem(AUTH_CACHE);localStorage.removeItem(AUTH_STORAGE);localStorage.removeItem(AUTH_STORAGE+'-code-verifier');}catch{}
        }
    }
    function normalized(rows,offset=0) {
        return (rows || []).map((r,i)=>({...r,score:Number(r.score) || 0,points:Number(r.score) || 0,rank:offset+i+1}));
    }
    // Toplam puan UPSERT'i. Quiz turları atomik submitRound kullanır.
    async function sendScore(entry) {
        const p=await assertUser(entry.username,true);
        if(entry.ownerId && entry.ownerId!==p.ownerId)throw error('AUTH_REQUIRED','Skor başka hesaba ait.');
        const week=await currentWeek();
        if(entry.week!==week)throw error('EXPIRED_SCORE','Eski haftanın toplamı yeni haftaya taşınamaz.');
        const c=await getClient(),r=await c.from('leaderboard').upsert({user_id:p.ownerId,username:p.username,
            score:entry.score,league:entry.league,week,updated_at:new Date().toISOString()}, {onConflict:'user_id,week'}).select(FIELDS).single();
        if(r.error)throw r.error;profile={...r.data,ownerId:p.ownerId};return {...r.data,pending:false};
    }
    async function submitScore(username,score,league='Tahta') {
        const value=Number(score),name=nameOf(username),tier=String(league).trim(),saved=identity();
        if(!/^[a-z0-9_]{3,20}$/.test(name) || !Number.isSafeInteger(value) || value<0 || value>2147483647 || !tier || tier.length>64)
            throw error('INVALID_SCORE','Kullanıcı adı, puan veya lig geçersiz.');
        if(saved?.username!==name)throw error('AUTH_REQUIRED','Yalnız kendi skorunu gönderebilirsin.');
        const entry={username:name,score:value,league:tier,ownerId:saved.ownerId || null,week:weekHint(),clientId:crypto.randomUUID?.() || Date.now()+'-'+Math.random()};
        const list=read(UPSERTS,[]).filter(r=>!(r.username===name && r.week===entry.week));list.push(entry);
        if(!write(UPSERTS,list)) {
            try{return await sendScore(entry);}catch{return {...entry,pending:true,stored:false};}
        }
        await flushScores();
        const result=upsertResults.get(entry.clientId);upsertResults.delete(entry.clientId);
        return result || {...entry,pending:true,stored:true};
    }
    function flushScores() {
        if(upsertJob)return upsertJob;
        let sent=false,stopped=false;
        upsertJob=(async()=>{
            const saved=identity();if(!saved || saved.localGuest)return;
            for(const entry of read(UPSERTS,[]).filter(e=>e.username===saved.username && (!e.ownerId || e.ownerId===saved.ownerId))) {
                let result;
                try {result=await sendScore(entry);}catch(e){if(e.code!=='EXPIRED_SCORE'){stopped=true;break;}result={pending:false,expired:true};}
                sent=true;
                if(upsertResults.size>100)upsertResults.delete(upsertResults.keys().next().value);
                upsertResults.set(entry.clientId,result);
                if(!write(UPSERTS,read(UPSERTS,[]).filter(e=>e.clientId!==entry.clientId))){stopped=true;break;}
            }
        })().finally(()=>{
            upsertJob=null;
            if(sent && !stopped && read(UPSERTS,[]).some(e=>e.username===identity()?.username))setTimeout(flushScores,300);
        });return upsertJob;
    }
    function fallbackBoard(key,league='Tahta') {
        const cached=read(SNAPSHOT+key);
        return cached?{...cached,source:'cache'}:{rows:[],players:0,league,week:weekHint(),source:'unavailable',syncedAt:null};
    }
    async function getLeague(leagueName='Tahta') {
        const name=String(leagueName).trim(),key='league::'+name;
        try {
            const week=await currentWeek(),c=await getClient();
            const {data,error:e,count}=await c.from('leaderboard').select(FIELDS,{count:'exact'}).eq('week',week).eq('league',name)
                .order('score',{ascending:false,nullsFirst:false}).order('username',{ascending:true}).limit(50);
            if(e)throw e;
            const result={league:name,week,rows:normalized(data),players:count || 0,source:'supabase',syncedAt:Date.now()};write(SNAPSHOT+key,result);return result;
        } catch {return fallbackBoard(key,name);}
    }
    async function getLeaderboard() {
        try {
            const week=await currentWeek(),c=await getClient(),r=await c.rpc('lessogro_global_board',{p_week:week});
            if(r.error)throw r.error;if(!Array.isArray(r.data?.rows))throw error('INVALID_RESPONSE','Sıralama eksik.');
            const result={rows:normalized(r.data.rows),players:Number(r.data.players) || 0,week,source:'supabase',syncedAt:Date.now()};write(SNAPSHOT+'global',result);return result;
        } catch {return fallbackBoard('global');}
    }
    async function getView(username,scope='league') {
        let p=null;
        if(username && !identity()?.localGuest)try{p=await myProfile(true,true);}catch{}
        if(p && p.username!==nameOf(username))p=null;
        const league=p?.league || 'Tahta',data=scope==='global'?await getLeaderboard():await getLeague(league);
        let mine=data.rows.find(r=>r.username===username) || null;
        if(p && !p.pending && data.source==='supabase')try {
            const c=await getClient(),r=await c.rpc('lessogro_my_rank',{p_league:scope==='global'?null:league});
            if(!r.error && r.data)mine={...r.data,points:Number(r.data.score) || 0,rank:Number(r.data.rank)};
        }catch{}
        return {...data,league,me:mine,scope};
    }
    async function submitRound(entry) {
        const p=await assertUser(entry.username);
        if(entry.ownerId && entry.ownerId!==p.ownerId)throw error('AUTH_REQUIRED','Tur başka bir hesaba ait.');
        const c=await getClient(), {data,error:e}=await c.rpc('lessogro_submit_round',{
            p_username:p.username,p_first:entry.first,p_retry:entry.retry,p_total:entry.total,p_client_id:String(entry.clientId)
        });
        if(e)throw e;if(!(Number(data?.rank)>=1))throw error('INVALID_RESPONSE','Puan onayı eksik.');
        if(data.week===weekHint())profile={...profile,score:Number(data.score),league:data.league,week:data.week};return data;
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
    const identity=()=>profile?{username:profile.username,ownerId:profile.ownerId}:read(GUEST) || cachedIdentity();
    window.SupabaseLeague={getClient,submitScore,getLeague,getLeaderboard,getView,submitRound,currentWeek,enterGuest,flushScores,
        subscribeLeaderboard,signUp,signIn,restore,signOut,message,
        identity};
})();
