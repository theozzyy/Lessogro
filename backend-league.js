/* Skor köprüsü: tek kuyruk, aynı tur için tek makbuz ve atomik bulut UPSERT.
 * lessogro_save_score RPC'si supabase-online.sql ile kurulur. */
(() => {
    'use strict';
    const QUEUE='Lessogro_ScorePending_v1',ALIAS='Lessogro_ScoreAlias_v1';
    const results=new Map();
    let flushJob=null,authJob=null,again=false;
    const read=(key,fallback)=>{try{return JSON.parse(StudyStorage.getItem(key)) ?? fallback;}catch{return fallback;}};
    const write=(key,value)=>StudyStorage.setItem(key,JSON.stringify(value));
    const canonical=value=>String(value || '').trim().toLocaleLowerCase('tr').replace(/ı/g,'i')
        .normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const validName=value=>/^[a-z0-9_]{3,20}$/.test(canonical(value));
    const newId=()=>crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2);
    function newAlias() {
        const word=new Uint32Array(1);crypto.getRandomValues(word);
        const name='Kullanıcı_'+(1000+word[0]%9000);
        StudyStorage.setItem(ALIAS,name);return canonical(name);
    }
    function getUsername() {
        const device=typeof currentUser==='string'?currentUser:null;
        for(const value of [device,StudyStorage.getItem('lessogroSession'),SupabaseLeague.identity()?.username])
            if(validName(value))return canonical(value);
        const alias=StudyStorage.getItem(ALIAS);
        return validName(alias)?canonical(alias):newAlias();
    }
    function weekHint() {
        const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
        const p=Object.fromEntries(parts.map(part=>[part.type,part.value]));
        const d=new Date(Date.UTC(+p.year,+p.month-1,+p.day));
        d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);
    }
    function pending() {
        const raw=read(QUEUE,[]),list=Array.isArray(raw)?raw:[];
        let changed=false;
        for(const item of list)if(item && !item.clientId){item.clientId=newId();changed=true;}
        if(changed)write(QUEUE,list);
        return list;
    }
    function pointsFor(entry) {
        if(Number.isInteger(entry.total) && entry.total>0)
            return Math.min(100,Math.round(100/entry.total*(Number(entry.first)+Number(entry.retry)*0.48)));
        return Number(entry.points);
    }
    function classify(error) {
        const text=String(error?.message || ''),code=String(error?.code || '');
        if(['PGRST202','PGRST204','42703','42883','42P01'].includes(code) || /schema cache|does not exist/.test(text))return 'SETUP_REQUIRED';
        if(/anonymous.*disabled/i.test(text) || code==='anonymous_provider_disabled')return 'ANONYMOUS_DISABLED';
        if(/USERNAME_TAKEN|USERNAME_LOCKED|AUTH_REQUIRED|PROFILE_REQUIRED/.test(text))return 'ACCOUNT_REQUIRED';
        if(/EXPIRED_SCORE/.test(text))return 'EXPIRED_SCORE';
        return code || 'CONNECTION_UNAVAILABLE';
    }
    async function sessionFor(c,entry) {
        if(authJob)await authJob;
        const session=await c.auth.getSession();if(session.error)throw session.error;
        if(session.data.session)return session.data.session.user;
        // Önceki gerçek hesaba ait kayıt başka bir anonim oturuma taşınmaz.
        if(entry.ownerId)throw new Error('AUTH_REQUIRED');
        authJob=c.auth.signInAnonymously({options:{data:{username:canonical(entry.username)}}});
        try{const result=await authJob;if(result.error)throw result.error;return result.data.user;}
        finally{authJob=null;}
    }
    async function send(entry) {
        const c=await SupabaseLeague.getClient(),user=await sessionFor(c,entry);
        if(entry.ownerId && entry.ownerId!==user.id)throw new Error('AUTH_REQUIRED');
        entry.ownerId=user.id;write(QUEUE,pending().map(item=>item.clientId===entry.clientId?entry:item));
        let response;
        for(let attempt=0;attempt<5;attempt++) {
            response=await c.rpc('lessogro_save_score',{
                p_username:canonical(entry.username),p_points:pointsFor(entry),p_client_id:String(entry.clientId),
                p_week:entry.week || null,p_first:entry.total?entry.first:null,
                p_retry:entry.total?entry.retry:null,p_total:entry.total || null
            });
            if(!response.error)break;
            // Dört haneli rastgele rumuz başka hesapta varsa o hesabın satırına dokunma.
            if(!entry.generated || !/USERNAME_TAKEN/.test(response.error.message || '') || attempt===4)throw response.error;
            entry.username=newAlias();
            const update=await c.auth.updateUser({data:{username:entry.username}});if(update.error)throw update.error;
            write(QUEUE,pending().map(item=>item.clientId===entry.clientId?entry:item));
        }
        const data=response.data;
        if(!data || !Number.isFinite(Number(data.score)) || Number(data.rank)<1)throw new Error('INVALID_SCORE_RESPONSE');
        write('Lessogro_CloudUser_v1',{username:data.username,ownerId:user.id,league:data.league,week:data.week});
        return {...data,username:data.username,clientId:entry.clientId,saved:true,pending:false};
    }
    function changed(result) {
        // Yazımdan önce başlamış okuma tamamlandıktan sonra yeni snapshot alınır.
        const refresh=window.StudyLeaderboard?.refresh?.();
        window.dispatchEvent(new CustomEvent('lessogro:score-saved',{detail:result}));
        Promise.resolve(refresh).then(()=>window.dispatchEvent(new Event('lessogro:leaderboard-refreshed'))).catch(()=>{});
    }
    function flush() {
        if(flushJob){again=true;return flushJob;}
        flushJob=(async()=>{
            if(!navigator.onLine)return;
            const username=getUsername();
            const attempted=new Set();
            for(let count=0;count<20;count++) {
                if(username!==getUsername())break;
                const identity=SupabaseLeague.identity();
                const entry=pending().find(item=>item && item.errorCode!=='EXPIRED_SCORE' && !attempted.has(item.clientId) && canonical(item.username)===username &&
                    (!item.ownerId || !identity?.ownerId || item.ownerId===identity.ownerId));
                if(!entry)break;
                try {
                    const result=await send(entry);
                    if(results.size>100)results.delete(results.keys().next().value);
                    results.set(entry.clientId,result);
                    write(QUEUE,pending().filter(item=>item.clientId!==entry.clientId));
                    changed(result);
                    if(count===19)again=true;
                } catch(error) {
                    const code=classify(error);
                    results.set(entry.clientId,{saved:false,pending:true,offline:true,code});
                    if(code==='EXPIRED_SCORE'){
                        entry.errorCode=code;write(QUEUE,pending().map(item=>item.clientId===entry.clientId?entry:item));
                        attempted.add(entry.clientId);continue;
                    }
                    again=false;break; // Aynı kayda tekrar puan ekleyen kör yeniden deneme yok.
                }
            }
        })().finally(()=>{
            flushJob=null;
            if(again){again=false;setTimeout(flush,300);}
        });return flushJob;
    }
    async function saveScore(points,options={}) {
        const value=Number(points),username=canonical(options.username || getUsername());
        if(!Number.isInteger(value) || value<0 || value>100 || !validName(username))
            return {saved:false,pending:false,code:'INVALID_SCORE'};
        const clientId=options.clientId || newId(),list=pending();
        if(!list.some(item=>item?.clientId===clientId))list.push({
            username,points:value,clientId,week:weekHint(),
            ownerId:SupabaseLeague.identity()?.ownerId || null,
            generated:username===canonical(StudyStorage.getItem(ALIAS)),
            ...(options.round?{first:options.round.first,retry:options.round.retry,total:options.round.total}:{})
        });
        const stored=write(QUEUE,list);
        await flush();
        const result=results.get(clientId);results.delete(clientId);
        return result?{...result,stored,storageFull:!stored}:
            {saved:false,pending:true,offline:true,stored,storageFull:!stored,clientId};
    }
    const api=Object.freeze({getUsername,saveScore,flush,
        submitRound:entry=>saveScore(pointsFor(entry),{username:entry.username,clientId:entry.clientId,
            round:{first:entry.first,retry:entry.retry,total:entry.total}}),
        submitScore:(username,score,league)=>SupabaseLeague.submitScore(username,score,league),
        getLeague:league=>SupabaseLeague.getLeague(league),getLeaderboard:()=>SupabaseLeague.getLeaderboard(),
        getView:(username,scope)=>SupabaseLeague.getView(username || getUsername(),scope),
        subscribe:(onChange,onStatus)=>SupabaseLeague.subscribeLeaderboard(onChange,onStatus)
    });
    window.backendLeague=api;window.LeagueBackend=api;
    window.addEventListener('online',flush);
    window.addEventListener('lessogro:account-ready',flush);
})();
