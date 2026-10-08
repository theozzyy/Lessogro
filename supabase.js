/* Lessogro: Supabase v2 istemcisi, Auth, bulut puanları ve tek Realtime kanalı. */
(() => {
    'use strict';
    const cfg=window.LessogroConfig || {}, FIELDS='id,username,score,league,updated_at';
    const TIMEOUT=10000, AUTH_CACHE='Lessogro_CloudUser_v1', AUTH_STORAGE='Lessogro_SupabaseAuth_v1';
    let client=null, sdkJob=null, profile=null, channel=null, retryTimer=0, realtimeState='CLOSED';
    const listeners=new Set(), statusListeners=new Set();
    const error=(code,message)=>Object.assign(new Error(message),{code});
    const nameOf=value=>String(value || '').trim().toLowerCase();
    function cachedIdentity() {try{return JSON.parse(localStorage.getItem(AUTH_CACHE));}catch{return null;}}
    function remember(user,row) {
        profile={...row,ownerId:user.id};
        try{localStorage.setItem(AUTH_CACHE,JSON.stringify({username:row.username,ownerId:user.id}));}catch{}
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
    async function myProfile(create=false,refresh=false) {
        const {c,user}=await requireUser();
        if(!refresh && profile?.ownerId===user.id)return profile;
        const {data,error:e}=await c.rpc('lessogro_my_profile');if(e)throw e;
        if(data)return remember(user,data);
        if(!create)return null;
        const username=nameOf(user.user_metadata?.username);
        if(!/^[a-z0-9_]{3,20}$/.test(username))throw error('PROFILE_REQUIRED','Hesabın için kullanıcı adı tanımlanmalı.');
        const result=await c.rpc('lessogro_claim_profile',{p_username:username});if(result.error)throw result.error;
        return remember(user,result.data);
    }
    async function assertUser(username,refresh=false) {
        const p=await myProfile(true,refresh);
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
        if(!data.session){profile=null;try{localStorage.removeItem(AUTH_CACHE);}catch{}return null;}
        return myProfile(true);
    }
    async function signOut() {
        try {
            const c=await getClient(), {error:e}=await c.auth.signOut({scope:'local'});if(e)throw e;
        } finally {
            profile=null;
            try{localStorage.removeItem(AUTH_CACHE);localStorage.removeItem(AUTH_STORAGE);localStorage.removeItem(AUTH_STORAGE+'-code-verifier');}catch{}
        }
    }
    function normalized(rows,offset=0) {
        return (rows || []).map((r,i)=>({...r,score:Number(r.score) || 0,points:Number(r.score) || 0,rank:offset+i+1}));
    }
    // İstenen toplam puan upsert'i. Quiz turları aşağıdaki atomik submitRound'u kullanır.
    async function submitScore(username,score,league) {
        const p=await assertUser(username), value=Number(score), leagueName=String(league || p.league || 'Tahta').trim();
        if(!Number.isSafeInteger(value) || value<0 || value>2147483647)throw error('INVALID_SCORE','Puan geçersiz.');
        if(!leagueName || leagueName.length>64)throw error('INVALID_LEAGUE','Lig adı geçersiz.');
        const c=await getClient(), {data,error:e}=await c.from('leaderboard').upsert({
            username:p.username,owner_id:p.ownerId,score:value,league:leagueName,updated_at:new Date().toISOString()
        },{onConflict:'username'}).select(FIELDS).single();
        if(e)throw e;profile={...data,ownerId:p.ownerId};return data;
    }
    async function getLeague(leagueName) {
        const name=String(leagueName || 'Tahta').trim(), c=await getClient();
        const {data,error:e,count}=await c.from('leaderboard').select(FIELDS,{count:'exact'})
            .eq('league',name).order('score',{ascending:false,nullsFirst:false})
            .order('username',{ascending:true}).limit(50);
        if(e)throw e;return {league:name,rows:normalized(data),players:count || 0};
    }
    async function getLeaderboard() {
        const c=await getClient(), {data,error:e}=await c.rpc('lessogro_global_board');
        if(e)throw e;
        if(!Array.isArray(data?.rows))throw error('INVALID_RESPONSE','Genel sıralama verisi eksik.');
        return {rows:normalized(data.rows),players:Number(data.players) || 0};
    }
    async function getView(username,scope='league') {
        let p=null;if(username)p=await assertUser(username,true);
        const league=p?.league || 'Tahta';
        const data=scope==='global'?await getLeaderboard():await getLeague(league);
        let mine=null;
        if(p) {
            const c=await getClient(), result=await c.rpc('lessogro_my_rank',{p_league:scope==='global'?null:league});
            if(result.error)throw result.error;
            if(result.data)mine={...result.data,points:Number(result.data.score) || 0,rank:Number(result.data.rank)};
        }
        return {...data,league,me:mine,scope,source:'supabase',syncedAt:Date.now()};
    }
    async function submitRound(entry) {
        const p=await assertUser(entry.username);
        if(entry.ownerId && entry.ownerId!==p.ownerId)throw error('AUTH_REQUIRED','Tur başka bir hesaba ait.');
        const c=await getClient(), {data,error:e}=await c.rpc('lessogro_submit_round',{
            p_username:p.username,p_first:entry.first,p_retry:entry.retry,p_total:entry.total,p_client_id:String(entry.clientId)
        });
        if(e)throw e;if(!(Number(data?.rank)>=1))throw error('INVALID_RESPONSE','Puan onayı eksik.');
        profile={...profile,score:Number(data.score),league:data.league};return data;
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
        if(!client)getClient().catch(()=>{});
        if(listeners.size && !channel)connectRealtime();
    });
    function message(e) {
        const text=String(e?.message || '');
        if(/USERNAME_TAKEN|duplicate key|USERNAME_LOCKED/.test(text))return 'Bu kullanıcı adı başka bir hesaba ait. Farklı bir ad seç veya kendi hesabına giriş yap.';
        if(/Invalid login credentials/.test(text))return 'E-posta veya şifre hatalı.';
        if(/Email not confirmed/.test(text))return 'E-postandaki doğrulama bağlantısını açıp yeniden giriş yap.';
        if(/PROFILE_REQUIRED|function .* does not exist|schema cache|permission denied|42501|relation .* does not exist/i.test(text))return 'Bulut lig kurulumu tamamlanmalı; kurulum belgesindeki SQL adımını uygula.';
        if(e?.code==='AUTH_REQUIRED')return e.message;
        if(e?.code==='UNSAFE_KEY' || e?.code==='CONFIG_REQUIRED' || e?.code==='INVALID_USERNAME')return e.message;
        if(/rate limit|too many/i.test(text))return 'Çok fazla deneme yapıldı; biraz sonra tekrar dene.';
        if(/password/i.test(text))return 'Şifre en az 8 karakter olmalı; proje şifre kurallarını da karşılamalı.';
        return 'Bulut bağlantısı kurulamadı. İnternetini kontrol edip yeniden dene.';
    }
    window.SupabaseLeague={getClient,submitScore,getLeague,getLeaderboard,getView,submitRound,
        subscribeLeaderboard,signUp,signIn,restore,signOut,message,
        identity:()=>profile?{username:profile.username,ownerId:profile.ownerId}:cachedIdentity()};
})();
