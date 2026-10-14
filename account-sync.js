/* Lessogro v44 · Hesap verisinin otoritesi mevcut Supabase veritabanıdır.
 * Yerel kayıtlar yalnız UID önbelleği / değişmez istek kuyruğu olarak kullanılır.
 * Cüzdan tutarı veya genel bir delta istemciden sunucuya yazılmaz. */
(() => {
    'use strict';
    const CACHE = 'Lessogro_AccountCache_v1::', QUEUE = 'Lessogro_AccountPending_v1::';
    const MIGRATION = 'Lessogro_AccountLocalMigration_v1::';
    const PREFIX = Object.freeze({daily:'Lessogro_Streak_v1::',wallet:'Lessogro_Sikke_v1::',
        progress:'Lessogro_ClozeProg_v1::',streak:'Lessogro_Streak_v3::',quiz:'Lessogro_Quiz_v3::'});
    const KINDS = new Set(['hint','ad_start','ad_claim','ink_consume','ink_purchase','login',
        'test_complete','quick_history','activity']);
    // Eski reklam simülasyonu makbuzları hiçbir koşulda tekrar gönderilmez.
    // Sunucu RPC'si için ayrıca ayrı güvenilir doğrulama gereklidir (raporda belirtilir).
    const DISABLED_KINDS = new Set(['ad_start','ad_claim']);
    const DEFERRED = new Set(['test_complete','quick_history','activity']);
    const STOPPED = new Set(['REQUEST_CONFLICT','INVALID_OPERATION','INVALID_PAYLOAD','INVALID_TEST',
        'INVALID_TEST_ID','INVALID_ROUND','INVALID_SCORE','AUTH_REQUIRED','TEST_NOT_FOUND',
        'INVALID_OPERATION_KIND','INVALID_QUESTION_OPERATION','INVALID_QUICK','INVALID_HINT',
        'INVALID_ACTIVITY','EXPIRED_ACTIVITY','LESSON_LOCKED','INVALID_ANSWERS',
        'ANSWER_COUNT_MISMATCH','ANSWER_POLICY_MISMATCH','UNSUPPORTED_ANSWER_POLICY',
        'UNVERIFIED_TEST_RECEIPT','UNVERIFIED_SCORE','INVALID_LEGACY_IDS','EXPIRED_SCORE','INVALID_AD','AD_NOT_STARTED',
        'FAILED_TEST_REQUIRED','FAILED_QUESTION_SET_REQUIRED','PROGRESSION_MIGRATION_REQUIRED']);
    const MAX_PENDING = 512;
    const object = value => value && typeof value === 'object' && !Array.isArray(value);
    const uid = value => typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
    const name = value => String(value || '').trim().toLowerCase();
    const read = (key,fallback=null) => {try {return JSON.parse(StudyStorage.getItem(key)) ?? fallback;} catch {return fallback;}};
    const write = (key,value) => {try {return StudyStorage.setItem(key,JSON.stringify(value)) === true;} catch {return false;}};
    const clone = value => JSON.parse(JSON.stringify(value));
    let accountOwner = null, accountProfile = null, cloud = false, data = null, state = 'idle';
    let epoch = 0, loadJob = null, syncJob = null, flushJob = null, mutation = Promise.resolve();
    let lastError = null, retryTimer = 0, retryCount = 0, client = null, subscription = null;
    let clockServer = 0, clockMonotonic = 0;
    const resolved = new Map();

    function emit(type,detail) {window.dispatchEvent(new CustomEvent('lessogro:' + type,{detail}));}
    function status() {
        return {state,ownerId:accountOwner,cloud,ready:state === 'ready',hasCache:!!data,
            pending:pending(accountOwner).length,error:lastError};
    }
    function setStatus(next,error=null) {state=next;lastError=error;emit('account-status',status());}
    function errorCode(error) {
        const message = String(error?.message || ''), code = String(error?.code || '');
        if(['PGRST202','PGRST204','PGRST205','42P01','42703','42883'].includes(code)
            || /function .*does not exist|schema cache|ACCOUNT_MIGRATION_REQUIRED|ANSWER_CATALOG_REQUIRED/i.test(message)) return 'SETUP_REQUIRED';
        for(const value of STOPPED) if(message.includes(value) || code === value) return value;
        if(/JWT|token.*expired/i.test(message) || ['PGRST301','401'].includes(code)) return 'AUTH_REQUIRED';
        return code || 'CONNECTION_UNAVAILABLE';
    }
    function publicError(code) {
        return {code,message:code === 'SETUP_REQUIRED'
            ? 'Hesap ve cevap eşitlemesi için v44/v45 veritabanı güncellemeleri gerekli.'
            : code === 'AUTH_REQUIRED' ? 'Oturum doğrulanamadı. Yeniden giriş yapmalısın.'
            : code === 'STORAGE_UNAVAILABLE' ? 'Bekleyen işlem güvenle kaydedilemedi. Bakiye değişmedi.'
            : 'Hesap verileri yüklenemedi. Bağlantını kontrol edip yeniden deneyebilirsin.'};
    }
    function failure(code,pendingResult=false) {
        return {ok:false,reason:code,code,pending:pendingResult,persistent:pendingResult,
            balance:data?.walletBalance ?? null,delta:0,result:{reason:code}};
    }
    function validSnapshot(value,owner) {
        return object(value) && value.ownerId === owner && Number.isSafeInteger(value.walletBalance)
            && value.walletBalance >= 0 && object(value.daily) && object(value.progress)
            && object(value.streak) && object(value.quiz) && object(value.ink)
            && value.ink.version === 1 && Number.isInteger(value.ink.level)
            && value.ink.level >= 0 && value.ink.level <= 5
            && Number.isSafeInteger(Number(value.revision)) && Number(value.revision) >= 0
            && Array.isArray(value.ink.consumed) && Array.isArray(value.ink.purchases)
            && Number.isSafeInteger(value.ink.lastObservedAt) && value.ink.lastObservedAt > 0
            && Number.isSafeInteger(value.ink.nextAt) && value.ink.nextAt >= 0
            && Number.isSafeInteger(Number(value.serverTime)) && Number(value.serverTime) > 0
            && typeof value.timezone === 'string';
    }
    function hydrate(snapshot,acknowledgedOperation=null) {
        // Ana uygulamanın mevcut okuyucuları aynı anahtarları UID kapsamında kullanır.
        // Bu yazımlar hiçbir sunucu güncellemesini başlatmaz.
        const owner = snapshot.ownerId;
        write(PREFIX.daily + owner,{...snapshot.daily,economyVersion:1,
            walletBalance:snapshot.walletBalance,ink:snapshot.ink});
        StudyStorage.setItem(PREFIX.wallet + owner,String(snapshot.walletBalance));
        const localFailure = read(PREFIX.progress + owner)?.pendingFailure;
        // A queued failure is a conservative progression lock, not a local
        // reward. Unrelated snapshots may not erase it before its server ack.
        const failureAcknowledged = acknowledgedOperation?.kind === 'test_complete'
            && (acknowledgedOperation.payload?.clientId === localFailure?.clientId
                || acknowledgedOperation.id === 'test:' + localFailure?.clientId);
        const preserveFailure = localFailure?.policyVersion === 'v53' && localFailure.awaitingAccount
            && !failureAcknowledged
            && pending(owner).some(entry => entry.kind === 'test_complete' && entry.payload?.clientId === localFailure.clientId);
        write(PREFIX.progress + owner,preserveFailure ? {...snapshot.progress,pendingFailure:localFailure} : snapshot.progress);
        write(PREFIX.streak + owner,snapshot.streak);
        write(PREFIX.quiz + owner,snapshot.quiz);
    }
    function apply(snapshot,token,{cached=false,cachedAt=0,acknowledgedOperation=null}={}) {
        if(token !== epoch || !validSnapshot(snapshot,accountOwner)) throw new Error('INVALID_ACCOUNT_RESPONSE');
        if(data && Number(snapshot.revision) < Number(data.revision)) return data;
        data = clone(snapshot);
        // Çevrimdışı önbellekte geçen süre yalnız okunur sayaç görünümüne eklenir.
        // Satın alma / ödül kararı her zaman sunucunun kendi saatini kullanır.
        clockServer = Number(data.serverTime) + (cached && cachedAt ? Math.max(0,Date.now() - cachedAt) : 0);
        clockMonotonic = performance.now();
        hydrate(data,acknowledgedOperation);
        if(!cached) write(CACHE + accountOwner,{version:1,ownerId:accountOwner,snapshot:data,cachedAt:Date.now()});
        emit('account-data',{ownerId:accountOwner,snapshot:clone(data),cached,readonly:cached});
        return data;
    }
    function cacheFor(owner) {
        const value = read(CACHE + owner);
        return value?.version === 1 && value.ownerId === owner && validSnapshot(value.snapshot,owner) ? value.snapshot : null;
    }
    function now() {return clockServer ? Math.round(clockServer + Math.max(0,performance.now() - clockMonotonic)) : Date.now();}
    function day(date = new Date(now())) {
        const zone = data?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Istanbul';
        const parts = new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);
        const value = Object.fromEntries(parts.map(part => [part.type,part.value]));
        return value.year + '-' + value.month + '-' + value.day;
    }
    function pending(owner) {
        if(!uid(owner)) return [];
        const list = read(QUEUE + owner,[]);
        return Array.isArray(list) ? list.filter(item => item && item.ownerId === owner && KINDS.has(item.kind) && !DISABLED_KINDS.has(item.kind)
            && typeof item.id === 'string' && object(item.payload)) : [];
    }
    function stable(value) {
        if(Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
        if(object(value)) return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + stable(value[key])).join(',') + '}';
        return JSON.stringify(value);
    }
    function requestSignature(entry) {return stable([entry.kind,entry.payload]);}
    function locked(owner,work) {
        const run = async () => {
            if(navigator.locks?.request) {
                try {return await navigator.locks.request('lessogro-account:' + owner,work);}
                catch(error) {if(!['SecurityError','NotSupportedError'].includes(error?.name)) throw error;}
            }
            return work();
        };
        const job = mutation.then(run); mutation = job.catch(() => {}); return job;
    }
    async function updateQueue(owner,change) {
        return locked(owner,() => {
            const before = pending(owner), changed = change(before);
            if(!changed?.list) return {...changed,persistent:StudyStorage.isPersistent?.(QUEUE + owner) !== false};
            const persistent = write(QUEUE + owner,changed.list);
            return {...changed,persistent};
        });
    }
    function clearSubscription() {
        if(subscription && client) {try {client.removeChannel(subscription);} catch {}}
        subscription = null;
    }
    function reset({notify=true}={}) {
        ++epoch; clearTimeout(retryTimer); retryTimer=0; retryCount=0; clearSubscription();
        loadJob=null;syncJob=null;flushJob=null;accountOwner=null;accountProfile=null;cloud=false;data=null;
        clockServer=0;clockMonotonic=0;resolved.clear();state='guest';lastError=null;if(notify)emit('account-status',status());
        // Çıkış hesabın sunucu verisini, önbelleğini veya bekleyen isteklerini silmez.
    }
    function matchedUsername(profile,user) {
        const identity = window.SupabaseLeague?.identity?.();
        const current = typeof currentUser === 'string' ? currentUser : StudyStorage.getItem('lessogroSession');
        const username = name(profile?.username);
        return profile?.ownerId === user.id && identity?.ownerId === user.id && name(identity.username) === username
            && /^[a-z0-9_]{3,20}$/.test(username) && name(current) === username ? username : null;
    }
    function rawLegacy(owner) {
        const daily = read(PREFIX.daily + owner), progress = read(PREFIX.progress + owner);
        const streak = read(PREFIX.streak + owner), quiz = read(PREFIX.quiz + owner);
        const numeric = StudyStorage.getItem(PREFIX.wallet + owner);
        const balance = Number.isSafeInteger(daily?.walletBalance) && daily.walletBalance >= 0 ? daily.walletBalance
            : numeric !== null && /^\d+$/.test(numeric) && Number.isSafeInteger(Number(numeric)) ? Number(numeric) : null;
        return {walletBalance:balance,daily:object(daily) ? daily : null,progress:object(progress) ? progress : null,
            streak:object(streak) ? streak : null,quiz:object(quiz) ? quiz : null};
    }
    function legacyFor(profile,user) {
        const username = matchedUsername(profile,user); if(!username) return null;
        // UID anahtarı varsa isim kaydıyla toplama/üstüne yazma yapılmaz.
        const fromId = rawLegacy(user.id), fromName = rawLegacy(username);
        const exists = value => value.walletBalance !== null || value.daily || value.progress || value.streak || value.quiz;
        const source = exists(fromId) ? fromId : fromName;
        if(!exists(source)) return null;
        const history = [];
        for(const [lessonId,record] of Object.entries(source.progress?.lessons || {})) {
            const lesson = window.StudyLessons?.getLesson?.(lessonId);
            const at = Date.parse(record?.lastCompletedAt || record?.completedAt || '');
            if(!lesson || record?.course !== lesson.course || record.completed !== true || record.total !== 5
                || typeof record.clientId !== 'string' || record.clientId.length < 6 || record.clientId.length > 128
                || !Number.isInteger(record.pts) || record.pts < 0 || record.pts > 100 || !Number.isFinite(at)) continue;
            history.push({clientId:record.clientId,testId:'lesson:' + lessonId,lessonId,course:lesson.course,
                unitId:lesson.unitId,points:record.pts,first:record.first,total:5,at,legacy:true});
        }
        // Eski çevrimdışı skor kuyruğundaki bilinen denemeler yerel toplama
        // zaten dahildir. Sonradan gelen makbuz aynı toplamı artırmamalı.
        const legacyQueue=read('Lessogro_ScorePending_v1',[]),pendingScores=[];
        for(const entry of Array.isArray(legacyQueue)?legacyQueue:[]) {
            if(pendingScores.length>=2048)break;
            if(!entry || name(entry.username)!==username || (entry.ownerId && entry.ownerId!==user.id)
                || typeof entry.clientId!=='string' || entry.clientId.length<6 || entry.clientId.length>128)continue;
            let testId=entry.testId;
            if(!testId){
                const matches=Object.entries(source.progress?.lessons || {}).filter(([id,record])=>
                    window.StudyLessons?.getLesson?.(id) && (record?.clientId===entry.clientId
                        || Array.isArray(record?.receipts) && record.receipts.includes(entry.clientId)));
                if(matches.length===1)testId='lesson:'+matches[0][0];
            }
            const known=typeof testId==='string' && (testId.startsWith('lesson:')
                ? !!window.StudyLessons?.getLesson?.(testId.slice(7))
                : testId.startsWith('quick:') && window.StudyBank?.facts.some(f=>f.key===testId.slice(6)));
            if(known && !pendingScores.some(item=>item.clientId===entry.clientId))pendingScores.push({clientId:entry.clientId,testId});
        }
        return {ownerId:user.id,username,...source,history,pendingScores};
    }
    function migrateLocal(profile,user) {
        if(StudyStorage.getItem(MIGRATION + user.id) === '1') return;
        const username = matchedUsername(profile,user); if(!username) return;
        // Yarım oturum yalnız bu cihazda taşınır; eski anahtar yerinde kalır.
        const draftPrefix = 'Lessogro_LessonDraft_v1::', draft = read(draftPrefix + username);
        if(!StudyStorage.getItem(draftPrefix + user.id) && object(draft) && draft.version === 1
            && name(draft.user) === username && draft.economyOwner === username
            && (!draft.scoreOwnerId || draft.scoreOwnerId === user.id)) {
            write(draftPrefix + user.id,{...draft,economyOwner:user.id,scoreOwnerId:user.id});
        }
        const selectionPrefix = 'Lessogro_LessonSelection_v1::', selection = read(selectionPrefix + username);
        if(!StudyStorage.getItem(selectionPrefix + user.id) && object(selection)) write(selectionPrefix + user.id,selection);
        StudyStorage.setItem(MIGRATION + user.id,'1');
    }
    async function sessionClient(profile,token) {
        const api = await SupabaseLeague.getClient();
        let timer;
        const session = await Promise.race([api.auth.getSession(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('AUTH_LOAD_TIMEOUT')),15000);})]).finally(()=>clearTimeout(timer));
        if(session.error) throw session.error;
        const user = session.data?.session?.user;
        if(token !== epoch) throw new Error('AUTH_CHANGED');
        if(!user || user.is_anonymous) return {api,user:null};
        if(!uid(user.id) || (profile?.ownerId && profile.ownerId !== user.id)) throw new Error('AUTH_REQUIRED');
        // Her RPC ayrıca gerçek JWT'yi doğrular ve auth.uid() dışında yazmayı reddeder.
        return {api,user};
    }
    function subscribe(owner,token) {
        clearSubscription();
        if(!client?.channel) return;
        try {
            subscription=client.channel('lessogro-account:' + owner).on('postgres_changes',{
                event:'*',schema:'public',table:'lessogro_account_versions',filter:'owner_id=eq.' + owner
            },() => {
                if(token === epoch && owner === accountOwner) {
                    clearTimeout(retryTimer); retryTimer=setTimeout(() => {retryTimer=0;sync().catch(() => {});},150);
                }
            }).subscribe();
        } catch { /* Foreground / online eşitlemesi Realtime olmadan da çalışır. */ }
    }
    function scheduleRetry(token) {
        if(token !== epoch || !cloud || !navigator.onLine || retryTimer || lastError?.code === 'SETUP_REQUIRED') return;
        const delay = Math.min(60000,2000 * Math.pow(2,Math.min(retryCount++,5)));
        retryTimer = setTimeout(() => {
            retryTimer=0;
            if(token === epoch && !document.hidden) sync().catch(() => {});
        },delay);
    }
    function load(profile=window.SupabaseLeague?.identity?.()) {
        if(loadJob && profile?.ownerId === accountOwner) return loadJob;
        if(!profile?.ownerId) {reset();return Promise.resolve({guest:true,ok:true});}
        if(accountOwner !== profile.ownerId) {
            reset({notify:false});accountOwner=profile.ownerId;accountProfile={ownerId:profile.ownerId,username:profile.username};cloud=true;
        }
        accountProfile={ownerId:profile.ownerId,username:profile.username};
        const token=epoch, owner=accountOwner; setStatus('loading');
        const job=(async () => {
            try {
                if(profile.offline && !navigator.onLine){
                    const cached=cacheFor(owner);
                    if(cached){apply(cached,token,{cached:true,cachedAt:Number(read(CACHE+owner)?.cachedAt)||0});setStatus('offline',publicError('CONNECTION_UNAVAILABLE'));return {ok:false,offline:true,hasCache:true,snapshot:clone(data)};}
                }
                const {api,user}=await sessionClient(profile,token); client=api;
                if(!user) {if(token === epoch) reset();return {guest:true,ok:true};}
                const legacy=legacyFor(profile,user);
                const timezone=Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Istanbul';
                const result=await api.rpc('lessogro_account_bootstrap',{p_legacy:legacy,p_timezone:timezone});
                if(result.error) throw result.error;
                const snapshot=result.data?.snapshot || result.data;
                if(token !== epoch || owner !== accountOwner) return failure('AUTH_CHANGED');
                apply(snapshot,token);migrateLocal(profile,user);setStatus('ready');retryCount=0;
                subscribe(owner,token);
                flush().catch(()=>{});
                if(token !== epoch || owner !== accountOwner) return failure('AUTH_CHANGED');
                return {ok:true,snapshot:clone(data),offline:false};
            } catch(error) {
                if(token !== epoch || owner !== accountOwner) return failure('AUTH_CHANGED');
                const cached=cacheFor(owner), code=errorCode(error);
                if(cached) apply(cached,token,{cached:true,cachedAt:Number(read(CACHE + owner)?.cachedAt) || 0});
                setStatus(cached ? 'offline' : 'error',publicError(code));scheduleRetry(token);
                return {ok:false,offline:!!cached,hasCache:!!cached,reason:code,snapshot:cached ? clone(data) : null};
            } finally {if(loadJob === job) loadJob=null;}
        })();
        loadJob=job;return job;
    }
    function sync() {
        if(loadJob) return loadJob;
        if(syncJob) return syncJob;
        if(!cloud || !accountOwner) return Promise.resolve({ok:true,guest:true});
        // İlk bootstrap tamamlanmamışsa sync RPC yeni varsayılan hesap yaratmaz.
        if(!data) return load(accountProfile);
        const token=epoch,owner=accountOwner;
        const job=(async () => {
            try {
                const {api,user}=await sessionClient(accountProfile,token);
                if(!user || user.id !== owner) throw new Error('AUTH_REQUIRED');
                client=api;const result=await api.rpc('lessogro_account_sync');if(result.error) throw result.error;
                if(token !== epoch || owner !== accountOwner) return failure('AUTH_CHANGED');
                apply(result.data?.snapshot || result.data,token);setStatus('ready');retryCount=0;
                flush().catch(()=>{});
                if(token !== epoch || owner !== accountOwner) return failure('AUTH_CHANGED');
                return {ok:true,snapshot:clone(data)};
            } catch(error) {
                if(token !== epoch || owner !== accountOwner) return failure('AUTH_CHANGED');
                const code=errorCode(error);setStatus(data ? 'offline' : 'error',publicError(code));scheduleRetry(token);
                return {ok:false,hasCache:!!data,offline:!!data,reason:code,snapshot:data ? clone(data) : null};
            } finally {if(syncJob === job) syncJob=null;}
        })();
        syncJob=job;return job;
    }
    function normalizeResult(response,entry,token) {
        if(!object(response) || typeof response.ok !== 'boolean' || !validSnapshot(response.snapshot,entry.ownerId))
            throw new Error('INVALID_ACCOUNT_RESPONSE');
        apply(response.snapshot,token,{acknowledgedOperation:entry});
        return {...response,balance:response.snapshot.walletBalance,persistent:true,pending:false,
            delta:Number(response.delta) || 0,result:object(response.result) ? response.result : {reason:response.reason},
            operationId:entry.id};
    }
    function flush() {
        if(flushJob) return flushJob;
        if(!cloud || state !== 'ready' || !accountOwner || !navigator.onLine) return Promise.resolve({ok:false,pending:true});
        const token=epoch,owner=accountOwner;
        const job=(async () => {
            let last=null;const outcomes=new Map();
            // Aynı UID'nin tüm sekmeleri aynı kuyruk ve kilidi kullanır; sunucu da makbuzu tekilleştirir.
            for(let n=0;n<MAX_PENDING;n++) {
                if(token !== epoch || owner !== accountOwner || state !== 'ready' || !navigator.onLine) break;
                const outcome=await locked(owner,async () => {
                    const list=pending(owner), entry=list.find(item => !STOPPED.has(item.errorCode));
                    if(!entry) return null;
                    try {
                        const {api,user}=await sessionClient(accountProfile,token);
                        if(!user || user.id !== owner) throw new Error('AUTH_REQUIRED');
                        const response=await api.rpc('lessogro_account_operation',{
                            p_kind:entry.kind,p_operation_id:entry.id,p_payload:entry.payload});
                        if(response.error) throw response.error;
                        if(token !== epoch || owner !== accountOwner) return null;
                        const result=normalizeResult(response.data,entry,token);
                        const saved=write(QUEUE + owner,pending(owner).filter(item => item.id !== entry.id));
                        // Yetersiz bakiye / dolu mürekkep gibi reddedilmiş
                        // girişimler sonradan aynı niyetle yeniden denenebilir.
                        if(result.ok) {
                            if(resolved.size >= 256) resolved.delete(resolved.keys().next().value);
                            resolved.set(owner + ':' + entry.id,{signature:requestSignature(entry),result});
                        }
                        emit('account-operation',{kind:entry.kind,id:entry.id,...result,ownerId:owner});
                        return {id:entry.id,result,stop:!saved};
                    } catch(error) {
                        if(token !== epoch || owner !== accountOwner) return null;
                        const code=errorCode(error);
                        if(STOPPED.has(code)) {
                            write(QUEUE + owner,pending(owner).map(item => item.id === entry.id ? {...item,errorCode:code} : item));
                            emit('account-operation',{ownerId:owner,kind:entry.kind,id:entry.id,...failure(code),needsAttention:true});
                            return {id:entry.id,result:failure(code)};
                        }
                        setStatus(data ? 'offline' : 'error',publicError(code));scheduleRetry(token);
                        return {id:entry.id,result:failure(code,true),stop:true};
                    }
                });
                if(!outcome) break;last=outcome.result;outcomes.set(outcome.id,outcome.result);if(outcome.stop) break;
            }
            emit('account-status',status());return {...(last || {ok:true,pending:pending(owner).length > 0}),outcomes};
        })().finally(() => {if(flushJob === job) flushJob=null;});
        flushJob=job;return job;
    }
    async function operation(kind,id,payload={}) {
        if(DISABLED_KINDS.has(kind)) return failure('REWARDED_ADS_DISABLED');
        if(!KINDS.has(kind) || typeof id !== 'string' || id.length < 6 || id.length > 256 || !object(payload))
            return failure('INVALID_OPERATION');
        const owner=accountOwner,token=epoch;
        if(!cloud || !uid(owner)) return failure('AUTH_REQUIRED');
        if(state !== 'ready' && !DEFERRED.has(kind)) return failure(state === 'offline' ? 'OFFLINE' : 'ACCOUNT_NOT_READY');
        if(!navigator.onLine && !DEFERRED.has(kind)) return failure('OFFLINE');
        let entry;
        try {entry={ownerId:owner,kind,id,payload:clone(payload),createdAt:now()};
            if(requestSignature(entry).length > 128000) return failure('INVALID_PAYLOAD');
        } catch {return failure('INVALID_PAYLOAD');}
        const key=owner + ':' + id, signature=requestSignature(entry), known=resolved.get(key);
        if(known) {
            if(known.signature!==signature)return failure('REQUEST_CONFLICT');
            const replay=clone(known.result);replay.balance=data?.walletBalance ?? replay.balance;replay.delta=0;replay.duplicate=true;
            replay.result={...replay.result,reason:['login','test_complete'].includes(kind)?'claimed':'duplicate'};
            if(['login','test_complete'].includes(kind))replay.result.coins=0;
            return replay;
        }
        const queued=await updateQueue(owner,list => {
            if(token !== epoch || owner !== accountOwner) return {changed:true};
            const found=list.find(item => item.id === id);
            if(found) return requestSignature(found) === signature ? {entry:found} : {conflict:true};
            if(list.length >= MAX_PENDING) return {full:true};
            return {list:[...list,entry],entry};
        });
        if(queued.changed || token !== epoch || owner !== accountOwner) return failure('AUTH_CHANGED');
        if(queued.conflict) return failure('REQUEST_CONFLICT');
        if(queued.full) return failure('QUEUE_FULL');
        if(!queued.persistent) {
            // Belleğe düşen bir makbuz ücretli işlem için yeterli güvence değildir.
            await updateQueue(owner,list => ({list:list.filter(item => item.id !== id)}));
            return failure('STORAGE_UNAVAILABLE');
        }
        let sent=await flush();
        if(token !== epoch || owner !== accountOwner) return failure('AUTH_CHANGED');
        // Yeni işlem, bitmek üzere olan başka flush'a çok geç katılmış olabilir.
        // Eski job tamamlandıktan sonra kendi makbuzu için bir kez daha boşalt.
        if(!resolved.has(key) && !sent?.outcomes?.has(id) && state === 'ready' && navigator.onLine
            && pending(owner).some(item => item.id === id && !STOPPED.has(item.errorCode))) {
            sent=await flush();
            if(token !== epoch || owner !== accountOwner) return failure('AUTH_CHANGED');
        }
        const completed=resolved.get(key);
        if(completed) return clone(completed.result);
        const declined=sent?.outcomes?.get(id);
        if(declined) return clone(declined);
        const item=pending(owner).find(value => value.id === id);
        return failure(item?.errorCode || (state === 'ready' ? 'PENDING' : 'CONNECTION_UNAVAILABLE'),true);
    }
    async function historyPage(before=null,limit=100) {
        const token=epoch,owner=accountOwner;
        if(!cloud || !uid(owner)) return {ok:false,reason:'AUTH_REQUIRED'};
        try {
            const {api,user}=await sessionClient(accountProfile,token);
            if(!user || user.id !== owner) throw new Error('AUTH_REQUIRED');
            const response=await api.rpc('lessogro_account_history',{p_before:before,p_limit:Math.max(1,Math.min(100,Number(limit) || 100))});
            if(response.error) throw response.error;
            if(token !== epoch || owner !== accountOwner) return {ok:false,reason:'AUTH_CHANGED'};
            const value=response.data;if(!object(value) || !Array.isArray(value.history)) throw new Error('INVALID_ACCOUNT_RESPONSE');
            return {ok:true,...value};
        } catch(error) {return {ok:false,reason:errorCode(error)};}
    }

    // Auth dinleyicisinde tekrar Auth API çağrısı yapılmaz; mevcut uygulama load'u yönetir.
    window.addEventListener('lessogro:cloud-auth',event => {
        const id=event.detail?.userId;
        if(event.detail?.event === 'SIGNED_OUT') reset();
        else if(uid(id) && id!==accountOwner) {
            // Geçişte eski UID görünümü/yazımları durur; yeni veri gelene kadar
            // yerel misafir ekonomisine düşülmez. RPC gerçek oturumu doğrular.
            reset({notify:false});accountOwner=id;cloud=true;
            const identity=SupabaseLeague.identity();accountProfile={ownerId:id,username:identity?.ownerId===id?identity.username:null};
            setStatus('loading');
        }
        else if(accountOwner && id === accountOwner && event.detail?.event === 'TOKEN_REFRESHED') sync().catch(() => {});
    });
    window.addEventListener('online',() => {if(cloud) {clearTimeout(retryTimer);retryTimer=0;sync().catch(() => {});}});
    window.addEventListener('offline',() => {if(cloud) setStatus(data ? 'offline' : 'error',publicError('CONNECTION_UNAVAILABLE'));});
    document.addEventListener('visibilitychange',() => {
        if(document.hidden) {clearTimeout(retryTimer);retryTimer=0;}
        else if(cloud) sync().catch(() => {});
    });
    window.addEventListener('storage',event => {
        if(accountOwner && [CACHE + accountOwner,QUEUE + accountOwner].includes(event.key)) {
            if(event.key === QUEUE + accountOwner) flush().catch(() => {});
            // İki sekmenin her snapshot yazımında birbirini tekrar sync'e
            // çağırması sonsuz istek döngüsü oluşturur. Önbellek bildirimi bu
            // yüzden yalnız bir sonraki foreground/online sync'e bırakılır.
        }
    });
    window.StudyAccount=Object.freeze({load,sync,flush,operation,historyPage,reset,day,now,
        owner:() => accountOwner,isCloud:() => cloud,isReady:() => state === 'ready',hasCache:() => !!data,
        snapshot:() => data ? clone(data) : null,status});
})();
