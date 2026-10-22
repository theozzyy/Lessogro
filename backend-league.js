/* Lessogro v41: sabit test kimliği ve sunucuda hesaplanan en iyi puan farkı.
 * Kuyruk tam tur sonucunu taşır; kazanılan lig puanını sunucu belirler. */
(() => {
    'use strict';
    const QUEUE='Lessogro_ScorePending_v1',ALIAS='Lessogro_ScoreAlias_v1';
    const results=new Map();
    let flushJob=null,again=false,queueJob=Promise.resolve();
    const read=(key,fallback)=>{try{return JSON.parse(StudyStorage.getItem(key)) ?? fallback;}catch{return fallback;}};
    const write=(key,value)=>{try{return StudyStorage.setItem(key,JSON.stringify(value));}catch{return false;}};
    const canonical=value=>String(value || '').trim().toLocaleLowerCase('tr').replace(/ı/g,'i')
        .normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const validName=value=>/^[a-z0-9_]{3,20}$/.test(canonical(value));
    const validTestId=value=>typeof value==='string' && value.length<=512 && /^(lesson|quick):[a-zA-Z0-9_.:-]+$/.test(value);
    const validClientId=value=>typeof value==='string' && value.length>=6 && value.length<=128;
    const validOwner=value=>value==null || typeof value==='string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
    const validWeek=value=>typeof value==='string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
        && Number.isFinite(Date.parse(value+'T00:00:00Z')) && new Date(value+'T00:00:00Z').toISOString().slice(0,10)===value;
    const STOPPED=new Set(['EXPIRED_SCORE','LEGACY_TEST_ID_REQUIRED','REQUEST_CONFLICT','INVALID_SCORE','INVALID_ROUND','INVALID_TEST_ID','TEST_ID_REQUIRED','UNVERIFIED_SCORE','INVALID_ANSWERS','ANSWER_COUNT_MISMATCH','UNSUPPORTED_ANSWER_POLICY']);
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
    function pending() {
        const raw=read(QUEUE,[]);return Array.isArray(raw)?raw:[];
    }
    // Aynı dosyadaki çağrılar da sıraya girer. Kilit yalnız kayıt değişiminde tutulur.
    function mutateQueue(change) {
        const job=queueJob.then(async()=>{
            const update=()=>{
                const list=pending(),outcome=change(list) || {};
                const stored=outcome.list ? write(QUEUE,outcome.list) : StudyStorage.isPersistent?.(QUEUE)!==false;
                return {...outcome,stored};
            };
            if(navigator.locks?.request) {
                try{return await navigator.locks.request('lessogro-score-queue:'+QUEUE,update);}
                catch(error){if(!['SecurityError','NotSupportedError'].includes(error?.name))throw error;}
            }
            return update();
        });
        queueJob=job.catch(()=>{});return job;
    }
    function legacyIds(value) {
        if(value==null)return [];
        if(!Array.isArray(value) || value.length>256 || value.some(id=>!validClientId(id)))throw new Error('INVALID_SCORE');
        return [...new Set(value)].sort();
    }
    function requestBody(entry) {
        // Eski makbuz listesi isteğe bağlı göç ipucudur; turun değişmez kimliği değildir.
        return JSON.stringify([entry.testId,Number(entry.points),entry.first ?? null,entry.retry ?? null,
            entry.total ?? null,entry.week ?? null,entry.validation ?? null]);
    }
    function sameRequest(a,b) {
        try{return requestBody(a)===requestBody(b)
            && !(a.ownerId && b.ownerId && a.ownerId!==b.ownerId)
            && (canonical(a.username)===canonical(b.username) || (a.generated && b.generated && a.ownerId && a.ownerId===b.ownerId));}
        catch{return false;}
    }
    async function updateEntry(entry,change) {
        return mutateQueue(list=>{
            let updated=null,conflict=false;
            const next=list.map(item=>{
                if(!item || item.clientId!==entry.clientId)return item;
                if(!sameRequest(item,entry)){conflict=true;return item;}
                updated={...item,...change};return updated;
            });
            if(conflict)throw new Error('REQUEST_CONFLICT');
            return {list:next,entry:updated};
        });
    }
    async function resolveLegacy(username) {
        const identity=SupabaseLeague.identity();
        return mutateQueue(list=>{
            let changed=false;
            const next=list.map(item=>{
                if(!item || item.testId || canonical(item.username)!==username ||
                    (item.ownerId && identity?.ownerId && item.ownerId!==identity.ownerId))return item;
                let match=null;
                try {match=window.StudyTestScores?.resolveLegacyEntry?.(item);} catch {}
                let ids=[];
                try {ids=legacyIds(match?.legacyClientIds);} catch {match=null;}
                if(validClientId(item.clientId) && validTestId(match?.testId)) {
                    changed=true;
                    const updated={...item,testId:match.testId,legacyClientIds:ids};
                    if(updated.errorCode==='LEGACY_TEST_ID_REQUIRED')delete updated.errorCode;
                    return updated;
                }
                if(item.errorCode!=='LEGACY_TEST_ID_REQUIRED'){changed=true;return {...item,errorCode:'LEGACY_TEST_ID_REQUIRED'};}
                return item;
            });
            return changed?{list:next}:{};
        });
    }
    function pointsFor(entry) {
        if(Number.isInteger(entry.total) && entry.total>0)
            return Math.min(100,Math.round(100/entry.total*(Number(entry.first)+Number(entry.retry)*0.48)));
        return Number(entry.points);
    }
    function classify(error) {
        const text=String(error?.message || ''),code=String(error?.code || '');
        if(['PGRST202','PGRST204','42703','42883','42P01'].includes(code) || /schema cache|does not exist/.test(text))return 'SETUP_REQUIRED';
        if(/SCORE_MIGRATION_REQUIRED/.test(text))return 'SETUP_REQUIRED';
        if(/anonymous.*disabled/i.test(text) || code==='anonymous_provider_disabled')return 'ANONYMOUS_DISABLED';
        if(/USERNAME_TAKEN|USERNAME_LOCKED|AUTH_REQUIRED|PROFILE_REQUIRED/.test(text))return 'ACCOUNT_REQUIRED';
        if(/EXPIRED_SCORE/.test(text))return 'EXPIRED_SCORE';
        if(/REQUEST_CONFLICT/.test(text))return 'REQUEST_CONFLICT';
        if(/UNVERIFIED_SCORE/.test(text))return 'UNVERIFIED_SCORE';
        if(/ANSWER_COUNT_MISMATCH/.test(text))return 'ANSWER_COUNT_MISMATCH';
        if(/INVALID_ANSWERS/.test(text))return 'INVALID_ANSWERS';
        if(/UNSUPPORTED_ANSWER_POLICY/.test(text))return 'UNSUPPORTED_ANSWER_POLICY';
        if(/LEGACY_TEST_ID_REQUIRED/.test(text))return 'LEGACY_TEST_ID_REQUIRED';
        if(/INVALID_TEST_ID|INVALID_TEST|UNKNOWN_TEST|TEST_NOT_FOUND/.test(text))return 'INVALID_TEST_ID';
        if(/TEST_ID_REQUIRED/.test(text))return 'TEST_ID_REQUIRED';
        if(/INVALID_ROUND/.test(text))return 'INVALID_ROUND';
        if(/INVALID_SCORE|INVALID_CLIENT|SCORE_MISMATCH|INVALID_LEGACY_IDS/.test(text))return 'INVALID_SCORE';
        return code || 'CONNECTION_UNAVAILABLE';
    }
    async function sessionFor(c,entry) {
        const session=await c.auth.getSession();if(session.error)throw session.error;
        if(session.data.session)return session.data.session.user;
        // Önceki gerçek hesaba ait kayıt başka bir anonim oturuma taşınmaz.
        if(entry.ownerId)throw new Error('AUTH_REQUIRED');
        return SupabaseLeague.ensureAnonymousSession(canonical(entry.username));
    }
    async function send(entry) {
        if(!validTestId(entry.testId))throw new Error('TEST_ID_REQUIRED');
        if(!validClientId(entry.clientId) || !Number.isInteger(Number(entry.points)) || Number(entry.points)<0 || Number(entry.points)>100 ||
            (entry.week!=null && !validWeek(entry.week)))throw new Error('INVALID_SCORE');
        const c=await SupabaseLeague.getClient(),user=await sessionFor(c,entry);
        if(entry.ownerId && entry.ownerId!==user.id)throw new Error('AUTH_REQUIRED');
        if(!entry.ownerId && user.user_metadata?.username && canonical(user.user_metadata.username)!==canonical(entry.username))
            throw new Error('AUTH_REQUIRED');
        const bound=await updateEntry(entry,{ownerId:user.id});
        // Başka sekme makbuzu alıp kaydı kaldırdıysa aynı değişmez isteği yeniden
        // göndeririz. Sunucu yeni puan eklemeden mevcut makbuzu döndürür.
        entry=bound.entry || {...entry,ownerId:user.id};
        let response;
        for(let attempt=0;attempt<5;attempt++) {
            const scoreRequest={p_username:canonical(entry.username),p_test_id:entry.testId,p_points:Number(entry.points),p_client_id:entry.clientId,
                p_first:entry.total?entry.first:null,p_retry:entry.total?entry.retry:null,p_total:entry.total || null,
                p_legacy_client_ids:legacyIds(entry.legacyClientIds)};
            // Eski makbuzlar aynı kimlikle okunabilir. Yeni puanlar gerçek cevap
            // verisiyle sunucuda doğrulanır; cihaz haftayı veya puanı belirlemez.
            response=entry.validation
                ? await c.rpc('lessogro_submit_validated_test',{...scoreRequest,p_validation:entry.validation})
                : await c.rpc('lessogro_submit_test',{...scoreRequest,p_week:entry.week || null});
            if(!response.error)break;
            // Ay sınırında kapanış kilidiyle yarışan işlem tamamen geri alınır.
            // Aynı clientId ile yeni sunucu döneminde güvenle yeniden gönderilir.
            if(/LEAGUE_PERIOD_CLOSED/.test(response.error.message || '') && attempt<4)continue;
            // Dört haneli rastgele rumuz başka hesapta varsa o hesabın satırına dokunma.
            if(!entry.generated || !/USERNAME_TAKEN/.test(response.error.message || '') || attempt===4)throw response.error;
            const username=newAlias();
            const update=await c.auth.updateUser({data:{username}});if(update.error)throw update.error;
            const renamed=await updateEntry(entry,{username});
            entry=renamed.entry || {...entry,username};
        }
        const data=response.data;
        const inRange=value=>value!==null && value!==undefined && (typeof value==='number' ||
            (typeof value==='string' && /^\d+$/.test(value))) && Number.isInteger(Number(value)) && Number(value)>=0 && Number(value)<=100;
        const legacyReplay=data?.legacy===true && data.duplicate===true && data.appliedPoints===0 &&
            data.ownerId===user.id && data.clientId===entry.clientId;
        const metric=value=>(legacyReplay && value==null) || inRange(value);
        if(!data || !Number.isFinite(Number(data.score)) || Number(data.score)<0 || Number(data.rank)<1 ||
            (!(legacyReplay && data.testId==null) && data.testId!==entry.testId) ||
            data.ownerId!==user.id || data.clientId!==entry.clientId ||
            !metric(data.attemptPoints) || !metric(data.previousBest) || !metric(data.bestPoints) ||
            !inRange(data.delta ?? data.points) || !inRange(data.appliedPoints) ||
            !window.StudyTestScores?.validScoreResult(data))throw new Error('INVALID_SCORE_RESPONSE');
        if(canonical(data.username)!==canonical(entry.username))throw new Error('AUTH_REQUIRED');
        if(canonical(entry.username)===getUsername())write('Lessogro_CloudUser_v1',{username:data.username,ownerId:user.id,league:data.league,week:data.week});
        return {...data,username:data.username,ownerId:user.id,clientId:entry.clientId,testId:entry.testId,saved:true,pending:false};
    }
    function changed(result) {
        // Yazımdan önce başlamış okuma tamamlandıktan sonra yeni snapshot alınır.
        let refresh;
        try{refresh=window.StudyLeaderboard?.refresh?.();}catch{}
        window.dispatchEvent(new CustomEvent('lessogro:score-saved',{detail:result}));
        Promise.resolve(refresh).then(()=>window.dispatchEvent(new Event('lessogro:leaderboard-refreshed'))).catch(()=>{});
    }
    function flush() {
        if(flushJob){again=true;return flushJob;}
        flushJob=(async()=>{
            if(!navigator.onLine)return;
            let username=getUsername();
            await resolveLegacy(username);
            const attempted=new Set();
            for(let count=0;count<20;count++) {
                if(username!==getUsername())break;
                const identity=SupabaseLeague.identity();
                const entry=pending().find(item=>item && !STOPPED.has(item.errorCode) && !attempted.has(item.clientId) && canonical(item.username)===username &&
                    (!item.ownerId || !identity?.ownerId || item.ownerId===identity.ownerId));
                if(!entry)break;
                try {
                    const result=await send(entry);
                    if(results.size>100)results.delete(results.keys().next().value);
                    results.set(entry.clientId,{request:{...entry,ownerId:result.ownerId,username:result.username},result});
                    await mutateQueue(list=>({list:list.filter(item=>!item || item.clientId!==entry.clientId || !sameRequest(item,{...entry,ownerId:result.ownerId,username:result.username}))}));
                    changed(result);
                    if(entry.generated && canonical(result.username)!==username)username=canonical(result.username);
                    if(count===19)again=true;
                } catch(error) {
                    const code=classify(error);
                    results.set(entry.clientId,{request:entry,result:{saved:false,pending:true,offline:true,code,clientId:entry.clientId,testId:entry.testId}});
                    if(STOPPED.has(code)){
                        await updateEntry(entry,{errorCode:code}).catch(()=>{});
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
        if(!validTestId(options.testId))return {saved:false,pending:false,code:'TEST_ID_REQUIRED'};
        const clientId=options.clientId || newId();
        if(!validClientId(clientId))return {saved:false,pending:false,code:'INVALID_SCORE'};
        if(!validOwner(options.ownerId))return {saved:false,pending:false,code:'INVALID_SCORE'};
        let validation=null;
        if(options.validation != null) {
            try {
                if(typeof options.validation!=='object' || Array.isArray(options.validation))throw new Error('INVALID_ANSWERS');
                const serialized=JSON.stringify(options.validation);
                if(serialized.length>50000)throw new Error('INVALID_ANSWERS');
                validation=JSON.parse(serialized);
            } catch {return {saved:false,pending:false,code:'INVALID_ANSWERS'};}
        }
        let ids;
        try {ids=legacyIds(options.legacyClientIds);} catch {return {saved:false,pending:false,code:'INVALID_SCORE'};}
        if(options.round && (!Number.isInteger(options.round.total) || options.round.total<1 || options.round.total>50 ||
            !Number.isInteger(options.round.first) || !Number.isInteger(options.round.retry) || options.round.first<0 || options.round.retry<0 ||
            options.round.first+options.round.retry>options.round.total || pointsFor(options.round)!==value))
            return {saved:false,pending:false,code:'INVALID_ROUND'};
        const remembered=results.get(clientId);
        // V46: yeni isteğin dönemini sunucu seçer. Mevcut kuyruk makbuzlarının
        // değişmez week alanı yeniden gönderimde aynı kalır.
        const requestedWeek=options.week!=null ? options.week : remembered ? remembered.request.week ?? null : null;
        if(requestedWeek!=null && !validWeek(requestedWeek))return {saved:false,pending:false,queued:false,persistent:false,code:'INVALID_SCORE'};
        const entry={
            username,points:value,clientId,testId:options.testId,legacyClientIds:ids,week:requestedWeek,
            ownerId:options.ownerId || SupabaseLeague.identity()?.ownerId || null,
            generated:username===canonical(StudyStorage.getItem(ALIAS)),
            ...(validation?{validation}:{}),
            ...(options.round?{first:options.round.first,retry:options.round.retry,total:options.round.total}:{})
        };
        if(remembered && !sameRequest(remembered.request,entry))return {saved:false,pending:false,queued:false,persistent:false,code:'REQUEST_CONFLICT',clientId,testId:entry.testId};
        if(remembered?.result.saved)return {...remembered.result,duplicate:true,appliedPoints:0,queued:false,persistent:false};
        const queued=await mutateQueue(list=>{
            const previous=list.find(item=>item?.clientId===clientId);
            if(previous && options.week==null)entry.week=previous.week ?? null;
            if(previous && !sameRequest(previous,entry))return {code:'REQUEST_CONFLICT'};
            return previous?{entry:previous}:{list:[...list,entry],entry};
        });
        if(queued.code)return {saved:false,pending:false,queued:false,persistent:false,code:queued.code,clientId,testId:entry.testId};
        const stored=queued.stored;
        // Kalıcı kuyruk onayı ağ yanıtını beklemeden arayüzü serbest bırakabilir.
        // Çağrı kayıt kilidi bırakıldıktan sonra yapılır; bildirim hatası puanı etkilemez.
        try {
            Promise.resolve(options.onQueued?.({clientId,testId:entry.testId,queued:true,
                persistent:stored && StudyStorage.isPersistent?.(QUEUE)!==false,
                week:entry.week,ownerId:entry.ownerId})).catch(()=>{});
        } catch {}
        await flush();
        const result=results.get(clientId)?.result;
        const stillQueued=pending().some(item=>item?.clientId===clientId && sameRequest(item,entry));
        const persistent=stillQueued && StudyStorage.isPersistent?.(QUEUE)!==false;
        return result?{...result,stored,storageFull:stillQueued && !persistent,queued:stillQueued,persistent}:
            {saved:false,pending:true,offline:true,stored,storageFull:stillQueued && !persistent,queued:stillQueued,persistent,clientId,testId:entry.testId,attemptPoints:value};
    }
    const api=Object.freeze({getUsername,saveScore,flush,
        submitRound:entry=>saveScore(pointsFor(entry),{username:entry.username,clientId:entry.clientId,
            testId:entry.testId,legacyClientIds:entry.legacyClientIds,week:entry.week,ownerId:entry.ownerId,validation:entry.validation,
            round:{first:entry.first,retry:entry.retry,total:entry.total}}),
        submitScore:(username,score,league)=>SupabaseLeague.submitScore(username,score,league),
        getLeague:league=>SupabaseLeague.getLeague(league),getLeaderboard:()=>SupabaseLeague.getLeaderboard(),
        getView:(username,scope)=>SupabaseLeague.getView(username || getUsername(),scope),
        getTestBest:testId=>SupabaseLeague.getTestBest(testId),
        subscribe:(onChange,onStatus)=>SupabaseLeague.subscribeLeaderboard(onChange,onStatus)
    });
    window.backendLeague=api;window.LeagueBackend=api;
    window.addEventListener('online',flush);
    window.addEventListener('lessogro:account-ready',flush);
})();
