# Lessogro v45 — Eksiksiz güncelleme kodları

Önce README ve CEVAP-ICERIK-KILAVUZU.md kurulum sırasını uygula. Dosyaları belirtilen yollarla bütünüyle değiştir; aynı işlevin ikinci kopyasını eski kodun altına ekleme. Tam ZIP mevcut varlıkları da içerir.

## dersreels/account-sync.js

```javascript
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
    const DEFERRED = new Set(['test_complete','quick_history','activity']);
    const STOPPED = new Set(['REQUEST_CONFLICT','INVALID_OPERATION','INVALID_PAYLOAD','INVALID_TEST',
        'INVALID_TEST_ID','INVALID_ROUND','INVALID_SCORE','AUTH_REQUIRED','TEST_NOT_FOUND',
        'INVALID_OPERATION_KIND','INVALID_QUESTION_OPERATION','INVALID_QUICK','INVALID_HINT',
        'INVALID_ACTIVITY','EXPIRED_ACTIVITY','LESSON_LOCKED','INVALID_ANSWERS',
        'ANSWER_COUNT_MISMATCH','ANSWER_POLICY_MISMATCH','UNSUPPORTED_ANSWER_POLICY',
        'UNVERIFIED_TEST_RECEIPT','INVALID_LEGACY_IDS','EXPIRED_SCORE','INVALID_AD','AD_NOT_STARTED']);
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
    function hydrate(snapshot) {
        // Ana uygulamanın mevcut okuyucuları aynı anahtarları UID kapsamında kullanır.
        // Bu yazımlar hiçbir sunucu güncellemesini başlatmaz.
        const owner = snapshot.ownerId;
        write(PREFIX.daily + owner,{...snapshot.daily,economyVersion:1,
            walletBalance:snapshot.walletBalance,ink:snapshot.ink});
        StudyStorage.setItem(PREFIX.wallet + owner,String(snapshot.walletBalance));
        write(PREFIX.progress + owner,snapshot.progress);
        write(PREFIX.streak + owner,snapshot.streak);
        write(PREFIX.quiz + owner,snapshot.quiz);
    }
    function apply(snapshot,token,{cached=false,cachedAt=0}={}) {
        if(token !== epoch || !validSnapshot(snapshot,accountOwner)) throw new Error('INVALID_ACCOUNT_RESPONSE');
        if(data && Number(snapshot.revision) < Number(data.revision)) return data;
        data = clone(snapshot);
        // Çevrimdışı önbellekte geçen süre yalnız okunur sayaç görünümüne eklenir.
        // Satın alma / ödül kararı her zaman sunucunun kendi saatini kullanır.
        clockServer = Number(data.serverTime) + (cached && cachedAt ? Math.max(0,Date.now() - cachedAt) : 0);
        clockMonotonic = performance.now();
        hydrate(data);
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
        return Array.isArray(list) ? list.filter(item => item && item.ownerId === owner && KINDS.has(item.kind)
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
        apply(response.snapshot,token);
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
            replay.result={...replay.result,reason:['login','ad_claim','test_complete'].includes(kind)?'claimed':'duplicate'};
            if(['login','ad_claim','test_complete'].includes(kind))replay.result.coins=0;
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
```

## dersreels/answer-metadata-v45.js

```javascript
/* Lessogro v45 · Bu anahtarlı sözcük/cümle sorularında son noktalama
 * anlam ölçütü değildir. Matematik, sayısal ifadeler ve iç noktalama korunur.
 * Liste yeni sorulara otomatik genişlemez; kabul kuralları SQL'e de aktarılır. */
(() => {
    'use strict';
    const punctuationKeys=new Set([
    "legacy-10000",
    "legacy-10001",
    "legacy-10003",
    "legacy-10004",
    "legacy-10005",
    "legacy-10006",
    "legacy-10007",
    "legacy-10008",
    "legacy-10009",
    "legacy-10010",
    "legacy-10011",
    "legacy-10012",
    "legacy-10013",
    "legacy-10014",
    "legacy-10015",
    "legacy-10017",
    "legacy-10018",
    "legacy-10019",
    "legacy-10020",
    "legacy-10021",
    "legacy-10022",
    "legacy-10023",
    "legacy-10025",
    "legacy-10026",
    "legacy-10027",
    "legacy-10028",
    "legacy-10029",
    "legacy-10030",
    "legacy-10031",
    "legacy-10032",
    "legacy-10033",
    "legacy-10034",
    "legacy-10035",
    "legacy-10036",
    "legacy-10037",
    "legacy-10038",
    "legacy-10040",
    "legacy-10041",
    "legacy-10043",
    "legacy-10044",
    "legacy-10045",
    "legacy-10046",
    "legacy-10047",
    "legacy-10048",
    "legacy-10051",
    "legacy-10052",
    "legacy-10054",
    "legacy-10055",
    "legacy-10056",
    "legacy-10057",
    "legacy-10058",
    "legacy-10059",
    "legacy-10060",
    "legacy-10061",
    "legacy-10063",
    "legacy-10065",
    "legacy-10066",
    "legacy-10067",
    "legacy-10068",
    "legacy-10072",
    "legacy-10073",
    "legacy-10074",
    "legacy-10076",
    "legacy-10077",
    "legacy-10078",
    "legacy-10079",
    "legacy-10080",
    "legacy-10081",
    "legacy-10083",
    "legacy-10085",
    "legacy-10088",
    "legacy-10089",
    "legacy-10090",
    "legacy-10091",
    "legacy-10092",
    "legacy-10093",
    "legacy-10094",
    "legacy-10095",
    "legacy-10096",
    "legacy-10097",
    "legacy-10098",
    "legacy-10099",
    "legacy-10100",
    "legacy-10101",
    "legacy-10102",
    "legacy-10103",
    "legacy-10104",
    "legacy-10105",
    "legacy-10107",
    "legacy-10108",
    "legacy-10109",
    "legacy-10110",
    "legacy-10112",
    "legacy-10113",
    "legacy-10114",
    "legacy-10115",
    "legacy-10116",
    "legacy-10117",
    "legacy-10118",
    "legacy-10119",
    "legacy-10120",
    "legacy-10121",
    "legacy-10122",
    "legacy-10123",
    "legacy-10124",
    "legacy-10125",
    "legacy-10126",
    "legacy-10127",
    "legacy-10128",
    "legacy-10129",
    "legacy-10130",
    "legacy-10131",
    "legacy-10133",
    "legacy-10134",
    "legacy-10135",
    "legacy-10136",
    "legacy-10143",
    "legacy-10144",
    "legacy-10145",
    "legacy-10146",
    "legacy-10147",
    "legacy-10148",
    "legacy-10149",
    "legacy-10150",
    "legacy-10151",
    "legacy-10152",
    "legacy-10153",
    "legacy-10154",
    "legacy-10156",
    "legacy-10157",
    "legacy-10158",
    "legacy-10160",
    "legacy-10161",
    "legacy-10162",
    "legacy-10163",
    "legacy-10164",
    "science-astronomi-astronomik-birim",
    "science-astronomi-isik-yili",
    "science-astronomi-yildiz-paralaksi",
    "science-astronomi-ay-evreleri",
    "science-astronomi-gunes-tutulmasi",
    "science-astronomi-ay-tutulmasi",
    "science-astronomi-kutlecekim-kilidi",
    "science-astronomi-gelgit",
    "science-astronomi-kuyrukluyildiz",
    "science-astronomi-asteroit-kusagi",
    "science-astronomi-kuiper-kusagi",
    "science-astronomi-oort-bulutu",
    "science-astronomi-ceres",
    "science-astronomi-ganymede",
    "science-astronomi-titan-atmosfer",
    "science-astronomi-europa-okyanusu",
    "science-astronomi-io-volkanlari",
    "science-astronomi-efemeris-ekliptik",
    "science-astronomi-kepler-ellips",
    "science-astronomi-kepler-alan",
    "science-astronomi-kozmolojik-kirmizi",
    "science-astronomi-yildiz-spektrum",
    "science-astronomi-yildiz-renkleri",
    "science-astronomi-gunes-fuzyon",
    "science-astronomi-beyaz-cuce",
    "science-astronomi-notron-yildizi",
    "science-astronomi-pulsar",
    "science-astronomi-supernova",
    "science-astronomi-bulutsu",
    "science-astronomi-cift-yildiz",
    "science-astronomi-otegezegen-gecis",
    "science-astronomi-radyo-teleskop",
    "science-astronomi-uyarlamali-optik",
    "science-astronomi-kozmik-mikrodalga",
    "science-astronomi-yorungede-serbest-dusus",
    "science-biyoloji-ribozom",
    "science-biyoloji-lizozom",
    "science-biyoloji-golgi",
    "science-biyoloji-granullu-er",
    "science-biyoloji-bitki-duvari",
    "science-biyoloji-fosfolipit-zar",
    "science-biyoloji-prokaryot",
    "science-biyoloji-osmoz",
    "science-biyoloji-aktif-tasima",
    "science-biyoloji-mitoz",
    "science-biyoloji-mayoz",
    "science-biyoloji-krossing-over",
    "science-biyoloji-alel",
    "science-biyoloji-kodon",
    "science-biyoloji-transkripsiyon",
    "science-biyoloji-enzim",
    "science-biyoloji-denaturasyon",
    "science-biyoloji-homeostazi",
    "science-biyoloji-mutualizm",
    "science-biyoloji-ayristiricilar",
    "science-biyoloji-ureticiler",
    "science-biyoloji-enerji-akisi",
    "science-biyoloji-biyocesitlilik",
    "science-biyoloji-virus-konak",
    "science-biyoloji-bakteri-bolunme",
    "science-biyoloji-mantar-kitin",
    "science-biyoloji-liken",
    "science-biyoloji-ksilem",
    "science-biyoloji-floem",
    "science-biyoloji-stoma",
    "science-biyoloji-oksin-isik",
    "science-biyoloji-tozlasma",
    "science-biyoloji-kurbaga-baskalasim",
    "science-biyoloji-eklembacakli",
    "science-biyoloji-knidosit",
    "science-fizik-ikinci-yasa",
    "science-fizik-vektor",
    "science-fizik-is",
    "science-fizik-kinetik-enerji",
    "science-fizik-potansiyel-enerji",
    "science-fizik-hooke",
    "science-fizik-enerji-korunumu",
    "science-fizik-momentum",
    "science-fizik-acisal-momentum",
    "science-fizik-tork",
    "science-fizik-basinc",
    "science-fizik-pascal",
    "science-fizik-kaldirma-kuvveti",
    "science-fizik-bernoulli",
    "science-fizik-isi-iletimi",
    "science-fizik-isi-tasinimi",
    "science-fizik-isil-isinim",
    "science-fizik-oz-isi",
    "science-fizik-gizli-isi",
    "science-fizik-doppler",
    "science-fizik-dalga-hizi",
    "science-fizik-girisim",
    "science-fizik-kirinim",
    "science-fizik-polarizasyon",
    "science-fizik-yansima",
    "science-fizik-ince-kenarli-mercek",
    "science-fizik-ohm",
    "science-fizik-seri-devre",
    "science-fizik-paralel-devre",
    "science-fizik-manyetik-kuvvet",
    "science-fizik-induksiyon",
    "science-fizik-kondansator",
    "science-fizik-transformator",
    "science-fizik-fotoelektrik",
    "science-fizik-yari-omur",
    "science-kimya-atom-numarasi",
    "science-kimya-kutle-numarasi",
    "science-kimya-izotop",
    "science-kimya-iyon",
    "science-kimya-notr-atom",
    "science-kimya-orbital",
    "science-kimya-periyot",
    "science-kimya-grup",
    "science-kimya-iyonik-bag",
    "science-kimya-kovalent-bag",
    "science-kimya-metalik-bag",
    "science-kimya-hidrojen-bagi",
    "science-kimya-mol",
    "science-kimya-molar-kutle",
    "science-kimya-kutle-korunumu",
    "science-kimya-denklestirme",
    "science-kimya-ekzotermik",
    "science-kimya-endotermik",
    "science-kimya-dinamik-denge",
    "science-kimya-le-chatelier",
    "science-kimya-redoks",
    "science-kimya-elektroliz",
    "science-kimya-galvanik-hucre",
    "science-kimya-elektrolit",
    "science-kimya-doygun-cozelti",
    "science-kimya-damitma",
    "science-kimya-kromatografi",
    "science-kimya-suzme",
    "science-kimya-alasim",
    "science-kimya-polimer",
    "science-kimya-hidrokarbon",
    "science-kimya-alkol-hidroksil",
    "science-kimya-izomer",
    "science-kimya-tampon",
    "science-kimya-ideal-gaz",
    "science-tip-alveol",
    "science-tip-diyafram",
    "science-tip-hemoglobin",
    "science-tip-alyuvar-cekirdek",
    "science-tip-akyuvar",
    "science-tip-sinoatriyal-dugum",
    "science-tip-kalp-kapaklari",
    "science-tip-atardamar",
    "science-tip-kucuk-dolasim",
    "science-tip-kilcal-damar",
    "science-tip-nefron",
    "science-tip-glomerulus",
    "science-tip-safra",
    "science-tip-safra-kesesi",
    "science-tip-villus",
    "science-tip-peristaltizm",
    "science-tip-pepsin",
    "science-tip-tiroid-iyot",
    "science-tip-adh",
    "science-tip-hipotalamus",
    "science-tip-beyincik",
    "science-tip-refleks-yayi",
    "science-tip-miyelin",
    "science-tip-sinaps",
    "science-tip-retina",
    "science-tip-cubuk-koni",
    "science-tip-koklea",
    "science-tip-vestibuler",
    "science-tip-kemik-iligi",
    "science-tip-eklem-kikirdagi",
    "science-tip-tendon",
    "science-tip-ligament",
    "science-tip-lenf-sistemi",
    "science-tip-dalak",
    "science-tip-kayan-filament",
    "social-kronoloji",
    "social-arkeoloji",
    "social-birincil-kaynak",
    "social-sozlu-tarih",
    "social-tahrir-defteri",
    "social-paleografi",
    "social-tarih-kaynak-elestirisi",
    "social-arkeolojik-katman",
    "social-neolitik-tarim",
    "social-vakanuvis",
    "social-hattusa",
    "social-rosetta",
    "social-fenike-alfabesi",
    "social-polis",
    "social-roma-yollari",
    "social-roma-su-kemeri",
    "social-roma-senatosu",
    "social-olimpia",
    "social-iskenderiye-kutuphanesi",
    "social-ipek-yolu",
    "social-kervansaray",
    "social-medrese",
    "social-timar",
    "social-vakif",
    "social-lonca",
    "social-narh",
    "social-tanzimat",
    "social-kanuniesasi",
    "social-tbmm-acilisi",
    "social-amasya-genelgesi",
    "social-sivas-kongresi",
    "social-mudanya",
    "social-tevhid",
    "social-harf-devrimi",
    "social-sanayi-devrimi",
    "social-feodalite",
    "social-reform",
    "social-gutenberg",
    "social-diplomasi",
    "social-takvim-kaynak",
    "social-izohips",
    "social-harita-lejanti",
    "social-meridyen",
    "social-yerel-saat",
    "social-enlem",
    "social-projeksiyon",
    "social-levha-tektonigi",
    "social-deprem-episantiri",
    "social-fiziksel-ayrisma",
    "social-erozyon",
    "social-delta",
    "social-menderes",
    "social-su-bolumu",
    "social-akifer",
    "social-karst",
    "social-dolin",
    "social-sarkit",
    "social-buzul-vadisi",
    "social-moren",
    "social-kumul",
    "social-orografik-yagis",
    "social-yagis-golgesi",
    "social-muson",
    "social-deniz-meltemi",
    "social-fon",
    "social-troposfer",
    "social-hava-iklim",
    "social-bagil-nem",
    "social-ciy-noktasi",
    "social-okyanus-akintisi",
    "social-kita-sahanligi",
    "social-deniz-tuzlulugu",
    "social-mangrov",
    "social-tundra",
    "social-savan",
    "social-akdeniz-iklimi",
    "social-nufus-yogunlugu",
    "social-goc-etkenleri",
    "social-kentlesme",
    "social-kapali-havza",
    "social-egemenlik",
    "social-yasama",
    "social-bagimsiz-yargi",
    "social-anayasa-ustunlugu",
    "social-kanun-onunde-esitlik",
    "social-adil-yargilanma",
    "social-masumiyet",
    "social-ceza-kanunilik",
    "social-ceza-sahsilik",
    "social-kanuni-hakim",
    "social-demokrasi",
    "social-temsili-demokrasi",
    "social-dogrudan-demokrasi",
    "social-referandum",
    "social-gizli-oy",
    "social-esit-oy",
    "social-cogulculuk",
    "social-azinlik-haklari",
    "social-sivil-katilim",
    "social-sivil-toplum",
    "social-insan-haklari-evrensel",
    "social-insan-onuru",
    "social-haklar-bolunmez",
    "social-ayrimcilik",
    "social-ozgurluk-sorumluluk",
    "social-hosgoru",
    "social-ifade-ozgurlugu",
    "social-bariscil-toplanma",
    "social-kuvvetler-ayriligi",
    "social-hukuk-devleti",
    "social-hesap-verebilirlik",
    "social-seffaflik",
    "social-kamu-yarari",
    "social-yerel-yonetim",
    "social-kamu-butcesi",
    "social-vergi-kamu",
    "social-dilekce",
    "social-arabuluculuk",
    "social-erisilebilirlik",
    "social-kamusal-muzakere",
    "social-algoritma",
    "social-akis-semasi",
    "social-degisken",
    "social-dongu",
    "social-kosullu-ifade",
    "social-mantik-ve",
    "social-ram",
    "social-rom",
    "social-ssd",
    "social-isletim-sistemi",
    "social-derleyici",
    "social-hata-ayiklama",
    "social-api",
    "social-dns",
    "social-ip-adresi",
    "social-router",
    "social-lan",
    "social-gecikme",
    "social-bant-genisligi",
    "social-wifi",
    "social-fiber",
    "social-usb",
    "social-bluetooth",
    "social-qr",
    "social-piksel",
    "social-vektor",
    "social-kayipsiz-sikistirma",
    "social-kayipli-sikistirma",
    "social-yedekleme",
    "social-oltalama",
    "social-mfa",
    "social-hash",
    "social-sifreleme",
    "social-acik-kaynak",
    "social-surum-kontrolu",
    "social-veritabani-anahtar",
    "social-gps",
    "social-uc-boyutlu-baski",
    "humanities-epik-siir",
    "humanities-lirik-siir",
    "humanities-pastoral-siir",
    "humanities-didaktik-siir",
    "humanities-satirik-siir",
    "humanities-sone-bicimi",
    "humanities-haiku-gelenegi",
    "humanities-akrostis",
    "humanities-aliterasyon",
    "humanities-asonans",
    "humanities-alegori",
    "humanities-ironi",
    "humanities-tesbih",
    "humanities-teshis",
    "humanities-mubalaga",
    "humanities-bilinc-akisi",
    "humanities-ic-monolog",
    "humanities-hakim-anlatici",
    "humanities-kahraman-anlatici",
    "humanities-cerceve-hikaye",
    "humanities-geriye-donus",
    "humanities-onceden-sezdirme",
    "humanities-fabl",
    "humanities-ani-turu",
    "humanities-biyografi",
    "humanities-gezi-yazisi",
    "humanities-gunluk-turu",
    "humanities-deneme-turu",
    "humanities-tragedya",
    "humanities-serbest-nazim",
    "humanities-fresk",
    "humanities-mozaik",
    "humanities-vitray",
    "humanities-suluboya",
    "humanities-tempera",
    "humanities-lazur",
    "humanities-impasto",
    "humanities-kolaj",
    "humanities-asamblaj",
    "humanities-rolyef",
    "humanities-negatif-alan",
    "humanities-lineer-perspektif",
    "humanities-atmosferik-perspektif",
    "humanities-chiaroscuro",
    "humanities-sfumato",
    "humanities-pointilizm",
    "humanities-tamamlayici-renk",
    "humanities-doygunluk",
    "humanities-natürmort",
    "humanities-peyzaj",
    "humanities-otoportre",
    "humanities-kuru-kazima",
    "humanities-asitli-oyma",
    "humanities-ahsap-baski",
    "humanities-litografi",
    "humanities-serigrafi",
    "humanities-kaligrafi",
    "humanities-ebru",
    "humanities-enstalasyon",
    "humanities-kontrapposto",
    "humanities-epistemoloji",
    "humanities-ontoloji",
    "humanities-etik",
    "humanities-estetik",
    "humanities-mantik",
    "humanities-tumdengelim",
    "humanities-tumevarim",
    "humanities-gecerli-arguman",
    "humanities-saglam-arguman",
    "humanities-ad-hominem",
    "humanities-saman-adam",
    "humanities-yanlis-ikilem",
    "humanities-dairesel-akil-yurutme",
    "humanities-kanit-yuku",
    "humanities-ockham",
    "humanities-empirizm",
    "humanities-rasyonalizm",
    "humanities-suphecilik",
    "humanities-pragmatizm",
    "humanities-faydacilik",
    "humanities-odev-etigi",
    "humanities-erdem-etigi",
    "humanities-kategorik-buyruk",
    "humanities-determinizm",
    "humanities-ozgur-irade",
    "humanities-dualizm",
    "humanities-monizm",
    "humanities-fenomenoloji",
    "humanities-varolusculuk",
    "humanities-dusunce-deneyi",
    "humanities-calisma-bellegi",
    "humanities-episodik-bellek",
    "humanities-anlamsal-bellek",
    "humanities-islemsel-bellek",
    "humanities-geri-getirme",
    "humanities-gruplama",
    "humanities-proaktif-girisim",
    "humanities-secici-dikkat",
    "humanities-bolunmus-dikkat",
    "humanities-degisim-korlugu",
    "humanities-habituasyon",
    "humanities-olumlu-pekistirme",
    "humanities-olumsuz-pekistirme",
    "humanities-sonme",
    "humanities-gozlemsel-ogrenme",
    "humanities-oz-yeterlik",
    "humanities-icsel-gudulenme",
    "humanities-ustbilis",
    "humanities-bilissel-yuk",
    "humanities-dogrulama-yanliligi",
    "humanities-erisilebilirlik",
    "humanities-capalama",
    "humanities-korelasyon",
    "humanities-rastgele-atama",
    "humanities-kontrol-grubu",
    "humanities-guvenirlik",
    "humanities-gecerlik",
    "humanities-operasyonel-tanim",
    "humanities-bilgilendirilmis-onam",
    "humanities-bagimsiz-degisken",
    "humanities-provenans",
    "humanities-kurator",
    "humanities-muzeoloji",
    "humanities-muzeografi",
    "humanities-koleksiyon-deposu",
    "humanities-gecici-sergi",
    "humanities-eser-odunc",
    "humanities-durum-raporu",
    "humanities-dijitallestirme",
    "humanities-arkeolojik-baglam",
    "humanities-in-situ",
    "humanities-replika",
    "humanities-diorama",
    "humanities-dokunsal-kopya",
    "humanities-sesli-betimleme",
    "humanities-metadata",
    "humanities-eser-etiketi",
    "humanities-uv-filtre",
    "humanities-isik-dozu",
    "humanities-zararli-izleme",
    "humanities-eser-destegi",
    "humanities-ekomuze",
    "humanities-acik-hava-muzesi",
    "humanities-doga-tarihi",
    "humanities-etnografya",
    "humanities-etkilesimli-sergi",
    "humanities-numizmatik",
    "humanities-epigrafi",
    "humanities-paleontoloji",
    "humanities-somut-olmayan-miras",
    "humanities-tempo",
    "humanities-ritim",
    "humanities-olcu",
    "humanities-melodi",
    "humanities-armoni",
    "humanities-tini",
    "humanities-oktav",
    "humanities-yarim-ses",
    "humanities-major-dizi",
    "humanities-pentatonik",
    "humanities-kromatik-dizi",
    "humanities-monofoni",
    "humanities-polifoni",
    "humanities-homofoni",
    "humanities-kanon",
    "humanities-fug",
    "humanities-senkop",
    "humanities-staccato",
    "humanities-legato",
    "humanities-crescendo",
    "humanities-diminuendo",
    "humanities-fermata",
    "humanities-sus-isareti",
    "humanities-anahtar",
    "humanities-transpozisyon",
    "humanities-tremolo",
    "humanities-klavsen",
    "humanities-klarnet-kamis",
    "humanities-makam",
    "humanities-usul",
    "humanities-kat-plani",
    "humanities-cephe-cizimi",
    "humanities-mimari-kesit",
    "humanities-konsol",
    "humanities-tasiyici-duvar",
    "humanities-giydirme-cephe",
    "humanities-kubbe",
    "humanities-besik-tonoz",
    "humanities-capraz-tonoz",
    "humanities-pandantif",
    "humanities-oculus",
    "humanities-atrium",
    "humanities-avlu",
    "humanities-eyvan",
    "humanities-revak",
    "humanities-pilaster",
    "humanities-sutun-basligi",
    "humanities-kilit-tasi",
    "humanities-lento",
    "humanities-rampa",
    "humanities-capraz-havalandirma",
    "humanities-gunes-kirici",
    "humanities-yesil-cati",
    "humanities-pasif-gunes",
    "humanities-yeniden-islevlendirme",
    "humanities-bauhaus",
    "humanities-brutalizm",
    "humanities-moduler-tasarim",
    "humanities-yerel-mimari",
    "english-hello",
    "english-good-morning",
    "english-good-night",
    "english-thank-you",
    "english-please",
    "english-subject-i",
    "english-subject-she",
    "english-subject-they",
    "english-subject-we",
    "english-subject-you",
    "english-be-am",
    "english-be-is",
    "english-be-are",
    "english-be-negative",
    "english-be-question",
    "english-possessive-my",
    "english-possessive-your",
    "english-possessive-his",
    "english-possessive-our",
    "english-possessive-its",
    "english-article-a",
    "english-article-an",
    "english-article-hour",
    "english-article-the",
    "english-plural-books",
    "english-plural-boxes",
    "english-plural-children",
    "english-plural-women",
    "english-quantity-many",
    "english-quantity-much",
    "english-simple-drinks",
    "english-simple-goes",
    "english-simple-studies",
    "english-simple-do-question",
    "english-simple-does-question",
    "english-simple-dont",
    "english-simple-doesnt",
    "english-simple-usually",
    "english-simple-never",
    "english-simple-has",
    "english-continuous-am",
    "english-continuous-is",
    "english-continuous-are",
    "english-continuous-running",
    "english-continuous-making",
    "english-continuous-lying",
    "english-continuous-question",
    "english-continuous-negative",
    "english-continuous-now",
    "english-continuous-habit-contrast",
    "english-past-walked",
    "english-past-watched",
    "english-past-went",
    "english-past-bought",
    "english-past-had",
    "english-past-was",
    "english-past-were",
    "english-past-did-question",
    "english-past-didnt",
    "english-past-yesterday",
    "english-future-going-to",
    "english-future-will-offer",
    "english-future-will-promise",
    "english-future-wont",
    "english-future-will-question",
    "english-future-arrangement",
    "english-future-schedule",
    "english-future-evidence",
    "english-future-tomorrow",
    "english-future-time-clause",
    "english-modal-can",
    "english-modal-cant",
    "english-modal-could-past",
    "english-modal-should",
    "english-modal-shouldnt",
    "english-modal-must",
    "english-modal-mustnt",
    "english-modal-no-obligation",
    "english-modal-may",
    "english-modal-might",
    "english-preposition-in",
    "english-preposition-on",
    "english-preposition-at-place",
    "english-preposition-under",
    "english-preposition-between",
    "english-preposition-next-to",
    "english-preposition-front",
    "english-preposition-at-time",
    "english-preposition-on-day",
    "english-preposition-in-month",
    "english-comparative-taller",
    "english-comparative-bigger",
    "english-comparative-cheaper",
    "english-comparative-more-interesting",
    "english-comparative-better",
    "english-comparative-worse",
    "english-comparative-than",
    "english-superlative-tallest",
    "english-superlative-most",
    "english-equal-as",
    "english-vocab-receipt",
    "english-vocab-recipe",
    "english-vocab-borrow",
    "english-vocab-lend",
    "english-vocab-appointment",
    "english-vocab-ingredients",
    "english-vocab-platform",
    "english-vocab-luggage",
    "english-vocab-turn-left",
    "english-vocab-excuse-me",
    "english-perfect-have",
    "english-perfect-has",
    "english-perfect-since",
    "english-perfect-for",
    "english-conditional-first",
    "english-conditional-zero",
    "english-link-because",
    "english-link-although",
    "english-link-unless",
    "english-link-who",
    "v45-music-dotted-note",
    "v45-music-tie",
    "v45-music-ledger-line",
    "v45-music-enharmonic",
    "v45-music-key-signature",
    "v45-music-triplet",
    "v45-music-triad",
    "v45-music-chord-inversion",
    "v45-music-relative-minor",
    "v45-music-half-cadence",
    "v45-architecture-doric",
    "v45-architecture-ionic",
    "v45-architecture-corinthian",
    "v45-architecture-entablature",
    "v45-architecture-architrave",
    "v45-architecture-frieze",
    "v45-architecture-cornice",
    "v45-architecture-pediment",
    "v45-architecture-nave",
    "v45-architecture-clerestory",
    "v45-philosophy-premise",
    "v45-philosophy-conclusion",
    "v45-philosophy-necessary-condition",
    "v45-philosophy-sufficient-condition",
    "v45-philosophy-counterexample",
    "v45-philosophy-modus-ponens",
    "v45-philosophy-modus-tollens",
    "v45-philosophy-affirming-consequent",
    "v45-philosophy-denying-antecedent",
    "v45-philosophy-abduction",
    "v45-museum-accessioning",
    "v45-museum-deaccessioning",
    "v45-museum-dissociation",
    "v45-museum-handling-base",
    "v45-museum-location-update",
    "v45-museum-padded-cart",
    "v45-museum-metal-fingerprints",
    "v45-museum-silica-gel",
    "v45-museum-wood-offgassing",
    "v45-museum-emergency-plan",
    "v45-art-frottage",
    "v45-art-grattage",
    "v45-art-decalcomania",
    "v45-art-photomontage",
    "v45-art-readymade",
    "v45-art-kinetic",
    "v45-art-mobile",
    "v45-art-land",
    "v45-art-site-specific",
    "v45-art-performance",
    "v45-literature-enjambment",
    "v45-literature-caesura",
    "v45-literature-refrain",
    "v45-literature-end-stopped",
    "v45-literature-couplet",
    "v45-literature-tercet",
    "v45-literature-blank-verse",
    "v45-literature-ekphrasis",
    "v45-literature-elegy",
    "v45-literature-dramatic-monologue",
    "v45-english-message-dont",
    "v45-english-message-were",
    "v45-english-message-its",
    "v45-english-possessive-its",
    "v45-english-invitation-writing",
    "v45-english-has-in-context",
    "v45-english-would-in-context",
    "v45-english-had-in-context",
    "v45-english-contrast-writing",
    "v45-english-purpose-reading"
]);
    baseFacts.forEach((fact,index)=>{
        const key=fact.key || 'legacy-'+(10000+index);
        if(!punctuationKeys.has(key))return;
        fact.answerPolicy={permittedPunctuation:['.',',','!','?',';',':'],...fact.answerPolicy};
    });
})();
```

## dersreels/answer-policy.js

```javascript
/* Lessogro v45: conservative answer equivalence and a single spelling review.
   Keep the correctness rules aligned with the private server matcher. */
(() => {
    const SAFE_CONTRACTIONS = new Set([
        "don't", "doesn't", "didn't", "isn't", "aren't", "wasn't", "weren't",
        "hasn't", "haven't", "hadn't", "can't", "couldn't", "shouldn't", "wouldn't",
        "mustn't", "needn't", "shan't", "mightn't", "won't", "i'm", "i've",
        "you're", "you've", "they'll", "they're", "they've", "we've", "that'll",
        "that's", "what's", "who's", "where's", "when's", "why's", "how's",
        "there's", "here's"
    ]);
    // These are real words as well as apostrophe-less contractions. Only an
    // authored alias may make them equivalent; they must not trigger a review.
    const AMBIGUOUS = new Set([
        'its', "it's", 'were', "we're", 'ill', "i'll", 'well', "we'll",
        'shell', "she'll", 'hell', "he'll", 'shed', "she'd", 'wed', "we'd",
        'id', "i'd", 'lets', "let's", 'whore', "who're", 'whod', "who'd"
    ]);
    const TRAILING_PUNCTUATION = new Set(['.', ',', '!', '?', ';', ':']);
    const languageOf = value => (typeof value === 'object' ? value?.language : value) === 'en' ? 'en' : 'tr';
    const normalize = (value, language = 'tr') => String(value ?? '').normalize('NFKC')
        .toLocaleLowerCase(languageOf(language)).replace(/[\u2018\u2019]/g, "'")
        .replace(/\s+/g, ' ').trim();

    function aliases(fact, canonical = fact?.blank) {
        const values = [canonical, ...(Array.isArray(fact?.acceptedAnswers) ? fact.acceptedAnswers : []),
            ...(Array.isArray(fact?.answers) ? fact.answers : [])];
        const seen = new Set();
        return values.filter(value => {
            if (typeof value !== 'string') return false;
            const key = normalize(value, fact);
            if (!key || seen.has(key)) return false;
            seen.add(key); return true;
        });
    }

    function permittedTrailing(value, fact) {
        const configured = fact?.answerPolicy?.permittedPunctuation;
        const entries = Array.isArray(configured) ? configured : typeof configured === 'string' ? [configured] : [];
        const permitted = new Set(entries.filter(entry => typeof entry === 'string')
            .flatMap(entry => [...entry]).filter(ch => TRAILING_PUNCTUATION.has(ch)));
        // A decimal, a signed number or any numeric expression stays intact.
        if (!permitted.size || !/\p{L}/u.test(value) || /\p{N}/u.test(value)) return value;
        let result = value;
        while (result && permitted.has(result.slice(-1))) result = result.slice(0, -1).trimEnd();
        return result;
    }

    function omitSafeApostrophes(value, fact) {
        if (languageOf(fact) !== 'en' || fact?.answerPolicy?.allowApostropheOmission === false) return value;
        return value.replace(/[a-z]+(?:'[a-z]+)+/g, (token, offset, whole) => {
            // Unicode letter/number neighbours must not turn a token fragment
            // into a contraction (for example within a name or formula).
            const before = [...whole.slice(0, offset)].pop(), after = [...whole.slice(offset + token.length)][0];
            if ((before && /[\p{L}\p{N}']/u.test(before)) || (after && /[\p{L}\p{N}']/u.test(after))) return token;
            return SAFE_CONTRACTIONS.has(token) ? token.replace("'", '') : token;
        });
    }

    function correctMatch(value, fact, accepted, canonical) {
        const normalized = normalize(value, fact), prepared = permittedTrailing(normalized, fact);
        if (!normalized) return null;
        for (const answer of accepted) {
            const target = normalize(answer, fact), targetPrepared = permittedTrailing(target, fact);
            let reason = '';
            if (normalized === target) reason = target === normalize(canonical, fact) ? 'exact' : 'alias';
            else if (prepared === targetPrepared) reason = 'permitted-punctuation';
            // Omission is authorized by an authored contraction target. A plain
            // word such as "cant" or "wont" cannot accept "can't" or "won't".
            else if (omitSafeApostrophes(targetPrepared, fact) !== targetPrepared
                && omitSafeApostrophes(prepared, fact) === omitSafeApostrophes(targetPrepared, fact)) reason = 'apostrophe-omission';
            if (reason) return {status:'correct', normalized, canonical, acceptedAnswer:answer,
                variant:reason === 'alias' || reason === 'permitted-punctuation' || reason === 'apostrophe-omission', reason};
        }
        return null;
    }

    function misplacedApostrophe(value, fact, accepted, canonical, options) {
        if (languageOf(fact) !== 'en' || fact?.answerPolicy?.allowApostropheOmission === false) return false;
        const prepared = permittedTrailing(value, fact);
        // Review only a misplaced single interior apostrophe, with every letter
        // intact. Quotes, repeated apostrophes and changes to letters stay wrong.
        if (!/^[a-z]+'[a-z]+$/.test(prepared)) return false;
        const letters = prepared.replace("'", '');
        const knownCollision = word => options.knownWords?.has?.(word)
            && !correctMatch(word, fact, accepted, canonical);
        if (AMBIGUOUS.has(prepared) || AMBIGUOUS.has(letters)
            || knownCollision(prepared) || knownCollision(letters)) return false;
        // q.opts includes the correct option. Exclude that option from collision
        // checks while retaining the author's actual wrong answers.
        const optionWrong = (Array.isArray(options.wrong) ? options.wrong : [])
            .filter(answer => !correctMatch(answer, fact, accepted, canonical));
        const excluded = [...(Array.isArray(fact?.wrong) ? fact.wrong : []), ...optionWrong];
        if (excluded.some(answer => {
            const target = permittedTrailing(normalize(answer, fact), fact);
            return /^[a-z]+(?:'[a-z]+)*$/.test(target) && target.replace(/'/g, '') === letters;
        })) return false;
        return accepted.some(answer => {
            const target = permittedTrailing(normalize(answer, fact), fact);
            return SAFE_CONTRACTIONS.has(target) && target !== prepared
                && !AMBIGUOUS.has(target) && target.replace("'", '') === letters;
        });
    }

    function oneLetterEdit(left, right) {
        const a = [...left], b = [...right];
        if (Math.abs(a.length - b.length) > 1 || left === right) return false;
        if (a.length === b.length) {
            const differences = a.reduce((indices, ch, i) => { if (ch !== b[i]) indices.push(i); return indices; }, []);
            if (differences.length === 1) return true;
            return differences.length === 2 && differences[1] === differences[0] + 1
                && a[differences[0]] === b[differences[1]] && a[differences[1]] === b[differences[0]];
        }
        const shorter = a.length < b.length ? a : b, longer = a.length < b.length ? b : a;
        let i = 0, j = 0, skipped = false;
        while (i < shorter.length && j < longer.length) {
            if (shorter[i] === longer[j]) { i++; j++; }
            else if (skipped) return false;
            else { skipped = true; j++; }
        }
        return true;
    }

    function candidate(value, fact, options = {}) {
        const canonical = typeof options.canonical === 'string' ? options.canonical : String(fact?.blank ?? '');
        const accepted = Array.isArray(options.accepted) ? options.accepted.filter(answer => typeof answer === 'string' && normalize(answer, fact)) : aliases(fact, canonical);
        const normalized = normalize(value, fact), match = correctMatch(value, fact, accepted, canonical);
        if (match) return match;
        const wrong = {status:'wrong', normalized, canonical, acceptedAnswer:'', variant:false, reason:'different'};
        if (options.allowReview === false || AMBIGUOUS.has(normalized)) return wrong;
        const excluded = [...(Array.isArray(fact?.wrong) ? fact.wrong : []), ...(Array.isArray(options.wrong) ? options.wrong : [])];
        if (excluded.some(answer => normalize(answer, fact) === normalized) || options.knownWords?.has?.(normalized)) return wrong;
        if (misplacedApostrophe(normalized, fact, accepted, canonical, options)) {
            return options.spellingWarningUsed ? {...wrong, reason:'spelling-warning-used'}
                : {...wrong, status:'review', reason:'apostrophe-spelling'};
        }
        if (!/^[\p{L}]{4,}$/u.test(normalized)) return wrong;
        const near = accepted.some(answer => {
            const target = normalize(answer, fact);
            if (!/^[\p{L}]{4,}$/u.test(target) || AMBIGUOUS.has(target)) return false;
            // A singular/plural or present-tense alternative has grammatical
            // meaning, so it does not receive a spelling review.
            if (languageOf(fact) === 'en' && (normalized + 's' === target || target + 's' === normalized)) return false;
            return oneLetterEdit(normalized, target);
        });
        if (!near) return wrong;
        if (options.spellingWarningUsed) return {...wrong, reason:'spelling-warning-used'};
        return {...wrong, status:'review', reason:'spelling'};
    }

    window.StudyAnswers = Object.freeze({version:45, normalize, aliases, candidate});
})();
```

## dersreels/app.js

```javascript
/* Lessogro v40 — Supabase onaylı İçerik Stüdyosu; mevcut akış ve testler korunur.
   HTML'deki mevcut onclick isimleri korunmuştur. */

// ---------- Yardımcılar ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, fb) => { try { const v = JSON.parse(StudyStorage.getItem(k)); return v == null ? fb : v; } catch { return fb; } };
// Açılış, seri ve arka plan kayıtları kullanıcıya depolama hatası yağdırmaz.
const store = (k, v) => StudyStorage.setItem(k, JSON.stringify(v));
const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

function showToast(msg, icon) {
    const t = $('toast');
    if (!t) return;
    t.textContent = '';
    if (icon && window.Ico) { const w = document.createElement('span'); w.className = 'toast-ico'; w.innerHTML = Ico.html(icon, 16); t.appendChild(w); }
    t.appendChild(document.createTextNode(msg));
    t.setAttribute('aria-live', 'polite');
    t.classList.add('active');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove('active'), 2600);
}

// Basit onay penceresi (alert/confirm yerine)
function askConfirm(title, msg, onYes) {
    const wrap = document.createElement('div');
    wrap.className = 'ask-overlay';
    wrap.innerHTML = `<div class="ask-box" role="dialog" aria-modal="true">
        <h4>${esc(title)}</h4><p>${esc(msg)}</p>
        <div class="ask-actions">
            <button class="ask-no">Vazgeç</button>
            <button class="ask-yes">Evet</button>
        </div></div>`;
    document.body.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('active'));
    const close = () => { wrap.classList.remove('active'); setTimeout(() => wrap.remove(), 200); };
    wrap.querySelector('.ask-no').onclick = close;
    wrap.querySelector('.ask-yes').onclick = () => { close(); onYes(); };
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
}

// ---------- GÖRSEL MOTORU ----------
// Konuya özel Wikimedia/Unsplash kaynakları; kullanıcı fotoğrafları da korunur.
const POOL_ALIAS = { "Uzay": "Astronomi" };
const GRADIENTS = {
    "Tarih":      "linear-gradient(135deg, #2a1b14 0%, #0a0503 100%)",
    "Coğrafya":   "linear-gradient(135deg, #10252b 0%, #030a0d 100%)",
    "Astronomi":  "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Uzay":       "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Biyoloji":   "linear-gradient(135deg, #082415 0%, #010d06 100%)",
    "Sanat":      "linear-gradient(135deg, #2b1124 0%, #0c0209 100%)",
    "Edebiyat":   "linear-gradient(135deg, #241c14 0%, #0a0704 100%)",
    "İngilizce":  "linear-gradient(135deg, #183c4d 0%, #061420 100%)",
    "Psikoloji":  "linear-gradient(135deg, #181928 0%, #05060d 100%)",
    "Felsefe":    "linear-gradient(135deg, #1a1420 0%, #060309 100%)",
    "Fizik":      "linear-gradient(135deg, #0a1a2b 0%, #02060d 100%)",
    "Kimya":      "linear-gradient(135deg, #0a2420 0%, #020d0b 100%)",
    "Matematik":  "linear-gradient(135deg, #141a2b 0%, #04060d 100%)",
    "Tıp":        "linear-gradient(135deg, #0d2233 0%, #02080d 100%)",
    "Müzik":      "linear-gradient(135deg, #22132b 0%, #08030c 100%)",
    "Vatandaşlık":"linear-gradient(135deg, #1d1410 0%, #070403 100%)",
    "Müzecilik":  "linear-gradient(135deg, #1f1a10 0%, #080603 100%)",
    "Teknoloji":  "linear-gradient(135deg, #101c26 0%, #03070a 100%)",
    "Mimari":     "linear-gradient(135deg, #1b1b1b 0%, #060606 100%)",
    "Genel":      "linear-gradient(135deg, #161616 0%, #080808 100%)"
};
const gradientFor = course => GRADIENTS[course] || GRADIENTS[POOL_ALIAS[course]] || GRADIENTS["Genel"];
function attachImageFallback(imgEl, note) {
    StudyPhotos.mount(imgEl,note,{
        lazy:imgEl.loading!=='eager',quiz:!!note.isQuiz,
        credit:imgEl.closest('.reel-item').querySelector('.photo-credit')
    });
}

// ---------- MÜZİK ----------
// Parçalar tarayıcıda (Web Audio) üretilir: internet adresi yok, telif sorunu yok, çevrimdışı çalışır.
// İlk 15 parça eski sürümle AYNI SIRADA kalır (kullanıcı gönderilerindeki musicIndex bozulmasın);
// yeni parçalar sona eklenir. Toplam 55 parça.
const SCALES = {
    major:  [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11], mixo:  [0, 2, 4, 5, 7, 9, 10], phryg:  [0, 1, 3, 5, 7, 8, 10]
};
const SYNTH_ARTIST = 'Lessogro Stüdyo', SYNTH_LICENSE = 'Özgün (üretken)';
const MUSIC_LIBRARY = [
    { mood: 'calm',    style: 'pad',   title: 'Sabah Işığı',      root: 48, scale: 'major',  bpm: 68, prog: [0, 4, 5, 3], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Eski Kütüphane',   root: 50, scale: 'dorian', bpm: 62, prog: [0, 3, 0, 4], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Yağmurlu Pencere', root: 45, scale: 'minor',  bpm: 58, prog: [0, 5, 3, 4], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Müze Salonu',      root: 53, scale: 'lydian', bpm: 66, prog: [0, 1, 0, 4], crackle: true },
    { mood: 'ambient', style: 'drone', title: 'Yıldız Tozu',      root: 43, scale: 'lydian', bpm: 50, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Derin Uzay',       root: 38, scale: 'minor',  bpm: 46, prog: [0, 5, 2, 6] },
    { mood: 'ambient', style: 'drone', title: 'Kutup Işıkları',   root: 40, scale: 'dorian', bpm: 54, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Kristal Mağara',   root: 47, scale: 'mixo',   bpm: 52, prog: [0, 6, 3, 4] },
    { mood: 'lofi',    style: 'lofi',  title: 'Gece Çalışması',   root: 48, scale: 'minor',  bpm: 78, prog: [0, 5, 2, 6], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Kahve Molası',     root: 50, scale: 'dorian', bpm: 84, prog: [0, 3, 6, 3], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Ders Arası',       root: 53, scale: 'major',  bpm: 88, prog: [0, 5, 3, 4], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Son Tekrar',       root: 46, scale: 'minor',  bpm: 72, prog: [0, 3, 5, 4], crackle: true },
    { mood: 'chill',   style: 'arp',   title: 'Odak Akışı',       root: 52, scale: 'major',  bpm: 96, prog: [0, 4, 5, 3] },
    { mood: 'chill',   style: 'arp',   title: 'Sınav Öncesi',     root: 55, scale: 'mixo',   bpm: 100, prog: [0, 3, 4, 0] },
    { mood: 'chill',   style: 'arp',   title: 'Mola Zamanı',      root: 48, scale: 'lydian', bpm: 92, prog: [0, 1, 4, 3] },
    // ---- yeni parçalar ----
    { mood: 'calm', style: 'pad', title: 'Gün Batımı Pianosu', root: 53, scale: 'lydian', bpm: 70, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Çay Saati', root: 48, scale: 'mixo', bpm: 62, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Kitap Kokusu', root: 45, scale: 'mixo', bpm: 61, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Sessiz Sokak', root: 45, scale: 'lydian', bpm: 60, prog: [0, 5, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Pencere Kenarı', root: 55, scale: 'mixo', bpm: 57, prog: [0, 5, 1, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Eski Plak', root: 55, scale: 'lydian', bpm: 61, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Bahçe Sabahı', root: 45, scale: 'major', bpm: 58, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Mum Işığı', root: 55, scale: 'major', bpm: 63, prog: [0, 3, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Kar Yağarken', root: 53, scale: 'major', bpm: 66, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Akşam Çayı', root: 48, scale: 'mixo', bpm: 72, prog: [0, 3, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'ambient', style: 'drone', title: 'Gece Gökyüzü', root: 38, scale: 'dorian', bpm: 44, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Nebula', root: 47, scale: 'mixo', bpm: 50, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Sonsuzluk', root: 40, scale: 'lydian', bpm: 49, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Okyanus Dibi', root: 38, scale: 'phryg', bpm: 44, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Uzay İstasyonu', root: 38, scale: 'phryg', bpm: 50, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Aurora', root: 38, scale: 'dorian', bpm: 45, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Zaman Akışı', root: 38, scale: 'lydian', bpm: 47, prog: [0, 5, 2, 6] },
    { mood: 'ambient', style: 'drone', title: 'Işık Yılı', root: 45, scale: 'mixo', bpm: 55, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Kozmik Rüzgâr', root: 40, scale: 'mixo', bpm: 53, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Derin Mavi', root: 43, scale: 'dorian', bpm: 45, prog: [0, 4, 3, 5] },
    { mood: 'lofi', style: 'lofi', title: 'Sabaha Karşı', root: 46, scale: 'major', bpm: 85, prog: [0, 5, 2, 6], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Tramvay Sesi', root: 46, scale: 'dorian', bpm: 75, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Yağmur ve Kahve', root: 48, scale: 'minor', bpm: 87, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Kütüphane Köşesi', root: 48, scale: 'dorian', bpm: 88, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Gece Otobüsü', root: 46, scale: 'dorian', bpm: 84, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Neon Sokak', root: 46, scale: 'mixo', bpm: 78, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Pazar Tembelliği', root: 46, scale: 'major', bpm: 81, prog: [1, 4, 0, 0], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Rafta Kalan', root: 46, scale: 'dorian', bpm: 84, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Soğuk Çay', root: 53, scale: 'minor', bpm: 78, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Metro Hattı', root: 50, scale: 'major', bpm: 82, prog: [0, 5, 2, 6], wave: 'triangle', crackle: true },
    { mood: 'chill', style: 'arp', title: 'Yeni Sayfa', root: 48, scale: 'dorian', bpm: 92, prog: [0, 4, 5, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Odak Modu', root: 48, scale: 'mixo', bpm: 97, prog: [0, 2, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Güne Başla', root: 52, scale: 'lydian', bpm: 104, prog: [0, 1, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Hafif Rüzgâr', root: 57, scale: 'dorian', bpm: 94, prog: [0, 2, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Mavi Saat', root: 52, scale: 'mixo', bpm: 99, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Parlak Fikir', root: 52, scale: 'mixo', bpm: 95, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Son Düzlük', root: 57, scale: 'dorian', bpm: 92, prog: [0, 5, 3, 4], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Akış Hali', root: 48, scale: 'major', bpm: 93, prog: [0, 4, 5, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Temiz Zihin', root: 55, scale: 'lydian', bpm: 102, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Berrak Gün', root: 55, scale: 'dorian', bpm: 105, prog: [0, 2, 4, 3], wave: 'triangle' }
].map((m, i) => Object.assign(m, { synth: true, key: 'syn' + i, seed: 7001 + i * 131, artist: SYNTH_ARTIST, license: SYNTH_LICENSE }));

// Dersin ruh hali: ana mood + yan moodlar (çeşitlilik için karışık çalınır)
const COURSE_MOOD = {
    'Tarih': ['calm', 'ambient'], 'Edebiyat': ['calm', 'lofi'], 'Felsefe': ['calm', 'ambient'], 'Sanat': ['calm', 'chill'], 'Müzecilik': ['calm', 'ambient'],
    'Astronomi': ['ambient', 'chill'], 'Uzay': ['ambient', 'chill'], 'Fizik': ['ambient', 'chill'], 'Matematik': ['chill', 'ambient'],
    'Coğrafya': ['chill', 'ambient'], 'Teknoloji': ['chill', 'lofi'], 'Mimari': ['calm', 'chill'], 'Müzik': ['calm', 'chill'],
    'Biyoloji': ['lofi', 'chill'], 'Kimya': ['lofi', 'chill'], 'Tıp': ['lofi', 'calm'], 'Psikoloji': ['lofi', 'calm'], 'Vatandaşlık': ['lofi', 'chill'],
    'İngilizce': ['chill', 'lofi']
};

// Son çalınan parçalar: aynı parça (veya son 6 parçadan biri) tekrar gelmesin.
const recentTracks = [];
const RECENT_MAX = 6;
let trackCounter = 0;
function rememberTrack(t) {
    recentTracks.push(t.key);
    while (recentTracks.length > RECENT_MAX) recentTracks.shift();
}
// Her KART için bir kez seçilir ve karta yazılır (note.trackKey). Böylece kart geri gelince aynı parça çalar,
// ama yeni bir karta geçince HER ZAMAN farklı parça seçilir.
function pickTrack(course, seed) {
    const moods = COURSE_MOOD[course] || ['chill', 'lofi'];
    // %70 ana mood, %30 yan mood
    const n = Math.abs(Number(seed) || 0) + (++trackCounter) * 7919;
    let h = Math.imul(n ^ (n >>> 5), 2654435761) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    const mood = ((h & 0xff) / 255 < 0.7) ? moods[0] : (moods[1] || moods[0]);
    let list = MUSIC_LIBRARY.filter(m => m.mood === mood && !recentTracks.includes(m.key));
    if (!list.length) list = MUSIC_LIBRARY.filter(m => !recentTracks.includes(m.key));
    if (!list.length) list = MUSIC_LIBRARY;
    const t = list[(h >>> 8) % list.length];
    rememberTrack(t);
    return t;
}

// ---------- Veri & Durum ----------
const DB_KEY = 'Lessogro_DB_v3', LIKES_KEY = 'Lessogro_Likes_v3', SAVES_KEY = 'Lessogro_Saves_v3';
const USERS_KEY = 'Lessogro_Users_v3', STREAK_KEY = 'Lessogro_Streak_v3', SESSION_KEY = 'lessogroSession';
const QUIZ_KEY = 'Lessogro_Quiz_v3';
const DATA_VERSION = (typeof FACTS_VERSION !== 'undefined' ? FACTS_VERSION : 3);
const MAX_REELS = 12;
const STREAK_GOAL = 5;

let registeredUsers = load(USERS_KEY, []);
let currentUser = StudyStorage.getItem(SESSION_KEY);
// Her hesabın beğeni / kayıt / seri / test verisi KENDİ anahtarında tutulur (anahtar::kullanici)
// Seri/test önbelleği doğrulanmış sabit hesap kimliğinde; sosyal cihaz kayıtları aynı kalır.
const userKey = k => k + '::' + ([STREAK_KEY,QUIZ_KEY].includes(k) && window.StudyAccount?.owner() || currentUser);
const loadUser = (k, fb) => currentUser ? load(userKey(k), fb) : fb;
const saveUser = (k, v) => currentUser ? store(userKey(k), v) : true;
let likedNoteIds = [];
let savedNoteIds = [];
let isLoginMode = false;
let cloudNeedsUsername = false;
let currentCommentNoteId = null;
let currentCategory = window.StudyPreferences?.get().feedCourse || 'all';
let renderedNotes = {};
let uidCounter = 0;
let modalUid = null;
let cardCounter = 0;
let activeUid = null;

// ---------- Veritabanı: sürümleme + kalıcı kimlikler ----------
let defaultComments = new Map();
function buildDatabase() {
    const source = StudyBank.facts;
    const compliments = [
        "Sınavda kesin çıkar, kaydettim.", "Gerçekten harika bir bilgi.", "Bunu bilmiyordum, aydınlandım!",
        "Daha fazla içerik gelsin lütfen.", "Kpss için çok iyi not.", "Efsane bir detaymış.",
        "Hemen favorilere ekledim.", "Bugün de yeni bir şey öğrendik."
    ];
    return source.map((base, i) => ({
        id: base.id,                       // KALICI kimlik: beğeni/kayıt verisi güncellemede kaybolmaz
        contentKey: base.key, topic: base.topic, visual: base.visual, source: base.source || null,
        ...(base.language === 'en' ? { language:base.language, level:base.level, unit:base.unit,
            unitTitle:base.unitTitle, example:base.example, translation:base.translation,
            explanation:base.explanation } : {}),
        bg: base.bg, originalUrl: base.originalUrl || null, videoUrl: base.videoUrl || null,
        course: base.course,
        text: base.text,
        author: base.author,
        img: base.img || null,
        gradient: gradientFor(base.course),
        audioSeed: base.id,
        fakeLikes: ((10000 + i) * 2654435761) % 9500 + 50,   // sabit (her açılışta değişmez)
        comments: (i % 5 === 3) ? [{ user: 'user_' + ((i * 7919) % 9999), text: compliments[i % compliments.length] }] : []
    }));
}

// Hazır ders metinleri, URL'ler ve şemalar JS dosyalarında durur; localStorage'a kopyalanmaz.
// Aynı anahtardaki eski büyük kayıt küçük kayıtla değiştirilir: çift kopya/quota gerektirmez.
function compactDatabase(items) {
    const posts=items.filter(n=>n && n.id>1e11 && !n.cloudBacked);
    const comments={};
    for(const note of items) {
        // Bulut medyasını cihaz kaydında çoğaltma; cihazdaki mevcut yorumları koru.
        if(note.cloudBacked && Array.isArray(note.comments) && note.comments.length) {
            comments[note.id]=note.comments;continue;
        }
        if(!defaultComments.has(note.id) || !Array.isArray(note.comments))continue;
        if(JSON.stringify(note.comments)!==defaultComments.get(note.id))comments[note.id]=note.comments;
    }
    return {format:'user-data-v1',v:DATA_VERSION,posts,comments};
}
function loadDatabase() {
    const raw=load(DB_KEY,null),fresh=buildDatabase();
    defaultComments=new Map(fresh.map(n=>[n.id,JSON.stringify(n.comments)]));
    const old=Array.isArray(raw?.items)?raw.items:Array.isArray(raw)?raw:[];
    const compact=raw?.format==='user-data-v1';
    const posts=(compact && Array.isArray(raw.posts)?raw.posts:old.filter(n=>n && n.id>1e11));
    const comments=compact && raw.comments && typeof raw.comments==='object'?raw.comments:{};
    if(!compact)for(const note of old)if(note && Array.isArray(note.comments))comments[note.id]=note.comments;
    for(const note of fresh)if(Array.isArray(comments[note.id]))note.comments=comments[note.id];
    const merged=fresh.concat(posts);
    if(raw && !compact)store(DB_KEY,compactDatabase(merged));
    return merged;
}
let notesDatabase = loadDatabase();
const saveDB = (notify=true) => {
    const saved=store(DB_KEY,compactDatabase(notesDatabase));
    if(!saved && notify)showToast(StudyStorage.issue==='quota'
        ? 'Tarayıcının site kayıt sınırına ulaşıldı. Bu değişiklik yalnız bu oturumda tutuluyor.'
        : 'Tarayıcı kalıcı kayda izin vermiyor. Bu değişiklik yalnız bu oturumda tutuluyor.');
    return saved;
};

// ---------- Günlük seri (yerel saat dilimine göre) ----------
const dateStr = (d = new Date()) => {
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;   // UTC değil, YEREL gün
};
const newStreak = () => ({ count: 1, lastDate: '', viewed: [], day: dateStr() });
function normStreak(x) {
    const st = (x && typeof x === 'object') ? x : {};
    if (typeof st.count !== 'number') st.count = 1;
    if (typeof st.lastDate !== 'string') st.lastDate = '';
    if (!Array.isArray(st.viewed)) st.viewed = [];
    st.day = st.day || dateStr();
    return st;
}
let streak = newStreak();
const cloudViewRequests = new Map();

function refreshStreakUI() {
    if ($('streak-count')) $('streak-count').textContent = streak.count;
    if ($('stat-streak')) $('stat-streak').innerHTML = Ico.html('flame', 20, 'ico-flame') + '<span>' + streak.count + '</span>';
}

// Sadece GERÇEKTEN görüntülenen kart sayılır (sekme/filtre değişimi saymaz)
function markCardViewed(noteId) {
    if (window.StudyAccount?.isCloud()) {
        if (!StudyAccount.isReady() || document.documentElement.dataset.boot === 'loading') return;
        const note = notesDatabase.find(item => item.id === noteId);
        const cardKey = String(note?.contentKey || noteId);
        const day = StudyAccount.day();
        if(streak.day===day && streak.viewed.includes(cardKey))return;
        const id='view:' + day + ':' + cardKey,owner=StudyAccount.owner(),key=owner+':'+id;
        if(cloudViewRequests.has(key))return;
        let payload={key:cardKey,at:StudyAccount.now()};
        try{const pending=JSON.parse(StudyStorage.getItem('Lessogro_AccountPending_v1::'+owner)||'[]');const old=pending.find(item=>item.id===id && item.kind==='activity');if(old)payload=old.payload;}catch{}
        cloudViewRequests.set(key,true);
        if(cloudViewRequests.size>2048)cloudViewRequests.delete(cloudViewRequests.keys().next().value);
        StudyAccount.operation('activity',id,payload).then(outcome=>{if(!outcome.ok && !outcome.pending)cloudViewRequests.delete(key);}).catch(()=>cloudViewRequests.delete(key));
        return;
    }
    const today = dateStr();
    const yesterday = dateStr(new Date(Date.now() - 86400000));
    if (streak.day !== today) {
        streak.day = today;
        streak.viewed = [];
        if (streak.lastDate && streak.lastDate !== yesterday) streak.count = 0;  // araya gün girdi
    }
    if (streak.viewed.includes(noteId)) return;
    streak.viewed.push(noteId);

    if (streak.viewed.length >= STREAK_GOAL && streak.lastDate !== today) {
        streak.count = (streak.lastDate === yesterday) ? streak.count + 1 : 1;
        streak.lastDate = today;
        showToast(`Günlük serin arttı: ${streak.count} gün!`, 'flame');
    }
    saveUser(STREAK_KEY, streak);
    refreshStreakUI();
}

// ---------- Filtreleme / akış ----------
// Konu geçmişi StudyBank tarafından hesap bazında, yenilemeler arasında tutulur.

const matchesFeedCourse = course => currentCategory === 'all'
    || StudyBank.normalize(course) === StudyBank.normalize(currentCategory);
function getFilteredPool() {
    if (currentCategory === 'all') return notesDatabase;
    // Yalnız gerçek ders etiketi; başlık/metin üzerinden tahmin yapılmaz.
    return notesDatabase.filter(n => matchesFeedCourse(n.course || ''));
}

function nextOrderedNote(pool) {
    return StudyBank.take('feed', pool, 1, currentUser)[0];
}

function getNextNote() {
    cardCounter++;
    if (cardCounter % 6 === 0) {
        const q = nextQuizNote();
        if (q) return q;                       // seçili derse ait test yoksa normal karta devam
    }
    const pool = getFilteredPool();
    if (!pool.length) return { id: -1, isEmpty: true, course: currentCategory, gradient: gradientFor(currentCategory) };
    const note = nextOrderedNote(pool);
    note.gradient = note.gradient || gradientFor(note.course);
    return note;
}

// ---------- Quiz ----------
// Bilgi havuzundaki her konu, hızlı testte aynı kimliği taşır.
const quizPool = StudyBank.facts.filter(StudyBank.valid);
let quizQueue = [];
const newQuizStats = () => ({ correct:0, wrong:0, answered:[] });
let quizStats = newQuizStats();
let lastQuizAns = null, lastQuizCourse = null, quizTruthRun = 0;
function nextQuizNote() {
    const eligible = quizPool.filter(f => matchesFeedCourse(f.course));
    const f = StudyBank.take('feed', eligible, 1, currentUser)[0];
    if (!f) return null;
    let correct = Math.random() < .5;
    if (quizTruthRun >= 3 && correct === lastQuizAns) correct = !correct;
    const at = StudyBank.locate(f.text, f.blank, f.language);
    // Eşdeğer yazımlar ve kabul edilen alternatifler yanlış cümle üretemez.
    const distractors = f.wrong.slice(0,3).filter(answer =>
        StudyAnswers.candidate(answer,f,{allowReview:false}).status !== 'correct');
    if (!distractors.length) correct = true;
    const wrong = distractors[Math.floor(Math.random() * distractors.length)];
    const question = correct ? f.text : f.text.slice(0,at) + wrong + f.text.slice(at + f.blank.length);
    quizTruthRun = correct === lastQuizAns ? quizTruthRun + 1 : 1;
    lastQuizAns = correct; lastQuizCourse = f.course;
    return {
        id:99000 + (++uidCounter), isQuiz:true, contentKey:f.key, visual:f.visual,
        originalUrl:f.originalUrl || null, source:f.source || null,
        course:f.course, question, correct, explanation:f.text,
        gradient:gradientFor(f.course), img:null
    };
}

// ---------- Ses motoru ----------
// Üretken müzik motoru (Web Audio): FM elektrik piyano, detune'lu pad, sentetik reverb (konvolüsyon),
// kaset doygunluğu, gerçekçi lo-fi davul ve motif tabanlı melodi. Her parça 8 ölçülük bir "form" döngüsüdür.
const Synth = (function () {
    let ctx = null, master = null, fxIn = null, revSend = null, noiseBuf = null;
    let timer = null, cur = null, tb = null, step = 0, nextT = 0, rnd = null, motif = null;
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const mulberry = a => () => {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };

    // Tanh tabanlı yumuşak doygunluk (kaset sıcaklığı)
    function satCurve(amount) {
        const n = 1024, c = new Float32Array(n);
        for (let i = 0; i < n; i++) { const x = i * 2 / n - 1; c[i] = Math.tanh(x * amount) / Math.tanh(amount); }
        return c;
    }
    // Üretilmiş oda yankısı: üstel sönümlü, yüksek frekansı zamanla kararan stereo gürültü
    function makeImpulse(seconds, decay) {
        const len = Math.floor(ctx.sampleRate * seconds);
        const buf = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let ch = 0; ch < 2; ch++) {
            const d = buf.getChannelData(ch);
            let lp = 0;
            for (let i = 0; i < len; i++) {
                const t = i / len;
                const env = Math.pow(1 - t, decay);
                const k = 0.15 + 0.8 * (1 - t);            // zamanla kararan ton
                lp += (Math.random() * 2 - 1 - lp) * k;
                d[i] = lp * env;
            }
        }
        return buf;
    }

    function ensure() {
        if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => { }); return true; }
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        try { ctx = new AC(); } catch (e) { return false; }

        master = ctx.createGain(); master.gain.value = 0.72;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -18; comp.knee.value = 24; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.25;
        const sat = ctx.createWaveShaper(); sat.curve = satCurve(1.6); sat.oversample = '2x';
        const tone = ctx.createBiquadFilter(); tone.type = 'highshelf'; tone.frequency.value = 6500; tone.gain.value = -5;   // kaset: tizliği yumuşat
        const lowcut = ctx.createBiquadFilter(); lowcut.type = 'highpass'; lowcut.frequency.value = 28;

        fxIn = ctx.createGain();                                   // kuru sinyal girişi
        revSend = ctx.createGain(); revSend.gain.value = 0.34;    // yankı gönderimi
        const conv = ctx.createConvolver(); conv.buffer = makeImpulse(2.6, 2.4);
        const revRet = ctx.createGain(); revRet.gain.value = 0.9;
        const dly = ctx.createDelay(1.0); dly.delayTime.value = 0.375;
        const dfb = ctx.createGain(); dfb.gain.value = 0.28;
        const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2200;
        const dwet = ctx.createGain(); dwet.gain.value = 0.18;

        fxIn.connect(master);
        fxIn.connect(revSend); revSend.connect(conv); conv.connect(revRet); revRet.connect(master);
        fxIn.connect(dly); dly.connect(dlp); dlp.connect(dfb); dfb.connect(dly); dlp.connect(dwet); dwet.connect(master);
        master.connect(sat); sat.connect(tone); tone.connect(lowcut); lowcut.connect(comp); comp.connect(ctx.destination);

        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        if (ctx.state === 'suspended') ctx.resume().catch(() => { });
        return true;
    }

    // --- enstrümanlar ---
    function env(g, t, a, peak, dur, floor) {
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + a);
        g.gain.exponentialRampToValueAtTime(floor || 0.0001, t + dur);
    }
    // FM elektrik piyano (Rhodes benzeri): taşıyıcı + 14x modülatör çan sesi + hafif tremolo
    function epiano(f, t, dur, vol, bright) {
        const car = ctx.createOscillator(), mod = ctx.createOscillator();
        const mg = ctx.createGain(), g = ctx.createGain(), bell = ctx.createOscillator(), bg = ctx.createGain();
        car.type = 'sine'; car.frequency.value = f;
        mod.type = 'sine'; mod.frequency.value = f * (bright > 0.5 ? 14 : 1);
        const idx = f * (bright > 0.5 ? 0.55 : 1.4);
        mg.gain.setValueAtTime(idx, t); mg.gain.exponentialRampToValueAtTime(Math.max(1, idx * 0.04), t + dur * 0.5);
        mod.connect(mg); mg.connect(car.frequency);
        bell.type = 'sine'; bell.frequency.value = f * 4;     // tını: ince "tine"
        bg.gain.setValueAtTime(vol * 0.18, t); bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        bell.connect(bg); bg.connect(g);
        env(g, t, 0.006, vol, dur);
        car.connect(g); g.connect(tb);
        car.start(t); mod.start(t); bell.start(t);
        car.stop(t + dur + 0.05); mod.stop(t + dur + 0.05); bell.stop(t + 0.4);
    }
    // Yumuşak "koro" pad: 3 detune'lu testere → LFO'lu alçak geçiren filtre
    function lushPad(f, t, dur, vol, cutoff) {
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.6;
        lp.frequency.setValueAtTime(cutoff * 0.5, t);
        lp.frequency.linearRampToValueAtTime(cutoff, t + dur * 0.5);
        lp.frequency.linearRampToValueAtTime(cutoff * 0.6, t + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + Math.min(2.2, dur * 0.45));
        g.gain.linearRampToValueAtTime(0.0001, t + dur);
        lp.connect(g); g.connect(tb);
        [-9, 0, 9].forEach((dt, i) => {
            const o = ctx.createOscillator();
            o.type = i === 1 ? 'triangle' : 'sawtooth'; o.frequency.value = f; o.detune.value = dt;
            o.connect(lp); o.start(t); o.stop(t + dur + 0.05);
        });
    }
    // Yuvarlak bas (sinüs + hafif ikinci harmonik)
    function bass(f, t, dur, vol) {
        const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = 'sine'; o.frequency.value = f; o2.type = 'triangle'; o2.frequency.value = f * 2;
        lp.type = 'lowpass'; lp.frequency.value = 420;
        env(g, t, 0.012, vol, dur);
        o.connect(g); o2.connect(lp); lp.connect(g); g.connect(tb);
        o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
    }
    // Yumuşak çalgı (flüt/celesta benzeri) melodi sesi
    function lead(f, t, dur, vol, type) {
        const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = type || 'triangle'; o.frequency.value = f;
        const vib = ctx.createOscillator(), vg = ctx.createGain();
        vib.frequency.value = 5.2; vg.gain.value = f * 0.004; vib.connect(vg); vg.connect(o.frequency);
        lp.type = 'lowpass'; lp.frequency.value = 3200;
        env(g, t, 0.03, vol, dur);
        o.connect(lp); lp.connect(g); g.connect(tb);
        o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
    }
    function kick(t, vol) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
        o.connect(g); g.connect(tb); o.start(t); o.stop(t + 0.4);
    }
    function snare(t, vol) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.8;
        const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        src.connect(bp); bp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.2); src.stop(t + 0.22);
        const o = ctx.createOscillator(), og = ctx.createGain();       // gövde
        o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.08);
        og.gain.setValueAtTime(vol * 0.5, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
        o.connect(og); og.connect(tb); o.start(t); o.stop(t + 0.14);
    }
    function hat(t, vol, open) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7200;
        const g = ctx.createGain(); const d = open ? 0.22 : 0.045;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        src.connect(hp); hp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.5); src.stop(t + d + 0.02);
    }
    // Kaset/vinil çıtırtısı (çok kısık, sürekli değil → doğal his)
    function crackle(t) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3500;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.012 + rnd() * 0.012, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
        src.connect(hp); hp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.8); src.stop(t + 0.02);
    }

    // --- müzik teorisi ---
    function noteOf(tr, deg) {
        const sc = SCALES[tr.scale], n = sc.length;
        return tr.root + sc[((deg % n) + n) % n] + 12 * Math.floor(deg / n);
    }
    // Çekici (tekrar eden) melodi motifi: parça başına bir kez üretilir, 4 ölçüde varyasyonla döner
    function makeMotif() {
        const len = 8, m = [];
        let d = [0, 2, 4, 1][Math.floor(rnd() * 4)];
        for (let i = 0; i < len; i++) {
            if (rnd() < 0.45) { m.push(null); continue; }       // nefes payı
            d += [-2, -1, -1, 0, 1, 1, 2][Math.floor(rnd() * 7)];
            d = Math.max(-2, Math.min(7, d));
            m.push(d);
        }
        return m;
    }

    const STEPS_PER_BAR = 16;                                   // 16'lık nota ızgarası (daha doğal ritim)
    function playStep(tr, s, t) {
        const sd = 60 / tr.bpm / 4;                              // 16'lık nota süresi
        const barDur = sd * STEPS_PER_BAR;
        const bar = Math.floor(s / STEPS_PER_BAR), bs = s % STEPS_PER_BAR;
        const ci = bar % tr.prog.length, deg = tr.prog[ci];
        const section = Math.floor(bar / tr.prog.length) % 2;    // 0: ana bölüm, 1: açılım (daha dolgun)
        const chord = [0, 2, 4, 6].map(k => noteOf(tr, deg + k));
        const r = rnd();

        // Kaset çıtırtısı + rastgele hafif zamanlama sapması (insan hissi)
        if (tr.crackle && r < 0.07) crackle(t + rnd() * sd);
        const human = (rnd() - 0.5) * sd * 0.18;

        if (tr.style === 'pad') {
            if (bs === 0) {
                chord.slice(0, 4).forEach((m, i) => lushPad(hz(m), t + i * 0.04, barDur * 1.15, 0.05, 1500));
                bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.95, 0.20);
            }
            // sakin piyano arpeji
            const pat = [0, 2, 1, 3, 2, 1, 3, 2];
            if (bs % 2 === 0 && (bs % 4 === 0 || r < 0.55)) {
                epiano(hz(chord[pat[(bs / 2) % 8]] + 12), t + human, sd * 6, 0.075, 0);
            }
            if (section === 1 && bs % 8 === 4 && motif[(bs >> 1) % 8] != null) lead(hz(noteOf(tr, deg + motif[(bs >> 1) % 8] + 7)), t, sd * 5, 0.045, 'sine');
        } else if (tr.style === 'drone') {
            if (bs === 0) {
                [noteOf(tr, deg), noteOf(tr, deg + 4), noteOf(tr, deg + 7)].forEach((m, i) => lushPad(hz(m - (i === 0 ? 12 : 0)), t + i * 0.1, barDur * 1.5, 0.045, 900 + i * 400));
                lushPad(hz(noteOf(tr, deg + 2) + 12), t + 0.3, barDur * 1.5, 0.018, 2200);
            }
            // seyrek, uzun yankılı "çan" notaları
            if (bs % 4 === 2 && r < 0.3) epiano(hz(noteOf(tr, deg + [0, 2, 4, 6, 7, 9][Math.floor(rnd() * 6)] + 14)), t, 3.4, 0.06, 1);
            if (bs === 8 && section === 1) bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.5, 0.12);
        } else if (tr.style === 'lofi') {
            const sw = (bs % 2 === 1) ? sd * 0.28 : 0;           // swing
            const tt = t + sw + human;
            // akor vuruşları: sinkoplu "Rhodes" komp
            if (bs === 0 || bs === 6 || (bs === 10 && r < 0.7) || (bs === 14 && r < 0.25)) {
                chord.forEach((m, i) => epiano(hz(m), tt + i * 0.014, sd * (bs === 0 ? 7 : 3.4), 0.062, 0));
            }
            // bas hattı
            if (bs === 0 || bs === 10 || (bs === 7 && r < 0.4)) bass(hz(noteOf(tr, deg) - 12 + (bs === 7 ? 7 : 0)), tt, sd * 4, 0.24);
            // davul: kick - snare - hat
            if (bs === 0 || bs === 10 || (bs === 7 && r < 0.3) || (bs === 14 && r < 0.2)) kick(tt, 0.3);
            if (bs === 4 || bs === 12) snare(tt, 0.15);
            if (bs % 2 === 0) hat(tt, bs % 4 === 0 ? 0.05 : 0.028, false);
            if (bs === 14 && r < 0.4) hat(tt, 0.04, true);
            // melodi motifi (2. bölümde)
            const mv = motif[(bs >> 1) % 8];
            if (bs % 2 === 0 && mv != null && (section === 1 || bar % 4 >= 2)) lead(hz(noteOf(tr, deg + mv + 7)), tt, sd * 3.2, 0.05, 'triangle');
        } else {   // arp — canlı, parlak
            const pat = [0, 1, 2, 3, 2, 1, 2, 3];
            const m = chord[pat[(bs >> 1) % 8]] + ((bs >> 1) % 8 === 4 ? 12 : 0);
            if (bs % 2 === 0) epiano(hz(m + 12), t + human, sd * 4, 0.07, 1);
            if (bs === 0) { bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.45, 0.22); lushPad(hz(chord[1]), t, barDur * 1.1, 0.03, 1800); }
            if (bs === 8) bass(hz(noteOf(tr, deg + 4) - 12), t, barDur * 0.4, 0.16);
            if (bs % 8 === 0) kick(t, 0.2);
            if (bs % 4 === 2) hat(t, 0.026, false);
            if (bs === 12 && section === 1) snare(t, 0.12);
            const mv = motif[(bs >> 1) % 8];
            if (bs % 2 === 0 && mv != null && section === 1) lead(hz(noteOf(tr, deg + mv + 14)), t, sd * 3, 0.04, 'sine');
        }
    }

    function schedule() {
        if (!cur || !ctx) return;
        if (nextT < ctx.currentTime - 0.3) nextT = ctx.currentTime + 0.05;
        while (nextT < ctx.currentTime + 0.4) {
            playStep(cur, step, nextT);
            nextT += 60 / cur.bpm / 4;
            step++;
        }
    }

    function killBus(bus, fade) {
        if (!bus) return;
        const f = fade || 0.35;
        try { bus.gain.cancelScheduledValues(ctx.currentTime); bus.gain.setValueAtTime(bus.gain.value, ctx.currentTime); bus.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + f); } catch (e) { }
        setTimeout(() => { try { bus.disconnect(); } catch (e) { } }, f * 1000 + 900);
    }

    return {
        // Yeni parça: eskisi yumuşakça kaybolur (crossfade), yenisi hemen girer → her kartta müzik yenilenir.
        play(track) {
            if (!ensure()) return false;
            if (timer) { clearInterval(timer); timer = null; }
            if (tb) killBus(tb, 0.45);
            cur = track; step = 0;
            rnd = mulberry((track.seed || 1) + (track.variant || 0));
            motif = makeMotif();
            tb = ctx.createGain(); tb.gain.setValueAtTime(0.0001, ctx.currentTime);
            tb.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.9);
            tb.connect(fxIn);
            nextT = ctx.currentTime + 0.08;
            schedule();
            timer = setInterval(schedule, 40);
            return true;
        },
        stop() {
            if (timer) { clearInterval(timer); timer = null; }
            if (tb && ctx) killBus(tb, 0.25);
            tb = null; cur = null;
        },
        playing() { return !!timer; },
        _tick() { schedule(); }      // test/ön-izleme için
    };
})();

const player = new Audio();      // sadece kullanıcının yüklediği kendi ses dosyaları için
player.loop = true;
player.volume = 0.5;
player.preload = 'none';
let isMuted = !(window.StudyPreferences?.get().effects ?? false);
let currentAudioKey = '';
// Efekt tercihi yalnız ses efektlerine aittir; animasyonlar ve müzik ayrı çalışır.
window.addEventListener('lessogro:preferences-changed', event => {
    const effects = event.detail?.effects;
    if (typeof effects !== 'boolean' || isMuted === !effects) return;
    isMuted = !effects;
    window.dispatchEvent(new Event('lessogro:effects-changed'));
});

const audioIsPlaying = () => Synth.playing() || !player.paused;
function pauseAudio() { player.pause(); Synth.stop(); }
const legacyMusicEnabled = () => load('Lessogro_AudioPrefs_v1', { music:true }).music !== false;
function mainFlowAudioAllowed() {
    return document.documentElement.dataset.boot !== 'loading' && document.documentElement.dataset.accountPending !== 'true'
        && !!$('reels-page')?.classList.contains('active') && !$('single-note-modal')?.classList.contains('active')
        && !window.LessogroPasswordReset?.isOpen() && !window.SupabaseLeague?.passwordRecoveryState?.()?.pending
        && (!$('setup-page') || $('setup-page').style.display === 'none');
}
function startAudio(track) {
    if (!mainFlowAudioAllowed() || !legacyMusicEnabled()) { pauseAudio(); return; }
    // v24: müzik tercihi efektlerden bağımsızdır; iki müzik motoru üst üste çalmaz.
    if (window.LessogroAudio?.managesMusic) { pauseAudio(); return; }
    if (track.synth) {
        player.pause();
        Synth.play(track);
    } else {
        Synth.stop();
        if (player.dataset.k !== track.key) { player.src = track.url; player.dataset.k = track.key; player.load(); }
        player.play().catch(() => { });
    }
}
function setAudio(track) {
    if (!track) return;
    if (track.key !== currentAudioKey) {
        currentAudioKey = track.key;
        startAudio(track);
    } else if (!audioIsPlaying()) {
        startAudio(track);
    }
}
// Kullanıcının kendi dosyası çalmazsa kartın ders parçasına dön (hata olursa hepsi aynı parçaya düşmez)
player.addEventListener('error', () => {
    if (!mainFlowAudioAllowed()) { pauseAudio(); return; }
    if (!player.dataset.k) return;
    const n = activeUid ? renderedNotes[activeUid] : null;
    if (n && !n.isQuiz) { n.customAudio = null; const t = currentTrack(n); player.dataset.k = ''; currentAudioKey = t.key; startAudio(t); }
    if (legacyMusicEnabled()) showToast('Ses dosyası çalınamadı, ders müziği açıldı.');
});

function currentTrack(note) {
    if (!note || note.isQuiz || note.isEmpty) return null;
    if (note.customAudio) return { key: 'custom:' + note.id, title: 'Kendi parçan', artist: 'Yüklenen dosya', license: 'Sana ait', url: note.customAudio };
    if (typeof note.musicIndex === 'number' && MUSIC_LIBRARY[note.musicIndex]) return MUSIC_LIBRARY[note.musicIndex];
    // Her kartın parçası ilk görüntülenişte seçilir ve o kartta saklanır (geri dönünce aynı parça);
    // yeni karta geçince daima farklı bir parça seçilir.
    if (!note._track || !MUSIC_LIBRARY.find(m => m.key === note._track.key)) note._track = pickTrack(note.course, note.audioSeed);
    return note._track;
}

function playActive() {
    if (!mainFlowAudioAllowed()) { pauseAudio(); return; }
    const note = activeUid ? renderedNotes[activeUid] : null;
    if (!note || note.isQuiz) return;
    const el = reelsContainer.querySelector('[data-id="' + activeUid + '"]');
    if (el && el.classList.contains('paused')) return;      // kullanıcı duraklattıysa çalma
    const t = currentTrack(note);
    if (t) setAudio(t);
}

function toggleMute() {
    // Eski çağıranlar korunur; efekt tercihi yalnız ayarlardan gösterilir.
    if (window.StudyPreferences) return window.StudyPreferences.setEffects(isMuted);
    isMuted = !isMuted;
    window.dispatchEvent(new Event('lessogro:effects-changed'));
}

// Ana akıştaki kartın orijinal fact kimliği ve ziyaret varyasyonu birlikte seslenir.
const soundFactsByKey = new Map(StudyBank.facts.map(fact => [fact.key, fact]));
let lastSelectedReelUid = null;
function stopFlowAudio() {
    window.LessogroAudio?.setFlowActive(false);
    pauseAudio(); currentAudioKey = ''; lastSelectedReelUid = null;
}
function selectNoteAudio(note, element, restart = false) {
    if (!mainFlowAudioAllowed()) { stopFlowAudio(); return; }
    if (!window.LessogroAudio) return;
    const fact = note?.isEmpty ? null : soundFactsByKey.get(note?.contentKey) || note;
    window.LessogroAudio.setFact(fact, { restart });
    window.LessogroAudio.setMediaPaused(!!element?.classList.contains('paused'));
    window.LessogroAudio.setFlowActive(true);
}
function selectVisibleReel() {
    if (!mainFlowAudioAllowed()) { stopFlowAudio(); return; }
    if (document.hidden) return;
    const bounds = reelsContainer.getBoundingClientRect();
    const top = Math.max(0, bounds.top), bottom = Math.min(window.innerHeight, bounds.bottom);
    if (bottom <= top) { stopFlowAudio(); return; }
    let winner = null, largest = 0, nearest = Infinity;
    const centre = (top + bottom) / 2;
    for (const element of reelsContainer.children) {
        const rect = element.getBoundingClientRect();
        const pixels = Math.max(0, Math.min(bottom, rect.bottom) - Math.max(top, rect.top));
        const distance = Math.abs((rect.top + rect.bottom) / 2 - centre);
        if (!pixels) element.classList.remove('paused');
        const tied = Math.abs(pixels - largest) < .5;
        if (pixels > largest + .5 || (pixels > 0 && tied && (distance < nearest - .5 || element.dataset.id === activeUid))) {
            winner = element; largest = pixels; nearest = distance;
        }
    }
    if (!winner) { stopFlowAudio(); return; }
    for (const element of reelsContainer.children) element.classList.toggle('active-reel', element === winner);
    const uid = winner.dataset.id, changed = uid !== lastSelectedReelUid;
    lastSelectedReelUid = uid;
    activeUid = uid;
    const note = renderedNotes[uid]; if (!note) { stopFlowAudio(); return; }
    selectNoteAudio(note, winner, changed); // Aynı kartın IO tekrarları yeni parça başlatmaz.
    if (!note.isQuiz && !note.isEmpty) markCardViewed(note.id);
    if (changed) {
        if (note.isQuiz || note.isEmpty) { pauseAudio(); currentAudioKey = ''; } else playActive();
        ensureUpcomingReels(winner);
        preloadNextImage(winner);
    }
}
function syncVisibleAudio() {
    if (mainFlowAudioAllowed()) selectVisibleReel();
    else stopFlowAudio();
}
// IO çıktısı sırasına göre birden fazla kart seçmek yerine tek görünür kazanan kullanılır.
const reelObserver = new IntersectionObserver(() => selectVisibleReel(), { threshold:[0, .25, .5, .6, .75, 1] });

// ---------- Reels ----------
const reelsContainer = $('reels-container');
reelsContainer.style.overflowAnchor = 'none';
let removedFeedReels = 0; // Sanal pencere daraltmaları yukarı kaydırma sayılmaz.

const svgHeart = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? '#E1306C' : 'none'}" stroke="${filled ? '#E1306C' : 'white'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
const svgBookmark = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? 'white' : 'none'}" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`;
const svgComment = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`;
const svgShare = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`;

function preloadNextImage(el) {
    if(!el || document.hidden || navigator.connection?.saveData)return;
    if(window.StudyMedia?.prefetchNext) { window.StudyMedia.prefetchNext(el); return; }
    // Gelecek beş kartın hem kaynak adresi hem gerçek resmi önceden hazırlanır.
    let next=el.nextElementSibling;
    for(let count=0;next && count<5;count++,next=next.nextElementSibling)StudyPhotos.warm(next);
}

function createReelElement(note, targetContainer = reelsContainer, isModal = false) {
    if (!note) return;
    const uid = (isModal ? 'modal_' : 'id_') + (++uidCounter);
    renderedNotes[uid] = note;
    if (isModal) modalUid = uid;

    const reel = document.createElement('div');
    reel.className = 'reel-item' + (note.isQuiz ? ' quiz-reel' : '') + (note.isEmpty ? ' empty-reel' : '');
    reel.dataset.id = uid;
    reel.dataset.dbId = note.id;
    reel.style.background = note.gradient || gradientFor(note.course);
    if (isModal) reel.classList.add('active-reel');

    // --- BOŞ DERS KARTI (filtrede içerik yoksa: alakasız içerik göstermek yerine bilgilendir) ---
    if (note.isEmpty) {
        reel.innerHTML = `
            <div class="reel-overlay"></div>
            <div class="quiz-card">
                <span class="quiz-badge">${esc(note.course)}</span>
                <div class="quiz-question">Bu derste henüz içerik yok.</div>
                <p class="empty-note">Seçtiğin dersle ilişkili içerik bulunamadı. Başka bir ders veya Tümü seçeneğini seçebilirsin.</p>
                <button type="button" class="feed-empty-change">Ders Seçimini Değiştir</button>
            </div>`;
        reel.querySelector('.feed-empty-change').onclick = () => window.StudyCourseSearch?.open();
        targetContainer.appendChild(reel);
        if (!isModal) reelObserver.observe(reel);
        return;
    }

    // --- QUIZ KARTI ---
    if (note.isQuiz) {
        reel.innerHTML = `
            <img class="bg-media" alt="" loading="lazy" decoding="async" hidden>
            <div class="reel-overlay"></div>
            <div class="quiz-card">
                <span class="quiz-badge">${Ico.html('bolt', 13, 'ico-inline')} Hızlı Test · ${esc(note.course)}</span>
                <div class="quiz-question">${esc(note.question)}</div>
                <div class="quiz-options">
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', true)">${Ico.html('checkc', 20)} Doğru</button>
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', false)">${Ico.html('xc', 20)} Yanlış</button>
                </div>
                <div class="quiz-feedback" id="feedback_${uid}" style="display:none;"></div>
                <div class="photo-credit quiz-photo-credit"></div>
            </div>`;
        attachImageFallback(reel.querySelector('.bg-media'), note);
        targetContainer.appendChild(reel);
        if (!isModal) reelObserver.observe(reel);
        return;
    }

    // --- NORMAL BİLGİ KARTI ---
    const isLiked = likedNoteIds.includes(note.id);
    const isSaved = savedNoteIds.includes(note.id);
    const commentCount = note.comments ? note.comments.length : 0;
    const likeFn = isModal ? 'toggleModalLike' : 'toggleLike';
    const saveFn = isModal ? 'toggleModalSave' : 'toggleSave';
    const track = currentTrack(note);
    const isFirst = targetContainer === reelsContainer && targetContainer.children.length < 2;

    // Dokunma: tek dokunuş = duraklat/devam et, çift dokunuş = beğen (Instagram gibi)
    let lastTap = 0, tapTimer = null, downX = 0, downY = 0;
    reel.addEventListener('pointerdown', e => { downX = e.clientX; downY = e.clientY; });
    reel.addEventListener('pointerup', e => {
        if (e.target.closest('.actions, button, a, .media-attribution')) return;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 12) return;   // sürükleme dokunuş sayılmaz
        const now = Date.now();
        if (now - lastTap < 300) {
            clearTimeout(tapTimer); tapTimer = null; lastTap = 0;
            if (!likedNoteIds.includes(note.id)) (isModal ? toggleModalLike : toggleLike)(null, uid);
            showBigHeart(reel);
        } else {
            lastTap = now;
            clearTimeout(tapTimer);
            tapTimer = setTimeout(() => { tapTimer = null; lastTap = 0; togglePlayback(reel, uid, isModal); }, 280);
        }
    });

    reel.innerHTML = `
        <img class="bg-media" alt="" ${isFirst || isModal ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" hidden>
        <div class="reel-overlay"></div>
        <div class="content-area">
            <div class="course-tag">${esc(note.course)}</div>
            <div class="note-content">${esc(note.text)}</div>
            <div class="music-info">${window.LessogroAudio?.managesMusic ? `${Ico.html('music', 13, 'ico-inline')} Lessogro Stüdyo – Piyano &amp; Yaylılar <span class="lic">ÖZGÜN</span>` : track ? `${Ico.html('music', 13, 'ico-inline')} ${esc(track.artist)} – ${esc(track.title)} <span class="lic">${esc(track.license)}</span>` : 'Orijinal İçerik'} · @${esc(note.author || 'lessogro')}</div>
            <div class="img-credit"><span class="photo-credit"></span>${note.source ? ` · <a href="${esc(note.source)}" target="_blank" rel="noopener noreferrer">Bilginin kaynağı</a>` : ''}</div>
        </div>
        <svg class="big-heart-animation" viewBox="0 0 24 24" width="100" height="100"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        <div class="play-indicator" aria-hidden="true">
            <svg class="ico-play" viewBox="0 0 24 24" width="40" height="40" fill="white"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14z"></path></svg>
            <svg class="ico-pause" viewBox="0 0 24 24" width="40" height="40" fill="white"><rect x="6" y="4" width="4.5" height="16" rx="1.2"></rect><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"></rect></svg>
        </div>
        <div class="actions">
            <div class="action-group">
                <button class="action-btn like-btn" aria-label="Beğen" onclick="${likeFn}(this, '${uid}')">${svgHeart(isLiked)}</button>
                <span class="action-label like-count-label">${(note.fakeLikes || 0) + (isLiked ? 1 : 0)}</span>
            </div>
            <div class="action-group">
                <button class="action-btn" aria-label="Yorumlar" onclick="openComments(${note.id})">${svgComment}</button>
                <span class="action-label comment-count-label">${commentCount}</span>
            </div>
            <div class="action-group">
                <button class="action-btn save-btn" aria-label="Kaydet" onclick="${saveFn}(this, '${uid}')">${svgBookmark(isSaved)}</button>
                <span class="action-label">Kaydet</span>
            </div>
            <div class="action-group">
                <button class="action-btn" aria-label="Paylaş" onclick="shareNote(${note.id})">${svgShare}</button>
                <span class="action-label">Paylaş</span>
            </div>
        </div>`;

    const imgEl = reel.querySelector('.bg-media');
    if (imgEl) attachImageFallback(imgEl, note);

    targetContainer.appendChild(reel);
    if (!isModal) reelObserver.observe(reel);
}

// Videoya dokununca duraklat / devam et (müzik + hareket animasyonu)
function togglePlayback(reel, uid, isModal) {
    const ind = reel.querySelector('.play-indicator');
    if (!ind) return;
    const pausing = !reel.classList.contains('paused');
    reel.classList.toggle('paused', pausing);
    if (!isModal && mainFlowAudioAllowed() && uid === activeUid) window.LessogroAudio?.setMediaPaused(pausing);
    ind.classList.remove('flash');
    if (!pausing) {                              // devam: kısa süre "duraklat" simgesi parlar
        void ind.offsetWidth;
        ind.classList.add('flash');
        setTimeout(() => ind.classList.remove('flash'), 650);
    }
    if (!isModal && uid === activeUid) {
        if (pausing) pauseAudio(); else playActive();
    }
}

let quizCombo = 0;
function quizFx(reel, ok) {
    if (!reel) return;
    const fx = document.createElement('div');
    fx.className = 'quiz-fx ' + (ok ? 'fx-ok' : 'fx-bad');
    reel.appendChild(fx);
    setTimeout(() => fx.remove(), 1100);
    reel.classList.remove('quiz-shake-ok', 'quiz-shake-bad');
    void reel.offsetWidth;
    reel.classList.add(ok ? 'quiz-shake-ok' : 'quiz-shake-bad');
    setTimeout(() => reel.classList.remove('quiz-shake-ok', 'quiz-shake-bad'), 600);
    if (ok) {                                   // konfeti
        const colors = ['#34d399', '#fbbf24', '#60a5fa', '#f472b6', '#a78bfa'];
        for (let i = 0; i < 18; i++) {
            const c = document.createElement('i');
            c.className = 'confetti';
            c.style.background = colors[i % colors.length];
            c.style.left = (50 + (Math.random() - 0.5) * 20) + '%';
            c.style.setProperty('--dx', ((Math.random() - 0.5) * 260) + 'px');
            c.style.setProperty('--dy', (-80 - Math.random() * 200) + 'px');
            c.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
            fx.appendChild(c);
        }
    }
    try { if (navigator.vibrate) navigator.vibrate(ok ? [30, 40, 30] : 120); } catch (e) { }
}

const quickScoreViews = new Map();
function renderQuickScore(result) {
    quickScoreViews.forEach((view,id)=>{if(!view.line.isConnected)quickScoreViews.delete(id);});
    const view=quickScoreViews.get(result?.clientId);
    if(!view || (result.testId && result.testId!==view.testId) || view.username!==backendLeague.getUsername())return;
    const owner=SupabaseLeague.identity()?.ownerId;
    if(result.ownerId && ((owner && owner!==result.ownerId) || (view.ownerId && view.ownerId!==result.ownerId)))return;
    if(result.saved && !result.legacy)view.line.textContent='Lig katkısı: +' + (Number(result.delta ?? result.points) || 0)
        + ' · Bu sorunun en iyi puanı: ' + Number(result.bestPoints) + '/10';
    else if(result.saved)view.line.textContent='Bu gönderim önceden kaydedilmiş; tekrar puan eklenmedi.';
    else view.line.textContent='Lig katkısı bekliyor; aynı sorudan yalnız en iyi puanındaki artış eklenir.';
}
window.addEventListener('lessogro:score-saved',event=>renderQuickScore(event.detail));
function answerQuiz(btn, uid, userChoice) {
    if(StudyAccount.isCloud() && !StudyAccount.isReady())return showToast('Hesap verileri eşitleniyor. Ücretsiz alıştırma kullanabilirsin.');
    const note = renderedNotes[uid];
    if (!note || note.answered) return;
    note.answered = true;

    const card = btn.closest('.quiz-card');
    const reel = btn.closest('.reel-item');
    StudyPhotos.reveal(reel.querySelector('.bg-media'));
    const buttons = card.querySelectorAll('.quiz-opt-btn');
    const feedback = card.querySelector('#feedback_' + uid);
    buttons.forEach(b => { b.style.pointerEvents = 'none'; b.disabled = true; });

    const isCorrect = (userChoice === note.correct);
    if (isCorrect) {
        quizCombo++;
        btn.classList.add('correct');
        feedback.className = 'quiz-feedback success';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('checkc', 18)} Tebrikler, doğru!${quizCombo >= 3 ? ' <span class="fb-combo">' + Ico.html('flame', 15) + quizCombo + ' seri</span>' : ''}</b><br>${esc(note.explanation)}`;
        quizStats.correct++;
    } else {
        quizCombo = 0;
        btn.classList.add('wrong');
        // Doğru şıkkı da göster
        buttons.forEach(b => { if (b !== btn) b.classList.add('correct-hint'); });
        feedback.className = 'quiz-feedback error';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('xc', 18)} Maalesef yanlış!</b><br>${esc(note.explanation)}`;
        quizStats.wrong++;
    }
    quizFx(reel, isCorrect);
    if (typeof note.quizIndex === 'number' && !quizStats.answered.includes(note.quizIndex)) {
        quizStats.answered.push(note.quizIndex);
    }
    if (window.StudyAccount?.isCloud()) {
        const quizId = note.scoreClientId || (note.scoreClientId = crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2));
        StudyAccount.operation('quick_history','quick:' + quizId,{clientId:quizId,key:note.contentKey,correct:isCorrect,answer:String(userChoice),testId:StudyTestScores.forQuick(note.contentKey)}).catch(() => {});
    } else saveUser(QUIZ_KEY, quizStats);    // Yerel misafir; bulut hesabında kalıcı sonuç işlemi.
    feedback.style.display = 'block';
    updateQuizStatUI();
    // Aynı bilgi kartı yeniden oluşturulsa da test kimliği değişmez. Ham +10
    // formülü korunur; yalnız önceki en iyi puanı aşan katkıyı sunucu ekler.
    if(isCorrect) {
        const username=backendLeague.getUsername(), testId=StudyTestScores.forQuick(note.contentKey);
        const clientId=note.scoreClientId || (note.scoreClientId=crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2));
        const scoreLine=document.createElement('small'); scoreLine.style.display='block';
        scoreLine.textContent='Lig katkısı: sunucu onayı bekleniyor.'; feedback.append(scoreLine);
        quickScoreViews.set(clientId,{line:scoreLine,username,testId,ownerId:SupabaseLeague.identity()?.ownerId || null});
        backendLeague.saveScore(10,{username,clientId,testId}).then(renderQuickScore)
            .catch(()=>{if(scoreLine.isConnected)scoreLine.textContent='Lig katkısı bağlantı gelince hesaplanacak.';});
    }
}

async function shareNote(id) {
    const note = notesDatabase.find(n => n.id === id);
    if (!note) return;
    const text = `Bunu biliyor muydun?\n\n"${note.text}"\n\nLessogro ile keşfet:`;
    const url = (location.protocol.startsWith('http')) ? location.origin + location.pathname : '';
    const full = url ? `${text} ${url}` : text;

    if (navigator.share) {
        try { await navigator.share({ title: 'Lessogro - ' + note.course, text, url }); return; }
        catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(full);
        else throw new Error('no clipboard');
        showToast('Özet ve bağlantı panoya kopyalandı!', 'share');
    } catch (e) {
        // pano izni olmayan ortamlarda da çalışan yedek yol
        const ta = document.createElement('textarea');
        ta.value = full; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { }
        ta.remove();
        showToast(ok ? 'Özet panoya kopyalandı!' : 'Paylaşım bu tarayıcıda desteklenmiyor.', ok ? 'share' : 'info');
    }
}

// Bellek penceresi
function ensureUpcomingReels(element) {
    if (!element || element.parentNode !== reelsContainer || renderedNotes[element.dataset.id]?.isEmpty) return;
    let upcoming = 0;
    for (let next = element.nextElementSibling; next; next = next.nextElementSibling) upcoming++;
    while (upcoming < 5) { addNextReel(); upcoming++; }
}
function addNextReel() {
    createReelElement(getNextNote());
    while (reelsContainer.children.length > MAX_REELS) {
        const first = reelsContainer.firstElementChild;
        const h = first.offsetHeight;
        reelObserver.unobserve(first);
        delete renderedNotes[first.dataset.id];
        first.remove();
        removedFeedReels++;
        reelsContainer.style.scrollBehavior = 'auto';
        reelsContainer.scrollTop -= h;
        reelsContainer.style.scrollBehavior = '';
    }
}

function loadInitialReels(reshuffle = false) {
    stopFlowAudio();
    Array.from(reelsContainer.children).forEach(el => reelObserver.unobserve(el));
    Object.keys(renderedNotes).forEach(k => { if (k.startsWith('id_')) delete renderedNotes[k]; });
    reelsContainer.innerHTML = '';
    reelsContainer.style.scrollBehavior = 'auto';
    reelsContainer.scrollTop = 0;
    reelsContainer.style.scrollBehavior = '';
    removedFeedReels = 0;
    window.dispatchEvent(new Event('lessogro:feed-reset'));
    cardCounter = 0;
    quizQueue = []; lastQuizAns = null; lastQuizCourse = null; quizTruthRun = 0;
    activeUid = null;
    const initialCount = getFilteredPool().length ? 6 : 1;
    for (let i = 0; i < initialCount; i++) createReelElement(getNextNote());
    if (reelsContainer.firstElementChild) activeUid = reelsContainer.firstElementChild.dataset.id;
    playActive();
    selectVisibleReel();
}

let scrollTicking = false;
reelsContainer.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        scrollTicking = false;
        selectVisibleReel();
    });
});

// Klavye ile gezinme (masaüstü)
document.addEventListener('keydown', e => {
    if (!document.getElementById('reels-page').classList.contains('active')) return;
    if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const h = reelsContainer.clientHeight;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { reelsContainer.scrollBy({ top: h, behavior: 'smooth' }); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { reelsContainer.scrollBy({ top: -h, behavior: 'smooth' }); e.preventDefault(); }
});

// ---------- Sekmeler ----------
function switchTab(tabName) {
    if (tabName !== 'reels') stopFlowAudio(); // Sayfa değişiminin aynı çağrısında sesi/yankıyı kes.
    const targetPage = $(tabName + '-page');
    $('top-controls').style.display = (tabName === 'reels') ? 'flex' : 'none';
    $('install-banner').classList.toggle('off-page',tabName !== 'reels');
    document.querySelectorAll('.nav-btn').forEach(btn => { btn.classList.remove('active'); btn.removeAttribute('aria-current'); });
    $('nav-' + tabName).classList.add('active');
    $('nav-' + tabName).setAttribute('aria-current', 'page');

    if (tabName !== 'reels') pauseAudio();

    // DÜZELTME: zaten reels'teyse akışı baştan yükleme
    if (tabName === 'reels' && targetPage.classList.contains('active')) { syncVisibleAudio(); return; }

    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    targetPage.classList.add('active');
    window.dispatchEvent(new CustomEvent('lessogro:page-changed', {detail:{page:tabName}}));

    if (tabName === 'profile') updateProfileUI();
    if (tabName === 'add') applyStudioAccess();
    if (tabName === 'profile') syncStudioPosts();
    syncVisibleAudio();
    if (tabName === 'reels') playActive();
}

// Ana sayfa simgesi: başka sekmedeysen akışa döner, zaten akıştaysan animasyonlu YENİLER
let refreshing = false;
function onHomeTap() {
    if ($('reels-page').classList.contains('active')) refreshFeed();
    else switchTab('reels');
}

function refreshFeed() {
    if (refreshing) return;
    refreshing = true;
    const ind = $('refresh-indicator'), home = $('nav-reels');
    home.classList.remove('spin'); void home.offsetWidth; home.classList.add('spin');
    if (ind) ind.classList.add('active');
    reelsContainer.classList.remove('refresh-in');
    reelsContainer.classList.add('refreshing');
    setTimeout(() => {
        loadInitialReels(true);                  // yeni karışık sıra + en üste dön
        reelsContainer.classList.remove('refreshing');
        void reelsContainer.offsetWidth;
        reelsContainer.classList.add('refresh-in');
        setTimeout(() => {
            if (ind) ind.classList.remove('active');
            reelsContainer.classList.remove('refresh-in');
            home.classList.remove('spin');
            refreshing = false;
        }, 600);
    }, 650);
}

function showStreakInfo() {
    showToast('Her gün en az ' + STREAK_GOAL + ' kart inceleyerek serini koru!', 'flame');
}

function switchProfileTab(tabId, btnElement) {
    document.querySelectorAll('.profile-tabs .tab-btn').forEach(btn => { btn.classList.remove('active'); btn.setAttribute('aria-selected','false'); });
    document.querySelectorAll('.profile-content').forEach(content => content.classList.remove('active'));
    btnElement.classList.add('active');
    btnElement.setAttribute('aria-selected','true');
    $(tabId).classList.add('active');
}

function setCategory(course, chipElement) {
    if (typeof course !== 'string' || !course.trim() || course.trim().length > 80) return;
    course = course.trim();
    if (currentCategory === course) return;
    currentCategory = course;
    if (window.StudyPreferences?.get().feedCourse !== course) StudyPreferences.setFeedCourse(course);
    window.dispatchEvent(new CustomEvent('lessogro:feed-category', {detail:{course}}));
    cardCounter = 0;
    loadInitialReels(true);
}

// Küçük arayüz köprüsü: yeni seçim alanı mevcut akış motorunu kullanır.
window.StudyFeed = Object.freeze({
    getSelected:() => currentCategory,
    select:setCategory,
    getRemovedCount:() => removedFeedReels,
    getCourses:() => {
        const names = new Map();
        [...StudyBank.facts, ...notesDatabase].forEach(note => {
            const name = String(note.course || '').trim(), key = StudyBank.normalize(name);
            if (name && key !== 'all' && !names.has(key)) names.set(key,name);
        });
        return [...names.values()];
    }
});

// ---------- Hesap verisi (hesap değişince tamamen yeniden yüklenir) ----------
// Eski sürümde tüm hesaplar aynı anahtarları paylaşıyordu: bu eski veri bir kez, mevcut/ilk hesaba taşınır
// ve paylaşılan anahtarlar silinir; böylece yeni açılan hesaplar sıfırdan başlar.
function migrateLegacyData() {
    const legacy=[LIKES_KEY,SAVES_KEY,STREAK_KEY,QUIZ_KEY];
    const owner=(registeredUsers[0] && registeredUsers[0].username) || currentUser;
    if(!owner)return;
    for(const key of legacy) {
        const value=StudyStorage.getItem(key),target=key+'::'+owner;
        if(value===null)continue;
        // Kaynak ancak aynı veri hedefte kalıcı olarak kaydedilebilirse silinir.
        const targetValue=StudyStorage.getItem(target);
        if(targetValue===value && StudyStorage.isPersistent(target) || targetValue===null && StudyStorage.setItem(target,value))StudyStorage.removeItem(key);
    }
}

function loadUserState() {
    likedNoteIds = loadUser(LIKES_KEY, []);
    savedNoteIds = loadUser(SAVES_KEY, []);
    streak = currentUser ? normStreak(loadUser(STREAK_KEY, null)) : newStreak();
    quizStats = currentUser ? Object.assign(newQuizStats(), loadUser(QUIZ_KEY, null) || {}) : newQuizStats();
    if (!Array.isArray(likedNoteIds)) likedNoteIds = [];
    if (!Array.isArray(savedNoteIds)) savedNoteIds = [];
    if (!Array.isArray(quizStats.answered)) quizStats.answered = [];
    quizQueue = [];
}

// ---------- Giriş / Kayıt ----------
function checkUserSetup() {
    if (!currentUser || window.SupabaseLeague?.passwordRecoveryState?.()?.pending) $('setup-page').style.display = 'flex';
    else { $('setup-page').style.display = 'none'; $('display-username').textContent = '@' + currentUser; }
    syncVisibleAudio();
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    $('auth-title').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    $('auth-desc').textContent = isLoginMode ? "Kaldığın yerden devam et." : "Öğrenme serüvenine katılmak için hesap oluştur.";
    $('auth-btn').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    document.querySelector('.auth-switch').innerHTML = isLoginMode ? "Hesabın yok mu? <b>Kayıt Ol</b>" : "Zaten hesabın var mı? <b>Giriş Yap</b>";
    $('auth-username-field').hidden = isLoginMode && !cloudNeedsUsername;
    $('setup-password').autocomplete = isLoginMode ? 'current-password' : 'new-password';
    if ($('auth-forgot')) $('auth-forgot').hidden = !isLoginMode;
}

async function handleAuth() {
    const userVal = $('setup-username').value.trim().toLowerCase();
    const emailVal = $('setup-email').value.trim();
    const passVal = $('setup-password').value;
    if ($('auth-btn').disabled) return;
    if ((!isLoginMode || cloudNeedsUsername) && !/^[a-z0-9_]{3,20}$/.test(userVal)) { showToast("Kullanıcı adı 3-20 karakter; sadece a-z, 0-9 ve _ olabilir."); return; }
    if (!$('setup-email').checkValidity() || !emailVal) { showToast('Geçerli bir e-posta adresi yaz.'); return; }
    if (passVal.length < (isLoginMode ? 1 : 8)) { showToast('Şifre en az 8 karakter olmalıdır.'); return; }
    const button = $('auth-btn'); button.disabled = true; button.textContent = 'Bağlanıyor…';
    $('auth-desc').textContent = isLoginMode ? 'Kaldığın yerden devam et.' : 'Öğrenme serüvenine katılmak için hesap oluştur.';
    $('auth-desc').setAttribute('aria-live', 'polite');
    try {
        const result = isLoginMode ? await SupabaseLeague.signIn(emailVal,passVal,cloudNeedsUsername?userVal:null) : await SupabaseLeague.signUp(userVal,emailVal,passVal);
        if (result.confirmationRequired) {
            $('setup-password').value = '';
            if (!isLoginMode) toggleAuthMode();
            $('auth-desc').textContent = 'E-postandaki doğrulama bağlantısını aç, ardından giriş yap.';
            showToast('Doğrulama bağlantısı için e-postanı kontrol et.');
        } else await loginSuccess(result.profile.username);
    } catch (e) {
        if (/USERNAME_TAKEN|INVALID_USERNAME|duplicate key|PROFILE_REQUIRED/.test(String(e.message))) {
            cloudNeedsUsername=true;
            if(!isLoginMode)toggleAuthMode();
            $('auth-username-field').hidden=false;
            $('auth-desc').textContent='Bu e-posta hesabı için kullanılmayan bir kullanıcı adı seçip yeniden giriş yap.';
        }
        const feedback = SupabaseLeague.authMessage(e);
        if (!/USERNAME_TAKEN|INVALID_USERNAME|duplicate key|PROFILE_REQUIRED/.test(String(e.message))) $('auth-desc').textContent = feedback;
        showToast(feedback);
    }
    finally { button.disabled = false; button.textContent = isLoginMode ? 'Giriş Yap' : 'Kayıt Ol'; }
}

async function loginSuccess(username, { notify = true } = {}) {
    const profile = SupabaseLeague.identity();
    if (profile?.ownerId) {
        currentUser=username;StudyStorage.setItem(SESSION_KEY,username);
        const account=await StudyAccount.load({...profile,username});
        if(!account.ok && !account.hasCache) throw Object.assign(new Error(account.reason || 'ACCOUNT_NOT_READY'),{code:account.reason});
    }
    else StudyAccount.reset();
    if (profile?.ownerId && SupabaseLeague.identity()?.ownerId !== profile.ownerId) return;
    cloudNeedsUsername=false;
    currentUser = username;
    StudyStorage.setItem(SESSION_KEY, currentUser);
    $('setup-page').style.display = 'none';
    $('display-username').textContent = '@' + currentUser;
    $('setup-password').value = ''; $('setup-username').value = ''; $('setup-email').value = '';
    loadUserState();                 // bu hesabın kendi beğeni/kayıt/seri/test verisi
    loadProfilePic();
    updateProfileUI();
    syncFeedButtons();
    if (notify) showToast('Hoş geldin @' + username);
    window.dispatchEvent(new Event('lessogro:account-ready'));
    syncVisibleAudio();
    setTimeout(maybeShowInstallBanner, 4000);
}

function logout() {
    askConfirm('Çıkış yap', 'Hesabınızdan çıkış yapmak istediğinize emin misiniz?', async () => {
        ++cloudAccountVersion;
        try {await SupabaseLeague.signOut();} catch (_) {showToast('Çıkış tamamlanamadı. Yeniden dene.');return;}
        StudyAccount.reset();
        StudyStorage.removeItem(SESSION_KEY);
        currentUser = null;
        window.LessogroStudio?.clear();
        resetStudioDraft();
        // Sunucu hesabı/verileri korunur; yalnız bu cihazın Auth oturumu kapanır.
        window.dispatchEvent(new Event('lessogro:account-ready'));
        loadUserState();             // önceki hesabın verisi bellekte kalmasın
        stopFlowAudio();
        closeSettings();
        checkUserSetup();
        loadProfilePic();
        updateProfileUI();
        syncFeedButtons();
    });
}

let settingsReturnFocus = null;
function openSettings() {
    refreshInstallUI();
    window.StudyPreferences?.sync();
    settingsReturnFocus = document.activeElement;
    const modal = $('settings-modal');
    modal.classList.add('active');
    modal.focus({ preventScroll:true });
}
function closeSettings() {
    const modal = $('settings-modal'), wasOpen = modal.classList.contains('active');
    modal.classList.remove('active');
    if (wasOpen && settingsReturnFocus?.isConnected) settingsReturnFocus.focus({ preventScroll:true });
    settingsReturnFocus = null;
}
document.addEventListener('keydown', event => {
    const modal = $('settings-modal');
    if (!modal.classList.contains('active')) return;
    // Üstteki çıkış onayı/şifre dialogu kendi klavye akışını kullanır.
    if (event.defaultPrevented || document.querySelector('.ask-overlay') || document.querySelector('dialog[open]')) return;
    if (event.key === 'Escape') { event.preventDefault(); closeSettings(); return; }
    if (event.key !== 'Tab') return;
    const controls = [...modal.querySelectorAll('button:not(:disabled), [tabindex="0"]')].filter(element => element.getClientRects().length);
    const first = controls[0], last = controls[controls.length - 1];
    if (!first) { event.preventDefault(); return; }
    if (event.shiftKey && (document.activeElement === first || document.activeElement === modal)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || document.activeElement === modal)) { event.preventDefault(); first.focus(); }
});

// ---------- Beğeni / Kaydet ----------
function showBigHeart(reelElement) {
    const heart = reelElement.querySelector('.big-heart-animation');
    if (!heart) return;
    heart.classList.remove('animate-big-heart');
    void heart.offsetWidth;
    heart.classList.add('animate-big-heart');
}

function syncFeedButtons() {
    document.querySelectorAll('#reels-container .reel-item, #single-note-container .reel-item').forEach(reel => {
        const noteId = Number(reel.dataset.dbId);
        const note = notesDatabase.find(n => n.id === noteId);
        if (!note) return;
        const liked = likedNoteIds.includes(noteId);
        const likeBtn = reel.querySelector('.like-btn');
        const saveBtn = reel.querySelector('.save-btn');
        const likeLabel = reel.querySelector('.like-count-label');
        const commentLabel = reel.querySelector('.comment-count-label');
        if (likeBtn) likeBtn.innerHTML = svgHeart(liked);
        if (likeLabel) likeLabel.textContent = (note.fakeLikes || 0) + (liked ? 1 : 0);
        if (saveBtn) saveBtn.innerHTML = svgBookmark(savedNoteIds.includes(noteId));
        if (commentLabel) commentLabel.textContent = note.comments ? note.comments.length : 0;
    });
}

function toggleLike(btn, uid) {
    const note = renderedNotes[uid];
    if (!note || note.isQuiz) return;
    likedNoteIds = likedNoteIds.includes(note.id) ? likedNoteIds.filter(id => id !== note.id) : [...likedNoteIds, note.id];
    saveUser(LIKES_KEY, likedNoteIds);
    syncFeedButtons();
}
function toggleSave(btn, uid) {
    const note = renderedNotes[uid];
    if (!note || note.isQuiz) return;
    savedNoteIds = savedNoteIds.includes(note.id) ? savedNoteIds.filter(id => id !== note.id) : [...savedNoteIds, note.id];
    saveUser(SAVES_KEY, savedNoteIds);
    syncFeedButtons();
}
function toggleModalLike(btn, uid) { toggleLike(btn, uid); updateProfileUI(); }
function toggleModalSave(btn, uid) { toggleSave(btn, uid); updateProfileUI(); }

// ---------- Yorumlar ----------
function openComments(noteId) {
    currentCommentNoteId = noteId;
    const note = notesDatabase.find(n => n.id === noteId);
    if (!note) return;
    const list = $('comments-list');
    if (!note.comments || note.comments.length === 0) {
        list.innerHTML = '<div class="comments-empty">Henüz yorum yok. İlk yorumu sen yap!</div>';
    } else {
        list.innerHTML = note.comments.map(c => `<div class="comment-item"><strong>@${esc(c.user)}</strong><p>${esc(c.text)}</p></div>`).join('');
    }
    $('comments-modal').classList.add('active');
}
function closeComments() { $('comments-modal').classList.remove('active'); $('comment-input').value = ''; }
function postComment() {
    const input = $('comment-input');
    const text = input.value.trim().slice(0, 300);
    if (!text) return;
    if (!currentUser) { showToast('Yorum yapmak için giriş yapmalısın.'); return; }
    const note = notesDatabase.find(n => n.id === currentCommentNoteId);
    if (!note) return;
    (note.comments = note.comments || []).push({ user: currentUser, text });
    saveDB();
    input.value = '';
    openComments(currentCommentNoteId);
    syncFeedButtons();
}
$('comment-input').addEventListener('keydown', e => { if (e.key === 'Enter') postComment(); });

// ---------- Profil ----------
const likeIcon = `<svg viewBox="0 0 24 24" width="12" height="12" fill="white" stroke="white"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
const emptyIcon = `<svg viewBox="0 0 24 24" width="40" height="40" stroke="currentColor" stroke-width="1.5" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`;
const gridItem = (type, note, showLikes) =>
    `<div class="grid-note" data-note-id="${note.id}" onclick="if(!event.target.closest('a,button,.media-attribution')) openSingleNote('${type}', ${note.id})"><img class="grid-photo" alt="" loading="lazy" decoding="async" hidden><div class="grid-photo-credit photo-credit"></div>` +
    (showLikes ? `<div class="like-count">${likeIcon} ${(note.fakeLikes || 0) + (likedNoteIds.includes(note.id) ? 1 : 0)}</div>` : '') + `</div>`;

function fillGrid(containerId, type, notes, emptyMsg, showLikes) {
    $(containerId).innerHTML = notes.length
        ? notes.map(n => gridItem(type, n, showLikes)).join('')
        : `<div class="empty-state">${emptyIcon}<p>${emptyMsg}</p></div>`;
    const byId=new Map(notes.map(n=>[String(n.id),n]));
    $(containerId).querySelectorAll('.grid-note').forEach(item=>{
        const note=byId.get(item.dataset.noteId);
        StudyPhotos.mount(item.querySelector('.grid-photo'),note,{credit:item.querySelector('.photo-credit')});
    });
}

function updateQuizStatUI() {
    let el = $('stat-quiz');
    if (!el) {
        const stats = document.querySelector('.profile-stats');
        if (!stats) return;
        const wrap = document.createElement('div');
        wrap.className = 'stat';
        wrap.innerHTML = `<strong id="stat-quiz">0/0</strong><span>Test</span>`;
        stats.appendChild(wrap);
        el = $('stat-quiz');
    }
    const t = quizStats.correct + quizStats.wrong;
    el.textContent = t ? `${quizStats.correct}/${t}` : '0/0';
    el.title = 'Doğru cevap / toplam test';
}

function updateProfileUI() {
    const myPosts = notesDatabase.filter(n => n.author === currentUser);
    const byIds = ids => ids.map(id => notesDatabase.find(n => n.id === id)).filter(Boolean);
    if ($('stat-posts')) $('stat-posts').textContent = myPosts.length;
    if ($('stat-likes')) $('stat-likes').textContent = likedNoteIds.length;
    if ($('stat-saves')) $('stat-saves').textContent = savedNoteIds.length;
    refreshStreakUI();
    updateQuizStatUI();
    fillGrid('my-posts-tab', 'mine', myPosts, 'Henüz bir not paylaşmadın.', true);
    fillGrid('liked-tab', 'liked', byIds(likedNoteIds), 'Beğendiğin notlar burada görünür.', false);
    fillGrid('saved-tab', 'saved', byIds(savedNoteIds), 'Kaydettiğin notlar burada görünür.', false);
}

function openSingleNote(type, noteId) {
    const note = notesDatabase.find(n => n.id === noteId);
    if (!note) return;
    stopFlowAudio();
    $('single-note-modal').classList.add('active');
    if (modalUid) delete renderedNotes[modalUid];
    const container = $('single-note-container');
    container.innerHTML = '';
    const canDelete = note.cloudBacked ? window.LessogroStudio?.canOwn(note)
        : note.id > 1e11 && note.author === currentUser;
    $('modal-delete-container').innerHTML = canDelete
        ? `<button class="delete-btn" aria-label="Sil" onclick="deleteMyNote(${note.id})"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>`
        : '';
    createReelElement(note, container, true);
    selectNoteAudio(note, container.querySelector('.reel-item'));
}

function closeSingleNote() {
    $('single-note-modal').classList.remove('active');
    pauseAudio();
    syncVisibleAudio();
}

const deletingStudioPosts = new Set();
function deleteMyNote(id) {
    const note = notesDatabase.find(n => n.id === id), owner = currentUser;
    if (!note || deletingStudioPosts.has(id)) return;
    const owns = () => currentUser === owner && (note.cloudBacked
        ? window.LessogroStudio?.canOwn(note) : note.id > 1e11 && note.author === owner);
    if (!owns()) { showToast('Yalnız kendi gönderini silebilirsin.'); return; }
    askConfirm('Gönderiyi sil', 'Bu gönderi kalıcı olarak silinecek. Emin misiniz?', async () => {
        if (deletingStudioPosts.has(id) || !owns()) return;
        deletingStudioPosts.add(id);
        try {
            // Sahiplik ve güncel üretici izni sunucuda tekrar denetlenir.
            if (note.cloudBacked) await LessogroStudio.remove(id);
            if (note.cloudBacked) ++studioPostsMutation;
            notesDatabase = notesDatabase.filter(n => n.id !== id);
            saveDB();
            if (currentUser === owner) {
                likedNoteIds = likedNoteIds.filter(x => x !== id);
                savedNoteIds = savedNoteIds.filter(x => x !== id);
                saveUser(LIKES_KEY, likedNoteIds);
                saveUser(SAVES_KEY, savedNoteIds);
            }
            closeSingleNote(); updateProfileUI(); loadInitialReels();
        } catch (error) { showToast(error.message || 'Gönderi silinemedi. Yeniden deneyebilirsin.'); }
        finally { deletingStudioPosts.delete(id); }
    });
}

// ---------- Profil resmi ----------
const profileImage = $('profile-image');
const profilePlaceholder = $('profile-placeholder');

function showProfilePic(src) {
    profileImage.src = src;
    profileImage.style.display = 'block';
    profilePlaceholder.style.display = 'none';
}
function loadProfilePic() {
    const saved = currentUser ? StudyStorage.getItem('LessogroPP_' + currentUser) : null;
    if (saved) showProfilePic(saved);
    else if (profileImage) { profileImage.style.display = 'none'; profilePlaceholder.style.display = 'flex'; }
}

$('pp-upload').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file || !currentUser) return;
    const reader = new FileReader();
    reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
            const size = 256, s = Math.min(img.width, img.height);
            const canvas = document.createElement('canvas');
            canvas.width = canvas.height = size;
            canvas.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
            const data = canvas.toDataURL('image/jpeg', 0.8);
            // DİKKAT: burada store() kullanılmaz — JSON sarmalaması data URL'yi bozar
            const saved=StudyStorage.setItem('LessogroPP_' + currentUser,data);
            if(!saved){showProfilePic(data);showToast('Fotoğraf bu oturumda gösteriliyor; tarayıcı kalıcı kayda izin vermedi.');return;}
            showProfilePic(data);
            showToast('Profil fotoğrafı güncellendi.');
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
});

// ---------- İÇERİK STÜDYOSU — mevcut Supabase Auth onayı ----------
const COURSES = ["Tarih", "Coğrafya", "Vatandaşlık", "Müzecilik", "Edebiyat", "Psikoloji", "Astronomi", "Biyoloji",
    "Sanat", "Felsefe", "Fizik", "Kimya", "Matematik", "Müzik", "Tıp", "Teknoloji", "Mimari", "İngilizce"];

let studioImage = null, studioAudio = null;
let studioAccessVersion = 0, studioDraftVersion = 0, studioOwner = null, studioAuthId = null;
let studioBusy = false, studioSubmission = null, studioImageLoading = false, studioAudioLoading = false;
try { StudyStorage.removeItem('Lessogro_CreatorMode'); } catch (e) { }   // eski ayarı temizle

function showStudioAccess(approved, message = '') {
    const form = $('add-note-form');
    const locked = document.querySelector('#add-page .locked-state');
    if (!form || !locked) return;
    form.style.display = approved ? 'flex' : 'none';
    locked.style.display = approved ? 'none' : 'flex';
    if ($('studio-access-status')) {
        $('studio-access-status').textContent = message;
        $('studio-access-status').hidden = !message;
    }
    if ($('studio-retry')) $('studio-retry').hidden = approved || !message
        || !currentUser || message === 'Üretici erişimi doğrulanıyor…';
    if (approved) buildStudioForm();
}
function resetStudioDraft() {
    ++studioDraftVersion;
    studioOwner = currentUser; studioImage = null; studioAudio = null; studioSubmission = null;
    studioImageLoading = false; studioAudioLoading = false;
    $('add-note-form')?.reset();
    if ($('bg-preview')) $('bg-preview').textContent = '';
    if ($('audio-preview')) $('audio-preview').textContent = '';
}
async function applyStudioAccess() {
    const version = ++studioAccessVersion, owner = currentUser;
    if (studioOwner !== owner) resetStudioDraft();
    // Ekran kilidi izin sonucu gelmeden kaldırılmaz. Bu sonuç paylaşım yetkisi değildir.
    showStudioAccess(false, owner ? 'Üretici erişimi doğrulanıyor…' : 'Paylaşmak için hesabına giriş yap.');
    if (!owner || !window.LessogroStudio) return;
    try {
        const access = await LessogroStudio.access({force:true});
        if (version !== studioAccessVersion || owner !== currentUser) return;
        showStudioAccess(access.approved && access.username === owner);
    } catch (error) {
        if (version === studioAccessVersion && owner === currentUser)
            showStudioAccess(false, error.message || 'Üretici erişimi doğrulanamadı. Yeniden deneyebilirsin.');
    }
}
let studioPostsJob = null, studioPostsMutation = 0;
async function syncStudioPosts() {
    if (studioPostsJob || !window.LessogroStudio || !navigator.onLine) return studioPostsJob;
    const version = studioPostsMutation;
    studioPostsJob = (async () => {
        try {
            const posts = await LessogroStudio.list();
            // Eski bir liste yanıtı yeni yayınlanan/silinen gönderiyi geri alamaz.
            if (version !== studioPostsMutation) return;
            const previous = new Map(notesDatabase.map(n => [n.id,n]));
            const savedComments = load(DB_KEY,null)?.comments || {};
            const incoming = new Map(posts.map(n => {
                n.gradient = gradientFor(n.course);
                n.comments = previous.get(n.id)?.comments || savedComments[n.id] || [];
                return [n.id,n];
            }));
            const merged = notesDatabase.filter(n => !n.cloudBacked || incoming.has(n.id))
                .map(n => incoming.get(n.id) || n);
            const newPosts = posts.filter(n => !previous.has(n.id));
            notesDatabase = newPosts.concat(merged);
            updateProfileUI(); // Mevcut akışı/sesleri yeniden başlatma veya kaydırma konumunu sıfırlama.
        } catch { /* Ağ/kurulum hatası içerikleri ve diğer ekranları kilitlemez. */ }
        finally {
            studioPostsJob = null;
            if (version !== studioPostsMutation) setTimeout(syncStudioPosts,0);
        }
    })();
    return studioPostsJob;
}

function buildStudioForm() {
    const form = $('add-note-form');
    if (!form || form.dataset.ready) return;
    form.dataset.ready = '1';

    // Ders adını serbest metin yerine listeden seçtir (alakasız filtre sorununu önler)
    const courseInput = $('add-course');
    if (courseInput && courseInput.tagName === 'INPUT') {
        const sel = document.createElement('select');
        sel.id = 'add-course';
        sel.className = 'studio-select';
        sel.innerHTML = COURSES.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
        courseInput.replaceWith(sel);
    }
    // Müzik seçimi (telifsiz kütüphane) — kullanıcı cihazından da yükleyebilir
    const audioGroup = $('upload-audio') ? $('upload-audio').closest('.input-group') : null;
    if (audioGroup && !$('add-music')) {
        const box = document.createElement('div');
        box.className = 'input-group';
        box.innerHTML = `<label>Müzik (telifsiz kütüphane)</label>
            <select id="add-music" class="studio-select">
                <option value="auto">Otomatik (derse göre)</option>
                ${MUSIC_LIBRARY.map((m, i) => `<option value="${i}">${esc(m.artist)} – ${esc(m.title)} (${esc(m.license)})</option>`).join('')}
            </select>`;
        audioGroup.parentNode.insertBefore(box, audioGroup);
    }
    const label = audioGroup ? audioGroup.querySelector('label') : null;
    if (label) label.textContent = 'Müzik — kendi dosyan (isteğe bağlı, en fazla 1.5 MB)';

    $('upload-bg').addEventListener('change', onStudioImage);
    $('upload-audio').addEventListener('change', onStudioAudio);
    form.addEventListener('submit', onStudioSubmit);
}

function compressImage(file, maxW, quality) {
    return new Promise(resolve => {
        const fr = new FileReader();
        fr.onload = () => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, maxW / img.width);
                const cv = document.createElement('canvas');
                cv.width = Math.round(img.width * scale);
                cv.height = Math.round(img.height * scale);
                cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
                resolve(cv.toDataURL('image/jpeg', quality));
            };
            img.onerror = () => resolve(null);
            img.src = fr.result;
        };
        fr.onerror = () => resolve(null);
        fr.readAsDataURL(file);
    });
}

async function onStudioImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    const version = studioDraftVersion;
    studioImageLoading = true;
    try {
        let data = await compressImage(file, 1080, 0.78);
        if (data && data.length > 900000) data = await compressImage(file, 800, 0.6);
        if (version !== studioDraftVersion) return;
        if (data?.length > 900000) { showToast('Görsel çok büyük. Daha küçük bir görsel seçebilirsin.'); data = null; }
        studioImage = data;
        $('bg-preview').innerHTML = data
            ? `<img src="${data}" alt="" class="thumb-preview"> Görsel hazır`
            : 'Görsel okunamadı.';
    } finally {
        if (version === studioDraftVersion) studioImageLoading = false;
        e.target.value = '';
    }
}

function onStudioAudio(e) {
    const file = e.target.files[0];
    if (!file) return;
    const version = studioDraftVersion;
    if (file.size > 1.5 * 1024 * 1024) {
        studioAudio = null;
        $('audio-preview').textContent = 'Dosya çok büyük (en fazla 1.5 MB). Kütüphaneden bir parça seçebilirsin.';
        e.target.value = '';
        return;
    }
    const extension = file.name.split('.').pop().toLowerCase();
    const fallbackMime = {mp3:'audio/mpeg',m4a:'audio/mp4',mp4:'audio/mp4',ogg:'audio/ogg',
        wav:'audio/wav',webm:'audio/webm',aac:'audio/aac',flac:'audio/flac'};
    const mime = /^audio\/(mpeg|mp3|mp4|ogg|wav|x-wav|webm|aac|x-m4a|m4a|flac)$/.test(file.type)
        ? file.type : fallbackMime[extension];
    if (!mime) {
        studioAudio = null;
        $('audio-preview').textContent = 'Ses biçimi desteklenmiyor. MP3, M4A, WAV, OGG veya WebM seçebilirsin.';
        e.target.value = ''; return;
    }
    studioAudioLoading = true;
    const fr = new FileReader();
    fr.onload = () => {
        if (version !== studioDraftVersion) return;
        studioAudioLoading = false;
        studioAudio = String(fr.result).replace(/^data:[^,]*,/,`data:${mime};base64,`);
        $('audio-preview').textContent = 'Ses dosyası hazır';
    };
    fr.onerror = () => {
        if (version !== studioDraftVersion) return;
        studioAudioLoading = false; $('audio-preview').textContent = 'Ses dosyası okunamadı.';
    };
    fr.readAsDataURL(file);
    e.target.value = '';
}

async function onStudioSubmit(e) {
    e.preventDefault();
    if (studioBusy) return;
    if (!currentUser) { showToast('Paylaşmak için önce giriş yapmalısın.'); return; }
    if (studioImageLoading || studioAudioLoading) { showToast('Dosyanın hazırlanması bitince paylaşabilirsin.'); return; }
    const courseEl = $('add-course');
    const course = (courseEl.value || '').trim();
    const text = ($('add-text').value || '').trim().slice(0, 400);
    if (!course || text.length < 10) { showToast('Ders seçin ve en az 10 karakterlik bir not yazın.'); return; }

    const musicIdx = $('add-music') ? $('add-music').value : 'auto';
    const owner = currentUser, version = studioDraftVersion;
    const payload = {course,text,img:studioImage || null,customAudio:studioAudio || null,
        musicIndex:musicIdx === 'auto' ? null : Number(musicIdx)};
    const signature = JSON.stringify(payload);
    const button = e.target.querySelector('[type="submit"]');
    const controls = [...e.target.querySelectorAll('input,select,textarea,button')]
        .map(el => ({el,disabled:el.disabled}));
    controls.forEach(({el}) => { el.disabled = true; });
    studioBusy = true; button.disabled = true; button.textContent = 'Paylaşılıyor…';
    try {
        if (!studioSubmission || studioSubmission.owner !== owner || studioSubmission.signature !== signature)
            studioSubmission = {owner,signature,clientId:LessogroStudio.newClientId()};
        // Yazma izni ve author/owner sunucudan gelir; yerel kayıtla izin atlanamaz.
        const note = await LessogroStudio.publish({...payload,clientId:studioSubmission.clientId});
        ++studioPostsMutation;
        if (version !== studioDraftVersion || owner !== currentUser) return;
        if (!notesDatabase.some(n => n.id === note.id)) {
            note.gradient = gradientFor(note.course); notesDatabase.unshift(note);
        }
        resetStudioDraft(); updateProfileUI();
        showToast('Gönderiniz yayınlandı!', 'party'); switchTab('profile');
    } catch (error) {
        if (version === studioDraftVersion && owner === currentUser) {
            showToast(error.message || 'Gönderi kaydedilemedi. Formdaki içeriğin korunuyor.');
            applyStudioAccess();
        }
    } finally {
        studioBusy = false; button.disabled = false; button.textContent = 'Paylaş';
        controls.forEach(({el,disabled}) => { el.disabled = disabled; });
    }
}

window.addEventListener('lessogro:studio-access', e => {
    if (!e.detail?.approved) {
        if (e.detail?.reason === 'clear') ++studioAccessVersion;
        showStudioAccess(false);
    }
});
window.addEventListener('lessogro:account-ready', () => { applyStudioAccess(); });
window.addEventListener('lessogro:cloud-auth', e => {
    if (studioAuthId !== (e.detail?.userId || null)) {
        studioAuthId = e.detail?.userId || null; resetStudioDraft();
    }
    if (e.detail?.event === 'SIGNED_OUT' || e.detail?.recovering) {
        ++studioAccessVersion; showStudioAccess(false); resetStudioDraft(); return;
    }
    // Auth callback tamamlandıktan sonra; içinde tekrar Auth çağrısı yapılmaz.
    if (currentUser) applyStudioAccess();
});
window.addEventListener('online', () => { applyStudioAccess(); syncStudioPosts(); });

// ---------- PWA: ana ekrana ekleme ----------
// Meta etiketler, manifest ve ikonlar index.html içinde sabit durur (iOS Safari bunları baştan görmek zorunda).
const isStandalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) ||
    (window.matchMedia && matchMedia('(display-mode: fullscreen)').matches) || window.navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const INSTALL_DISMISS_KEY = 'Lessogro_InstallDismissed';
let deferredInstall = null;

window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();               // tarayıcının kendi küçük çubuğunu bastır, kendi butonumuzu göster
    deferredInstall = e;
    refreshInstallUI();
    maybeShowInstallBanner();
});
window.addEventListener('appinstalled', () => {
    deferredInstall = null;
    hideInstallBanner();
    refreshInstallUI();
    showToast('Lessogro ana ekrana eklendi', 'party');
});

function refreshInstallUI() {
    const btn = $('install-option');
    if (btn) btn.style.display = isStandalone() ? 'none' : 'flex';
}

function showIosInstallHelp() {
    askConfirm('Ana Ekrana Ekle', 'Safari\'de alttaki Paylaş (yukarı oklu kare) simgesine dokun, ardından "Ana Ekrana Ekle"yi seç. Lessogro adres çubuğu olmadan tam ekran açılır.', () => { });
}

async function installApp() {
    hideInstallBanner();
    if (deferredInstall) {
        const ev = deferredInstall;
        deferredInstall = null;
        try {
            ev.prompt();
            const choice = await ev.userChoice;
            if (choice && choice.outcome === 'accepted') showToast('Yükleniyor…');
        } catch (e) { }
        return;
    }
    if (isIOS()) { showIosInstallHelp(); return; }
    askConfirm('Ana Ekrana Ekle', 'Tarayıcı menüsünü (⋮) aç ve "Uygulamayı yükle" veya "Ana ekrana ekle" seçeneğine dokun.', () => { });
}

function hideInstallBanner() {
    const b = $('install-banner');
    if (b) b.classList.remove('active');
}
function dismissInstallBanner() {
    hideInstallBanner();
    try { StudyStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now())); } catch (e) { }
}
function maybeShowInstallBanner() {
    const b = $('install-banner');
    if (!b || isStandalone()) return;
    let last = 0;
    try { last = Number(StudyStorage.getItem(INSTALL_DISMISS_KEY)) || 0; } catch (e) { }
    if (Date.now() - last < 7 * 86400000) return;              // kapatılınca 7 gün sorma
    if (!deferredInstall && !isIOS()) return;                  // Android/PC: tarayıcı hazır olunca; iOS: her zaman
    if ($('setup-page').style.display === 'flex') return;      // giriş ekranındayken rahatsız etme
    $('install-banner-text').textContent = isIOS() ? 'Ana ekrana ekle, tam ekran kullan' : 'Uygulamayı yükle, tam ekran kullan';
    $('install-banner-btn').textContent = isIOS() ? 'Nasıl?' : 'Yükle';
    b.classList.add('active');
}

// Uygulama arka plana gidince müzik dursun, dönünce kaldığı kartın müziği devam etsin
document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseAudio();
    else {
        syncVisibleAudio();
        if ($('reels-page').classList.contains('active')) playActive();
    }
});

function setupPWA() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        navigator.serviceWorker.register('sw.js').catch(() => { });
    }
    refreshInstallUI();
    setTimeout(maybeShowInstallBanner, 6000);
}

// ---------- Başlat: ilk arayüz hazır oturum ve hesap verisinden sonra açılır ----------
let cloudAccountVersion = 0, cloudAccountJob = null, initialFeedReady = false;
let authAccountOwner=SupabaseLeague.identity()?.ownerId || null;
function stylesReady() {
    return Promise.all([...document.querySelectorAll('link[data-app-style]')].map(link => {
        if (link.dataset.ready === '1') return Promise.resolve();
        if (link.dataset.failed === '1') return Promise.reject(new Error('STYLE_LOAD_FAILED'));
        return new Promise((resolve,reject) => {
            const timer = setTimeout(() => {clean();reject(new Error('STYLE_LOAD_TIMEOUT'));},15000);
            const clean = () => {clearTimeout(timer);link.removeEventListener('load',done);link.removeEventListener('error',fail);};
            const done = () => {clean();link.media='all';link.dataset.ready='1';resolve();};
            const fail = () => {clean();reject(new Error('STYLE_LOAD_FAILED'));};
            link.addEventListener('load',done);link.addEventListener('error',fail);
        });
    }));
}
async function syncCloudAccount({notify=false}={}) {
    if (cloudAccountJob) return cloudAccountJob;
    cloudAccountJob = (async () => {
        for(;;) {
            const version=cloudAccountVersion;
            try {
                if (SupabaseLeague.passwordRecoveryState?.()?.pending) {checkUserSetup();return;}
                const account = await SupabaseLeague.restore();
                if(version!==cloudAccountVersion)continue;
                if(SupabaseLeague.passwordRecoveryState?.()?.pending)return;
                if(account)await loginSuccess(account.username,{notify});
                else {
                    StudyAccount.reset();currentUser=null;StudyStorage.removeItem(SESSION_KEY);
                    loadUserState();checkUserSetup();updateProfileUI();syncFeedButtons();
                    window.dispatchEvent(new Event('lessogro:account-ready'));
                }
                if(version!==cloudAccountVersion)continue;
                SupabaseLeague.flushScores();return;
            } catch(error){if(version!==cloudAccountVersion)continue;throw error;}
        }
    })().finally(() => {cloudAccountJob=null;});
    return cloudAccountJob;
}
async function startApplication() {
    StudyBoot.waiting();
    try {
        await stylesReady();
        if (window.__lessogroBootFailure) throw new Error('APP_LOAD_FAILED');
        await syncCloudAccount();
        migrateLegacyData();loadUserState();checkUserSetup();
        loadProfilePic();updateProfileUI();refreshStreakUI();
        if (!initialFeedReady) {loadInitialReels();initialFeedReady=true;}
        setupPWA();applyStudioAccess();syncStudioPosts();
        StudyBoot.ready();
        syncVisibleAudio();
    } catch (error) {
        const setup = /PGRST|SETUP_REQUIRED|ACCOUNT_SETUP_REQUIRED|function.*does not exist/i.test(String(error?.code||'')+' '+String(error?.message||''));
        StudyBoot.error(setup ? 'Hesap eşitlemesi henüz hazır değil. Kurulumdaki SQL adımını tamamlayıp yeniden dene.' : 'Açılış tamamlanamadı. İnternet bağlantını kontrol edip yeniden dene.', () => {
            if (/STYLE_|APP_LOAD_/.test(String(error?.message||''))) location.reload();else return startApplication();
        });
    }
}
document.addEventListener('DOMContentLoaded',startApplication,{once:true});
window.addEventListener('lessogro:boot-finished',syncVisibleAudio);
window.addEventListener('lessogro:account-data',event => {
    if (event.detail?.ownerId !== StudyAccount.owner() || !currentUser) return;
    $('display-username').textContent='@'+currentUser;loadUserState();updateProfileUI();refreshStreakUI();
});
window.addEventListener('lessogro:account-status',() => {
    const status = StudyAccount.status();
    let line=$('account-sync-status');
    if (!line) {
        line=document.createElement('div');line.id='account-sync-status';line.className='account-sync-status';line.setAttribute('role','status');
        line.innerHTML='<span></span><button type="button">Yeniden dene</button>';
        line.querySelector('button').onclick=()=>syncCloudAccount().catch(()=>{});
        document.querySelector('.app-container').append(line);
    }
    const cloud=StudyAccount.isCloud(), ready=StudyAccount.isReady();
    const block=cloud && !ready && !StudyAccount.hasCache();
    document.documentElement.dataset.accountPending=String(block);
    if(block)stopFlowAudio();
    document.querySelectorAll('.app-container .page,.bottom-nav').forEach(node=>{
        if(block && !node.inert){node.dataset.accountInert='1';node.inert=true;}
        else if(!block && node.dataset.accountInert==='1'){delete node.dataset.accountInert;node.inert=false;}
    });
    line.hidden=!cloud || ready;
    line.querySelector('span').textContent=status.state==='loading' ? 'Hesap verilerin yükleniyor…' : StudyAccount.hasCache() ? 'Son eşitlenen kayıtlar gösteriliyor. Bağlantı gelene kadar ücretsiz alıştırma yapabilirsin.' : 'Hesap verileri yüklenemedi; bakiye ve geçmiş sıfırlanmadı.';
    line.querySelector('button').disabled=status?.state==='loading';
    if(ready)syncVisibleAudio();
});

window.addEventListener('lessogro:cloud-auth', e => {
    const id=e.detail.userId || null;
    if(id!==authAccountOwner){authAccountOwner=id;++cloudAccountVersion;}
    if(e.detail.event==='SIGNED_OUT'){currentUser=null;StudyStorage.removeItem(SESSION_KEY);checkUserSetup();window.dispatchEvent(new Event('lessogro:account-ready'));}
    if (e.detail.event === 'PASSWORD_RECOVERY') { ++cloudAccountVersion; stopFlowAudio(); checkUserSetup(); return; }
    if (e.detail.recovering || SupabaseLeague.passwordRecoveryState?.()?.pending) return;
    if (['INITIAL_SESSION','SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(e.detail.event)) syncCloudAccount().catch(() => {if(document.documentElement.dataset.boot !== 'loading') showToast('Hesap verileri eşitlenemedi. Yeniden dene.');});
});
window.addEventListener('lessogro:auth-dialog', syncVisibleAudio);
window.addEventListener('lessogro:recovery-finished', () => {
    syncCloudAccount({ notify: false }).catch(() => {});
    syncVisibleAudio();
});





// Lig kurulumu/ağ hatası ders akışının girişini engellemez.
async function continueAsGuest() {
    const b=$('auth-guest');b.disabled=true;
    try {
        const p=await SupabaseLeague.enterGuest();await loginSuccess(p.username);
        if(p.localGuest && p.reason==='anonymous_provider_disabled')showToast('Misafir ilerlemen bu cihazda saklanır. Bulut ligi için hesabına giriş yap.');
    } finally {b.disabled=false;}
}
window.addEventListener('lessogro:guest-ready',e=>{if(currentUser===e.detail.username)window.dispatchEvent(new Event('lessogro:account-ready'));});
```

## dersreels/cloze.js

```javascript
/* Lessogro v45 — Adil cevap karşılaştırması ve tek yazım uyarısı.
   StudyBank'teki konu havuzunu kullanır; app.js ve league.js'ten sonra yüklenir. */
(() => {
const TOTAL = 5, TR = 'abcçdefgğhıijklmnoöprsştuüvyz', EN = 'abcdefghijklmnopqrstuvwxyz', DIG = '0123456789', KEY = 'Lessogro_ClozeProg_v1';
const PRAISE = ['Harika gidiyorsun!', 'Tam isabet!', 'Süpersin!', 'Muhteşem!'];
const POINTS_FULL = 100;                       // tur = 100 puan
const g = id => document.getElementById(id);
const lang = f => f?.language === 'en' ? 'en' : 'tr';
const lc = (s, f = S?.q?.f) => String(s).toLocaleLowerCase(lang(f));
const uc = (s, f = S?.q?.f) => String(s).toLocaleUpperCase(lang(f));
const isCh = c => /^[\p{L}\p{N}]$/u.test(c);
const prog = () => {
    try {
        const u = economyOwner(), scoped = KEY + '::' + u;
        const saved = StudyStorage.getItem(scoped);
        if (saved) return JSON.parse(saved) || {};
        if (document.documentElement.dataset.boot !== 'loading' && !cloudMode() && u !== '_guest' && !StudyStorage.getItem(KEY + '::migrated')) {
            const old = JSON.parse(StudyStorage.getItem(KEY)) || {};
            StudyStorage.setItem(scoped, JSON.stringify(old));
            StudyStorage.setItem(KEY + '::migrated', u);
            return old;
        }
    } catch (e) { }
    return {};
};
const saveProg = p => { try { StudyStorage.setItem(KEY + '::' + economyOwner(), JSON.stringify(p)); } catch (e) { } };
let S = null;
let selection = { course:null, unit:'', topic:'', level:'' }, selectionChosen = false;
let viewMode = 'path', scoredRound = null, inkOfferLessonId = '';
let pathOpening = false, inkStartIntent = null;
let inkTimer = 0, inkSyncJob = null, inkBuyBusy = false, inkBuyConfirmation = null;
let lastInkOwner = '', lastInkLevel = null;
let resourcePanel = null;
const PRACTICE_DRAFT_KEY = 'Lessogro_PracticeDraft_v1::', PRACTICE_HISTORY_KEY = 'Lessogro_PracticeHistory_v1::';
const DRAFT_KEY = 'Lessogro_LessonDraft_v1::';
const SELECTION_KEY = 'Lessogro_LessonSelection_v1::';
let selectionOwner = '';
function restoreSelection() {
    selectionOwner = economyOwner();
    let saved = null;
    try { saved = JSON.parse(StudyStorage.getItem(SELECTION_KEY + selectionOwner) || 'null'); } catch (_) {}
    const valid = saved && (saved.course === null || StudyLessons.courses.includes(saved.course));
    selection = valid ? {course:saved.course,unit:typeof saved.unit === 'string' ? saved.unit : '',topic:typeof saved.topic === 'string' ? saved.topic : '',level:typeof saved.level === 'string' ? saved.level : ''}
        : {course:feedCourse() || StudyLessons.courses[0] || null,unit:'',topic:'',level:''};
    selectionChosen = !!valid;
}
function saveSelection() {
    selectionOwner = economyOwner();
    try { StudyStorage.setItem(SELECTION_KEY + selectionOwner,JSON.stringify(selection)); } catch (_) {}
}

const SIKKE = Object.freeze({ prefix:'Lessogro_Sikke_v1::', initial:50, hint:10, reward:10, adMs:2500 });
const DAILY_COINS = Object.freeze({ prefix:'Lessogro_Streak_v1::', testCap:10, login:3, receipts:64 });
let walletOwner = '', walletBalance = 0, walletQueue = Promise.resolve(), hintBusy = false;
const walletInitialising = new Set();
const loginRewardJobs = new Map();
let dailyBoundaryTimer = 0, loginNoticeTimer = 0;
let adJob = null, economyTimer = 0;
// COIN_SVG_INLINE: Özgün Lidya aslan/boğa sikkesi; ağ isteği gerektirmez.
const COIN_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 112 96\" fill=\"none\" role=\"img\" aria-labelledby=\"lydia-coin-title lydia-coin-desc\">\n  <title id=\"lydia-coin-title\">Lidya altın sikkesi</title>\n  <desc id=\"lydia-coin-desc\">Antik bir altın sikkenin üzerinde karşılıklı aslan ve boğa başlarını temsil eden özgün stilize kabartma.</desc>\n  <defs>\n    <linearGradient id=\"coin-gold\" x1=\"20\" y1=\"9\" x2=\"88\" y2=\"91\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#fff0ad\"/><stop offset=\".23\" stop-color=\"#dfb855\"/><stop offset=\".5\" stop-color=\"#f3d582\"/><stop offset=\".78\" stop-color=\"#b7842e\"/><stop offset=\"1\" stop-color=\"#74501c\"/>\n    </linearGradient>\n    <linearGradient id=\"coin-field\" x1=\"35\" y1=\"14\" x2=\"75\" y2=\"80\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#f7dea1\"/><stop offset=\".45\" stop-color=\"#d0a64e\"/><stop offset=\"1\" stop-color=\"#be8c35\"/>\n    </linearGradient>\n    <linearGradient id=\"coin-relief\" x1=\"37\" y1=\"24\" x2=\"74\" y2=\"68\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#fff0b6\"/><stop offset=\".55\" stop-color=\"#e7bf6a\"/><stop offset=\"1\" stop-color=\"#bd8837\"/>\n    </linearGradient>\n  </defs>\n  <path d=\"M55 3C77 1 96 10 104 30c9 21 5 40-10 52C82 93 62 95 42 92 20 90 7 78 4 60 1 43 7 26 19 15 29 6 42 4 55 3Z\" fill=\"#503816\" opacity=\".25\" transform=\"translate(0 2)\"/>\n  <path d=\"M55 3C77 1 96 10 104 30c9 21 5 40-10 52C82 93 62 95 42 92 20 90 7 78 4 60 1 43 7 26 19 15 29 6 42 4 55 3Z\" fill=\"url(#coin-gold)\" stroke=\"#9a7129\" stroke-width=\"1.5\"/>\n  <path d=\"M54 9C75 7 92 15 99 33c7 17 4 34-9 45C77 88 59 89 43 86 24 84 13 75 10 58 7 42 15 27 25 18 33 12 43 10 54 9Z\" fill=\"url(#coin-field)\" stroke=\"#fff0b0\" stroke-opacity=\".65\" stroke-width=\"2\"/>\n  <path d=\"M20 29C30 13 49 10 68 11M15 64c5 15 17 22 34 23\" stroke=\"#fff5c8\" stroke-opacity=\".52\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <g fill=\"none\" stroke=\"#8d6021\" stroke-opacity=\".34\" stroke-linecap=\"round\">\n    <path d=\"m22 17 2 3m10-8 1 3m49 1-1 3m15 10-3 1m5 33-3-1m-15 21-2-3m-36 10 1-3m-30-16 3-1m-7-23 3 1\"/>\n    <path d=\"m21 75 6 1m61-8 4 2m-9-44 4-1m-61 5 4-3\" stroke-opacity=\".22\"/>\n  </g>\n  <!-- Aslan: sağa bakan baş, kıvrımlı yele, kabartma kaş ve ağız. -->\n  <path d=\"M30 30c-6 1-11 7-13 14-3 10 1 22 10 26l13-2 8-7-2-8 9-7-2-6-9-3-4-8-10 1Z\" fill=\"#916224\" opacity=\".6\" transform=\"translate(1.4 1.7)\"/>\n  <path d=\"M30 30c-6 1-11 7-13 14-3 10 1 22 10 26l13-2 8-7-2-8 9-7-2-6-9-3-4-8-10 1Z\" fill=\"url(#coin-relief)\" stroke=\"#a4762d\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\n  <g stroke=\"#916323\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M32 34c-6 2-9 6-10 11m7-8-4 10m2-1-5 8m7-2-5 9m8-5-4 10m8-7-2 7\"/>\n    <path d=\"m36 37 7 1 5 4-8 2-3 8 4 8 7-1M43 47l7-1m-10 9 6-2M32 30l1-7 7 6\" fill=\"none\"/>\n  </g>\n  <path d=\"m36 35 7 1m-3 4 3 1m-15 7-5 9m8-4-3 9\" stroke=\"#fff1b9\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <circle cx=\"43\" cy=\"41\" r=\"1.6\" fill=\"#71501f\"/>\n  <path d=\"m52 41 2 4-4 2m-7 12 5-1\" stroke=\"#72501c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <!-- Boğa: sola bakan baş, kıvrık boynuzlar, kulak ve boyun çizgileri. -->\n  <path d=\"m70 35 9-5 10 7 4 24-9 8-14-5-1-10-12-5 1-8 10-3 2-3Z\" fill=\"#916224\" opacity=\".6\" transform=\"translate(1.4 1.7)\"/>\n  <path d=\"m70 35 9-5 10 7 4 24-9 8-14-5-1-10-12-5 1-8 10-3 2-3Z\" fill=\"url(#coin-relief)\" stroke=\"#a4762d\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\n  <path d=\"M71 36c-5-1-8-5-6-11 3 5 6 6 10 5m3 2c-1-6 2-10 7-11-2 6-2 10 1 15m-5 2 9-1-5 8\" fill=\"url(#coin-relief)\" stroke=\"#956927\" stroke-width=\"1.9\" stroke-linejoin=\"round\"/>\n  <path d=\"m69 41-7 2-2 5 9 2 5 9m4-12 3 16m3-18 3 17m-14-3 2 9\" stroke=\"#946625\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"m74 38-6 3m11 7 2 12m5-12 1 9\" stroke=\"#fff0b6\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <circle cx=\"69\" cy=\"44\" r=\"1.6\" fill=\"#71501f\"/>\n  <path d=\"m59 44-1 4 6 2m-1-7h2\" stroke=\"#72501c\" stroke-width=\"1.7\" stroke-linecap=\"round\"/>\n  <path d=\"M28 75c15 3 39 3 57-1\" stroke=\"#9d702b\" stroke-width=\"4.8\" stroke-linecap=\"round\"/>\n  <path d=\"M29 73c17 2 38 2 55-1\" stroke=\"#f7dda0\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>\n</svg>";
function coinIcon(prefix) {
    return COIN_SVG.replace(/\b(lydia-coin-title|lydia-coin-desc|coin-gold|coin-field|coin-relief)\b/g, id => prefix + '-' + id)
        .replace('<svg ', '<svg class="cz-coin" ');
}

const SVG = (p) => `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICON_MUSIC = SVG('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>');
const MUSIC_BUTTON_CONTENT = ICON_MUSIC.replace('<svg ', '<svg class="focus-music-icon" aria-hidden="true" ') + '<span class="focus-music-dot" aria-hidden="true"></span>';

const MASCOT = `<div id="cz-mascot" class="cz-mascot"><div class="cz-owl-breathe"><img class="cz-owl-image" src="mascot-owl.png" alt="Lessogro baykuş maskotu" decoding="async"></div></div>`;

const INK_DROP = '<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M12 2C9 7 4 12 4 18a8 8 0 0 0 16 0c0-6-5-11-8-16Z"/></svg>';
function inkPanel(id, compact = false) {
    const drops = `<span class="cz-ink-drops" aria-hidden="true">${Array.from({length:5},() => '<span class="cz-ink-drop">' + INK_DROP + '</span>').join('')}</span>`;
    const count = '<strong class="cz-ink-count">—</strong>';
    const level = compact ? count + drops : '<div class="cz-ink-level">' + count + drops + '</div>';
    const tools = compact ? '' : `<div class="cz-ink-tools"><button type="button" id="cz-ink-buy-path" class="cz-ink-buy"><span class="cz-ink-buy-title">+1 Mürekkep</span><span class="cz-ink-buy-price"><span aria-hidden="true">${coinIcon('ink-buy')}</span><span>· 30 Sikke</span></span></button><button type="button" id="cz-practice-path" class="cz-practice-btn"><span>Ücretsiz</span> <span>Alıştırma</span></button></div>`;
    return `<section id="${id}" class="cz-ink-panel${compact ? ' is-compact' : ''}" aria-label="Mürekkep durumu"><span class="cz-inkwell" aria-hidden="true"></span><div class="cz-ink-copy"><span class="cz-ink-label">Mürekkep</span>${level}<p class="cz-ink-timer"></p></div>${tools}</section>`;
}
const MARKUP = `<div class="cz-wrap">
<div class="cz-brand-row"><div class="cz-brand">Lesso<span>gro</span></div><button type="button" id="cz-resource-pill" class="cz-resource-pill" aria-label="Sikke ve Mürekkep kaynaklarını göster" aria-haspopup="dialog" aria-controls="cz-resource-dialog" aria-expanded="false"><span class="cz-resource-coins"><span aria-hidden="true">${coinIcon('capsule')}</span><strong id="cz-resource-coins">—</strong></span><span class="cz-resource-divider" aria-hidden="true"></span><span class="cz-resource-ink"><span class="cz-inkwell" aria-hidden="true"></span><strong id="cz-resource-ink">—</strong></span><span class="cz-resource-chevron" aria-hidden="true">${SVG('<path d="m9 5 7 7-7 7"/>')}</span></button></div>
<div class="cz-heading" data-path-header="true"><div class="cz-tabs" role="tablist" aria-label="Test ve lig"><button type="button" id="cz-tab-quiz" class="cz-tabbtn on" role="tab" aria-controls="cz-quizview" aria-selected="true" tabindex="0"><span data-ico="pencil" data-size="16"></span>Test</button><button type="button" id="cz-tab-board" class="cz-tabbtn" role="tab" aria-controls="cz-boardview" aria-selected="false" tabindex="-1"><span data-ico="trophy" data-size="16"></span>Lig</button></div></div>
<div id="cz-quizview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-quiz">
<div id="cz-test-top" class="cz-top" hidden><button type="button" id="cz-close" class="cz-close" aria-label="Ders yoluna geri dön">${SVG('<path d="m15 5-7 7 7 7"/>')}</button><h2 class="cz-test-heading">Test</h2><button type="button" id="cz-quiz-resources" class="cz-quiz-resources" aria-label="Test kaynaklarını aç" aria-haspopup="dialog" aria-controls="cz-resource-dialog" aria-expanded="false"><span class="cz-quiz-coin cz-resource-coins"><span aria-hidden="true">${coinIcon('quiz-capsule')}</span><strong id="cz-quiz-coins">—</strong></span><span class="cz-resource-divider" aria-hidden="true"></span><span class="cz-quiz-ink cz-resource-ink"><span class="cz-inkwell" aria-hidden="true"></span><strong id="cz-quiz-ink">—</strong></span></button></div>
<div id="cz-question-progress" class="cz-question-progress" hidden><div class="cz-bar" role="progressbar" aria-label="Test sorusu ilerlemesi" aria-valuemin="0" aria-valuemax="5"><div id="cz-fill" class="cz-fill"></div></div><span id="cz-step" aria-live="polite">—</span></div><div hidden>${inkPanel('cz-ink-header',true)}</div>
<div id="cz-economy-home" hidden></div><div id="cz-economy" class="cz-economy"><div class="cz-wallet">${coinIcon('wallet')}<span class="cz-balance-label">Sikke<span id="cz-balance" aria-live="polite" aria-atomic="true">—</span></span></div><button type="button" id="cz-watch-ad" class="cz-ad-btn" aria-haspopup="dialog" aria-controls="cz-ad-modal"><span aria-hidden="true">🎬</span><span>Reklam İzle<small>+10 Sikke</small></span></button><p id="cz-economy-status" class="cz-economy-status" role="status" hidden></p></div>
<p id="cz-path-notice" class="cz-path-notice" role="status" aria-live="polite" hidden></p><details id="cz-selection" class="cz-selection"><summary aria-label="Ders ve konu seçimi"><span class="cz-selection-caption">Ders</span><strong id="cz-selection-label">Tüm dersler</strong></summary><div class="cz-selection-fields"><label>Ders<select id="cz-course-select" aria-label="Test dersi"></select></label><label id="cz-unit-field" hidden>Ünite<select id="cz-unit-select" aria-label="Test ünitesi"></select></label><label>Konu<select id="cz-topic-select" aria-label="Test konusu"></select></label><label id="cz-level-field" hidden>Seviye<select id="cz-level-select" aria-label="İngilizce seviyesi"></select></label><button type="button" id="cz-start-selection" class="cz-selection-start">Ders Yolunu Göster</button></div><p id="cz-selection-progress" class="cz-selection-progress"></p></details><div id="cz-path"></div><div id="cz-stage" class="cz-stage" hidden><div id="cz-question-context" class="cz-question-context">${MASCOT}<div class="cz-question-context-copy"><div id="cz-course" class="cz-course"></div><h2 id="cz-lesson-title" class="cz-lesson-title"></h2><div id="cz-poolmeta" class="cz-poolmeta"></div></div></div>
<div id="cz-play"><p id="cz-practice-badge" class="cz-practice-badge" hidden>ÜCRETSİZ ALIŞTIRMA · Puan ve ödül yok</p><figure class="cz-visual" hidden><img id="cz-art" alt="" decoding="async" hidden><figcaption><span id="cz-artcap">Konu görseli</span><span id="cz-artcredit" class="photo-credit"></span></figcaption></figure><p id="cz-sentence" class="cz-sentence"></p><div id="cz-prompt" class="cz-prompt"></div>
<div id="cz-cloze"><div id="cz-answer-boxes" class="cz-answer-boxes" role="group" aria-label="Cevap kutuları" hidden></div><input id="cz-input" class="cz-hid" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cevabı yaz">
<label class="cz-text-answer" for="cz-answer-text">Cevabın<input id="cz-answer-text" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="160" placeholder="Cevabı yaz" aria-describedby="cz-hint-letters cz-question-notice"></label><p id="cz-hint-letters" class="cz-hint-letters" aria-live="polite" hidden></p><div id="cz-bank" class="cz-bank"></div>
</div>
<div id="cz-mc" role="group" aria-label="Seçenekler"></div><div class="cz-actions cz-answer-controls"><button type="button" id="cz-del" class="cz-del" aria-label="Son harfi sil"><span data-ico="backsp" data-size="22"></span></button><button type="button" id="cz-check" class="cz-check" disabled><span data-ico="checkc" data-size="20"></span><span>Kontrol et</span></button></div><div class="cz-tools"><button type="button" id="cz-hint-btn" class="cz-hint-btn" aria-describedby="cz-question-notice"><span aria-hidden="true">💡</span><span id="cz-hint-label">İpucu Kullan</span><span id="cz-hint-cost" class="cz-hint-cost"></span></button><button type="button" id="cz-low-balance" class="cz-resource-link" aria-haspopup="dialog" aria-controls="cz-resource-dialog" hidden>İpucu için Sikke yetersiz · Kaynakları aç</button></div><p id="cz-question-notice" class="cz-question-notice" role="status" hidden></p></div>
<div id="cz-end" class="cz-end" hidden></div></div>
<section id="cz-ink-pause" class="cz-ink-pause" role="region" aria-labelledby="cz-ink-pause-title" hidden><h2 id="cz-ink-pause-title" class="cz-ink-pause-title" tabindex="-1">Mürekkep bitti</h2><div class="cz-ink-pause-art"><span class="cz-inkwell is-empty" aria-hidden="true"></span></div><p id="cz-ink-pause-description" class="cz-ink-pause-description"></p><p id="cz-ink-pause-timer" class="cz-ink-timer" aria-live="off"></p><p id="cz-ink-checkpoint" class="cz-ink-pause-description" hidden></p><div id="cz-ink-answerfeedback" class="cz-ink-answerfeedback" hidden></div><div class="cz-ink-pause-actions"><button type="button" id="cz-ink-resume" class="cz-ghost2" disabled>Teste Devam Et</button><button type="button" id="cz-ink-buy" class="cz-ink-buy">+1 Mürekkep · 30 Sikke</button><button type="button" id="cz-ink-practice" class="cz-practice-btn">Ücretsiz Alıştırma</button><button type="button" id="cz-ink-path-btn" class="cz-ghost2">Ders Yoluna Dön</button><button type="button" id="cz-ink-league" class="cz-ghost2">Ligi Gör</button></div></section><div id="cz-drawer" class="cz-drawer" aria-live="polite"></div></div>
<div id="cz-boardview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-board" hidden><div id="cz-board" class="cz-board"></div></div></div>
<div id="cz-resource-overlay" class="cz-resource-overlay" hidden><section id="cz-resource-dialog" class="cz-resource-sheet" role="dialog" aria-modal="true" aria-labelledby="cz-resource-title" aria-describedby="cz-resource-description" tabindex="-1"><div class="cz-resource-heading"><h2 id="cz-resource-title">Kaynaklar</h2><button type="button" id="cz-resource-close" aria-label="Kaynak panelini kapat">${SVG('<path d="m6 6 12 12M18 6 6 18"/>')}</button></div><p id="cz-resource-description">Test girişleri ücretsiz. Mürekkebini bekleyerek veya isteğe bağlı bir kademe satın alarak yenileyebilirsin.</p><div id="cz-resource-wallet-slot"></div>${inkPanel('cz-ink-path')}</section></div>
<div id="cz-ad-modal" class="cz-ad-modal" role="dialog" aria-modal="true" aria-labelledby="cz-ad-title" aria-describedby="cz-ad-description" hidden><div class="cz-ad-dialog" tabindex="-1"><div class="cz-ad-heading">${coinIcon('ad')}<h2 id="cz-ad-title">Reklam simülasyonu</h2><button type="button" id="cz-ad-close" class="cz-ad-close" aria-label="Simülasyonu kapat">✕</button></div><p id="cz-ad-description">Bu bir reklam demosudur. 2,5 saniyelik simülasyonu tamamlayarak 10 Sikke kazanabilirsin. Kapatırsan veya uygulamadan ayrılırsan ödül verilmez.</p><div id="cz-ad-stage" class="cz-ad-stage"><div class="cz-ad-loader" aria-hidden="true"></div><strong id="cz-ad-countdown" role="status">+10 Sikke</strong><progress id="cz-ad-progress" max="100" value="0" aria-label="Reklam simülasyonu ilerlemesi"></progress></div><button type="button" id="cz-ad-start" class="cz-ad-start">Simülasyonu Başlat (+10 Sikke)</button></div></div>`;

// ---------- Yerel Sikke cüzdanı: lig puanından bağımsız ----------
const cloudMode = () => !!window.StudyAccount?.isCloud();
const cloudReady = () => !cloudMode() || StudyAccount.isReady();
function economyOwner() {
    try { return StudyAccount.owner() || me() || 'guest'; } catch { return 'guest'; }
}
function cloudOperation(kind,id,payload={}) {
    return StudyAccount.operation(kind,id,payload).then(outcome => {refreshWallet();return outcome;}).catch(() => ({ok:false,reason:'connection'}));
}
const walletKey = owner => SIKKE.prefix + owner;
const dailyKey = owner => DAILY_COINS.prefix + owner;
function localRewardDay(date = null) {
    if (cloudMode() && StudyAccount.snapshot()) return StudyAccount.day(date || new Date(StudyAccount.now()));
    date ||= new Date();
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0')
        + '-' + String(date.getDate()).padStart(2, '0'); // UTC/toISOString kullanılmaz.
}
const validRewardDay = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
function legacyBalance(owner) {
    const raw = StudyStorage.getItem(walletKey(owner));
    const value = raw !== null && /^\d+$/.test(raw) ? Number(raw) : NaN;
    return Number.isSafeInteger(value) && value >= 0 ? value : null;
}
function rawDailyRecord(owner) {
    const raw = StudyStorage.getItem(dailyKey(owner));
    if (raw === null) return {};
    try {
        const record = JSON.parse(raw);
        if (record && typeof record === 'object' && !Array.isArray(record)) return record;
    } catch { }
    // Bozuk günlük kayıt yeniden ücretsiz ödül üretmesin; cüzdanın eski bakiyesi korunur.
    return { rewardDay:localRewardDay(), dailyTestCoinsEarned:DAILY_COINS.testCap,
        lastLoginDate:localRewardDay(), ink:null };
}
function storedBalance(owner) {
    const value = rawDailyRecord(owner).walletBalance;
    return Number.isSafeInteger(value) && value >= 0 ? value : legacyBalance(owner);
}
const readBalance = owner => storedBalance(owner) ?? (cloudMode() ? null : SIKKE.initial); // 0 bakiye yeniden 50 olmaz.
function readDailyRecord(owner) {
    const record = rawDailyRecord(owner), today = localRewardDay();
    const savedDay = validRewardDay(record.rewardDay) ? record.rewardDay : today;
    const earned = record.dailyTestCoinsEarned === undefined ? 0 : record.dailyTestCoinsEarned;
    const safeEarned = Number.isInteger(earned) && earned >= 0 && earned <= DAILY_COINS.testCap
        ? earned : DAILY_COINS.testCap;
    const lastLoginDate = record.lastLoginDate === undefined || record.lastLoginDate === '' ? ''
        : validRewardDay(record.lastLoginDate) ? record.lastLoginDate : today;
    return { ...record, economyVersion:1, walletBalance:readBalance(owner),
        rewardDay:savedDay < today ? today : savedDay,
        dailyTestCoinsEarned:savedDay < today ? 0 : safeEarned,
        lastLoginDate,
        rewardedTestRounds:Array.isArray(record.rewardedTestRounds)
            ? record.rewardedTestRounds.filter(id => typeof id === 'string' && id.length > 0 && id.length <= 160)
                .slice(-DAILY_COINS.receipts) : [] };
}
function economyNotice(text = '', ms = 0) {
    clearTimeout(economyTimer);
    const line = g('cz-economy-status'); if (!line) return;
    line.textContent = text; line.hidden = !text;
    const pathLine = g('cz-path-notice');
    if (pathLine) { pathLine.textContent = text; pathLine.hidden = !text || viewMode !== 'path' || g('cz-quizview').hidden || !!resourcePanel; }
    syncQuestionNotice();
    if (text && ms) economyTimer = setTimeout(() => { economyNotice(); updateHint(); }, ms);
}
// Küçük işlem geri bildirimi; reklam/yenileme kontrolleri kaynak panelinde kalır.
function syncQuestionNotice() {
    const line = g('cz-question-notice'); if (!line) return;
    const text = (!S?.locked && S?.q?.spellingNotice) || g('cz-economy-status')?.textContent || '';
    line.textContent = text;
    line.hidden = !text || text === 'Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.'
        || viewMode !== 'quiz' || g('cz-quizview').hidden || !!resourcePanel;
}
function refreshWallet() {
    walletOwner = economyOwner(); walletBalance = readBalance(walletOwner);
    // Başlangıç kaydı da harcamalarla aynı kilitte yapılır; diğer sekmenin yeni bakiyesini ezmez.
    if (document.documentElement.dataset.boot !== 'loading' && !cloudMode() && storedBalance(walletOwner) === null && !walletInitialising.has(walletOwner)) {
        const owner = walletOwner; walletInitialising.add(owner);
        changeWallet(owner, () => ({ delta:0 })).finally(() => walletInitialising.delete(owner));
    }
    if (g('cz-balance')) g('cz-balance').textContent = walletBalance === null ? '—' : String(walletBalance);
    if (g('cz-resource-coins')) g('cz-resource-coins').textContent = walletBalance === null ? '—' : String(walletBalance);
    if (g('cz-quiz-coins')) g('cz-quiz-coins').textContent = walletBalance === null ? '—' : String(walletBalance);
    if (g('cz-watch-ad')) g('cz-watch-ad').disabled = !!adJob;
    updateHint(); refreshInk();
}

// Yalnız görünüm: mevcut kaynak kontrolleri taşınır, bakiye/işlem mantığı çoğaltılmaz.
function syncResourceVisibility() {
    const path = viewMode === 'path' && !g('cz-quizview').hidden;
    g('cz-resource-pill').hidden = !path;
    g('cloze-page').querySelector('.cz-brand-row').hidden = !path;
    g('cloze-page').querySelector('.cz-heading').dataset.pathHeader = String(path);
    const solving = viewMode !== 'path' && !g('cz-quizview').hidden;
    g('cloze-page').querySelector('.cz-wrap').dataset.solving = String(solving);
    g('cloze-page').querySelector('.cz-heading').hidden = solving;
    g('cz-quiz-resources').hidden = !solving;
    const line = g('cz-path-notice');
    line.hidden = !path || !line.textContent || !!resourcePanel;
    syncQuestionNotice(); updateCheckButton();
}
function closeResources(restoreFocus = true) {
    const job = resourcePanel; if (!job) return;
    resourcePanel = null;
    document.removeEventListener('keydown',job.keyboard,true);
    g('cz-resource-overlay').hidden = true;
    g('cz-resource-pill').setAttribute('aria-expanded','false');
    g('cz-quiz-resources').setAttribute('aria-expanded','false');
    g('cz-economy-home').after(g('cz-economy'));
    g('cz-ink-path').hidden = true;
    job.inert.forEach(([node,previous]) => { node.inert = previous; });
    syncResourceVisibility();
    if (restoreFocus && !g('cz-quizview').hidden && g('cloze-page').classList.contains('active')) {
        const trigger = job.trigger?.isConnected && !job.trigger.hidden ? job.trigger : g(viewMode === 'path' ? 'cz-resource-pill' : 'cz-quiz-resources');
        if (!trigger.hidden) trigger.focus({preventScroll:true});
    }
}
function openResources(trigger) {
    if (resourcePanel || !['path','quiz','result','paused'].includes(viewMode) || g('cz-quizview').hidden || !g('cloze-page').classList.contains('active')
        || document.hidden || adJob || inkBuyConfirmation) return;
    const overlay = g('cz-resource-overlay'), dialog = g('cz-resource-dialog');
    const job = {owner:economyOwner(),trigger:trigger instanceof HTMLElement ? trigger : g(viewMode === 'path' ? 'cz-resource-pill' : 'cz-quiz-resources'),inert:[]};
    job.keyboard = event => {
        if (resourcePanel !== job) return;
        if (event.key === 'Escape') {event.preventDefault();event.stopImmediatePropagation();closeResources();return;}
        if (event.key !== 'Tab') return;
        const buttons = [...dialog.querySelectorAll('button:not(:disabled)')].filter(button => button.getClientRects().length && !button.closest('[hidden]'));
        const first = buttons[0], last = buttons[buttons.length-1];
        if (!first) {event.preventDefault();dialog.focus();return;}
        if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {event.preventDefault();last.focus();}
        else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {event.preventDefault();first.focus();}
    };
    resourcePanel = job;
    [g('cloze-page').querySelector('.cz-wrap'),document.querySelector('.bottom-nav')].filter(Boolean).forEach(node => {job.inert.push([node,node.inert]);node.inert = true;});
    g('cz-resource-wallet-slot').append(g('cz-economy'));
    g('cz-ink-path').hidden = false; overlay.hidden = false;
    g('cz-resource-pill').setAttribute('aria-expanded','true');
    g('cz-quiz-resources').setAttribute('aria-expanded','true');
    document.addEventListener('keydown',job.keyboard,true);
    refreshWallet(); syncResourceVisibility(); g('cz-resource-close').focus({preventScroll:true});
}
// Aynı owner için bütün cüzdan işlemleri aynı Web Lock'u kullanır.
// Bakiye ve günlük makbuz tek StudyStorage kaydına birlikte yazılır; ayrı iki yazımın
// arasında kapanan sayfa çift ödül oluşturamaz. Eski Sikke anahtarı sayısal aynadır.
function changeWallet(owner, operation) {
    if(document.documentElement.dataset.boot==='loading') return Promise.resolve({ok:false,reason:'loading'});
    // Auth hesabında bakiye yalnız sunucunun adlandırılmış atomik işlemleriyle değişir.
    if (cloudMode()) return Promise.resolve({ok:false,reason:'cloud_required'});
    const commit = locked => {
        if (owner !== economyOwner()) return { ok:false, reason:'changed' };
        const record = readDailyRecord(owner), balance = record.walletBalance, plan = operation(balance, record);
        if (!plan) return { ok:false, reason:'cancelled' };
        if (!Number.isSafeInteger(plan.delta)) return { ok:false, reason:'balance' };
        // Kilit olmadan pozitif bakiye artışı verilmez; uygulamanın diğer ekranları çalışır.
        if ((plan.delta > 0 || plan.requireLock) && !locked) return { ok:false, reason:'lock' };
        const value = balance + plan.delta;
        if (!Number.isSafeInteger(value) || value < 0) return { ok:false, reason:'balance' };
        const key = dailyKey(owner), previous = StudyStorage.getItem(key);
        const next = { ...record, ...plan.record, walletBalance:value };
        if (!Number.isInteger(next.dailyTestCoinsEarned) || next.dailyTestCoinsEarned < 0
            || next.dailyTestCoinsEarned > DAILY_COINS.testCap || !validRewardDay(next.rewardDay)
            || (next.lastLoginDate !== '' && !validRewardDay(next.lastLoginDate)))
            return { ok:false, reason:'record' };
        const persistent = StudyStorage.setItem(key, JSON.stringify(next));
        if (plan.requirePersistent && !persistent) {
            // StudyStorage belleğe düşmüş olsa da kalıcı makbuz yoksa günlük ödül verilmez.
            if (previous === null) StudyStorage.removeItem(key); else StudyStorage.setItem(key, previous);
            refreshWallet();
            return { ok:false, reason:'storage' };
        }
        StudyStorage.setItem(walletKey(owner), String(value)); // Eski sayısal bakiye ile uyumluluk.
        plan.apply?.(); // Ücret ve soruya ait ipucu aynı senkron işlemde tamamlanır.
        refreshWallet();
        return { ok:true, balance:value, persistent, delta:plan.delta, result:plan.result || null };
    };
    const run = () => navigator.locks?.request
        ? navigator.locks.request('lessogro-sikke:' + walletKey(owner), { mode:'exclusive' }, lock => commit(!!lock))
        : commit(false);
    const task = walletQueue.then(run).catch(() => ({ ok:false, reason:'storage' }));
    walletQueue = task.then(() => {});
    return task;
}

// ---------- Kalıcı Mürekkep: Sikke ile aynı kayıt ve aynı Web Lock ----------
function inkState() { return StudyInk.state(readDailyRecord(economyOwner()),cloudMode() ? StudyAccount.now() : Date.now()); }
function inkCountdown(view) {
    if (view.full) return 'Dolu · En fazla 5 kademe';
    const seconds = Math.max(0,Math.ceil(view.remainingMs / 1000));
    return 'Sonraki +1: ' + Math.floor(seconds / 60).toString().padStart(2,'0') + ':' + (seconds % 60).toString().padStart(2,'0');
}
function refreshInk(allowSync = true) {
    if (!window.StudyInk || !g('cz-ink-header')) return;
    const owner = economyOwner();
    if (cloudMode() && !StudyAccount.hasCache()) {
        for (const id of ['cz-resource-ink','cz-quiz-ink']) g(id).textContent='—/5';
        document.querySelectorAll('#cloze-page .cz-ink-buy').forEach(button=>{button.disabled=true;});
        return;
    }
    const view = inkState();
    const lost = lastInkOwner === owner && lastInkLevel !== null && view.level < lastInkLevel;
    const capsule = g('cz-resource-pill'), quizCapsule = g('cz-quiz-resources');
    g('cz-resource-ink').textContent = view.level + '/5';
    g('cz-quiz-ink').textContent = view.level + '/5';
    quizCapsule.setAttribute('aria-label',walletBalance + ' Sikke. Mürekkep: ' + view.level + ' / 5. ' + inkCountdown(view) + '. Kaynak seçeneklerini aç');
    quizCapsule.title = inkCountdown(view);
    quizCapsule.querySelector('.cz-inkwell').classList.toggle('is-empty',view.level === 0);
    if (lost) {quizCapsule.classList.remove('is-losing');void quizCapsule.getBoundingClientRect();quizCapsule.classList.add('is-losing');setTimeout(() => quizCapsule.classList.remove('is-losing'),700);}
    capsule.setAttribute('aria-label',walletBalance + ' Sikke. Mürekkep: ' + view.level + ' / 5. Kaynak seçeneklerini aç');
    capsule.title = inkCountdown(view);
    capsule.querySelector('.cz-inkwell').classList.toggle('is-empty',view.level === 0);
    if (lost) {capsule.classList.remove('is-losing');void capsule.getBoundingClientRect();capsule.classList.add('is-losing');setTimeout(() => capsule.classList.remove('is-losing'),700);}
    [g('cz-ink-header'),g('cz-ink-path')].forEach(panel => {
        panel.classList.toggle('is-empty',view.level === 0);
        panel.setAttribute('aria-label','Mürekkep: ' + view.level + ' / 5. ' + inkCountdown(view));
        panel.querySelector('.cz-ink-count').textContent = view.level + ' / 5';
        panel.querySelector('.cz-ink-timer').textContent = inkCountdown(view);
        const well = panel.querySelector('.cz-inkwell'); well.classList.toggle('is-empty',view.level === 0);
        panel.querySelectorAll('.cz-ink-drop').forEach((drop,index) => {
            drop.classList.toggle('is-filled',index < view.level);
            if (lost && index >= view.level && index < lastInkLevel) {
                drop.classList.remove('is-lost'); void drop.getBoundingClientRect(); drop.classList.add('is-lost');
                setTimeout(() => drop.classList.remove('is-lost'),700);
            }
        });
        if (lost) { panel.classList.remove('is-losing'); void panel.getBoundingClientRect(); panel.classList.add('is-losing'); setTimeout(() => panel.classList.remove('is-losing'),700); }
    });
    lastInkOwner = owner; lastInkLevel = view.level;
    document.querySelectorAll('#cloze-page .cz-ink-buy').forEach(button => {
        button.disabled = inkBuyBusy || view.full || (!cloudMode() && !navigator.locks?.request) || !cloudReady() || !!S?.practice;
        button.title = view.full ? 'Mürekkep zaten 5/5.' : !cloudMode() && !navigator.locks?.request ? 'Güvenli satın alma bu tarayıcıda desteklenmiyor. Ücretsiz alıştırma yapabilirsin.'
            : readBalance(owner) < StudyInk.COST ? 'Bir kademe için 30 Sikke gerekir. Beklemek veya ücretsiz alıştırma yapmak da mümkün.' : 'Onayından sonra 30 Sikke ile yalnızca bir kademe eklenir.';
    });
    g('cz-ink-pause-timer').textContent = inkCountdown(view);
    const resume = g('cz-ink-resume'); resume.disabled = view.level < 1 || !!S?.q?.inkBusy;
    resume.textContent = S && !S.practice && !S.ended ? 'Aynı Teste Devam Et' : 'Teste Başla';
    g('cz-ink-pause').querySelector('.cz-inkwell').classList.toggle('is-empty',view.level === 0);
    if (view.level === 0 && S && S.economyOwner === owner && S.user === me() && !S.practice && !S.ended && viewMode === 'quiz') pauseScored('empty',S);
    if (allowSync && view.needsCommit && !inkSyncJob && cloudReady() && (cloudMode() || navigator.locks?.request)) syncInk();
}
function syncInk() {
    if(document.documentElement.dataset.boot==='loading' && !StudyAccount.isReady())return Promise.resolve(null);
    if (inkSyncJob || !window.StudyInk || (cloudMode() && !StudyAccount.hasCache())) return inkSyncJob || Promise.resolve(null);
    const owner = economyOwner();
    const job = cloudMode() ? StudyAccount.sync().then(() => ({ok:true})) : changeWallet(owner,(_balance,record) => StudyInk.regenerate(record)); inkSyncJob = job;
    job.catch(() => {}).finally(() => { if (inkSyncJob === job) inkSyncJob = null; refreshInk(false); });
    return job;
}
function startInkClock() {
    clearInterval(inkTimer); syncInk(); refreshInk(false);
    if (!document.hidden) inkTimer = setInterval(() => {
        if (g('cloze-page')?.classList.contains('active')) refreshInk();
    },1000);
}
function scoreReady() {
    if (!S || S.practice) return !!S;
    if (!cloudReady()) {economyNotice('Hesap eşitleniyor. Bağlantı gelene kadar ücretsiz alıştırma yapabilirsin.',5000);return false;}
    if (S.paused || S.q?.inkPending || inkState().level < 1) {
        pauseScored(S.q?.inkPending ? 'pending' : 'empty',S); return false;
    }
    return true;
}
function renderInkPause() {
    const offered = inkStartIntent?.owner === economyOwner() && inkStartIntent.user === me()
        ? StudyLessons.getLesson(inkStartIntent.lessonId) : null;
    const round = !offered && S && !S.practice && !S.ended ? S : null, view = inkState();
    const reason = round?.pauseReason || 'empty';
    g('cz-ink-pause-title').textContent = view.level === 0 ? 'Mürekkep bitti' : 'Testin duraklatıldı';
    g('cz-ink-pause-description').textContent = reason === 'storage' || reason === 'lock' || reason === 'pending'
        ? 'Yanlış cevabın kaydı henüz tamamlanmadı. Testin ve kazandığın doğru cevaplar korunuyor. Güvenli kayıt için tekrar deneyebilir veya ücretsiz alıştırmaya geçebilirsin.'
        : 'Her yanlış soru yalnızca bir kademe tüketir. Testin, cevapların ve kazandığın doğru cevaplar korunuyor. Mürekkep 30 dakikada bir yenilenir; satın almak zorunda değilsin.';
    if (!round) g('cz-ink-pause-description').textContent = 'Puanlı bir teste başlamak için en az bir kademe gerekir; başlangıçta Mürekkep harcanmaz. Kayıtlı testin varsa korunur. 30 dakikalık yenilenmeyi bekleyebilir veya ücretsiz alıştırma yapabilirsin.';
    if (offered) g('cz-ink-pause-description').textContent = offered.course + ' · ' + offered.title + ' için Mürekkep bekleniyor. Kayıtlı diğer testin korunur; Mürekkep hazır olduğunda seçtiğin ders açılır. Ücretsiz alıştırma yapabilirsin.';
    else if (view.level > 0 && !round?.q?.inkPending) g('cz-ink-pause-description').textContent = 'Mürekkebin hazır. Cevapların ve tur puanın korunuyor; Aynı Teste Devam Et ile kaldığın yerden sürdürebilirsin.';
    const checkpoint = g('cz-ink-checkpoint'); checkpoint.hidden = !round;
    if (round) checkpoint.textContent = 'Yanıtlanan: ' + Math.min(TOTAL,round.done + (round.q?.feedback ? 1 : 0)) + '/5 · Korunan tur puanı: ' + calcPoints(round.first,round.retryOk,round.total) + '/100 (test bitince kaydedilir).';
    const feedback = g('cz-ink-answerfeedback'), q = round?.q;
    feedback.hidden = !q?.feedback;
    if (q?.feedback) feedback.innerHTML = `<strong>Son cevabın: ${esc(q.lastAnswer || '—')}</strong><p>Doğru cevap: <b lang="${lang(q.f)}">${esc(q.word)}</b></p>${authoredExplanation(q.f) ? '<p>' + authoredExplanation(q.f) + '</p>' : ''}`;
    refreshInk(false);
}
function pauseScored(reason = 'empty',round = S) {
    if (round?.practice) return;
    if (round && !round.ended) {
        round.paused = true; round.pauseReason = reason; persistDraft(false,round);
        if (S !== round) return;
    }
    const wasPaused = viewMode === 'paused'; closeDrawer(); closeAd(false); setView('paused'); renderInkPause();
    if (!wasPaused) g('cz-ink-pause-title').focus({preventScroll:true});
}
async function consumeWrongInk(round,q) {
    if (round.practice || q.inkCharged || q.inkBusy) return;
    q.inkPending = true; q.inkBusy = true; persistDraft(false,round);
    let outcome;
    try {
        outcome = cloudMode() ? await cloudOperation('ink_consume','ink:' + round.clientId + ':' + q.f.key,{roundId:round.clientId,questionKey:q.f.key}) : await changeWallet(round.economyOwner,(_balance,record) => StudyInk.consume(record,round.clientId,q.f.key));
    } catch (_) { outcome = {ok:false,reason:'storage'}; }
    q.inkBusy = false;
    if (round.economyOwner !== economyOwner() || round.user !== me()) return;
    const reason = outcome.result?.reason;
    if (outcome.ok && (reason === 'consumed' || reason === 'duplicate')) {
        q.inkCharged = true; q.inkPending = false;
    }
    const failed = q.inkPending;
    if (failed || inkState().level === 0) { round.paused = true; round.pauseReason = failed ? (outcome.ok ? 'pending' : outcome.reason || 'storage') : 'empty'; }
    persistDraft(false,round); refreshInk(false);
    if (S === round && !round.ended) {
        if (round.paused) pauseScored(round.pauseReason,round);
        else updateFeedbackControls();
    }
}
function updateFeedbackControls() {
    const blocked = !!S && !S.practice && (!!S.q?.inkPending || !!S.q?.inkBusy || S.paused || inkState().level < 1);
    ['cz-next','cz-retry'].forEach(id => { const button = g(id); if (button) button.disabled = blocked; });
}
async function resumeScored() {
    if (inkState().level < 1) return refreshInk();
    if (inkStartIntent?.owner === economyOwner() && inkStartIntent.user === me()) {
        const offered = StudyLessons.getLesson(inkStartIntent.lessonId);
        if (offered && StudyLessons.state(offered,prog()) !== 'locked') return start(offered);
        inkStartIntent = null;
    }
    if (S?.practice) { persistDraft(); S = scoredRound && scoredRound.economyOwner === economyOwner() ? scoredRound : null; }
    if (!S || S.ended || S.economyOwner !== economyOwner() || S.user !== me()) {
        const saved = readDraft();
        if (saved) return resumeDraft();
        const lesson = StudyLessons.getLesson(inkOfferLessonId) || chooseScoredLesson();
        if (lesson) return start(lesson);
        return showPath();
    }
    const round = S, q = S.q;
    if (q?.inkBusy) return;
    if (q?.inkPending) {
        await consumeWrongInk(round,q);
        if (S !== round || q.inkPending || inkState().level < 1) return;
    }
    round.paused = false; round.pauseReason = ''; persistDraft();
    showTab('quiz',true); setView('quiz');
    if (round.done === TOTAL) return finish();
    drawQuestion(q,true);
}
// Yalnız puanlı oturuma dönüş için: karma alıştırma bu seçiciyi kullanmaz.
function chooseScoredLesson() {
    const eligible = eligibleUnits().flatMap(unit => unit.lessons).filter(lesson => StudyLessons.state(lesson,prog()) !== 'locked');
    const offered = StudyLessons.getLesson(inkOfferLessonId);
    if (offered && StudyLessons.state(offered,prog()) !== 'locked' && (viewMode === 'paused' || eligible.some(lesson => lesson.id === offered.id))) return offered;
    const roundLesson = S?.lessonId && StudyLessons.getLesson(S.lessonId);
    if (roundLesson && (viewMode !== 'path' || eligible.some(lesson => lesson.id === roundLesson.id))) return roundLesson;
    const saved = readDraft(), savedLesson = saved && StudyLessons.getLesson(saved.lessonId);
    if (savedLesson && eligible.some(lesson => lesson.id === savedLesson.id)) return savedLesson;
    return eligible[0] || null;
}
function startPractice() {
    if (S?.finalizing) return economyNotice('Test sonucunun kaydı tamamlanıyor; birazdan alıştırmaya geçebilirsin.',4000);
    const pick = StudyPractice.take(me());
    if (pick.length !== TOTAL) return economyNotice('Karma alıştırma için beş kullanılabilir soru bulunamadı.',5000);
    persistDraft(); closeAd(false); economyNotice();
    if (S && !S.practice && !S.ended) scoredRound = S;
    const flip = Math.random() < .5;
    const questions = pick.map((f,k) => makeQ({f,i:f.key},((k % 2 === 0) === flip) ? 'cloze' : 'mc'));
    S = buildRound(null,questions,{practice:true});
    showTab('quiz',true); setView('quiz'); next();
}
function closeInkPurchase(keepBusy = false) {
    const job = inkBuyConfirmation; if (!job) return;
    inkBuyConfirmation = null; job.wrap.classList.remove('active'); job.wrap.querySelectorAll('button').forEach(button => {button.disabled = true;});
    document.removeEventListener('keydown',job.keyboard,true);
    job.inert.forEach(([node,previous]) => { node.inert = previous; });
    setTimeout(() => job.wrap.remove(),200);
    if (!keepBusy) inkBuyBusy = false;
    refreshInk(false);
    if (job.focus?.isConnected && !job.focus.disabled) job.focus.focus({preventScroll:true});
}
function buyInk() {
    if (inkBuyBusy || inkBuyConfirmation || S?.practice) return;
    const owner = economyOwner(), view = inkState();
    if (view.full) return economyNotice('Mürekkep zaten 5/5.',4000);
    if (readBalance(owner) < StudyInk.COST) return economyNotice('Bir kademe için 30 Sikke gerekir. Bekleyebilir veya ücretsiz alıştırma yapabilirsin.',6000);
    if (!cloudReady()) return economyNotice('Hesap eşitlenemedi. Bağlantı gelene kadar ücretsiz alıştırma yapabilirsin.',5000);
    if (!cloudMode() && !navigator.locks?.request) return economyNotice('Güvenli satın alma bu tarayıcıda desteklenmiyor. Ücretsiz alıştırma yapabilirsin.',6000);
    inkBuyBusy = true;
    const transactionId = crypto.randomUUID?.() || 'ink-' + Date.now() + '-' + Math.random().toString(36).slice(2);
    const wrap = document.createElement('div'); wrap.className = 'ask-overlay';
    wrap.innerHTML = '<div class="ask-box" role="dialog" aria-modal="true" aria-labelledby="cz-ink-buy-title" aria-describedby="cz-ink-buy-description"><h4 id="cz-ink-buy-title">Bir kademe Mürekkep eklensin mi?</h4><p id="cz-ink-buy-description">30 Sikke harcanır ve yalnızca +1 Mürekkep eklenir. Tam dolum yapılmaz. Beklemek veya ücretsiz alıştırma yapmak ücretsizdir.</p><div class="ask-actions"><button type="button" class="ask-no">Vazgeç</button><button type="button" class="ask-yes">30 Sikke · +1 Mürekkep</button></div></div>';
    const job = {wrap,owner,transactionId,confirmed:false,focus:document.activeElement,inert:[]};
    job.keyboard = event => {
        if (inkBuyConfirmation !== job) return;
        if (event.key === 'Escape') {event.preventDefault();event.stopImmediatePropagation();closeInkPurchase();}
        if (event.key === 'Tab') {
            const first = wrap.querySelector('.ask-no'), last = wrap.querySelector('.ask-yes');
            if (event.shiftKey && (document.activeElement === first || !wrap.contains(document.activeElement))) {event.preventDefault();last.focus();}
            else if (!event.shiftKey && (document.activeElement === last || !wrap.contains(document.activeElement))) {event.preventDefault();first.focus();}
        }
    };
    [g('cloze-page').querySelector('.cz-wrap'),document.querySelector('.bottom-nav')].filter(Boolean).forEach(node => {job.inert.push([node,node.inert]);node.inert = true;});
    inkBuyConfirmation = job; document.body.append(wrap); document.addEventListener('keydown',job.keyboard,true);
    wrap.querySelector('.ask-no').onclick = () => {if(inkBuyConfirmation === job)closeInkPurchase();};
    wrap.addEventListener('click',event => {if(inkBuyConfirmation === job && event.target === wrap)closeInkPurchase();});
    wrap.querySelector('.ask-yes').onclick = async () => {
        if (job.confirmed || inkBuyConfirmation !== job || owner !== economyOwner()) return;
        job.confirmed = true; wrap.querySelectorAll('button').forEach(button => {button.disabled = true;}); closeInkPurchase(true);
        try {
            const outcome = cloudMode() ? await cloudOperation('ink_purchase','purchase:' + transactionId,{transactionId}) : await changeWallet(owner,(balance,record) => StudyInk.purchase(balance,record,transactionId));
            if (owner !== economyOwner()) return;
            const reason = outcome.result?.reason;
            if (outcome.ok && (reason === 'purchased' || reason === 'duplicate')) {
                if (reason === 'purchased') sfx('coin');
                economyNotice(reason === 'purchased' ? '+1 Mürekkep eklendi. −30 Sikke.' : 'Bu satın alma daha önce işlendi.',6000);
            } else economyNotice(reason === 'full' ? 'Mürekkep zaten 5/5; Sikke harcanmadı.' : reason === 'insufficient' ? 'Yetersiz Sikke; bakiye değişmedi.' : 'Satın alma kaydedilemedi; bakiye değişmedi. Ücretsiz alıştırma yapabilirsin.',6000);
        } finally {inkBuyBusy = false;refreshWallet();if(viewMode === 'paused')renderInkPause();}
    };
    refreshInk(false); requestAnimationFrame(() => {if(inkBuyConfirmation === job){wrap.classList.add('active');wrap.querySelector('.ask-no').focus();}});
}

// ---------- Sınırlı günlük ödüller: cüzdanla aynı kilit ve aynı atomik kayıt ----------
function dailySessionReady() {
    const setup = g('setup-page');
    return document.documentElement.dataset.boot!=='loading' && !document.hidden && (!setup || setup.style.display === 'none');
}
function hideLoginRewardNotice() {
    clearTimeout(loginNoticeTimer);
    const notice = g('cz-login-reward-notice'); if (notice) notice.hidden = true;
}
function showLoginRewardNotice() {
    let notice = g('cz-login-reward-notice');
    if (!notice) {
        notice = document.createElement('div'); notice.id = 'cz-login-reward-notice';
        notice.setAttribute('role', 'status'); notice.setAttribute('aria-live', 'polite');
        notice.setAttribute('aria-atomic', 'true');
        notice.style.cssText = 'position:fixed;top:max(14px,env(safe-area-inset-top));left:50%;'
            + 'transform:translateX(-50%);z-index:10001;max-width:calc(100vw - 32px);'
            + 'box-sizing:border-box;padding:11px 16px;border-radius:16px;'
            + 'background:var(--app-accent-bg,#201b11);border:1px solid var(--app-accent-border,#8a642c);'
            + 'color:var(--app-accent-text,#fbbf24);font:600 13px/1.45 system-ui,sans-serif;text-align:center;'
            + 'box-shadow:var(--app-shadow,0 8px 28px rgba(0,0,0,.25));pointer-events:none';
        document.body.append(notice);
    }
    clearTimeout(loginNoticeTimer);
    notice.textContent = 'Günlük Giriş Ödülü: +3 Sikke 🪙'; notice.hidden = false;
    loginNoticeTimer = setTimeout(hideLoginRewardNotice, 2000);
}
function claimDailyLogin() {
    if (cloudMode()) {
        if (!StudyAccount.isReady() || !dailySessionReady()) return Promise.resolve({ok:false,reason:'loading'});
        const day=StudyAccount.day(),owner=economyOwner();
        if(StudyAccount.snapshot()?.daily?.lastLoginDate>=day)return Promise.resolve({ok:true,result:{coins:0,reason:'claimed'}});
        if(loginRewardJobs.has(owner))return loginRewardJobs.get(owner);
        const job=cloudOperation('login','login:' + day,{day}).then(outcome=>{
            if(owner===economyOwner() && dailySessionReady() && outcome.ok && outcome.result?.coins>0){showLoginRewardNotice();sfx('coin');}
            return outcome;
        }).finally(()=>{if(loginRewardJobs.get(owner)===job)loginRewardJobs.delete(owner);});
        loginRewardJobs.set(owner,job);return job;
    }
    if (!dailySessionReady()) return Promise.resolve({ ok:false, reason:'inactive' });
    const owner = economyOwner();
    if (loginRewardJobs.has(owner)) return loginRewardJobs.get(owner);
    const job = changeWallet(owner, (_balance, record) => {
        if (!dailySessionReady()) return null;
        const today = localRewardDay();
        if (record.rewardDay > today || record.lastLoginDate >= today)
            return { delta:0, result:{ kind:'login', coins:0, reason:'claimed' } };
        return { delta:DAILY_COINS.login, requirePersistent:true,
            record:{ lastLoginDate:today }, result:{ kind:'login', coins:DAILY_COINS.login } };
    }).then(outcome => {
        if (outcome.ok && outcome.result?.coins > 0 && owner === economyOwner() && dailySessionReady()) {
            showLoginRewardNotice(); sfx('coin');
        }
        return outcome;
    }).finally(() => { if (loginRewardJobs.get(owner) === job) loginRewardJobs.delete(owner); });
    loginRewardJobs.set(owner, job);
    return job;
}
function scheduleDailyBoundary() {
    clearTimeout(dailyBoundaryTimer);
    if (document.hidden) return;
    if (cloudMode()) {
        // Hesabın saat dilimi cihaz değişince değişmez; en yakın gün sınırını bul.
        const now=StudyAccount.now(),today=StudyAccount.day(new Date(now));
        let low=now,high=now+27*60*60*1000;
        while(high-low>1000){const mid=Math.floor((low+high)/2);if(StudyAccount.day(new Date(mid))===today)low=mid;else high=mid;}
        dailyBoundaryTimer=setTimeout(()=>{StudyAccount.sync().then(checkDailyAccess).catch(()=>scheduleDailyBoundary());},Math.max(100,high-now+100));
        return;
    }
    const midnight = new Date(); midnight.setHours(24, 0, 0, 100);
    dailyBoundaryTimer = setTimeout(() => {
        claimDailyLogin(); scheduleDailyBoundary();
    }, Math.max(100, midnight.getTime() - Date.now()));
}
function checkDailyAccess() {
    scheduleDailyBoundary();
    // Giriş/çıkış olayının DOM ve hesap güncellemeleri tamamlansın.
    Promise.resolve().then(() => claimDailyLogin());
}
function awardTestCoins(round, points) {
    if (cloudMode() && !round.practice) {
        if (round.coinRewardJob) return round.coinRewardJob;
        round.coinRewardJob = cloudOperation('test_complete','test:' + round.clientId,{
            username:round.user,clientId:round.clientId,testId:round.testId,points,answerPolicyVersion:round.answerPolicyVersion,
            first:round.first,retry:round.retryOk,total:round.total,week:round.scoreWeek || null,completedAt:round.completedAt,
            legacyClientIds:round.legacyClientIds || [],lessonId:round.lessonId,course:round.category,
            questions:round.questions.map(q=>({key:q.f.key,kind:q.kind,status:q.status,attempts:q.attempts,lastAnswer:q.lastAnswer || '',spellingWarningUsed:!!q.spellingWarningUsed}))
        });
        return round.coinRewardJob;
    }
    if (round.practice) return Promise.resolve({ok:false,reason:'practice'});
    if (round.coinRewardJob) return round.coinRewardJob;
    const owner = round.economyOwner;
    const requested = points >= 80 ? 2 : points >= 50 ? 1 : 0;
    round.coinRewardJob = changeWallet(owner, (_balance, record) => {
        if (!round.ended || !round.total || round.done < round.total) return null;
        const today = localRewardDay();
        if (record.rewardDay > today)
            return { delta:0, result:{ kind:'test', coins:0, reason:'date', dailyEarned:record.dailyTestCoinsEarned } };
        if (record.rewardedTestRounds.includes(round.clientId))
            return { delta:0, result:{ kind:'test', coins:0, reason:'claimed', dailyEarned:record.dailyTestCoinsEarned } };
        const remaining = DAILY_COINS.testCap - record.dailyTestCoinsEarned;
        if (remaining <= 0)
            return { delta:0, result:{ kind:'test', coins:0, reason:'cap', dailyEarned:DAILY_COINS.testCap, capped:true } };
        const coins = Math.min(requested, remaining);
        if (!coins) return { delta:0, result:{ kind:'test', coins:0, reason:'score', dailyEarned:record.dailyTestCoinsEarned } };
        const dailyEarned = record.dailyTestCoinsEarned + coins;
        return { delta:coins, requirePersistent:true,
            record:{ dailyTestCoinsEarned:dailyEarned,
                rewardedTestRounds:[...record.rewardedTestRounds, round.clientId].slice(-DAILY_COINS.receipts) },
            result:{ kind:'test', coins, dailyEarned, capped:dailyEarned === DAILY_COINS.testCap } };
    });
    return round.coinRewardJob;
}
function renderCoinReward(round, outcome, line) {
    if (S !== round || !line?.isConnected || round.economyOwner !== economyOwner()) return;
    if (cloudMode() && outcome?.pending) {line.textContent='Test geçmişi ve Sikke ödülü eşitleme kuyruğunda; bağlantı gelince bir kez kaydedilecek.';return;}
    if (!outcome.ok) {
        line.textContent = outcome.reason === 'changed' ? '' : 'Sikke ödülü şu anda kaydedilemedi; bakiyen değişmedi.';
        if(cloudMode() && !outcome.pending){const retry=document.createElement('button');retry.type='button';retry.className='cz-ghost2';retry.textContent='Hesap kaydını yeniden dene';retry.onclick=()=>retryCompletedScore(round);line.append(retry);}
        return;
    }
    const reward = outcome.result;
    if (reward?.coins > 0) {
        line.textContent = '+' + reward.coins + ' Sikke kazandın! · Günlük test ödülü: '
            + reward.dailyEarned + '/' + DAILY_COINS.testCap;
        sfx('coin');
    } else if (reward?.reason === 'score') line.textContent = 'Bu testten Sikke kazanılmadı. Ödül için en az %50 puan gerekir.';
    else if (reward?.reason === 'claimed') line.textContent = 'Bu testin Sikke ödülü daha önce işlendi.';
    else if (reward?.reason === 'date') line.textContent = 'Test ödülünün gün kaydı değişti; yeni bir test çözebilirsin.';
    else line.textContent = '';
    if (reward?.capped) {
        const limitText = 'Günlük test ödülü limitine ulaştın';
        line.textContent += (line.textContent ? ' · ' : '') + limitText;
        if (g('cloze-page')?.classList.contains('active')) economyNotice(limitText, 6000);
    }
}
function availableHint(q = S?.q) {
    if (!q || q.hintUsed) return [];
    if (q.kind === 'mc') return q.opts.map((value, index) => ({ value, index }))
        .filter(item => !correctAnswer(item.value, q)).map(item => item.index);
    return S.chars.map((ch, index) => !ch && index >= S.start && isCh([...q.word][index]) ? index : -1).filter(index => index >= 0);
}
function updateHint() {
    const btn = g('cz-hint-btn'); if (!btn) return;
    g('cz-hint-cost').textContent = SIKKE.hint + ' Sikke';
    const q = S?.q, candidates = availableHint(q);
    const playable = cloudReady() && !!S && !S.practice && !S.paused && viewMode === 'quiz' && !S.locked && !S.ended;
    const enoughSlots = q?.kind === 'mc' ? candidates.length >= 2 : candidates.length > 0;
    btn.disabled = !playable || !!adJob || hintBusy || !!q?.hintUsed || !enoughSlots || walletBalance < SIKKE.hint;
    g('cz-low-balance').hidden = !playable || !!q?.hintUsed || walletBalance >= SIKKE.hint;
    g('cz-low-balance').disabled = !!adJob || hintBusy;
    g('cz-hint-label').textContent = q?.hintUsed ? 'İpucu Kullanıldı' : 'İpucu Kullan';
    btn.title = q?.hintUsed ? 'Bu soruda ipucu bir kez kullanıldı.' : walletBalance < SIKKE.hint
        ? 'Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.'
        : !enoughSlots ? 'İpucu için boş bir harf kutusu bırak.'
        : q?.kind === 'mc' ? 'İki yanlış seçenek elenir.' : 'En fazla iki boş kutuya doğru harf yerleştirilir.';
    const lowBalance = 'Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.';
    if (walletBalance >= SIKKE.hint && g('cz-economy-status').textContent === lowBalance) economyNotice();
    if (playable && walletBalance < SIKKE.hint && !g('cz-economy-status').textContent) economyNotice(lowBalance);
}
function restoreHint(q) {
    if (q.kind === 'cloze') {
        q.hintPositions.forEach(index => { S.chars[index] = lc([...q.word][index], q.f); });
    } else {
        q.eliminatedIndices.forEach(index => {
            const btn = S.optBtns[index]; if (!btn) return;
            btn.disabled = true; btn.hidden = true; btn.classList.add('cz-eliminated');
            btn.setAttribute('aria-hidden', 'true');
        });
        if (q.eliminatedIndices.includes(q.selectedIndex)) q.selectedIndex = -1;
        syncChoiceSelection();
    }
    updateCheckButton();
}
async function useHint() {
    if (cloudMode()) return useCloudHint();
    if (!active() || S.practice || !scoreReady() || S.locked || S.ended || hintBusy || adJob || S.q.hintUsed) return;
    const round = S, q = S.q, owner = economyOwner();
    hintBusy = true; updateHint();
    let lack = false;
    try {
        const outcome = await changeWallet(owner, balance => {
            if (S !== round || S.q !== q || !active() || S.locked || S.ended || q.hintUsed || adJob) return null;
            const candidates = availableHint(q);
            if (!candidates.length || (q.kind === 'mc' && candidates.length < 2)) return null;
            if (balance < SIKKE.hint) { lack = true; return null; }
            const chosen = shuffle(candidates.slice()).slice(0, 2);
            return { delta:-SIKKE.hint, apply:() => {
                q.hintUsed = true;
                if (q.kind === 'mc') q.eliminatedIndices = chosen; else q.hintPositions = chosen;
                restoreHint(q);
                if (q.kind === 'cloze') paint();
                persistDraft();
            } };
        });
        if (S !== round || S.q !== q || owner !== economyOwner()) return;
        if (outcome.ok) {
            sfx('coin'); sfx('hint');
            economyNotice((q.kind === 'mc' ? 'İki yanlış seçenek elendi.' : q.hintPositions.length + ' doğru harf yerleştirildi.')
                + ' −10 Sikke.' + (outcome.persistent ? '' : ' Bakiye bu oturumda korunuyor; kalıcı depolama kullanılamıyor.'), 6000);
        }
        else if (lack) economyNotice('Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.');
        else if (outcome.reason === 'storage') economyNotice('İpucu şu anda uygulanamadı; tekrar deneyebilirsin.', 5000);
    } finally { hintBusy = false; refreshWallet(); }
}

async function useCloudHint() {
    if (!active() || !cloudReady() || S.practice || !scoreReady() || S.locked || S.ended || hintBusy || adJob || S.q.hintUsed) return;
    const round=S,q=S.q,owner=economyOwner(),candidates=availableHint(q);
    if (walletBalance < SIKKE.hint || !candidates.length || (q.kind==='mc' && candidates.length<2)) return;
    q.hintRequest ||= shuffle(candidates.slice()).slice(0,2); persistDraft();
    hintBusy=true;updateHint();
    try {
        const outcome=await cloudOperation('hint','hint:' + round.clientId + ':' + q.f.key,{roundId:round.clientId,questionKey:q.f.key,kind:q.kind,positions:q.hintRequest});
        if (S!==round || S.q!==q || owner!==economyOwner()) return;
        if (outcome.ok) {
            const positions=outcome.result?.positions || q.hintRequest;
            q.hintUsed=true;
            if(q.kind==='mc')q.eliminatedIndices=positions;else q.hintPositions=positions;
            restoreHint(q);if(q.kind==='cloze')paint();persistDraft();sfx('coin');sfx('hint');
            economyNotice('İpucu uygulandı. −' + SIKKE.hint + ' Sikke.',5000);
        } else economyNotice(outcome.reason==='insufficient' ? 'Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.' : 'İpucu kaydı bekliyor. Aynı soruda tekrar deneyebilirsin.',5000);
    } finally {hintBusy=false;refreshWallet();}
}

// ---------- Mock ödüllü reklam: gerçek reklam SDK'sı çağrılmaz ----------
function closeAd(restoreFocus = true) {
    const job = adJob; if (!job) return;
    adJob = null; clearInterval(job.tick); clearTimeout(job.timer);
    job.inert.forEach(([node, previous]) => { node.inert = previous; });
    g('cz-ad-modal').hidden = true; g('cz-ad-modal').classList.remove('is-running');
    refreshWallet();
    if (restoreFocus && job.focus?.isConnected && !job.focus.disabled) job.focus.focus({ preventScroll:true });
}
function openAd() {
    if (S?.practice || adJob || !g('cloze-page').classList.contains('active') || document.hidden) return;
    g('cz-input').blur();
    adJob = { owner:economyOwner(), adId:crypto.randomUUID?.() || 'ad-' + Date.now() + '-' + Math.random().toString(36).slice(2), running:false, credited:false, focus:document.activeElement, inert:[] };
    [g('cloze-page').querySelector('.cz-wrap'), document.querySelector('.bottom-nav')].filter(Boolean).forEach(node => {
        adJob.inert.push([node, node.inert]); node.inert = true;
    });
    g('cz-ad-modal').hidden = false; g('cz-ad-modal').classList.remove('is-running');
    g('cz-ad-start').disabled = false; g('cz-ad-start').textContent = 'Simülasyonu Başlat (+10 Sikke)';
    g('cz-ad-countdown').textContent = '+10 Sikke'; g('cz-ad-progress').value = 0;
    refreshWallet(); startAd(); g('cz-ad-close').focus({ preventScroll:true });
}
async function startAd() {
    const job = adJob;
    if (S?.practice || !job || job.running || job.owner !== economyOwner() || document.hidden) return;
    job.running = true;
    if (cloudMode()) {
        g('cz-ad-start').disabled=true;g('cz-ad-start').textContent='Simülasyon hazırlanıyor…';
        const reservation=await cloudOperation('ad_start','ad-start:' + job.adId,{adId:job.adId});
        if(adJob!==job)return;
        if(!reservation.ok){closeAd();economyNotice('Reklam ödülü için bağlantı gerekiyor. Ücretsiz alıştırma yapabilirsin.',5000);return;}
    }
    job.started = performance.now();
    g('cz-ad-start').disabled = true; g('cz-ad-start').textContent = 'Simülasyon oynatılıyor…';
    g('cz-ad-modal').classList.add('is-running');
    const tick = () => {
        if (adJob !== job) return;
        const elapsed = performance.now() - job.started;
        g('cz-ad-progress').value = Math.min(100, elapsed / SIKKE.adMs * 100);
        g('cz-ad-countdown').textContent = Math.max(1, Math.ceil((SIKKE.adMs - elapsed) / 1000)) + ' saniye';
    };
    tick(); job.tick = setInterval(tick, 150);
    job.timer = setTimeout(async () => {
        if (adJob !== job || job.credited || document.hidden) return;
        clearInterval(job.tick); g('cz-ad-progress').value = 100;
        g('cz-ad-countdown').textContent = 'Tamamlandı';
        const outcome = cloudMode() ? await cloudOperation('ad_claim','ad-claim:' + job.adId,{adId:job.adId}) : await changeWallet(job.owner, () => {
            if (adJob !== job || job.credited || document.hidden || !g('cloze-page').classList.contains('active')) return null;
            return { delta:SIKKE.reward, apply:() => { job.credited = true; } };
        });
        if (adJob !== job) return;
        closeAd();
        if (outcome.ok) {
            sfx('coin');
            economyNotice('Reklam izlendi! +10 Sikke kazanıldı.'
                + (outcome.persistent ? '' : ' Bakiye bu oturumda korunuyor; kalıcı depolama kullanılamıyor.'), 6000);
        }
        else economyNotice('Simülasyon tamamlanamadı; tekrar deneyebilirsin.', 5000);
    }, SIKKE.adMs);
}
function adKeyboard(event) {
    if (!adJob) return;
    if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); closeAd(); return; }
    if (event.key !== 'Tab') return;
    const buttons = [...g('cz-ad-modal').querySelectorAll('button:not(:disabled)')];
    const first = buttons[0], last = buttons[buttons.length - 1];
    if ((event.shiftKey && (document.activeElement === first || !g('cz-ad-modal').contains(document.activeElement))) ||
        (!event.shiftKey && (document.activeElement === last || !g('cz-ad-modal').contains(document.activeElement)))) {
        event.preventDefault(); (event.shiftKey ? last : first)?.focus();
    }
}
window.addEventListener('storage', event => {
    const owner = economyOwner();
    if (event.key === null || event.key === walletKey(owner) || event.key === dailyKey(owner)) refreshWallet();
});

// ---------- v27: yalnız ana akışta, bağımsız kart parçaları ve ayrı efekt kanalı ----------
const FocusAudio = (() => {
    const PREF_KEY = 'Lessogro_AudioPrefs_v1';
    const Context = window.AudioContext || window.webkitAudioContext;
    const supported = !!Context;
    const FALLBACK_DNA = Object.freeze({ id:'acoustic-fallback', seed:1, root:36, scale:[0,2,4,5,7,9,11],
        mode:'major', bpm:56, stepSeconds:60/56/2, stepsPerBar:8, progression:[0,5,3,4],
        voicing:[0,2,4,6], arp:[0,null,null,null,null,null,2,null], rhythm:[.55,0,0,0,0,0,.45,0],
        wave:'sine', padWave:'sine', cutoff:900, swing:.04, attack:1.7, detune:0, release:2.8,
        timbre:'piano', pianoAttack:.06, pianoRelease:4, stringsAttack:1.7, stringRelease:2.8,
        pianoColor:.45, stringBrightness:.35, padDepth:.24, pan:0, phraseBars:4,
        leadLow:52, leadHigh:76, chordLow:45, chordHigh:72, bassLow:34, bassHigh:52,
        leadOctave:12, leadDensity:.375, stepsPerChord:16, layerStyle:'mixed',
        instrumentPalette:['piano','strings','piano','piano','strings','piano','piano','strings'],
        accentPattern:[1,.7,.8,.7,1,.7,.8,.7] });
    function describeSound(fact, seed) {
        try { return window.LessogroSoundDNA?.describe(fact, seed) || fallbackSound(fact, seed); }
        catch { return fallbackSound(fact, seed); } // DNA modülü olmasa da quiz ve efektler çalışır.
    }
    function fallbackSound(fact, seed) {
        // CDN gerektirmeyen veri modülü eksikse de farklı ziyaretler tek melodiye kilitlenmez.
        const identity = JSON.stringify([fact.key || fact.contentKey || '', fact.text || fact.explanation || '', seed]);
        return { ...FALLBACK_DNA, id:'fallback:' + identity, seed, root:36 + seed % 12,
            stepSeconds:60 / (48 + seed % 30) / 2, cutoff:760 + seed % 650,
            progression:seed & 1 ? [0,4,1,5] : [5,2,4,0] };
    }
    let prefs = {};
    try { prefs = JSON.parse(StudyStorage.getItem(PREF_KEY)) || {}; } catch { }
    let musicEnabled = typeof prefs.music === 'boolean' ? prefs.music : true;
    if (!window.StudyPreferences && typeof prefs.effects === 'boolean' && typeof isMuted !== 'undefined') isMuted = !prefs.effects;
    let ctx = null, musicBus = null, fxBus = null, musicFilter = null, suspendPending = null;
    let roomImpulse = null, roomNodes = null;
    let unlocked = false, frozen = false, mediaPaused = false, flowActive = false, revision = 0, fxEpoch = 0;
    let timer = 0, idleTimer = 0, lastTap = -Infinity;
    let desiredDNA = null, selectedIdentity = '', currentLayer = null, lastDNA = null, visit = 0;
    const fxVoices = new Set();
    const visible = () => !document.hidden && !frozen;
    const effectsEnabled = () => window.StudyPreferences
        ? window.StudyPreferences.get().effects : typeof isMuted === 'undefined' || !isMuted;
    const mainFlowVisible = () => !!g('reels-page')?.classList.contains('active')
        && !g('single-note-modal')?.classList.contains('active')
        && (!g('setup-page') || g('setup-page').style.display === 'none');
    const wantsMusic = () => supported && musicEnabled && flowActive && mainFlowVisible()
        && !!desiredDNA && !mediaPaused && visible() && unlocked;
    const hz = midi => 440 * Math.pow(2, (midi - 69) / 12);
    function persist() {
        StudyStorage.setItem(PREF_KEY, JSON.stringify({ music:musicEnabled }));
    }
    function sync() {
        const playing = wantsMusic() && ctx?.state === 'running' && !!timer;
        [g('focus-music-btn')].filter(Boolean).forEach(button => {
            button.disabled = !supported;
            button.setAttribute('aria-pressed', String(musicEnabled && supported));
            button.classList.toggle('is-paused', !!musicEnabled && !playing);
            button.title = !supported ? 'Bu tarayıcı Web Audio desteklemiyor.' : !musicEnabled ? 'Ana akış müziğini aç'
                : playing ? 'Ana akış müziğini kapat' : !mainFlowVisible() ? 'Müzik yalnız ana akışta çalar.'
                : 'Müzik bekliyor; devam etmek için ekrana dokun.';
            button.setAttribute('aria-label', !musicEnabled ? 'Müziği aç' : 'Müziği kapat');
        });
    }
    function ensure() {
        if (!supported || !unlocked || !visible()) return false;
        if (ctx && ctx.state !== 'closed') return true;
        try {
            if (ctx) { stopMusic(); clearVoices(fxVoices); fxEpoch++; }
            ctx = new Context(); acousticWaves.clear(); roomImpulse = null; roomNodes = null;
            const master = ctx.createGain(), limiter = ctx.createDynamicsCompressor();
            master.gain.value = .65;
            limiter.threshold.value = -16; limiter.knee.value = 12; limiter.ratio.value = 3;
            limiter.attack.value = .008; limiter.release.value = .25;
            musicBus = ctx.createGain(); musicBus.gain.value = 0;
            fxBus = ctx.createGain(); fxBus.gain.value = .5;
            musicFilter = ctx.createBiquadFilter(); musicFilter.type = 'lowpass';
            musicFilter.frequency.value = 1900; musicFilter.Q.value = .45;
            musicFilter.connect(musicBus); musicBus.connect(master); fxBus.connect(master);
            master.connect(limiter); limiter.connect(ctx.destination);
            // Yankı yalnız çalınan kart için kurulur; sonraki karta kuyruğu taşınmaz.
            ctx.onstatechange = () => {
                if (ctx.state !== 'running') stopTimer();
                else if (wantsMusic()) startMusic();
                else { stopMusic(); if (!visible()) suspend(); }
                sync();
            };
            return true;
        } catch { ctx = null; sync(); return false; }
    }
    function voice(frequency, at, duration, volume, type, bus, collection, attack = .02, target, detune = 0) {
        if (collection.size >= (collection === fxVoices ? 40 : 32)) return;
        const oscillator = ctx.createOscillator(), gain = ctx.createGain();
        const item = { oscillator, gain };
        oscillator.type = type; oscillator.frequency.setValueAtTime(frequency, at);
        oscillator.detune.value = detune;
        if (target) oscillator.frequency.exponentialRampToValueAtTime(target, at + duration);
        gain.gain.setValueAtTime(.0001, at);
        gain.gain.exponentialRampToValueAtTime(volume, at + Math.min(attack, duration * .45));
        gain.gain.exponentialRampToValueAtTime(.0001, at + duration);
        oscillator.connect(gain); gain.connect(bus); collection.add(item);
        oscillator.onended = () => {
            oscillator.disconnect(); gain.disconnect(); collection.delete(item);
        };
        oscillator.start(at); oscillator.stop(at + duration + .025);
    }
    function clearVoices(collection) {
        for (const item of collection) {
            item.oscillator.onended = null;
            try { item.oscillator.stop(); } catch { }
            try { item.oscillator.disconnect(); item.gain.disconnect(); } catch { }
            for (const node of item.nodes || []) { try { node.disconnect(); } catch { } }
        }
        collection.clear();
    }
    // ---------- Akustik benzeri tınılar: tek oscillator içinde yumuşak harmonikler ----------
    const acousticWaves = new Map();
    function acousticWave(kind, dna) {
        const colour = kind === 'piano' ? (dna.pianoColor ?? .45) : (dna.stringBrightness ?? .35);
        const bucket = Math.max(0, Math.min(7, Math.round(colour * 12)));
        const key = kind + ':' + bucket;
        if (acousticWaves.has(key)) return acousticWaves.get(key);
        const real = new Float32Array(9), imag = new Float32Array(9), shade = bucket / 7;
        const harmonics = kind === 'piano'
            ? [1, .22 + shade * .17, .11, .055, .026, .012, .005, .002]
            : [1, .28 + shade * .12, .17, .085, .037, .017, .007, .003];
        harmonics.forEach((weight, index) => { imag[index + 1] = weight; });
        // Varsayılan normalizasyon dalganın tepe değerini 1 ile sınırlar.
        const wave = ctx.createPeriodicWave(real, imag);
        acousticWaves.set(key, wave); return wave;
    }
    function createRoomImpulse() {
        const length = Math.ceil(ctx.sampleRate * 1.8), buffer = ctx.createBuffer(2, length, ctx.sampleRate);
        for (let channel = 0; channel < 2; channel++) {
            const data = buffer.getChannelData(channel);
            let state = (0x7134ac19 + channel * 0x9e3779b9) >>> 0, smooth = 0;
            for (let index = 0; index < length; index++) {
                state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
                const noise = state / 2147483648 - 1;
                smooth = smooth * .86 + noise * .14;
                const remaining = 1 - index / length;
                const onset = Math.min(1, index / (ctx.sampleRate * .018));
                data[index] = smooth * remaining * remaining * remaining * onset;
            }
            // İlk yansımalar küçük, yayılmış kümeler; ayrı vuruş/klik sesi oluşturmaz.
            [.027, .049, .078, .119].forEach((seconds, reflection) => {
                const offset = Math.floor((seconds + channel * .002) * ctx.sampleRate);
                for (let tap = 0; tap < 32; tap++) data[offset + tap] +=
                    Math.sin(tap / 31 * Math.PI) * .03 / (reflection + 1);
            });
        }
        return buffer;
    }
    function foldPitch(note, low, high) {
        while (note > high) note -= 12;
        while (note < low) note += 12;
        return note;
    }
    function warmVoice(layer, midi, at, hold, level, kind, role = 'lead') {
        if (layer.voices.size >= 24 || layer.disposed) return;
        const dna = layer.dna, oscillator = ctx.createOscillator(), gain = ctx.createGain();
        const toneFilter = ctx.createBiquadFilter(); toneFilter.type = 'lowpass'; toneFilter.Q.value = .38;
        const item = { oscillator, gain, nodes:[toneFilter] };
        oscillator.setPeriodicWave(acousticWave(kind, dna));
        oscillator.frequency.setValueAtTime(hz(midi), at);
        oscillator.detune.value = dna.detune * .5;
        const attack = kind === 'piano' ? (dna.pianoAttack ?? .06)
            : role === 'lead' ? Math.min(.28, dna.stringsAttack ?? 1.7) : (dna.stringsAttack ?? 1.7);
        const release = kind === 'piano' ? (dna.pianoRelease ?? 4) : (dna.stringRelease ?? 2.8);
        const end = at + attack + (kind === 'piano' ? 0 : hold) + release;
        gain.gain.setValueAtTime(0, at);
        gain.gain.linearRampToValueAtTime(level * .22, at + attack * .35);
        gain.gain.linearRampToValueAtTime(level, at + attack);
        if (kind === 'piano') {
            gain.gain.exponentialRampToValueAtTime(level * .22, at + attack + release * .52);
        } else {
            gain.gain.linearRampToValueAtTime(level * .86, at + attack + hold * .75);
            gain.gain.linearRampToValueAtTime(level * .78, at + attack + hold);
        }
        gain.gain.exponentialRampToValueAtTime(.00001, end - .03);
        gain.gain.linearRampToValueAtTime(0, end);
        const cutoff = dna.cutoff;
        toneFilter.frequency.setValueAtTime(Math.min(2100, cutoff * (kind === 'piano' ? 1.3 : 1.12)), at);
        toneFilter.frequency.exponentialRampToValueAtTime(Math.max(430, cutoff * .72), end);
        oscillator.connect(toneFilter); toneFilter.connect(gain); gain.connect(layer.filter);
        layer.voices.add(item);
        oscillator.onended = () => {
            oscillator.disconnect(); toneFilter.disconnect(); gain.disconnect(); layer.voices.delete(item);
        };
        oscillator.start(at); oscillator.stop(end + .012);
    }
    // ---------- Tek bağımsız kart katmanı: eski notalar ve yankı anında kesilir ----------
    function degreeNote(dna, degree, octave = 12) {
        const count = dna.scale.length, index = ((degree % count) + count) % count;
        return dna.root + dna.scale[index] + 12 * Math.floor(degree / count) + octave;
    }
    function disposeLayer(layer) {
        if (!layer || layer.disposed) return;
        layer.disposed = true;
        try { layer.gain.gain.cancelScheduledValues(ctx.currentTime); layer.gain.gain.setValueAtTime(0, ctx.currentTime); } catch { }
        clearVoices(layer.voices);
        for (const node of layer.nodes) { try { node.disconnect(); } catch { } }
    }
    function clearMusicLayers() {
        disposeLayer(currentLayer); currentLayer = null;
    }
    function destroyRoom() {
        if (!roomNodes) return;
        // Kaynak kesilse bile Convolver kuyruğu sürebilir: ıslak çıkışı ve işlemciyi ayır.
        try { roomNodes.wet.gain.cancelScheduledValues(ctx.currentTime); roomNodes.wet.gain.setValueAtTime(0, ctx.currentTime); } catch { }
        try { musicFilter.disconnect(roomNodes.room); } catch { }
        for (const node of Object.values(roomNodes)) { try { node.disconnect(); } catch { } }
        try { roomNodes.room.buffer = null; } catch { }
        roomNodes = null;
    }
    function createRoom() {
        destroyRoom();
        try {
            const room = ctx.createConvolver(), roomFilter = ctx.createBiquadFilter(), wet = ctx.createGain();
            if (!roomImpulse) roomImpulse = createRoomImpulse();
            room.normalize = true; room.buffer = roomImpulse;
            roomFilter.type = 'lowpass'; roomFilter.frequency.value = 1350; roomFilter.Q.value = .4;
            wet.gain.value = .12;
            roomNodes = { room, roomFilter, wet };
            musicFilter.connect(room); room.connect(roomFilter); roomFilter.connect(wet); wet.connect(musicBus);
        } catch { destroyRoom(); /* Kuru ses yolu çalışmaya devam eder. */ }
    }
    function stopTimer() { clearInterval(timer); timer = 0; }
    function stopMusic() {
        stopTimer();
        if (ctx && musicBus) {
            try { musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.setValueAtTime(0, ctx.currentTime); } catch { }
        }
        clearMusicLayers(); destroyRoom();
    }
    function createLayer(dna) {
        const now = ctx.currentTime, gain = ctx.createGain(), filter = ctx.createBiquadFilter();
        filter.type = 'lowpass'; filter.Q.value = .45;
        filter.frequency.setValueAtTime(dna.cutoff, now); gain.gain.value = 1;
        const nodes = [filter, gain];
        if (ctx.createStereoPanner) {
            const pan = ctx.createStereoPanner(); pan.pan.value = dna.pan;
            filter.connect(pan); pan.connect(gain); nodes.push(pan);
        } else filter.connect(gain);
        gain.connect(musicFilter);
        // Her ziyaret sıfırıncı adımla başlar. Önceki kartın fazı/akorları taşınmaz.
        return { dna, gain, filter, nodes, voices:new Set(), disposed:false,
            step:0, nextTime:now + .004, lastChordIndex:-1 };
    }
    function chordSteps(dna) { return dna.stepsPerChord || dna.stepsPerBar * 2; }
    function chordDegree(layer) {
        const chordIndex = Math.floor(layer.step / chordSteps(layer.dna));
        return layer.dna.progression[chordIndex % layer.dna.progression.length];
    }
    function pad(layer, at) {
        const dna = layer.dna, degree = chordDegree(layer), span = dna.stepSeconds * chordSteps(dna);
        const kind = dna.layerStyle === 'piano' ? 'piano' : 'strings';
        const hold = Math.max(.35, span - (dna.stringsAttack ?? 1.7) + .25);
        const notes = dna.voicing.map(offset => foldPitch(degreeNote(dna, degree + offset),
            dna.chordLow ?? 45, dna.chordHigh ?? 72));
        const uniqueNotes = [...new Set(notes)];
        const level = (.017 + (dna.padDepth ?? .24) * .013) / Math.sqrt(uniqueNotes.length);
        const spread = kind === 'piano' ? .025 + variation(dna.seed, layer.step + 71) * .12 : .025;
        uniqueNotes.forEach((note, index) => warmVoice(layer, note, at + index * spread, hold, level, kind, 'chord'));
        const bass = foldPitch(degreeNote(dna, degree, 0), dna.bassLow ?? 34, dna.bassHigh ?? 52);
        warmVoice(layer, bass, at, hold, .012, kind, 'chord');
        layer.lastChordIndex = Math.floor(layer.step / chordSteps(dna));
    }
    function variation(seed, step) {
        let value = Math.imul(seed ^ step, 0x45d9f3b);
        value = Math.imul(value ^ (value >>> 16), 0x45d9f3b);
        return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
    }
    function scheduleLayer(layer, now) {
        if (!layer || layer.disposed) return;
        const dna = layer.dna;
        if (layer.nextTime < now - .25) layer.nextTime = now + .004;
        while (layer.nextTime < now + .25) {
            const beat = layer.step % dna.stepsPerBar;
            const bar = Math.floor(layer.step / dna.stepsPerBar), degree = chordDegree(layer);
            if (Math.floor(layer.step / chordSteps(dna)) !== layer.lastChordIndex) pad(layer, layer.nextTime);
            const arp = dna.arp[beat];
            if (arp !== null && arp !== undefined && dna.rhythm[beat] > 0) {
                const shade = variation(dna.seed, layer.step);
                const phrase = Math.floor(bar / (dna.phraseBars || 4));
                const contour = phrase % 3 === 1 ? -1 : 1;
                const offset = contour * arp + (phrase % 3 === 2 ? 2 : 0);
                const low = dna.leadLow ?? 52, high = Math.min(84, dna.leadHigh ?? 76);
                const note = foldPitch(degreeNote(dna, degree + offset, dna.leadOctave ?? 12), low, high);
                const at = Math.max(now + .003, layer.nextTime + (beat % 2 ? dna.swing * dna.stepSeconds : 0)
                    + (shade - .5) * .024);
                const accent = dna.accentPattern?.[beat] ?? 1;
                const density = dna.leadDensity ?? .375;
                const level = .029 * dna.rhythm[beat] * accent * (.94 + shade * .12)
                    * (density > .6 ? .82 : 1) * (note >= 76 ? .8 : 1);
                const kind = dna.layerStyle === 'piano' ? 'piano' : dna.layerStyle === 'strings' ? 'strings'
                    : dna.instrumentPalette?.[beat] || dna.timbre || 'piano';
                warmVoice(layer, note, at, .55 + shade * .65, level, kind);
            }
            layer.nextTime += dna.stepSeconds; layer.step++;
        }
    }
    function schedule() {
        if (!wantsMusic()) { stopMusic(); sync(); return; }
        if (ctx?.state !== 'running') { stopTimer(); return; }
        scheduleLayer(currentLayer, ctx.currentTime);
    }
    function startMusic() {
        if (!wantsMusic() || ctx?.state !== 'running' || timer) return;
        if (!currentLayer || currentLayer.dna.id !== desiredDNA.id) {
            stopMusic(); createRoom(); currentLayer = createLayer(desiredDNA);
        }
        musicBus.gain.cancelScheduledValues(ctx.currentTime);
        musicBus.gain.setValueAtTime(0, ctx.currentTime);
        // Yalnız yeni sesin 4 ms güvenli başlangıcı; eski kartla karışan crossfade yok.
        musicBus.gain.linearRampToValueAtTime(.52, ctx.currentTime + .004);
        schedule();
        if (wantsMusic() && currentLayer) timer = setInterval(schedule, 80);
        sync();
    }
    function freshSeed() {
        visit++;
        let value;
        try { const words = new Uint32Array(1); window.crypto.getRandomValues(words); value = words[0]; }
        catch { value = Math.floor(Math.random() * 4294967296); }
        return (value ^ Math.imul(visit, 0x9e3779b9)) >>> 0;
    }
    function differenceFromPrevious(dna) {
        if (!lastDNA) return 9;
        // Sadece seed/id değil, kulakta fark oluşturan bağımsız boyutlar karşılaştırılır.
        return [dna.root % 12 !== lastDNA.root % 12, dna.mode !== lastDNA.mode,
            dna.leadLow !== lastDNA.leadLow, dna.layerStyle !== lastDNA.layerStyle,
            dna.texture !== lastDNA.texture, Math.abs(dna.bpm - lastDNA.bpm) >= 8,
            dna.stepsPerChord !== lastDNA.stepsPerChord,
            String(dna.progression) !== String(lastDNA.progression), String(dna.arp) !== String(lastDNA.arp)]
            .reduce((score, changed) => score + Number(changed), 0);
    }
    function setFact(fact, options = {}) {
        const valid = fact && typeof fact === 'object' && [fact.key, fact.contentKey, fact.id,
            fact.text, fact.explanation, fact.question].some(value => String(value ?? '').trim());
        if (!mainFlowVisible() || !valid) {
            selectedIdentity = ''; desiredDNA = null; stopMusic(); reconcile(); return;
        }
        const identity = JSON.stringify([fact.key || fact.contentKey || fact.id || '',
            fact.text || fact.explanation || fact.question || '', fact.course || '', fact.topic || '']);
        if (identity === selectedIdentity && desiredDNA && !options.restart) return;
        // flowActive henüz açılmamışsa gerçek ana akış kartını yalnız hazırlayabiliriz.
        stopMusic();
        let next = null, bestRank = -1;
        for (let attempt = 0; attempt < 8; attempt++) {
            const candidate = describeSound(fact, freshSeed()), score = differenceFromPrevious(candidate);
            const distinctTexture = !lastDNA || (candidate.leadLow !== lastDNA.leadLow
                && (candidate.layerStyle !== lastDNA.layerStyle || candidate.texture !== lastDNA.texture));
            const rank = score + (distinctTexture ? 10 : 0);
            if (rank > bestRank) { next = candidate; bestRank = rank; }
            if (!lastDNA || (score >= 6 && distinctTexture)) break;
        }
        selectedIdentity = identity; desiredDNA = next; lastDNA = next;
        reconcile();
    }
    function setFlowActive(active) {
        const next = !!active && mainFlowVisible();
        if (!next) {
            flowActive = false; selectedIdentity = ''; desiredDNA = null;
            ++revision; clearTimeout(idleTimer); stopMusic(); reconcile(); return;
        }
        if (flowActive) return;
        flowActive = true; reconcile();
    }

    function suspend() {
        stopTimer(); fxEpoch++; clearVoices(fxVoices);
        if (ctx && musicBus) {
            musicBus.gain.cancelScheduledValues(ctx.currentTime);
            musicBus.gain.setValueAtTime(0, ctx.currentTime);
        }
        if (ctx && ctx.state !== 'closed' && !suspendPending) {
            try {
                const pending = ctx.suspend().catch(() => {});
                suspendPending = pending;
                pending.then(() => { if (suspendPending === pending) suspendPending = null; });
            } catch { }
        }
        sync(); // Aynı kartın AudioContext zamanı donabilir; sekme kapısı yine denetlenir.
    }
    function reconcile() {
        clearTimeout(idleTimer);
        const request = ++revision;
        if (!visible()) { suspend(); return; }
        // Hızlı arka plan/ön plan geçişinde eski suspend yeni resume'yi sonradan durdurmasın.
        if (suspendPending) {
            suspendPending.then(() => { if (request === revision && visible()) reconcile(); }).catch(() => sync());
            sync(); return;
        }
        if (!wantsMusic()) stopMusic();
        if (!unlocked || (!wantsMusic() && !effectsEnabled()) || !ensure()) {
            if (ctx?.state === 'running' && !wantsMusic() && !effectsEnabled()) {
                idleTimer = setTimeout(() => {
                    if (request === revision && !wantsMusic() && !effectsEnabled()) suspend();
                }, 150); // İki kanal da kapalıyken context CPU tüketmesin.
            }
            sync(); return;
        }
        try {
            if (ctx.state !== 'running') {
                musicBus.gain.cancelScheduledValues(ctx.currentTime);
                musicBus.gain.setValueAtTime(0, ctx.currentTime);
            }
            const resumed = ctx.state === 'running' ? Promise.resolve() : ctx.resume();
            resumed.then(() => {
                if (request !== revision) return;
                if (!visible()) { suspend(); return; }
                if (wantsMusic()) startMusic(); else stopMusic();
                sync();
            }).catch(() => sync()); // Safari yeniden dokunma isterse sessizce bekler.
        } catch { sync(); }
    }
    function unlock(event) {
        if (!event.isTrusted || !visible()) return;
        if (event.type === 'keydown' && (event.ctrlKey || event.metaKey || event.altKey || event.key === 'Escape')) return;
        unlocked = true;
        // AudioContext/resume güvenilir etkileşimin içinde, await veya timer öncesinde çağrılır.
        if (!ctx || ctx.state !== 'running' || (wantsMusic() && !timer)) reconcile();
    }
    function toggleMusic() {
        if (!supported) return;
        musicEnabled = !musicEnabled; mediaPaused = false;
        if (!musicEnabled) stopMusic();
        persist(); pauseAudio(); reconcile(); sync();
    }
    function effect(kind) {
        if (!supported || !unlocked || !visible() || !effectsEnabled() || !ensure()) return;
        if ((kind === 'tap' || kind === 'key') && performance.now() - lastTap < 35) return;
        if (kind === 'tap' || kind === 'key') lastTap = performance.now();
        const epoch = fxEpoch;
        const play = () => {
            if (epoch !== fxEpoch || !visible() || !effectsEnabled() || ctx?.state !== 'running') return;
            if (fxVoices.size > 36) return; // Hızlı girişte ses ve kaynak sayısı sınırlıdır.
            const start = ctx.currentTime + .005;
            const tone = (frequency, offset, duration, type = 'sine', volume = .16, target) =>
                voice(frequency, start + offset, duration, volume, type, fxBus, fxVoices, .012, target);
            if (kind === 'ok') { tone(784, 0, .16, 'triangle'); tone(1175, .13, .30, 'triangle'); }
            else if (kind === 'bad') tone(190, 0, .28, 'triangle', .18, 130);
            else if (kind === 'tap' || kind === 'key') tone(520, 0, .035, 'sine', .055, 310);
            else if (kind === 'coin') {
                [1319,1760,2093].forEach((frequency, index) => {
                    tone(frequency, index * .045, .20, 'sine', .13);
                    tone(frequency * 1.5, index * .045, .12, 'sine', .035);
                });
            } else if (kind === 'hint') {
                [659,988,1319].forEach((frequency, index) => tone(frequency, .17 + index * .08, .30, 'sine', .11));
            } else if (kind === 'combo') {
                [659,784,988,1319].forEach((frequency, index) => tone(frequency, index * .075, .22, 'triangle', .14));
            } else if (kind === 'win') {
                [523,659,784,1047].forEach((frequency, index) => tone(frequency, index * .12, .26, 'triangle', .16));
                [523,659,784,1047].forEach(frequency => tone(frequency, .55, .65, 'sine', .07));
            }
        };
        try {
            const resumeEffect = () => {
                if (epoch !== fxEpoch || !visible() || !effectsEnabled()) return;
                if (ctx.state === 'running') play(); else ctx.resume().then(play).catch(() => sync());
            };
            if (suspendPending) suspendPending.then(resumeEffect).catch(() => sync()); else resumeEffect();
        } catch { }
    }
    function setMediaPaused(paused) {
        const next = !!paused; if (mediaPaused === next) return;
        mediaPaused = next;
        if (next) stopMusic();
        reconcile();
    }
    window.addEventListener('lessogro:effects-changed', () => {
        if (!effectsEnabled()) { fxEpoch++; clearVoices(fxVoices); }
        reconcile(); sync();
    });
    window.addEventListener('storage', event => {
        if (event.key !== PREF_KEY && event.key !== null) return;
        let value;
        try { value = JSON.parse(StudyStorage.getItem(PREF_KEY)); } catch { return; }
        if (!value) return;
        if (typeof value.music === 'boolean') musicEnabled = value.music;
        if (!window.StudyPreferences && typeof value.effects === 'boolean' && typeof isMuted !== 'undefined') isMuted = !value.effects;
        if (!effectsEnabled()) { fxEpoch++; clearVoices(fxVoices); }
        pauseAudio(); reconcile(); sync();
    });
    document.addEventListener('pointerup', unlock, true);
    document.addEventListener('click', unlock, true);
    document.addEventListener('keydown', unlock, true);
    if (!window.PointerEvent) document.addEventListener('touchend', unlock, { capture:true, passive:true });
    document.addEventListener('visibilitychange', reconcile);
    window.addEventListener('pagehide', () => { frozen = true; reconcile(); });
    window.addEventListener('pageshow', () => { frozen = false; reconcile(); });
    return { toggleMusic, sync, sfx:effect, reconcile, setMediaPaused, setFact, setFlowActive,
        currentDNA:() => desiredDNA,
        get managesMusic() { return supported; },
        playing:() => !!timer && ctx?.state === 'running' && wantsMusic() };
})();
window.LessogroAudio = FocusAudio;
function sfx(kind) { FocusAudio.sfx(kind); }


// ---------- Soru verisi ----------
// Anahtar terimi cümlede tam kelime olarak bulur (harf/rakam komşusu olmamalı).
function locate(text, word, fact) {
    return StudyBank.locate(text, word, lang(fact));
}
function makeQ(x, kind) {
    const f = x.f, i = locate(f.text, f.blank, f), word = f.text.slice(i, i + f.blank.length);
    const aliases = StudyAnswers.aliases(f, word);
    const candidates = [...f.wrong, ...StudyBank.facts.filter(item => item.course === f.course).flatMap(item => item.wrong || [])];
    const wrong = [...new Map(candidates.filter(value => typeof value === 'string'
        && StudyAnswers.candidate(value,f,{canonical:word,accepted:aliases,allowReview:false}).status !== 'correct')
        .map(value => [answerNorm(value,f),value])).values()].slice(0,3);
    return { f, id:x.i, kind, i, word, accepted:aliases, retried:false, feedback:false,
        hintUsed:false, hintPositions:[], eliminatedIndices:[], attempts:[], draftChars:[], inkCharged:false, inkPending:false, inkBusy:false,
        spellingWarningUsed:false, spellingNotice:'', reviewWords:knownReviewWords(f),
        selectedIndex:-1, opts:kind === 'mc' ? shuffle([word, ...wrong]) : null };
}
const answerNorm = (value, fact) => StudyAnswers.normalize(value, lang(fact));
const answerCandidate = (value, q, options = {}) => StudyAnswers.candidate(value,q.f,{canonical:q.word,
    accepted:q.accepted,wrong:q.opts,knownWords:q.reviewWords,spellingWarningUsed:q.spellingWarningUsed,...options});
const correctAnswer = (value, q) => answerCandidate(value,q,{allowReview:false}).status === 'correct';
let reviewVocabulary = null;
function knownReviewWords(fact) {
    if (!reviewVocabulary) {
        reviewVocabulary = {en:new Set(),tr:new Set()};
        StudyBank.facts.forEach(item => {
            const words = [item.text,item.example,item.blank,...StudyAnswers.aliases(item),...(item.wrong || [])];
            words.forEach(text => {
                const tokens = answerNorm(text,item).match(/[\p{L}]+(?:'[\p{L}]+)*/gu) || [];
                tokens.forEach(token => reviewVocabulary[lang(item)].add(token));
            });
        });
    }
    return reviewVocabulary[lang(fact)];
}
const feedCourse = () => (typeof currentCategory === 'string' && currentCategory !== 'all') ? currentCategory : null;
function eligibleUnits() {
    const courses = selection.course ? [selection.course] : StudyLessons.courses;
    return courses.flatMap(course => StudyLessons.unitsFor(course)).map(unit => ({...unit,
        lessons:unit.lessons.filter(lesson => !selection.level || (lesson.levels?.length === 1 && lesson.levels[0] === selection.level))
    })).filter(unit => unit.lessons.length);
}
function selectedFacts() {
    const lessons = eligibleUnits().filter(unit => !selection.unit || unit.id === selection.unit)
        .flatMap(unit => unit.lessons).filter(lesson => !selection.topic || lesson.topics.includes(selection.topic));
    return [...new Map(lessons.flatMap(lesson => lesson.facts).map(f => [f.key,f])).values()];
}
function selectOptions(element, entries, allText, value) {
    element.textContent = '';
    const all = document.createElement('option'); all.value = ''; all.textContent = allText; element.append(all);
    entries.forEach(([key, label]) => {
        const option = document.createElement('option'); option.value = key; option.textContent = label; element.append(option);
    });
    element.value = entries.some(([key]) => key === value) ? value : '';
    return element.value;
}
function refreshSelection() {
    const facts = StudyBank.facts.filter(f => StudyBank.valid(f));
    const courses = StudyLessons.courses;
    selection.course = selectOptions(g('cz-course-select'), courses.map(course => [course, course]), 'Tüm dersler', selection.course || '') || null;
    const courseFacts = facts.filter(f => f.course === selection.course);
    const english = courseFacts.some(f => f.language === 'en');
    g('cz-unit-field').hidden = !selection.course; g('cz-level-field').hidden = !english;
    const levels = english ? ['A1','A2','B1'].filter(level => courseFacts.some(f => f.level === level)) : [];
    selection.level = selectOptions(g('cz-level-select'), levels.map(level => [level, level]), 'Tüm seviyeler', selection.level);
    const units = selection.course ? eligibleUnits() : [];
    selection.unit = selectOptions(g('cz-unit-select'), units.map(unit => [unit.id, unit.title]), 'Tüm üniteler', selection.unit);
    const topicLessons = units.filter(unit => !selection.unit || unit.id === selection.unit).flatMap(unit => unit.lessons);
    const topics = [...new Set(topicLessons.flatMap(lesson => lesson.topics))];
    selection.topic = selectOptions(g('cz-topic-select'), topics.map(topic => [topic, topic]), 'Tüm konular', selection.topic);
    g('cz-topic-select').disabled = !selection.course;
    saveSelection();
    updateSelectionSummary();
    if (viewMode === 'path') renderPath();
}
function updateSelectionSummary() {
    const unit = selection.course && StudyLessons.unitsFor(selection.course).find(item => item.id === selection.unit);
    const context = [selection.level, unit?.title || '', selection.topic].filter(Boolean).join(' · ');
    g('cz-selection-label').textContent = selection.course || 'Tüm dersler';
    g('cz-selection').querySelector('summary').setAttribute('aria-label','Ders seçimi: ' + (selection.course || 'Tüm dersler') + (context ? ' · ' + context : ''));
    const P = prog(), course = selection.course ? P.courses?.[selection.course] : P;
    g('cz-selection-progress').textContent = (context ? context + ' · ' : '') + selectedFacts().length + ' soru'
        + (course?.played ? ' · ' + course.played + ' tur tamamlandı · En iyi: ' + (course.bestPts || 0) + ' puan' : ' · İlk dersine başlayabilirsin');
}
// Ekrandaki filtreler gezinmenin kaynağıdır. Oturum bağlamı ise yalnız gerçek
// ders kimliğinden türetilir; yabancı bir taslak gezinme seçimini değiştirmez.
function lessonContext(lesson, preferred = selection) {
    const sameCourse = preferred?.course === lesson.course;
    return { course:lesson.course,
        unit:sameCourse && (!preferred.unit || preferred.unit === lesson.unitId) ? preferred.unit || '' : lesson.unitId,
        topic:sameCourse && lesson.topics.includes(preferred.topic) ? preferred.topic : '',
        level:sameCourse && lesson.levels.length === 1 && lesson.levels[0] === preferred.level ? preferred.level : '' };
}
function applySelection() { selectionChosen = true; g('cz-selection').open = false; showPath(); }
function draftKey(owner = economyOwner()) { return DRAFT_KEY + owner; }
function clearDraft(round = S) {
    const owner = round?.economyOwner || economyOwner();
    try { StudyStorage.removeItem(round?.practice ? PRACTICE_DRAFT_KEY + owner : draftKey(owner)); } catch (_) { }
}
function persistDraft(force = false, round = S) {
    if (!round || round.superseded || (round.ended && !force) || round.economyOwner !== economyOwner() || round.user !== me()) return;
    // Başka sekmede başlayan yeni oturumu eski sayfanın kaydıyla ezme.
    if (!round.practice) {
        try {
            const stored = JSON.parse(StudyStorage.getItem(draftKey(round.economyOwner)) || 'null');
            if (stored?.clientId && stored.clientId !== round.clientId) { round.superseded = true; return; }
        } catch (_) {}
    }
    if (round.q && round === S) { round.q.draftChars = round.chars.slice(); round.q.answerText = round.answerText || ''; }
    const questions = round.questions.map(q => ({ key:q.f.key, kind:q.kind, retried:q.retried, feedback:q.feedback,
        hintUsed:q.hintUsed, hintRequest:q.hintRequest || null, hintPositions:q.hintPositions, eliminatedIndices:q.eliminatedIndices,
        opts:q.opts, attempts:q.attempts, status:q.status || '', lastAnswer:q.lastAnswer || '', spellingWarningUsed:!!q.spellingWarningUsed,
        draftChars:q.draftChars || [], answerText:q.answerText || '', selectedIndex:Number.isInteger(q.selectedIndex) ? q.selectedIndex : -1, inkCharged:!!q.inkCharged, inkPending:!!q.inkPending }));
    const data = { version:1, answerPolicyVersion:round.answerPolicyVersion, clientId:round.clientId, testId:round.testId, scoreWeek:round.scoreWeek, completedAt:round.completedAt, legacyClientIds:round.legacyClientIds, scoreOwnerId:round.scoreOwnerId, user:round.user, economyOwner:round.economyOwner,
        selection:round.practice ? null : lessonContext(StudyLessons.getLesson(round.lessonId),round.selection),
        lessonId:round.lessonId, done:round.done, first:round.first, retryOk:round.retryOk, combo:round.combo, completionPending:round.ended || round.done === TOTAL, paused:!!round.paused, pauseReason:round.pauseReason || '', practice:!!round.practice, questions };
    try { StudyStorage.setItem(round.practice ? PRACTICE_DRAFT_KEY + round.economyOwner : draftKey(round.economyOwner), JSON.stringify(data)); } catch (_) { }
}
function readDraft() {
    try {
        const draft = JSON.parse(StudyStorage.getItem(draftKey()) || 'null');
        const lesson = draft && StudyLessons.getLesson(draft.lessonId);
        if (!lesson || draft.practice || draft.version !== 1 || draft.user !== me() || draft.economyOwner !== economyOwner()
            || (draft.answerPolicyVersion != null && !['v44','v45'].includes(draft.answerPolicyVersion))
            || (draft.scoreWeek != null && (!/^\d{4}-\d{2}-\d{2}$/.test(draft.scoreWeek) || !Number.isFinite(Date.parse(draft.scoreWeek+'T00:00:00Z')) || new Date(draft.scoreWeek+'T00:00:00Z').toISOString().slice(0,10)!==draft.scoreWeek))
            || (draft.testId && draft.testId !== StudyTestScores.forLesson(lesson))
            || typeof draft.clientId !== 'string' || !Array.isArray(draft.questions) || draft.questions.length !== TOTAL
            || new Set(draft.questions.map(q => q.key)).size !== TOTAL
            || !Number.isInteger(draft.done) || draft.done < 0 || (draft.done > TOTAL || (draft.done === TOTAL && !draft.completionPending))
            || !Number.isInteger(draft.first) || !Number.isInteger(draft.retryOk) || draft.first < 0 || draft.retryOk < 0 || draft.first + draft.retryOk > TOTAL
            || draft.questions.some(q => !lesson.factKeys.includes(q.key) || !['cloze','mc'].includes(q.kind)
                || (q.spellingWarningUsed !== undefined && typeof q.spellingWarningUsed !== 'boolean')
                || !Array.isArray(q.attempts) || q.attempts.length > 2 || q.attempts.some(a => !a || typeof a.answer !== 'string')
                || !Array.isArray(q.hintPositions) || q.hintPositions.length > 2
                || (q.hintRequest != null && (!Array.isArray(q.hintRequest) || q.hintRequest.length>2 || q.hintRequest.some(i=>!Number.isInteger(i) || i<0 || i>(q.kind==='mc'?3:63))))
                || q.hintPositions.some(index => !Number.isInteger(index) || index < 0 || index >= [...lesson.facts.find(f => f.key === q.key).blank].length)
                || !Array.isArray(q.eliminatedIndices) || q.eliminatedIndices.length > 2
                || q.eliminatedIndices.some(index => !Number.isInteger(index) || index < 0 || index > 3)
                || !Array.isArray(q.draftChars) || typeof q.answerText !== 'string'
                || (q.selectedIndex !== undefined && (!Number.isInteger(q.selectedIndex) || q.selectedIndex < -1 || q.selectedIndex > 3))
                || (q.kind === 'mc' && (!Array.isArray(q.opts) || q.opts.length !== 4 || q.opts.some(v => typeof v !== 'string'))))
            || !draft.questions.some(q => q.kind === 'cloze') || !draft.questions.some(q => q.kind === 'mc')) return null;
        draft.selection = lessonContext(lesson,draft.selection || {course:lesson.course,unit:lesson.unitId,topic:'',level:''});
        return draft;
    } catch (_) { return null; }
}
function renderPath() {
    StudyLessons.render(g('cz-path'), { ...selection, progress:prog(), draft:readDraft(), onOpen:openPathLesson, onResume:resumePathDraft });
}
function pathAction(callback) {
    if (pathOpening || viewMode !== 'path' || document.querySelector('.ask-overlay')) return;
    pathOpening = true;
    try { return callback(); }
    catch (_) { economyNotice('Ders açılamadı. Tekrar deneyebilirsin; kayıtlı testin korunuyor.',5000); }
    finally { pathOpening = false; }
}
function openPathLesson(item) {
    return pathAction(() => {
        const lesson = StudyLessons.getLesson(item?.id);
        if (!lesson || StudyLessons.state(lesson,prog()) === 'locked') return;
        const draft = readDraft();
        const sameFilter = StudyLessons.selectionMatchesDraft(selection,draft);
        return draft?.lessonId === lesson.id && sameFilter ? resumeDraft(lesson.id) : start(lesson);
    });
}
function resumePathDraft(expectedId, expectedClientId) {
    return pathAction(() => {
        const draft = readDraft();
        if (draft && (draft.lessonId !== expectedId || draft.clientId !== expectedClientId)) {
            renderPath(); return economyNotice('Kayıtlı oturum güncellendi. Yarım kalan ders alanından tekrar devam edebilirsin.',5000);
        }
        if (draft && StudyLessons.selectionMatchesDraft(selection,draft)) return resumeDraft(draft.lessonId);
        renderPath();
    });
}
function setView(mode) {
    closeResources(false);
    viewMode = mode; g('cz-quizview').dataset.testView = mode;
    g('cz-path').hidden = mode !== 'path'; g('cz-selection').hidden = mode !== 'path'; g('cz-ink-path').hidden = true;
    syncResourceVisibility();
    g('cz-test-top').hidden = mode === 'path' || (mode === 'paused' && (!S || S.ended));
    g('cz-question-progress').hidden = g('cz-test-top').hidden;
    g('cz-question-context').hidden = mode !== 'quiz';
    g('cz-stage').hidden = mode === 'path' || mode === 'paused'; g('cz-ink-pause').hidden = mode !== 'paused';
    g('cz-play').hidden = mode !== 'quiz'; g('cz-end').hidden = mode !== 'result';
    g('cz-mascot').style.display = mode === 'quiz' ? '' : 'none';
    const practice = !!S?.practice;
    g('cz-practice-badge').hidden = !practice;
    g('cz-watch-ad').hidden = practice; g('cz-watch-ad').disabled = !!adJob;
    g('cz-hint-btn').closest('.cz-tools').hidden = practice;
    updateHint(); refreshInk(false);
}
function showPath() {
    persistDraft();
    inkStartIntent = null;
    if (S?.practice) S = scoredRound && scoredRound.economyOwner === economyOwner() && scoredRound.user === me() ? scoredRound : null;
    closeDrawer(); closeAd(false); setView('path'); refreshSelection();
    StudyPhotos.unmount?.(g('cz-art'));
}
function buildRound(lesson, questions, base = {}) {
    // Karma pratik hiçbir puanlı dersin kimliğini/ilerlemesini devralmaz.
    const courseStats = base.practice ? questions.reduce((stats,q) => {
        const course = stats[q.f.course] ||= {total:0, first:0, retry:0}; course.total++; return stats;
    },{}) : { [lesson.course]:{total:TOTAL, first:base.first || 0, retry:base.retryOk || 0} };
    return { clientId:base.clientId || crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2),
        // Old completed/resumed drafts retain their original grading provenance.
        answerPolicyVersion:base.answerPolicyVersion || (Array.isArray(base.questions) ? 'v44' : 'v45'),
        user:me(), economyOwner:economyOwner(), category:base.practice ? 'Karma alıştırma' : lesson.course, lessonId:base.practice ? null : lesson.id,
        testId:base.practice ? null : StudyTestScores.forLesson(lesson), scoreWeek:base.scoreWeek || null, completedAt:Number.isSafeInteger(base.completedAt)?base.completedAt:null, scoreOwnerId:base.scoreOwnerId || SupabaseLeague.identity()?.ownerId || null,
        legacyClientIds:Array.isArray(base.legacyClientIds) ? base.legacyClientIds.filter(id => typeof id === 'string' && id.length >= 6 && id.length <= 128).slice(-256) : null,
        selection:base.practice ? null : lessonContext(lesson,base.selection || selection), courseStats, questions, queue:questions.slice(base.done || 0), total:TOTAL,
        done:base.done || 0, first:base.first || 0, retryOk:base.retryOk || 0, combo:base.combo || 0,
        ended:false, practice:!!base.practice, paused:!!base.paused, pauseReason:base.pauseReason || '', ids:questions.map(q => q.f.key), chars:[], boxes:[], optBtns:[] };
}
function start(lesson) {
    if (cloudMode() && !cloudReady()) return economyNotice('Hesap eşitlenemedi. Kaynak panelinden ücretsiz alıştırma yapabilir veya bağlantıyı yeniden deneyebilirsin.',5000);
    if (!lesson?.id) lesson = S?.lessonId ? StudyLessons.getLesson(S.lessonId) : null;
    if (!lesson || StudyLessons.state(lesson, prog()) === 'locked') return;
    const draft = readDraft();
    // İlerleme ve cüzdan kaydı tamamlanmadan tur nesnesi değiştirilmez.
    // Bulut gönderimi kendi kalıcı kuyruğunda sürer; ders seçimi onu beklemez.
    if (S?.finalizing && S.economyOwner === economyOwner() && S.user === me()) {
        if (S.lessonId === lesson.id && StudyLessons.selectionMatchesDraft(selection,S)) { showTab('quiz', true); setView('result'); }
        else economyNotice('Önceki testin sonucu kaydediliyor. Birazdan seçtiğin dersi açabilirsin.',5000);
        return;
    }
    if (draft?.completionPending && !(S?.ended && S.scoreDurable && S.clientId === draft.clientId)) {
        if (draft.lessonId === lesson.id && StudyLessons.selectionMatchesDraft(selection,draft)) return resumeDraft(lesson.id);
        economyNotice('Önceki testin sonucu korunuyor. Sonucunu kaydettikten sonra yeni teste başlayabilirsin.');
        const recovery = document.createElement('button'); recovery.type = 'button'; recovery.className = 'cz-pending-recovery';
        recovery.textContent = draft.selection.course + ' · Sonucu kaydet';
        recovery.onclick = () => {
            const current = readDraft();
            if (!current || current.clientId !== draft.clientId) return renderPath();
            selection = {...current.selection}; selectionChosen = true; refreshSelection(); g('cz-selection').open = false;
            resumePathDraft(current.lessonId,current.clientId);
        };
        g('cz-path-notice').append(recovery); return;
    }
    inkOfferLessonId = lesson.id;
    if (inkState().level < 1) {
        inkStartIntent = {lessonId:lesson.id,owner:economyOwner(),user:me()};
        if (S?.practice) {persistDraft();S=scoredRound && scoredRound.economyOwner === economyOwner() ? scoredRound : null;}
        persistDraft(); return pauseScored('empty',null);
    }
    const owner = economyOwner(), user = me();
    let begun = false;
    const begin = () => {
        if (begun || owner !== economyOwner() || user !== me() || StudyLessons.state(lesson,prog()) === 'locked') return;
        begun = true;
        if (inkState().level < 1) {
            inkStartIntent = {lessonId:lesson.id,owner,user}; persistDraft(); return pauseScored('empty',null);
        }
        const pool = lesson.facts.filter(f => StudyBank.valid(f));
        const pick = StudyBank.take('lesson::' + lesson.id, pool, TOTAL, me());
        if (pick.length !== TOTAL) { economyNotice('Bu dersin beş soruluk havuzu hazır değil.', 5000); return showPath(); }
        closeAd(false); economyNotice(); refreshWallet(); clearDraft({economyOwner:owner});
        selectionChosen = true; inkStartIntent = null;
        const flip = Math.random() < .5;
        const questions = pick.map((f,k) => makeQ({f,i:f.key}, ((k % 2 === 0) === flip) ? 'cloze' : 'mc'));
        S = buildRound(lesson, questions); scoredRound = S;
        g('cz-lesson-title').textContent = lesson.title;
        g('cz-poolmeta').textContent = lesson.unitTitle + ' · 5 soru';
        showTab('quiz', true); setView('quiz'); next();
    };
    if (((draft && !draft.completionPending) || (S && !S.ended && (S.done > 0 || S.q?.attempts.length || S.q?.hintUsed))) && typeof askConfirm === 'function')
        askConfirm('Yeni derse başlansın mı?', 'Yarım kalan test silinir; tamamlanan dersler ve Sikke bakiyen korunur.', begin);
    else begin();
}
function resumeDraft(expectedId) {
    const draft = readDraft(); if (!draft) return showPath();
    if (typeof expectedId === 'string' && expectedId !== draft.lessonId) return;
    selectionChosen = true; inkStartIntent = null; inkOfferLessonId = draft.lessonId;
    if (S?.practice) persistDraft();
    if (S?.ended && S.clientId === draft.clientId && S.economyOwner === economyOwner() && S.user === me()) {
        showTab('quiz',true); setView('result');
        if (!S.scoreDurable && !S.finalizing) retryCompletedScore(S);
        return;
    }
    const lesson = StudyLessons.getLesson(draft.lessonId);
    if (scoredRound && !scoredRound.ended && scoredRound.clientId === draft.clientId && scoredRound.economyOwner === economyOwner() && scoredRound.user === me()) {
        S = scoredRound; S.paused = false; S.pauseReason = '';
        S.selection = lessonContext(lesson,draft.selection);
        g('cz-lesson-title').textContent = lesson.title; g('cz-poolmeta').textContent = lesson.unitTitle + ' · 5 soru';
        showTab('quiz',true); setView('quiz');
        if (S.done === TOTAL) return finish();
        drawQuestion(S.q,true); return;
    }
    const questions = draft.questions.map(saved => {
        const fact = lesson.facts.find(f => f.key === saved.key);
        return Object.assign(makeQ({f:fact,i:fact.key},saved.kind),saved,{f:fact,inkBusy:false});
    });
    S = buildRound(lesson,questions,draft); S.paused = false; S.pauseReason = ''; scoredRound = S;
    g('cz-lesson-title').textContent = lesson.title; g('cz-poolmeta').textContent = lesson.unitTitle + ' · 5 soru';
    showTab('quiz',true); setView('quiz'); next(true);
}

function hideOtherAnswers(text, word, fact) {
    let remaining = String(text), hidden = '', index;
    while ((index = locate(remaining,word,fact)) >= 0) {
        hidden += remaining.slice(0,index) + '…'; remaining = remaining.slice(index+word.length);
    }
    return hidden + remaining;
}
// ---------- Soru çizimi: her adım yalnızca bir konu sorusudur ----------
function next(restoring = false) {
    closeDrawer(); mood(null); economyNotice();
    g('cz-fill').style.width = (Math.min(S.done + 1,TOTAL) / TOTAL * 100) + '%'; g('cz-fill').classList.remove('full');
    if (!S.queue.length) return finish();
    S.q = S.queue.shift(); drawQuestion(S.q, restoring);
}
function drawQuestion(q, restoring = false) {
    const n = [...q.word].length, cloze = q.kind === 'cloze';
    S.locked = false; S.chars = []; S.boxes = []; S.optBtns = []; S.answerText = '';
    q.spellingNotice = restoring && q.spellingWarningUsed && !q.feedback
        ? 'Bu sorudaki tek yazım uyarısı kullanıldı. Yazımını kontrol edip cevabını tekrar gönderebilirsin.' : '';
    g('cz-answer-boxes').replaceChildren(); g('cz-answer-boxes').hidden = true;
    g('cz-check').disabled = true; g('cz-del').hidden = true;
    g('cz-step').textContent = (S.done + 1) + ' / ' + TOTAL;
    // Aynı oturum doğrudan geri yüklendiğinde de çubuk gerçek soruyla eşleşir.
    g('cz-fill').style.width = (Math.min(S.done + 1,TOTAL) / TOTAL * 100) + '%'; g('cz-fill').classList.remove('full');
    g('cz-question-progress').querySelector('[role=progressbar]').setAttribute('aria-valuenow',String(S.done + 1));
    g('cz-course').textContent = q.f.course;
    if (S.practice) {
        StudyPractice.remember(q.f,me());
        g('cz-lesson-title').textContent = q.f.topic || q.f.unitTitle || q.f.course;
        g('cz-poolmeta').textContent = [q.f.unitTitle,q.f.level,'Karma havuz',TOTAL + ' soru','Puan ve ödül yok'].filter(Boolean).join(' · ');
    }
    g('cz-input').lang = g('cz-answer-text').lang = g('cz-bank').lang = g('cz-mc').lang = lang(q.f);
    const answerInput = g('cz-answer-text'); answerInput.value = ''; answerInput.disabled = false;
    answerInput.classList.remove('is-correct','is-incorrect'); answerInput.removeAttribute('aria-invalid');
    const visual = g('cz-art').closest('figure'), media = StudyPhotos.get(q.f);
    const direct = [q.f.originalUrl,q.f.bg,q.f.img,media?.originalUrl,media?.bg].some(value => typeof value === 'string' && /^(?:https?:|data:image\/|blob:|[^:]+\.(?:png|jpe?g|webp|gif)(?:[?#]|$))/i.test(value));
    const available = direct || (!!media && !media.localOnly && !!(media.file || media.sourceWiki?.title || media.wikiTitles?.length || media.englishTitle || media.urls?.length || media.candidates?.length));
    visual.hidden = !available;
    StudyPhotos.mount(g('cz-art'), q.f, {lazy:false,quiz:!available,credit:g('cz-artcredit')});
    g('cz-artcap').textContent = q.f.unitTitle || q.f.topic || 'Konu görseli';
    g('cz-prompt').textContent = cloze ? 'Boşluğu doldur' : 'Doğru seçeneği işaretle';
    g('cz-cloze').hidden = !cloze; g('cz-mc').hidden = cloze;
    const el = g('cz-sentence'); el.textContent = ''; el.lang = 'tr';
    const w = document.createElement('span'); w.lang = lang(q.f);
    if (cloze) {
        const short = /^[\p{L}\p{N}]{1,12}$/u.test(q.word);
        S.start = short && n >= 8 && !/\d/.test(q.word) ? 1 : 0;
        S.chars = [...q.word].map((ch, index) => !isCh(ch) || index < S.start ? lc(ch, q.f) : '');
        w.className = 'cz-blank'; w.textContent = '_____'; S.blank = w;
        if (short) {
            const answerBoxes = g('cz-answer-boxes'); answerBoxes.hidden = false;
            answerBoxes.onclick = () => answerInput.focus({preventScroll:true});
            S.boxes = [...q.word].map((_,index) => { const b = document.createElement('span'); b.className = 'cz-box'; b.setAttribute('aria-label','Cevap kutusu ' + (index + 1)); answerBoxes.append(b); return b; });
        }
        const set = new Set([...lc(q.word,q.f)].filter(isCh)), pool = /\d/.test(q.word) ? DIG : q.f.language === 'en' ? EN : TR;
        const keys = shuffle([...set, ...shuffle([...pool].filter(c => !set.has(c))).slice(0, 3)]);
        g('cz-bank').textContent = ''; g('cz-bank').hidden = !short; g('cz-del').hidden = !short;
        keys.forEach(ch => { const b = document.createElement('button'); b.type = 'button'; b.className = 'cz-key'; b.textContent = uc(ch,q.f); b.onclick = () => put(ch); g('cz-bank').append(b); });
        if (restoring && q.draftChars.length === n) S.chars = q.draftChars.slice();
        restoreHint(q);
        S.answerText = restoring ? q.answerText || '' : S.start ? S.chars[0] : '';
        answerInput.value = S.answerText;
    } else {
        w.className = 'cz-blank'; w.textContent = '_____'; S.blank = w;
        const box = g('cz-mc'); box.textContent = '';
        S.optBtns = q.opts.map((o,k) => {
            const b = document.createElement('button'), l = document.createElement('span'), t = document.createElement('span');
            b.type = 'button'; b.className = 'cz-opt'; l.className = 'cz-ltr'; l.textContent = 'ABCD'[k]; t.textContent = o;
            b.setAttribute('aria-pressed','false'); b.append(l,t); b.onclick = () => selectMC(k); box.append(b); return b;
        });
        restoreHint(q);
    }
    el.append(hideOtherAnswers(q.f.text.slice(0,q.i),q.word,q.f), w, hideOtherAnswers(q.f.text.slice(q.i+q.word.length),q.word,q.f));
    if (cloze) paint(false); else {syncChoiceSelection();updateCheckButton();updateHint();}
    if (restoring && q.feedback) {
        S.locked = true;
        if (cloze) markCloze(q.status !== 'wrong');
        else {
            S.optBtns.forEach(b => { b.disabled = true; if (correctAnswer(b.lastChild.textContent,q)) b.classList.add('ok'); });
            S.blank.textContent = q.word;
        }
        result(q.status !== 'wrong', false);
    }
    updateCheckButton(); syncQuestionNotice(); persistDraft();
    if (!S.practice && (inkState().level < 1 || S.q.inkPending)) pauseScored(S.q.inkPending ? 'pending' : 'empty',S);
}

// ---------- Boşluk doldurma: metin alanı + mevcut kısa kelime kutuları ----------
function paint(syncText = true) {
    if (!S?.q || S.q.kind !== 'cloze') return;
    const cur = S.chars.findIndex((c,k) => k >= S.start && !c && isCh([...S.q.word][k]));
    S.boxes.forEach((b,k) => {
        b.textContent = uc(S.chars[k] || '', S.q.f);
        b.classList.toggle('cur', !S.locked && k === cur);
        b.classList.toggle('hint', k < S.start || S.q.hintPositions.includes(k));
        b.classList.toggle('hint-fixed', S.q.hintPositions.includes(k));
    });
    if (syncText && S.boxes.length) {
        S.answerText = S.chars.map((c,k) => c || (isCh([...S.q.word][k]) ? ' ' : [...S.q.word][k])).join('');
        g('cz-answer-text').value = S.answerText;
    }
    // For phrases, punctuation and numbers the actual typed text is the answer.
    // Hint display must not silently reinsert an omitted apostrophe or symbol.
    const hints = g('cz-hint-letters'), revealed = S.q.hintPositions.length || S.start;
    hints.hidden = !revealed;
    hints.textContent = revealed ? 'Açılan harfler: ' + [...S.q.word].map((ch,k) => !isCh(ch) || k < S.start || S.q.hintPositions.includes(k) ? uc(ch,S.q.f) : '·').join('') : '';
    updateCheckButton();
    updateHint(); persistDraft();
}
function editAnswer(value) {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
    S.answerText = value; S.q.spellingNotice = ''; syncQuestionNotice();
    const entered = [...answerNorm(value, S.q.f)]; let cursor = 0;
    S.chars = [...S.q.word].map((ch,k) => {
        if (!isCh(ch)) {
            // Align the display across an optional apostrophe without changing
            // the raw text that the answer policy grades.
            if (entered[cursor] === answerNorm(ch,S.q.f)) cursor++;
            return lc(ch,S.q.f);
        }
        const typed = entered[cursor++] || '';
        return k < S.start || S.q.hintPositions.includes(k) ? lc(ch,S.q.f) : typed;
    });
    paint(false);
}
function put(ch) {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
    if (!S.boxes.length) {
        const value = String(S.answerText || '') + ch; g('cz-answer-text').value = value;
        editAnswer(value); sfx('tap'); return;
    }
    S.q.spellingNotice = ''; syncQuestionNotice();
    const k = S.chars.findIndex((c,i) => i >= S.start && !c && isCh([...S.q.word][i]));
    if (k < 0) return;
    S.chars[k] = lc(ch); sfx('tap'); paint();
}
function del() {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
    if (!S.boxes.length) {
        const value = [...String(S.answerText || '')].slice(0,-1).join(''); g('cz-answer-text').value = value;
        editAnswer(value); sfx('tap'); return;
    }
    S.q.spellingNotice = ''; syncQuestionNotice();
    for (let k = S.chars.length-1; k >= S.start; k--) if (S.chars[k] && isCh([...S.q.word][k]) && !S.q.hintPositions.includes(k)) { S.chars[k] = ''; sfx('tap'); break; }
    paint();
}
function markCloze(ok) {
    S.blank.textContent = S.q.word; S.blank.classList.add(ok ? 'ok' : 'bad');
    S.boxes.forEach(b => { b.classList.remove('cur'); b.classList.add(ok ? 'ok' : 'bad'); });
    const input = g('cz-answer-text'); input.disabled = true; input.classList.add(ok ? 'is-correct' : 'is-incorrect');
    input.setAttribute('aria-invalid',String(!ok)); g('cz-check').disabled = true;
}
function clozeReady() {
    const value = String(S?.answerText || '').trim(), q = S?.q;
    if (!value || !q) return false;
    if (!S.boxes.length || correctAnswer(value,q)) return true;
    // A one-letter omission must be submittable both for its single warning and
    // for the following graded attempt; the warning never becomes a length gate.
    if (answerCandidate(value,q,{spellingWarningUsed:false}).status === 'review') return true;
    const count = text => [...answerNorm(text,q.f)].filter(isCh).length;
    const minimum = Math.min(...q.accepted.map(count).filter(length => length > 0));
    return count(value) >= minimum;
}
function updateCheckButton() {
    const q = S?.q, selected = S?.optBtns?.[q?.selectedIndex];
    const ready = q?.kind === 'mc' ? !!selected && !selected.disabled && !selected.hidden : clozeReady();
    g('cz-check').disabled = !q || !active() || (!S.practice && !cloudReady()) || S.locked || !!adJob || !ready;
}
function syncChoiceSelection() {
    if (S?.q?.kind !== 'mc') return;
    S.optBtns.forEach((button,index) => {
        const selected = index === S.q.selectedIndex && !button.disabled && !button.hidden;
        button.classList.toggle('is-selected',selected); button.setAttribute('aria-pressed',String(selected));
    });
}
function selectMC(index) {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'mc') return;
    const button = S.optBtns[index]; if (!button || button.disabled || button.hidden) return;
    S.q.selectedIndex = index; sfx('tap'); syncChoiceSelection(); updateCheckButton(); persistDraft();
}
function check() {
    if (!active() || !scoreReady() || S.locked || adJob || g('cz-check').disabled) return;
    if (S.q.kind === 'mc') {
        const button = S.optBtns[S.q.selectedIndex];
        if (button) answerMC(button,S.q.opts[S.q.selectedIndex]);
        return;
    }
    if (!clozeReady()) return;
    const q = S.q, value = String(S.answerText).trim(), decision = answerCandidate(value,q);
    sfx('tap');
    if (decision.status === 'review') {
        q.spellingWarningUsed = true;
        q.spellingNotice = 'Cevabında küçük bir yazım veya kesme işareti farkı olabilir. Cevabını kontrol edip tekrar deneyebilirsin. Bu uyarı bu soruda bir kez verilir; henüz deneme, puan veya Mürekkep düşülmedi.';
        syncQuestionNotice(); persistDraft(); updateCheckButton();
        g('cz-answer-text').focus({preventScroll:true}); return;
    }
    q.spellingNotice = ''; S.locked = true; syncQuestionNotice(); g('cz-input').blur(); g('cz-answer-text').blur();
    q.lastAnswer = value;
    const ok = decision.status === 'correct'; markCloze(ok); result(ok);
}

// ---------- 4 şıklı giriş ----------
function answerMC(btn,val) {
    if (!active() || !scoreReady() || S.locked || adJob || btn.disabled || btn.hidden || S.q.kind !== 'mc') return;
    sfx('tap'); S.locked = true; g('cz-check').disabled = true;
    const q = S.q, ok = correctAnswer(val,q); q.lastAnswer = val;
    S.optBtns.forEach(b => { b.disabled = true; if (correctAnswer(b.lastChild.textContent,q)) b.classList.add('ok'); });
    btn.classList.add(ok ? 'glow' : 'bad', ...(ok ? [] : ['shake']));
    S.blank.textContent = q.word; S.blank.classList.add(ok ? 'ok' : 'bad'); result(ok);
}

// ---------- Ortak: maskot + ses + alt çekmece ----------
function mood(c) {
    const m = g('cz-mascot'); m.classList.remove('happy', 'sad'); void m.getBoundingClientRect();
    if (c) m.classList.add(c);
}
function authoredExplanation(fact) {
    const text = String(fact.explanation || '').trim();
    if (!text) return '';
    const model = String(fact.example || '').trim(), html = esc(text);
    return fact.language === 'en' && model && text.includes(model)
        ? html.replace(esc(model), () => `<span lang="en">${esc(model)}</span>`) : html;
}
async function result(ok, count = true) {
    const round = S, q = S.q; S.ok = ok; q.feedback = true;
    if (count) {
        q.attempts.push({ answer:q.lastAnswer, correct:ok, retry:q.retried });
        q.status = ok ? (q.retried ? 'retry' : 'first') : 'wrong';
        if (!ok && !S.practice && !q.inkCharged) q.inkPending = true;
    }
    updateHint();
    // Soru görseli zaten yükleniyor/görünür; cevap anında tekrar bağlanıp yanıp sönmez.
    g('cz-art').alt = q.f.topic + ' ile ilgili görsel';
    g('cz-artcap').textContent = q.f.topic;
    if (count && ok) {
        if (!q.retried) { S.first++; S.courseStats[q.f.course].first++; }
        else { S.retryOk++; S.courseStats[q.f.course].retry++; }
        S.combo++;
    } else if (count) S.combo = 0;
    mood(ok ? 'happy' : 'sad'); sfx(ok ? (S.combo >= 3 ? 'combo' : 'ok') : 'bad');
    const t = q.f.text, d = g('cz-drawer');
    const sent = `${esc(t.slice(0, q.i))}<mark lang="${lang(q.f)}">${esc(q.word)}</mark>${esc(t.slice(q.i + q.word.length))}`;
    const head = ok ? (S.combo >= 3 ? `${Ico.html('flame', 20)} ${S.combo} üst üste doğru!` : `${Ico.html('checkc', 20)} ${PRAISE[S.done % PRAISE.length]}`) : `${Ico.html('xc', 20)} Doğru cevap: <span lang="${lang(q.f)}">${esc(uc(q.word, q.f))}</span>`;
    d.className = 'cz-drawer ' + (ok ? 'ok' : 'bad');
    const explanation = authoredExplanation(q.f);
    const matched = ok ? answerCandidate(q.lastAnswer,q,{allowReview:false}) : null;
    const variant = matched?.variant ? `<p class="cz-explanation">${matched.reason === 'alias' ? 'Bu cevap da kabul edilir. Örnek cevap:' : 'Cevabın kabul edildi. Standart yazım:'} <b lang="${lang(q.f)}">${esc(matched.reason === 'alias' ? q.word : matched.acceptedAnswer)}</b></p>` : '';
    d.innerHTML = `<h3>${head}</h3><p lang="tr">${sent}</p>${variant}${explanation ? `<p class="cz-explanation" lang="tr">${explanation}</p>` : ''}${q.f.source ? `<a class="cz-source" href="${esc(q.f.source)}" target="_blank" rel="noopener noreferrer">Bilginin kaynağı</a>` : ''}<div class="cz-feedback-actions">${!ok && !q.retried ? '<button type="button" id="cz-retry" class="cz-retry">Tekrar Dene</button>' : ''}<button type="button" id="cz-next">Devam Et</button></div>`;
    g('cz-next').onclick = onNext;
    if (g('cz-retry')) g('cz-retry').onclick = retryQuestion;
    persistDraft(); updateFeedbackControls();
    requestAnimationFrame(() => {if (S === round && round.q === q && viewMode === 'quiz') d.classList.add('show');});
    if (!round.practice && q.inkPending) await consumeWrongInk(round,q);
    else if (!round.practice && inkState().level < 1) pauseScored('empty',round);
}
function closeDrawer() { g('cz-drawer').classList.remove('show'); }
function retryQuestion() {
    if (!active() || !scoreReady() || !S.locked || S.ok || S.q.retried || !g('cz-drawer').classList.contains('show')) return;
    const q = S.q; q.retried = true; q.feedback = false; q.answerText = ''; q.draftChars = []; q.selectedIndex = -1;
    closeDrawer(); mood(null); drawQuestion(q); // Aynı adım, aynı ipucu makbuzu; kuyruk uzamaz.
}
function onNext() {
    if (!active() || !scoreReady() || !S.locked || !g('cz-drawer').classList.contains('show')) return;
    S.q.feedback = false; S.done++; persistDraft(); next();
}
// ---------- Puan sistemi ----------
// Tur = 100 puan (5 soru; ilk denemede soru başına 20 puan). İlk denemede doğru = tam puan, tekrar sorusunda doğru = yaklaşık yarısı, yanlış = 0.
// Sunucudaki formülle birebir aynıdır; kesin değeri sunucu döndürür.
function calcPoints(first, retry, total) {
    const per = POINTS_FULL / total;
    return Math.min(POINTS_FULL, Math.round(first * per + retry * per * 0.48));
}
const gradeOf = p => p >= 95 ? ['Kusursuz', 'crown'] : p >= 80 ? ['Harika', 'trophy'] : p >= 60 ? ['Çok iyi', 'medal'] : p >= 35 ? ['İyi gidiyor', 'target'] : ['Devam et', 'refresh'];
const me = () => backendLeague.getUsername();
const flushPending = () => backendLeague.flush();
async function api(fn,body) {
    if(fn==='getLeague')return backendLeague.getView(body.username,'league');
    if(fn==='getLeaderboard')return backendLeague.getView(body.username,'global');
    if(fn==='submitScore')return backendLeague.submitRound(body);
    throw new Error('Bilinmeyen bulut işlemi');
}

function scoreResultMatches(round,result) {
    const identity = SupabaseLeague.identity();
    return round && !round.practice && round.user === me() && round.economyOwner === economyOwner()
        && (!result.clientId || result.clientId === round.clientId)
        && (!result.testId || result.testId === round.testId)
        && (!result.ownerId || ((!identity?.ownerId || identity.ownerId === result.ownerId) && (!round.scoreOwnerId || round.scoreOwnerId === result.ownerId)));
}
const accountScorePath = round => cloudMode() && !round?.practice && round?.answerPolicyVersion === 'v45';
const publishedAccountScores = new Set();
function completedAccountScore(round,outcome) {
    const identity = {clientId:round.clientId,testId:round.testId,ownerId:round.scoreOwnerId || round.economyOwner};
    const base = {...identity,saved:false,pending:false,queued:false,persistent:false,accountCompletion:true};
    const detail = outcome?.result, score = detail?.score;
    const object = value => !!value && typeof value === 'object' && !Array.isArray(value);
    if ((outcome?.ownerId && outcome.ownerId !== identity.ownerId)
        || (outcome?.snapshot?.ownerId && outcome.snapshot.ownerId !== identity.ownerId)
        || (detail?.clientId && detail.clientId !== identity.clientId)
        || (detail?.testId && detail.testId !== identity.testId)
        || (score?.ownerId && score.ownerId !== identity.ownerId)
        || (score?.clientId && score.clientId !== identity.clientId)
        || (score?.testId && score.testId !== identity.testId)) return {...base,code:'INVALID_SCORE_RESPONSE'};
    if (!outcome?.ok) {
        const queued = !!(outcome?.pending && outcome?.persistent);
        return {...base,code:outcome?.code || outcome?.reason || 'CONNECTION_UNAVAILABLE',
            pending:!!outcome?.pending,queued,persistent:queued,
            storageFull:outcome?.code === 'STORAGE_UNAVAILABLE',attemptPoints:round.pts};
    }
    if (!object(score)) return {...base,code:'INVALID_SCORE_RESPONSE'};
    // The atomic operation has recorded the completed test even when its week
    // expired; that terminal outcome must never be displayed as a saved score.
    if (score.saved === false || score.code) return {...score,...base,code:score.code || 'INVALID_SCORE_RESPONSE',
        persistent:true,accountCompleted:score.code === 'EXPIRED_SCORE'};
    const metric = value => value != null && Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= POINTS_FULL;
    if (!Number.isFinite(Number(score.score ?? score.totalPoints)) || Number(score.score ?? score.totalPoints) < 0
        || !Number.isFinite(Number(score.rank)) || Number(score.rank) < 1
        || !metric(score.attemptPoints) || !metric(score.previousBest) || !metric(score.bestPoints)
        || !metric(score.delta ?? score.points) || !metric(score.appliedPoints)) return {...base,code:'INVALID_SCORE_RESPONSE'};
    const duplicate = !!(outcome.duplicate || score.duplicate);
    return {...score,...identity,duplicate,appliedPoints:duplicate ? 0 : score.appliedPoints,
        saved:true,pending:false,queued:false,persistent:true,accountCompletion:true,accountCompleted:true};
}
function publishAccountScore(result,notifyResult=true) {
    if (!result?.saved || result.ownerId !== economyOwner()) return;
    const key = result.ownerId + ':' + result.clientId;
    if (publishedAccountScores.has(key)) return;
    if (publishedAccountScores.size >= 256) publishedAccountScores.delete(publishedAccountScores.values().next().value);
    publishedAccountScores.add(key);
    let refresh;
    try { refresh = window.StudyLeaderboard?.refresh?.(); } catch (_) {}
    if (notifyResult) window.dispatchEvent(new CustomEvent('lessogro:score-saved',{detail:result}));
    Promise.resolve(refresh).then(()=>window.dispatchEvent(new Event('lessogro:leaderboard-refreshed'))).catch(()=>{});
}
function renderScoreResult(result,line=g('cz-rank'),round=S) {
    if(!line?.isConnected || !result || !scoreResultMatches(round,result))return;
    const rewardLine = g('cz-score-award'), bestLine = g('cz-test-best');
    if(result.saved) {
        const delta = Math.max(0,Number(result.delta ?? result.points) || 0);
        const best = result.bestPoints == null ? null : Number(result.bestPoints);
        if(bestLine && Number.isFinite(best))bestLine.textContent='Bu testin en iyi puanı: ' + best + '/100';
        if(rewardLine)rewardLine.textContent=result.legacy
            ? 'Yeni lig kazanımı: +0 · Bu eski gönderim zaten kaydedilmiş; tekrar puan eklenmedi.'
            : 'Bu denemenin lig katkısı: +' + delta + ' puan'
                + (result.duplicate ? ' · Daha önce kaydedildi; tekrar puan eklenmedi.' : delta === 0 ? ' · Önceki en iyi puanı aşmadın.' : '');
        line.innerHTML=`${Ico.html('medal',16)} Lig sıran: <b>#${Number(result.rank)}</b> <span class="mut">· ${Number(result.totalPoints ?? result.score)} haftalık puan</span>`;
    }
    else if(result.code==='SETUP_REQUIRED')line.textContent='Turun cihazda bekliyor. Bulut skor kurulumu tamamlanınca otomatik gönderilecek.';
    else if(result.code==='ANONYMOUS_DISABLED')line.textContent='Turun cihazda bekliyor. Buluta göndermek için hesabına giriş yap.';
    else if(result.code==='ACCOUNT_REQUIRED')line.textContent='Turun korunuyor. Bu rumuzun kendi hesabına giriş yaparak puanı gönderebilirsin.';
    else if(result.code==='EXPIRED_SCORE')line.textContent='Tur önceki haftaya ait; yeni haftanın puanına eklenmedi.';
    else if(result.code==='LEGACY_TEST_ID_REQUIRED')line.textContent='Eski turun test kimliği belirlenemedi; kayıt korunuyor ve tahmini puan eklenmiyor.';
    else if(['TEST_ID_REQUIRED','UNKNOWN_TEST','INVALID_TEST_ID','REQUEST_CONFLICT','INVALID_SCORE','INVALID_ROUND','INVALID_ANSWERS','ANSWER_POLICY_MISMATCH','UNSUPPORTED_ANSWER_POLICY','UNVERIFIED_TEST_RECEIPT','INVALID_SCORE_RESPONSE'].includes(result.code))line.textContent='Skor kaydı doğrulanamadı; test sonucun korunuyor.';
    else if(result.storageFull)line.textContent='Turun bu oturumda bekliyor; tarayıcı kalıcı kayda izin vermedi.';
    else if(result.pending)line.textContent=result.accountCompletion
        ? 'Testin tamamlanma kaydı cihazda korunuyor; bağlantı gelince cevapların doğrulanıp puanın bir kez kaydedilecek.'
        : 'Turun cihazda kaydedildi; bağlantı gelince yalnız en iyi puanındaki artış gönderilecek.';
    else line.textContent='Skor verisi gönderilemedi; yeni bir tur başlatabilirsin.';
    if(!result.saved && rewardLine)rewardLine.textContent=result.accountCompleted && result.code==='EXPIRED_SCORE'
        ? 'Yeni lig kazanımı: +0 · Bu test önceki haftaya ait.'
        : 'Yeni lig kazanımı: sunucu onayı bekleniyor; test puanın ' + round.pts + '/100.';
    if(!result.saved && !result.accountCompleted && !(result.queued && result.persistent)) {
        const retry = document.createElement('button'); retry.type='button'; retry.className='cz-ghost2';
        retry.textContent='Puan kaydını yeniden dene'; retry.onclick=()=>retryCompletedScore(round); line.append(retry);
    }
}
function clearCompletedScoreDraft(round) {
    try {
        const saved=JSON.parse(StudyStorage.getItem(draftKey(round.economyOwner)) || 'null');
        if(saved?.clientId===round.clientId && !saved.practice)clearDraft(round);
    } catch (_) { }
}
function markScoreDurable(round,outcome) {
    if(!outcome || outcome.clientId!==round.clientId || outcome.testId!==round.testId) return;
    if(outcome.saved || (outcome.queued && outcome.persistent) || (outcome.accountCompleted && outcome.code==='EXPIRED_SCORE'))round.scoreDurable=true;
    if(round.scoreDurable && round.coinsSettled) {
        round.finalizing=false; clearCompletedScoreDraft(round);
    }
}
function sendCompletedScore(round,line=g('cz-rank')) {
    if(round.scoreSending)return round.scoreSending;
    // v45 cloud tests submit one immutable completion proof. Its atomic server
    // operation owns both the score and reward; no separate score queue is made.
    const accountCompletion = accountScorePath(round);
    const job = accountCompletion ? awardTestCoins(round,round.pts).then(outcome=>{
        round.coinsSettled=!!outcome?.ok || !!(outcome?.pending && outcome?.persistent);
        return completedAccountScore(round,outcome);
    }) : backendLeague.saveScore(round.pts,{username:round.user,clientId:round.clientId,testId:round.testId,
        legacyClientIds:round.legacyClientIds,ownerId:round.scoreOwnerId || undefined,week:round.scoreWeek,
        round:{first:round.first,retry:round.retryOk,total:TOTAL},onQueued:outcome=>markScoreDurable(round,outcome)
    });
    round.scoreSending=job.then(result=>{
        markScoreDurable(round,result);
        if(S?.clientId===round.clientId && line?.isConnected && scoreResultMatches(round,result))renderScoreResult(result,line,round);
        if(accountCompletion)publishAccountScore(result);
        return result;
    }).catch(()=>{
        if(S?.clientId===round.clientId && line?.isConnected) {
            line.textContent='Puan kaydı bekliyor; tamamlanan testin korunuyor.';
            const retry=document.createElement('button');retry.type='button';retry.className='cz-ghost2';
            retry.textContent='Puan kaydını yeniden dene';retry.onclick=()=>retryCompletedScore(round);line.append(retry);
        }
        return null;
    }).finally(()=>{round.scoreSending=null;});
    return round.scoreSending;
}
function retryCompletedScore(round) {
    if(S!==round || !round.ended || round.practice || round.scoreSending
        || round.user!==me() || round.economyOwner!==economyOwner())return;
    round.finalizing=true;
    if(accountScorePath(round)) {
        round.coinRewardJob=null;
        const coinJob=awardTestCoins(round,round.pts).then(outcome=>{
            renderCoinReward(round,outcome,g('cz-coin-reward'));
            round.coinsSettled=!!outcome?.ok || !!(outcome?.pending && outcome?.persistent);
            if(round.coinsSettled && round.scoreDurable)clearCompletedScoreDraft(round);
        });
        const scoreJob=sendCompletedScore(round);
        Promise.allSettled([coinJob,scoreJob]).then(()=>{
            round.finalizing=false;
            if(round.coinsSettled && round.scoreDurable)clearCompletedScoreDraft(round);
        });
        return;
    }
    if(cloudMode() && !round.coinsSettled) {
        round.coinRewardJob=null;
        awardTestCoins(round,round.pts).then(outcome=>{
            renderCoinReward(round,outcome,g('cz-coin-reward'));
            round.coinsSettled=!!outcome.ok || !!(outcome.pending && outcome.persistent);
            if(round.coinsSettled && round.scoreDurable)clearCompletedScoreDraft(round);
        }).finally(()=>{round.finalizing=false;});
    }
    sendCompletedScore(round).finally(()=>{if(!round.scoreDurable || !round.coinsSettled)round.finalizing=false;});
}

function ring(p) {
    const R = 54, C = 2 * Math.PI * R, off = C * (1 - p / 100);
    return `<div class="cz-ring" role="img" aria-label="${p} puan"><svg viewBox="0 0 128 128" width="150" height="150"><circle cx="64" cy="64" r="${R}" class="rg-bg"/><circle cx="64" cy="64" r="${R}" class="rg-fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${off.toFixed(1)}"/></svg><div class="rg-num"><b id="cz-pts">0</b><span>/ ${POINTS_FULL}</span></div></div>`;
}
function animateRing(e, p) {
    const fg = e.querySelector('.rg-fg'), num = e.querySelector('#cz-pts'); if (!fg || !num) return;
    requestAnimationFrame(() => { fg.style.strokeDashoffset = fg.dataset.off; });
    const t0 = performance.now(), D = 900;
    (function tick(t) {
        const k = Math.min(1, (t - t0) / D); num.textContent = Math.round(p * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
    })(t0);
}

function reviewAnswers(round) {
    return `<details id="cz-review" class="cz-round-review"><summary>Doğru ve yanlış cevapları gözden geçir (${round.total})</summary>${round.questions.map((q,index) => {
        const right = q.status === 'first' || q.status === 'retry';
        const status = q.status === 'first' ? 'İlk denemede doğru' : q.status === 'retry' ? 'Tekrar denemede doğru' : 'Yanlış';
        const attempts = q.attempts.map(attempt => `<span>${attempt.retry ? 'Tekrar: ' : 'Cevabın: '}${esc(attempt.answer || '—')}</span>`).join('<br>');
        return `<article class="cz-review-item ${right ? 'is-correct' : 'is-incorrect'}"><strong class="cz-review-status">${index+1}. ${status} · ${q.kind === 'mc' ? 'Çoktan seçmeli' : 'Boşluk doldurma'}</strong><p class="cz-review-prompt">${esc(q.f.text)}</p><p class="cz-review-answer">${attempts}<br>Doğru cevap: <b lang="${lang(q.f)}">${esc(q.word)}</b></p>${authoredExplanation(q.f) ? `<p class="cz-review-explanation">${authoredExplanation(q.f)}</p>` : ''}</article>`;
    }).join('')}</details>`;
}
function finishPractice() {
    if (!S?.practice || S.ended || S.done !== TOTAL) return;
    const round = S; round.ended = true; clearDraft(round); setView('result');
    g('cz-fill').style.width = '100%'; g('cz-fill').classList.add('full'); g('cz-step').textContent = '5 / 5';
    const correct = round.first + round.retryOk;
    try {
        const key = PRACTICE_HISTORY_KEY + round.economyOwner, raw = JSON.parse(StudyStorage.getItem(key) || '[]');
        const history = Array.isArray(raw) ? raw : [];
        if (!history.some(item => item.clientId === round.clientId)) StudyStorage.setItem(key,JSON.stringify([...history,{clientId:round.clientId,mode:'mixed',correct,total:TOTAL,at:Date.now(),questions:round.questions.map(q => ({key:q.f.key,course:q.f.course,topic:q.f.topic,kind:q.kind,status:q.status}))}].slice(-32)));
    } catch (_) { }
    const e = g('cz-end');
    e.innerHTML = `<h2 class="cz-endh">Alıştırma tamamlandı</h2><p class="cz-practice-badge">ÜCRETSİZ ALIŞTIRMA</p><div class="cz-practice-result">${correct}/5 doğru · ${5-correct}/5 yanlış<br>${round.first} ilk denemede, ${round.retryOk} tekrar denemede doğru.</div><p class="cz-ink-endnote">Bu alıştırma Mürekkep tüketmez. Puan, lig, Sikke ödülü ve gerçek ders ilerlemesi değişmedi. Kayıtlı puanlı testin korunuyor.</p>${reviewAnswers(round)}<div class="cz-result-actions"><button type="button" id="cz-practice-again" class="cz-practice-btn">Alıştırmayı Yeniden Çöz</button><button type="button" id="cz-practice-resume" class="cz-ghost2">Puanlı Teste Dön</button><button type="button" id="cz-practice-backpath" class="cz-ghost2">Ders Yoluna Dön</button></div>`;
    g('cz-practice-again').textContent = 'Yeni Karma Alıştırma';
    g('cz-practice-again').onclick = startPractice;
    g('cz-practice-resume').onclick = () => {if(inkState().level > 0)resumeScored();else {S=scoredRound && scoredRound.economyOwner === economyOwner() ? scoredRound : null;pauseScored('empty',S);}};
    g('cz-practice-backpath').onclick = showPath; mood('happy'); sfx('win');
}
async function finish() {
    if (!S || S.ended || S.done !== TOTAL || S.total !== TOTAL || S.economyOwner !== economyOwner() || S.user !== me()) return;
    if (S.practice) return finishPractice();
    if (inkState().level < 1 || S.q?.inkPending) return pauseScored(S.q?.inkPending ? 'pending' : 'empty',S);
    const completedRound = S, lesson = StudyLessons.getLesson(S.lessonId);
    if (!lesson || S.testId !== StudyTestScores.forLesson(lesson)) return;
    // İsteğin yardımcı eski makbuz listesi, yeniden açılan aynı taslakta değişmez.
    if (!Array.isArray(S.legacyClientIds)) S.legacyClientIds = StudyTestScores.legacyReceipts(lesson.id,S.user,S.clientId);
    // Lig ve hesap işlemi aynı değişmez haftayı/makbuzu kullanır.
    S.scoreWeek ||= (()=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(cloudMode()?StudyAccount.now():Date.now()));const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));const d=new Date(Date.UTC(+p.year,+p.month-1,+p.day));d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);})();
    S.completedAt ||= cloudMode()?StudyAccount.now():Date.now();
    S.ended = true; S.finalizing = true; persistDraft(true); updateHint(); setView('result');
    g('cz-fill').style.width = '100%'; g('cz-fill').classList.add('full'); g('cz-step').textContent = '5 / 5';
    const e = g('cz-end'); e.innerHTML = '<p>Test sonucun kaydediliyor…</p>';
    const pts = calcPoints(S.first,S.retryOk,S.total), [label,icon] = gradeOf(pts); S.pts = pts;
    // Yerel en iyi sonuç bulut ödülünün kanıtı değildir. Yalnız eski makbuz kimlikleri
    // gönderilir; sunucu aynı kullanıcının gerçek eski makbuzlarını doğrular.
    let inkStopped = false;
    const commit = () => {
        if (S !== completedRound || S.economyOwner !== economyOwner() || S.user !== me()) return null;
        // İlerleme kilidi beklenirken başka sekme son mürekkebi tüketmiş olabilir.
        if (inkState().level < 1 || S.q?.inkPending) { inkStopped = true; return null; }
        const P = prog(), receipts = Array.isArray(P.roundReceipts) ? P.roundReceipts : [];
        if (!receipts.includes(S.clientId)) {
            P.best = Math.max(P.best || 0,S.first); P.bestPts = Math.max(P.bestPts || 0,pts); P.played = (P.played || 0)+1;
            P.courses = P.courses && typeof P.courses === 'object' ? P.courses : {};
            Object.entries(S.courseStats).forEach(([course,stats]) => {
                const old = P.courses[course] || {}, coursePts = calcPoints(stats.first,stats.retry,stats.total);
                P.courses[course] = { ...old, played:(old.played || 0)+1, bestPts:Math.max(old.bestPts || 0,coursePts),
                    answered:(old.answered || 0)+stats.total, first:(old.first || 0)+stats.first, retry:(old.retry || 0)+stats.retry };
            });
            StudyLessons.complete(P,lesson,S); P.roundReceipts = [...receipts,S.clientId].slice(-256); saveProg(P);
        }
        return P;
    };
    let P;
    try { P = navigator.locks?.request ? await navigator.locks.request('lessogro-progress:' + KEY + '::' + completedRound.economyOwner, commit) : commit(); }
    catch (_) { P = commit(); }
    if (!P || S !== completedRound || completedRound.economyOwner !== economyOwner() || completedRound.user !== me()) {
        completedRound.finalizing = false;
        if (inkStopped && S === completedRound && completedRound.economyOwner === economyOwner() && completedRound.user === me()) {
            completedRound.ended = false; pauseScored('empty',completedRound);
        }
        return;
    }
    updateSelectionSummary();
    const stars = pts >= 85 ? 3 : pts >= 55 ? 2 : 1, correct = S.first + S.retryOk;
    const following = StudyLessons.nextLesson(lesson,P);
    e.innerHTML = `<h2 class="cz-endh">${Ico.html(icon,24)} ${label}</h2><p>${esc(lesson.title)}</p>
${ring(pts)}<div class="cz-stars" aria-label="${stars} yıldız">${[1,2,3].map(n => `<span class="${n <= stars ? 'on' : ''}">${Ico.html('star',30)}</span>`).join('')}</div>
<p class="cz-sum">${correct}/5 doğru · ${5-correct}/5 yanlış<br>${S.first}/5 ilk denemede doğru · ${S.retryOk} tekrar denemede doğru<br><span id="cz-test-best">Bu testin cihazdaki en iyi sonucu: ${Number(P.lessons?.[lesson.id]?.bestPts) || pts}/100</span></p>
<p id="cz-score-award" class="cz-rankline" role="status" aria-live="polite">Yeni lig kazanımı: sunucu onayı bekleniyor.</p>
<p id="cz-coin-reward" class="cz-rankline" role="status" aria-live="polite">Test ödülü hesaplanıyor…</p>
<div id="cz-rank" class="cz-rankline"><span class="cz-dots"><i></i><i></i><i></i></span> Sıralaman hesaplanıyor</div>
${reviewAnswers(S)}<div class="cz-result-actions">${following ? '<button type="button" class="cz-again" id="cz-nextlesson">Sıradaki Derse Geç</button>' : ''}
<button type="button" class="cz-again" id="cz-again">Bu Dersi Yeniden Çöz</button><button type="button" class="cz-ghost2" id="cz-backpath">Ders Yoluna Dön</button>
<button type="button" class="cz-ghost2" id="cz-showboard"><span data-ico="trophy" data-size="18"></span> Ligi Gör</button><button type="button" class="cz-ghost" id="cz-home">Ana Sayfa</button></div>`;
    Ico.fill(e); animateRing(e,pts);
    g('cz-again').onclick = () => start(lesson);
    if (g('cz-nextlesson')) g('cz-nextlesson').onclick = () => start(following);
    g('cz-backpath').onclick = showPath; g('cz-showboard').onclick = () => showTab('board'); g('cz-home').onclick = () => switchTab('reels');
    mood('happy'); sfx('win');
    const coinLine = g('cz-coin-reward');
    const coinJob = awardTestCoins(completedRound,pts).then(outcome => {renderCoinReward(completedRound,outcome,coinLine);return outcome;})
        .catch(() => renderCoinReward(completedRound,{ok:false,reason:'storage'},coinLine));
    const scoreJob = sendCompletedScore(completedRound);
    const settleCoins = outcome => {
        completedRound.coinsSettled=!cloudMode() || !!outcome?.ok || !!(outcome?.pending && outcome?.persistent);
        if(completedRound.scoreDurable && completedRound.coinsSettled) {completedRound.finalizing=false;clearCompletedScoreDraft(completedRound);}
    };
    coinJob.then(settleCoins,settleCoins);
    // Web Lock beklenirken tamamlanma taslağı korunur. Yeni tur, cüzdan ve
    // kalıcı skor kuyruğu işlemleri sonuçlandıktan sonra açılabilir; ağ beklenmez.
    Promise.allSettled([coinJob,scoreJob]).then(() => {
        completedRound.finalizing = false;
        if(completedRound.scoreDurable && completedRound.coinsSettled)clearCompletedScoreDraft(completedRound);
    });
}

// Sunucu snapshot'ı yerel görünümü yeniler; eski hesabın işlem yanıtı uygulanmaz.
window.addEventListener('lessogro:account-data',event=>{
    if(event.detail?.ownerId!==economyOwner())return;
    refreshWallet();updateCheckButton();
    if(viewMode==='path'){updateSelectionSummary();renderPath();}
});
// ---------- Supabase lig ve genel sıralama ----------
let boardBusy=false,boardAgain=false,boardScope='league',liveStop=null,liveState='CLOSED',refreshTimer=0,pollTimer=0;
window.addEventListener('lessogro:score-saved',event=>{
    if(S?.ended && !S.practice && event.detail && S.clientId===event.detail.clientId && scoreResultMatches(S,event.detail)) {
        renderScoreResult(event.detail);
        markScoreDurable(S,event.detail);
    }
});
window.addEventListener('lessogro:account-operation',event=>{
    const outcome=event.detail;
    if(!cloudMode() || outcome?.kind!=='test_complete' || outcome.ownerId!==economyOwner()
        || typeof outcome.id!=='string' || !outcome.id.startsWith('test:'))return;
    const clientId=outcome.id.slice(5), detail=outcome.result;
    const round=[S,scoredRound].find(value=>value?.ended && accountScorePath(value)
        && value.clientId===clientId && value.economyOwner===outcome.ownerId && value.user===me());
    if(round) {
        const result=completedAccountScore(round,outcome);
        // An immediate operation is rendered by finish/retry. Only a later
        // queued flush renders the coin line here, avoiding a duplicate sound.
        if(!round.scoreSending) {
            round.coinRewardJob=Promise.resolve(outcome);
            renderCoinReward(round,outcome,g('cz-coin-reward'));
        }
        round.coinsSettled=!!outcome.ok || !!(outcome.pending && outcome.persistent);
        markScoreDurable(round,result);
        if(S===round)renderScoreResult(result,g('cz-rank'),round);
        publishAccountScore(result);
    } else if(outcome.ok && detail?.testId) {
        // A completed queue item may flush after another test has opened. It
        // still refreshes the leaderboard, without changing the active result.
        const result=completedAccountScore({clientId,testId:detail.testId,
            scoreOwnerId:outcome.ownerId,economyOwner:outcome.ownerId},outcome);
        publishAccountScore(result,false);
    }
});
window.addEventListener('lessogro:leaderboard-refreshed',()=>{if(boardVisible())loadBoard(true);});
const boardVisible=()=>g('cloze-page')?.classList.contains('active') && !g('cz-boardview').hidden && !document.hidden;
function scheduleBoard() {
    if(!boardVisible())return;
    clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>loadBoard(true),300);
}
function stopLiveBoard() {
    liveStop?.();liveStop=null;clearTimeout(refreshTimer);clearInterval(pollTimer);
    refreshTimer=0;pollTimer=0;
}
function startLiveBoard() {
    if(liveStop || !boardVisible())return;
    liveStop=SupabaseLeague.subscribeLeaderboard(scheduleBoard,state=>{
        liveState=state;League.status(g('cz-board'),state);
    });
    // Yayına tablo eklenmemiş olsa bile WebSocket SUBSCRIBED dönebilir.
    // Açık tablo 20 saniyede bir doğrulanır; Realtime olayları ayrıca hemen yeniler.
    pollTimer=setInterval(scheduleBoard,20000);
}
async function loadBoard(force) {
    if(!boardVisible())return;
    startLiveBoard();
    if(boardBusy){boardAgain=true;return;}
    boardBusy=true;
    const u=me(),scope=boardScope;
    try {
        // Puan kuyruğu arka planda gönderilir; listeyi açmak yazma/RPC yanıtını beklemez.
        flushPending().catch(()=>{});
        if(!boardVisible() || u!==me() || scope!==boardScope)return;
        await League.render(g('cz-board'),u,api,{scope,liveState,
            onRefresh:()=>loadBoard(true),
            onScopeChange:next=>{if(next===boardScope)return;boardScope=next;League.invalidate(g('cz-board'));loadBoard(true);}
        });
    } catch { /* Ağ/Realtime kopması quiz arayüzünü kilitlemez. */ }
    finally {boardBusy=false;if(boardAgain){boardAgain=false;scheduleBoard();}}
}
function showTab(which, preserveQuiz = false) {
    closeResources(false);
    if (which === 'board') closeAd(false);
    const board=which==='board';
    g('cz-quizview').hidden=board;g('cz-boardview').hidden=!board;
    g('cz-tab-quiz').classList.toggle('on',!board);g('cz-tab-board').classList.toggle('on',board);
    g('cz-tab-quiz').setAttribute('aria-selected',String(!board));g('cz-tab-board').setAttribute('aria-selected',String(board));
    g('cz-tab-quiz').tabIndex=board?-1:0;g('cz-tab-board').tabIndex=board?0:-1;
    syncResourceVisibility();
    if(board){persistDraft();g('cz-input').blur();g('cz-answer-text').blur();closeDrawer();loadBoard(true);}else {stopLiveBoard();League.invalidate(g('cz-board'));if(!preserveQuiz)showPath();}
}
window.addEventListener('online',()=>{flushPending();if(boardVisible()){startLiveBoard();loadBoard(true);}});
window.addEventListener('lessogro:account-ready',()=>{
    if(resourcePanel && resourcePanel.owner!==economyOwner())closeResources(false);
    if(adJob && adJob.owner!==economyOwner())closeAd(false);
    if(inkBuyConfirmation && inkBuyConfirmation.owner!==economyOwner())closeInkPurchase();
    if(scoredRound && (scoredRound.user!==me() || scoredRound.economyOwner!==economyOwner()))scoredRound=null;
    if(walletOwner!==economyOwner()){economyNotice();hideLoginRewardNotice();}
    refreshWallet();
    checkDailyAccess();
    SupabaseLeague.flushScores();
    stopLiveBoard();League.invalidate(g('cz-board'));
    if (selectionOwner !== economyOwner()) {restoreSelection();refreshSelection();}
    if(S && (S.user!==me() || S.economyOwner!==economyOwner())) {S=null;closeDrawer();showPath();}
    syncInk();refreshInk(false);flushPending();if(boardVisible())loadBoard(true);
    if(viewMode === 'path') {updateSelectionSummary();renderPath();}
});
window.addEventListener('lessogro:boot-finished',()=>{refreshWallet();syncInk();checkDailyAccess();});
window.addEventListener('lessogro:account-status',()=>{
    if(g('cloze-page')){refreshWallet();updateCheckButton();}
    if(cloudMode() && StudyAccount.isReady() && !(StudyAccount.snapshot()?.daily?.lastLoginDate>=StudyAccount.day()))checkDailyAccess();
});
document.addEventListener('visibilitychange',()=>{
    if(document.hidden){persistDraft();closeResources(false);closeAd(false);closeInkPurchase();clearInterval(inkTimer);stopLiveBoard();clearTimeout(dailyBoundaryTimer);hideLoginRewardNotice();}
    else {refreshWallet();syncInk();if(g('cloze-page')?.classList.contains('active'))startInkClock();checkDailyAccess();if(boardVisible())loadBoard(true);}
});
window.addEventListener('pagehide',()=>{persistDraft();closeResources(false);closeAd(false);closeInkPurchase();clearInterval(inkTimer);clearTimeout(dailyBoundaryTimer);hideLoginRewardNotice();});
window.addEventListener('pageshow',()=>{syncInk();if(g('cloze-page')?.classList.contains('active'))startInkClock();checkDailyAccess();});
window.addEventListener('storage',event=>{
    if (event.key === SELECTION_KEY + economyOwner() || event.key === null) {restoreSelection();refreshSelection();}
    if (event.key === draftKey() && S && !S.practice && S.economyOwner === economyOwner()) {
        let incoming = null; try {incoming = JSON.parse(StudyStorage.getItem(draftKey()) || 'null');} catch (_) {}
        if (incoming?.clientId !== S.clientId) {
            S.superseded = true;
            if (!S.ended && !S.finalizing) {S = null;scoredRound = null;closeDrawer();showPath();}
        }
    }
    if ((event.key === null || event.key === KEY + '::' + economyOwner() || event.key === draftKey()) && viewMode === 'path') {
        updateSelectionSummary(); renderPath();
    }
});
document.addEventListener('DOMContentLoaded', checkDailyAccess, { once:true });

// ---------- Kurulum ----------
const syncAudioControls = () => FocusAudio.sync();
const active = () => !resourcePanel && !inkBuyConfirmation && !document.querySelector('.ask-overlay') && S && !S.superseded && !S.ended && (S.practice || !S.paused) && viewMode === 'quiz' && g('cloze-page').classList.contains('active') && !g('cz-quizview').hidden;

function init() {
    const nav = document.querySelector('.bottom-nav');
    if (!nav || g('cloze-page')) return;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'nav-btn'; btn.id = 'nav-cloze'; btn.setAttribute('aria-label', 'Öğren');
    btn.onclick = () => switchTab('cloze');
    btn.innerHTML = '<span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z"/><path d="M12 5v15"/></svg></span><span class="nav-label">Öğren</span>';
    nav.insertBefore(btn, g('nav-profile'));
    const page = document.createElement('div');
    page.id = 'cloze-page'; page.className = 'page'; page.innerHTML = MARKUP;
    nav.parentNode.insertBefore(page, nav);

    // Müzik düğmesi efekt ayarlarından bağımsız olarak ana akışta kurulur.
    const header = document.querySelector('.top-header-row');
    if (header && !g('focus-music-btn')) {
        const controls = document.createElement('div'); controls.className = 'top-right';
        header.append(controls);
        const music = document.createElement('button');
        music.type = 'button'; music.id = 'focus-music-btn'; music.className = 'focus-music-btn';
        music.innerHTML = MUSIC_BUTTON_CONTENT; music.onclick = () => FocusAudio.toggleMusic();
        controls.append(music);
    }

    Ico.fill(page);
    g('cz-resource-pill').onclick = () => openResources(g('cz-resource-pill'));
    g('cz-quiz-resources').onclick = () => openResources(g('cz-quiz-resources'));
    g('cz-resource-close').onclick = () => closeResources();
    g('cz-resource-overlay').onclick = event => {if(event.target === g('cz-resource-overlay'))closeResources();};
    g('cz-course-select').onchange = event => {
        selectionChosen = true; selection.course = event.target.value || null; selection.unit = selection.topic = selection.level = ''; refreshSelection();
    };
    g('cz-unit-select').onchange = event => { selectionChosen = true; selection.unit = event.target.value; selection.topic = ''; refreshSelection(); };
    g('cz-topic-select').onchange = event => { selectionChosen = true; selection.topic = event.target.value; saveSelection(); updateSelectionSummary(); renderPath(); };
    g('cz-level-select').onchange = event => { selectionChosen = true; selection.level = event.target.value; selection.unit = selection.topic = ''; refreshSelection(); };
    g('cz-start-selection').onclick = applySelection;
    restoreSelection(); refreshSelection();
    g('cz-tab-quiz').onclick = () => showTab('quiz');
    g('cz-tab-board').onclick = () => showTab('board');
    page.querySelector('.cz-tabs').addEventListener('keydown', e => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
        e.preventDefault();
        const board = e.key === 'End' || (e.key !== 'Home' && e.target.id === 'cz-tab-quiz');
        showTab(board ? 'board' : 'quiz');
        g(board ? 'cz-tab-board' : 'cz-tab-quiz').focus();
    });
    g('cz-del').onclick = del;
    g('cz-check').onclick = check;
    g('cz-hint-btn').onclick = useHint;
    g('cz-low-balance').onclick = () => openResources(g('cz-low-balance'));
    g('cz-watch-ad').onclick = () => {closeResources();openAd();};
    g('cz-ink-buy-path').onclick = () => {closeResources();buyInk();}; g('cz-ink-buy').onclick = buyInk;
    g('cz-practice-path').onclick = () => {closeResources();startPractice();}; g('cz-ink-practice').onclick = () => startPractice();
    g('cz-ink-resume').onclick = resumeScored; g('cz-ink-path-btn').onclick = showPath;
    g('cz-ink-league').onclick = () => showTab('board');
    g('cz-ad-start').onclick = startAd;
    g('cz-ad-close').onclick = () => closeAd();
    g('cz-ad-modal').onclick = event => { if (event.target === g('cz-ad-modal')) closeAd(); };
    document.addEventListener('keydown', adKeyboard, true);
    refreshWallet();
    // Test/Lig yalnız ayarlarda seçilen efekt kanalını kullanır.
    syncAudioControls();
    g('cz-close').onclick = () => {
        const leave = () => { persistDraft(); showPath(); };
        if (S && !S.practice && !S.ended && (S.done > 0 || S.q?.attempts.length || S.q?.hintUsed) && typeof askConfirm === 'function')
            askConfirm('Ders yoluna dönülsün mü?', 'Testin kaydedilir. Ders yolundaki Devam Et düğmesinden aynı soruya dönebilirsin; bitirmeden puan veya ödül verilmez.', leave);
        else leave();
    };
    const textInput = g('cz-answer-text');
    textInput.addEventListener('input', () => editAnswer(textInput.value));
    textInput.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); check(); } });
    const inp = g('cz-input'); inp.value = ' ';
    inp.addEventListener('input', () => {                                      // mobil klavye; ' ' nöbetçi karakteri Backspace'i yakalar
        const v = inp.value; inp.value = ' ';
        if (v === '') del(); else [...v.replace(' ', '')].forEach(c => isCh(c) && put(c));
    });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    document.addEventListener('keydown', e => {                                // fiziksel klavye
        if (!active() || adJob || e.target === inp || e.target === textInput || e.ctrlKey || e.metaKey || e.altKey) return;
        // Odaktaki düğmenin Enter/Space davranışını test kısayolları engellemesin.
        if (e.target.closest('button,a,input,textarea,select,[contenteditable]')) return;
        const open = g('cz-drawer').classList.contains('show');
        if (e.key === 'Enter') { e.preventDefault(); if (open) onNext(); else if (S.ended) start(); else check(); return; }
        if (open || S.ended) return;
        if (S.q.kind === 'mc') {                                               // A-D veya 1-4 ile seç
            const k = 'abcd'.indexOf(lc(e.key)) >= 0 ? 'abcd'.indexOf(lc(e.key)) : (+e.key - 1);
            if (k >= 0 && k < 4 && S.optBtns[k]) S.optBtns[k].click();
        } else if (e.key === 'Backspace') { e.preventDefault(); del(); }
        else if (e.key.length === 1 && isCh(e.key)) put(e.key);
    });
    document.addEventListener('click', event => {
        const button = event.target.closest?.('button');
        if (!button || button.disabled || button.closest('[inert]')) return;
        // Harf/şık girişleri fiziksel klavye için kendi tap sesini de üretir.
        if (!button.matches('.cz-key,.cz-opt,#cz-del')) sfx('tap');
    });
    window.addEventListener('lessogro:audio-source-request', () => {
        if (g('reels-page').classList.contains('active')) window.syncVisibleAudio?.();
        else FocusAudio.setFlowActive(false);
    });

    const orig = window.switchTab;                                              // app.js'i değiştirmeden sekmeye bağlan
    window.switchTab = function (t) {
        if (t !== 'reels') FocusAudio.setFlowActive(false);
        orig(t);
        if (t === 'cloze') {
            syncAudioControls(); refreshWallet(); startInkClock();
            if (S && (S.user !== me() || S.economyOwner !== economyOwner())) S = null;
            if (scoredRound && (scoredRound.user !== me() || scoredRound.economyOwner !== economyOwner())) scoredRound = null;
            if (selectionOwner !== economyOwner()) { restoreSelection(); refreshSelection(); }
            showTab('quiz'); flushPending();
        } else {persistDraft();closeResources(false);closeAd(false);closeInkPurchase();clearInterval(inkTimer);inp.blur();textInput.blur();stopLiveBoard();League.invalidate(g('cz-board'));window.syncVisibleAudio?.();}
    };
    setView('path'); renderPath(); syncInk();
}
init();
checkDailyAccess();
window.syncVisibleAudio?.(); // app.js'in ilk görünür kartı ortak motor hazır olduktan sonra seçilir.
flushPending();
})();
```

## dersreels/extra-facts-v45.js

```javascript
/* Lessogro v45 · 7 yeni ünite, 70 özgün kart.
   Kaynaklar bilgiyi/dil kuralını destekler; metinler ve örnekler uygulama için yazıldı.
   İlk beş ve son beş kart, ayrı ders başlıkları ve seviyeler taşır. */
(() => {
    'use strict';
    const units = {
        'Müzik': {id:'v45-music-reading', title:'Nota okuma ve armonik ilişkiler'},
        'Mimari': {id:'v45-architecture-elements', title:'Klasik öğeler ve mekân okuma'},
        'Felsefe': {id:'v45-philosophy-arguments', title:'Argümanlar ve koşullar'},
        'Müzecilik': {id:'v45-museum-care', title:'Koleksiyon bakımı ve kayıt'},
        'Sanat': {id:'v45-art-practices', title:'Yüzeyden mekâna sanat uygulamaları'},
        'Edebiyat': {id:'v45-literature-reading', title:'Şiirde biçim ve okuma'},
        'İngilizce': {id:'v45-english-context', title:'Mesajları oku, bağlama göre yaz', number:13}
    };
    const authors = {'Müzik':'muzik_atolyesi', 'Mimari':'mimari_defteri',
        'Felsefe':'felsefe_defteri', 'Müzecilik':'muze_rehberi', 'Sanat':'sanat_atolyesi',
        'Edebiyat':'edebiyat_atolyesi', 'İngilizce':'ingilizce_atolyesi'};
    const kinds = {'Müzik':'music', 'Mimari':'architecture', 'Felsefe':'mind',
        'Müzecilik':'museum', 'Sanat':'art', 'Edebiyat':'book', 'İngilizce':'english'};
    const OMT = 'https://openmusictheory.github.io/';
    const philosophy = 'https://openstax.org/books/introduction-philosophy/pages/';
    const CCI = 'https://www.canada.ca/en/conservation-institute/services/';
    const getty = 'https://www.getty.edu/education/teachers/classroom_resources/curricula/art_architecture/downloads/arch_vocabulary.pdf';
    const met = 'https://www.metmuseum.org/es/essays/architecture-in-ancient-greece';
    const moma = 'https://www.moma.org/momaorg/shared/flattened_pages/moma_learning/glossary/';
    const poetry = 'https://www.poetryfoundation.org/education/glossary/';
    const contracts = 'https://dictionary.cambridge.org/us/grammar/british-grammar/contractions';
    const apostrophe = 'https://dictionary.cambridge.org/grammar/british-grammar/contraction';
    const cards = [];
    function add(course, slug, topic, text, blank, wrong, explanation, source, level, lessonTitle, extra = {}) {
        cards.push({key:'v45-' + slug, course, author:authors[course], topic, text, blank,
            wrong, explanation, source, language:course === 'İngilizce' ? 'en' : 'tr',
            level, expansionUnit:{...units[course]}, lessonTitle,
            visual:{kind:kinds[course], title:topic, focus:blank,
                labels:[level, units[course].title], detail:explanation},
            mediaMode:'schematic', ...extra});
    }

    // Müzik · Temel: süre ve nota yazısı / Orta: tonal ilişkiler.
    add('Müzik','music-dotted-note','Noktalı nota',
        'Notanın sağına konan süre noktası, notanın kendi süresinin yarısı kadar ek süre verir. Bir vuruşluk nota böylece bir buçuk vuruş sürer.',
        'yarısı',['iki katı','dört katı','onda biri'],
        'Nokta, başlangıç süresine onun yüzde ellisini ekler; sesi daha güçlü çalma işareti değildir.',
        OMT+'rhythmicValues.html','Temel','Süreleri ve notaları oku');
    add('Müzik','music-tie','Uzatma bağı',
        'Aynı yükseklikteki ardışık iki notayı uzatma bağı birleştirdiğinde, süreleri toplanır ve ikinci nota yeniden başlatılmaz.',
        'uzatma bağı',['sus işareti','nota anahtarı','gürlük işareti'],
        'Bağın iki ucu aynı ses olmalıdır; farklı sesleri bağlayan cümleleme bağıyla karıştırılmamalıdır.',
        OMT+'rhythmicValues.html','Temel','Süreleri ve notaları oku');
    add('Müzik','music-ledger-line','Ek çizgi',
        'Portenin beş çizgisinin dışına çıkan notaların yerini göstermek için kısa ek çizgiler kullanılır.',
        'ek çizgiler',['ölçü çizgileri','tekrar işaretleri','gürlük çizgileri'],
        'Ek çizgi porteyi yukarı veya aşağı doğru yerel olarak sürdürür; tüm sayfayı boydan boya kesmez.',
        OMT+'basicNotation.html','Temel','Süreleri ve notaları oku');
    add('Müzik','music-enharmonic','Enharmonik eşitlik',
        'Eşit aralıklı akortta do diyez ile re bemol aynı tuşta duyulur; farklı yazılan bu seslerin ilişkisi enharmonik eşitliktir.',
        'enharmonik eşitliktir',['ritmik eşitliktir','ölçü değişimidir','gürlük karşıtlığıdır'],
        'Ses aynı duyulsa da nota adı armonik göreve göre seçilir; bu yüzden yazımlar her bağlamda değiştirilemez.',
        OMT+'pitches.html','Temel','Süreleri ve notaları oku');
    add('Müzik','music-key-signature','Donanım',
        'Portenin başındaki diyez veya bemollerin oluşturduğu donanım, parçada hangi nota adlarının değiştirileceğini topluca gösterir.',
        'donanım',['metronom','fermata','sus'],
        'Donanım sayesinde aynı değiştirici işaretin her ilgili notanın yanına yeniden yazılması gerekmez.',
        OMT+'keySignatures.html','Temel','Süreleri ve notaları oku');
    add('Müzik','music-triplet','Üçleme',
        'İki eşit nota için ayrılan süreye üç eşit nota yerleştirilen ritmik gruba üçleme denir.',
        'üçleme',['senkop','oktav','crescendo'],
        'Örneğin üç sekizlik, iki sekizliğin toplam süresine eşit çalınabilir; her birinin süresi buna göre kısalır.',
        OMT+'beams.html','Orta','Ritim ve akor ilişkilerini çöz');
    add('Müzik','music-triad','Üçlü akor',
        'Sesleri üçlü aralıklarla üst üste düzenlenebilen üç farklı ses sınıfından oluşan akora üçlü akor denir.',
        'üçlü akor',['kromatik dizi','sus grubu','ölçü çizgisi'],
        'Temel konumda akorun üyeleri kök, üçlü ve beşli olarak adlandırılır; örnek olarak do–mi–sol düşünülebilir.',
        OMT+'triads.html','Orta','Ritim ve akor ilişkilerini çöz');
    add('Müzik','music-chord-inversion','Akor çevrimi',
        'Bir akorun en alttaki sesi kökü yerine başka bir akor sesi olduğunda akor çevrimi oluşur. Do–mi–sol akorunda mi en altta olabilir.',
        'akor çevrimi',['tempo artışı','ölçü kaybı','sus uzatması'],
        'Bas sesi değişir, fakat akorun kökü değişmez; mi baslı do majör akor yine do köklüdür.',
        OMT+'triads.html','Orta','Ritim ve akor ilişkilerini çöz');
    add('Müzik','music-relative-minor','İlgili minör',
        'Do majörün ilgili minörü la minördür. Bu iki tonalite aynı donanımı paylaşır, fakat karar sesleri farklıdır.',
        'la minördür',['do minördür','re minördür','sol minördür'],
        'İlgili majör ve minörün donanımı aynı olabilir; bu, ikisinin tonal merkezinin aynı olduğu anlamına gelmez.',
        OMT+'keySignatures.html','Orta','Ritim ve akor ilişkilerini çöz');
    add('Müzik','music-half-cadence','Yarım kadans',
        'Klasik tonal müzikte bir cümlenin dominant akorda, yani V üzerinde sona ermesi yarım kadans olarak adlandırılır.',
        'yarım kadans',['üçleme','nota çevrimi','unison'],
        'Bu bitiş, tonik akora ulaşan güçlü kapanıştan farklıdır ve çoğu bağlamda devam beklentisi yaratır.',
        OMT+'cadenceTypes.html','Orta','Ritim ve akor ilişkilerini çöz');

    // Mimari · Klasik düzenlerde biçim ve parça ilişkileri.
    add('Mimari','architecture-doric','Dor düzeni',
        'Antik Yunan Dor düzeninde sütunlar genellikle ayrı bir kaide olmadan platforma oturur; başlıkları yalın biçimlidir.',
        'Dor',['İyon','Korint','Kompozit'],
        'Bu özellik Yunan Dor düzenini kaideli İyon ve Korint örneklerinden ayırt etmeye yardım eder.',
        met,'Temel','Klasik düzenleri tanı');
    add('Mimari','architecture-ionic','İyon başlığı',
        'İyon sütun başlığının belirgin özelliği, iki yanda bulunan volüt adlı spiral kıvrımlardır.',
        'volüt',['metop','triglif','pronaos'],
        'Spiral biçim başlığı tanımaya yardım eder; volüt bir mekân veya çatı parçası değildir.',
        met,'Temel','Klasik düzenleri tanı');
    add('Mimari','architecture-corinthian','Korint başlığı',
        'Korint sütun başlığında akantus yapraklarını andıran bezemeler görülür.',
        'akantus',['zeytin','asma','defne'],
        'Yapraklı ve ayrıntılı başlık, Korint düzenini tanımada temel görsel ipucudur.',
        met,'Temel','Klasik düzenleri tanı');
    add('Mimari','architecture-entablature','Entablatür',
        'Klasik mimaride sütunların üzerindeki arşitrav, friz ve kornişten oluşan bütün entablatür olarak adlandırılır.',
        'entablatür',['avlu','pandantif','oculus'],
        'Terim tek bir şeridi değil, üç yatay bölümün bütününü anlatır.',
        getty,'Temel','Klasik düzenleri tanı');
    add('Mimari','architecture-architrave','Arşitrav',
        'Entablatürün doğrudan sütun başlıklarına oturan en alt yatay bölümü arşitravdır.',
        'arşitravdır',['frizdir','korniştir','alınlıktır'],
        'Öğeleri aşağıdan yukarı okurken ilk bölüm burada yer alır.',
        getty,'Temel','Klasik düzenleri tanı');
    add('Mimari','architecture-frieze','Friz',
        'Klasik entablatürde arşitravın üstünde, kornişin altında yer alan yatay bölüm frizdir.',
        'frizdir',['kaidedir','arşitravdır','pronaostur'],
        'Friz bezemeli veya sade olabilir; ayırt edici bilgi konumudur.',
        getty,'Orta','Cepheyi ve iç mekânı oku');
    add('Mimari','architecture-cornice','Korniş',
        'Klasik entablatürün frizin üzerinde bulunan üst bölümü korniştir.',
        'korniştir',['arşitravdır','kaidedir','avludur'],
        'Korniş, yatay üst yapının son bölümünü oluşturur.',
        getty,'Orta','Cepheyi ve iç mekânı oku');
    add('Mimari','architecture-pediment','Alınlık',
        'Klasik bir tapınağın cephesinde entablatürün üstündeki üçgen biçimli bölüme alınlık denir.',
        'alınlık',['lento','pilaster','rampa'],
        'Üçgen yüzey, heykel veya başka bezemeler için kullanılabilir.',
        getty,'Orta','Cepheyi ve iç mekânı oku');
    add('Mimari','architecture-nave','Orta nef',
        'Bazilikal bir kilisede yan sahınlar arasında uzanan ana mekân orta nef olarak adlandırılır.',
        'orta nef',['sütun kaidesi','çatı saçağı','kilit taşı'],
        'Planı okurken nef, yapının uzunlamasına ana bölümünü gösterir; çevresindeki yan sahınlardan ayrılır.',
        'https://resources.metmuseum.org/resources/metpublications/pdf/The_Cloisters_Medieval_Art_and_Architecture_2005.pdf','Orta','Cepheyi ve iç mekânı oku');
    add('Mimari','architecture-clerestory','Üst pencere kuşağı',
        'Bazilikalarda orta nefin yan sahın çatılarının üzerinde yükselen bölümündeki pencere kuşağına clerestory denir.',
        'clerestory',['pronaos','arşitrav','volüt'],
        'Ana mekânın daha yüksek olması, yan çatılardan bağımsız olarak içeri gün ışığı alınmasını sağlar.',
        'https://www.nationalgallery.org.uk/paintings/glossary/basilicas','Orta','Cepheyi ve iç mekânı oku');

    // Felsefe · Özgün basit örneklerle gerekçe, koşul ve çıkarım.
    add('Felsefe','philosophy-premise','Öncül',
        'Bir argümanda sonucu desteklemek üzere sunulan ifade öncüldür. Gerekçeler bu ifadelerle kurulur.',
        'öncüldür',['sonuçtur','slogandır','sorudur'],
        'Öncül bir dayanak sunar; doğru olup olmadığı ayrıca değerlendirilir.',
        philosophy+'5-3-arguments','Temel','Gerekçeleri ve koşulları ayır');
    add('Felsefe','philosophy-conclusion','Argümanın sonucu',
        'Bir argümanda öncüllerin desteklemeyi amaçladığı iddia sonuçtur.',
        'sonuçtur',['öncüldür','soru kipidir','ses tonudur'],
        'Dolayısıyla gibi sözcükler sonucu işaret edebilir; sonucun metnin en son cümlesinde olması zorunlu değildir.',
        philosophy+'5-3-arguments','Temel','Gerekçeleri ve koşulları ayır');
    add('Felsefe','philosophy-necessary-condition','Gerekli koşul',
        'Bir şeklin kare olması için dört kenarlı olması gerekli koşuldur; dört kenarlı her şekil kare değildir.',
        'gerekli koşuldur',['yeterli koşuldur','karşı örnektir','sonuç göstergesidir'],
        'Gerekli koşul olmadan hedef özellik gerçekleşmez; tek başına hedef özelliği sağlaması gerekmez.',
        philosophy+'5-2-logical-statements','Temel','Gerekçeleri ve koşulları ayır');
    add('Felsefe','philosophy-sufficient-condition','Yeterli koşul',
        'Bir tam sayının dördün katı olması, çift olması için yeterli koşuldur; bütün çift sayılar dördün katı değildir.',
        'yeterli koşuldur',['gerekli koşuldur','yanlış ikilemdir','kişiye saldırıdır'],
        'Bu özellik hedefi garanti eder; hedefin başka yollarla gerçekleşmesine engel olmaz.',
        philosophy+'5-2-logical-statements','Temel','Gerekçeleri ve koşulları ayır');
    add('Felsefe','philosophy-counterexample','Karşı örnek',
        '“Bütün kuşlar uçar” iddiasına karşı penguen göstermek bir karşı örnek sunmaktır.',
        'karşı örnek',['otorite övgüsü','tanım tekrarı','duygu çağrısı'],
        'Bütün üyeler hakkındaki iddiayı çürütmek için şartı sağlamayan tek bir gerçek örnek yeterlidir.',
        philosophy+'5-2-logical-statements','Temel','Gerekçeleri ve koşulları ayır');
    add('Felsefe','philosophy-modus-ponens','Modus ponens',
        '“P ise Q; P; öyleyse Q” biçimindeki geçerli çıkarım modus ponens olarak adlandırılır.',
        'modus ponens',['modus tollens','sonucu onaylama','ön bileşeni inkâr'],
        'Koşullu ifade ve ön bileşen doğru kabul edildiğinde sonuç zorunlu olarak izler.',
        philosophy+'5-4-types-of-inferences','Orta','Çıkarım biçimlerini değerlendir');
    add('Felsefe','philosophy-modus-tollens','Modus tollens',
        '“P ise Q; Q değil; öyleyse P değil” biçimindeki geçerli çıkarım modus tollens olarak adlandırılır.',
        'modus tollens',['modus ponens','sonucu onaylama','ön bileşeni inkâr'],
        'P doğru olsaydı Q gerekirdi; Q olmadığında P de olamaz.',
        philosophy+'5-4-types-of-inferences','Orta','Çıkarım biçimlerini değerlendir');
    add('Felsefe','philosophy-affirming-consequent','Sonucu onaylama',
        '“P ise Q; Q; öyleyse P” biçimi sonucu onaylama hatasıdır.',
        'sonucu onaylama',['modus ponens','modus tollens','geçerli ayrık kıyas'],
        'Q, P dışındaki nedenlerle de doğru olabilir; bu yapı P sonucunu garanti etmez.',
        philosophy+'5-4-types-of-inferences','Orta','Çıkarım biçimlerini değerlendir');
    add('Felsefe','philosophy-denying-antecedent','Ön bileşeni inkâr',
        '“P ise Q; P değil; öyleyse Q değil” biçimi ön bileşeni inkâr hatasıdır.',
        'ön bileşeni inkâr',['modus tollens','modus ponens','geçerli ayrık kıyas'],
        'P olmadan da Q gerçekleşebilir; P’nin yokluğu Q’nun yokluğunu garanti etmez.',
        philosophy+'5-4-types-of-inferences','Orta','Çıkarım biçimlerini değerlendir');
    add('Felsefe','philosophy-abduction','Abdüksiyon',
        'Bir gözlemi en iyi açıkladığı düşünülen açıklamaya yönelen akıl yürütme abdüksiyon olarak adlandırılır.',
        'abdüksiyon',['özdeşlik ilkesi','tanım gereği doğruluk','geçerli kıyas'],
        'Bu çıkarım açıklama seçer; yeni bilgi daha iyi bir açıklama gösterdiğinde sonuç değişebilir.',
        'https://plato.stanford.edu/entries/abduction/','Orta','Çıkarım biçimlerini değerlendir');

    // Müzecilik · Belge ile nesnenin ilişkisi, hareket ve malzeme bakımı.
    add('Müzecilik','museum-accessioning','Koleksiyona resmî kabul',
        'Bir nesnenin kalıcı koleksiyona resmen eklenmesi ve bu eklemenin belgelenmesi accessioning olarak adlandırılır.',
        'accessioning',['deaccessioning','restorasyon','dijitalleştirme'],
        'Bir nesnenin binaya gelmesi tek başına kalıcı koleksiyona kabul edildiğini göstermez; resmî kayıt gerekir.',
        'https://repository.si.edu/bitstream/handle/10088/17230/opanda_CMExecSum.pdf','Temel','Kayıt ve taşıma kararları');
    add('Müzecilik','museum-deaccessioning','Koleksiyondan resmî çıkarma',
        'Bir nesnenin kalıcı koleksiyonun sorumluluğundan resmen çıkarılmasına deaccessioning denir.',
        'deaccessioning',['accessioning','geçici ödünç','rutin yer değişimi'],
        'Bu işlem geçici bir ödünç değildir; çıkarma kararı ve kayıtları koleksiyon yönetiminde belgelenir.',
        'https://www.usgs.gov/scientific-collections/glossary-terms','Temel','Kayıt ve taşıma kararları');
    add('Müzecilik','museum-dissociation','Nesne ile kaydın ayrılması',
        'Bir eser sağlam kalsa bile kimlik bilgisiyle bağı kaybolabilir. Nesne ile verisinin ilişkisinin kaybı dissociation riskidir.',
        'dissociation',['korozyon','aşınma','kırılma'],
        'Etiketin kopması veya kaydın bulunamaması, fiziksel hasar olmadan da eserin araştırma değerini azaltabilir.',
        CCI+'agents-deterioration/dissociation.html','Temel','Kayıt ve taşıma kararları');
    add('Müzecilik','museum-handling-base','Taşırken ağırlığı destekleme',
        'Kırılgan bir müze nesnesi taşınırken ağırlığı tabanından desteklenir; eski kulplar sağlam görünse bile yükü taşımayabilir.',
        'tabanından',['üst kulpundan','ince süsünden','etiketinden'],
        'Sağlam taşıma noktası seçilir ve ikinci el denge sağlar; nesnenin eski kullanım biçimi bugünkü dayanıklılığını garanti etmez.',
        CCI+'preventive-conservation/guidelines-collections/handling-heritage-objects.html','Temel','Kayıt ve taşıma kararları');
    add('Müzecilik','museum-location-update','Yeni konumu kaydetme',
        'Bir eser başka depoya taşındığında nesne dosyasındaki konum bilgisi güncellenir.',
        'konum',['yapım yılı','malzeme','eser adı'],
        'Hareketin kaydedilmesi eserin yeniden bulunmasını sağlar; kimlik numarası aynı kalsa da bulunduğu yer değişmiştir.',
        CCI+'preventive-conservation/guidelines-collections/handling-heritage-objects.html','Temel','Kayıt ve taşıma kararları');
    add('Müzecilik','museum-padded-cart','Taşıma arabasında yastıklama',
        'Müze nesnelerinin taşıma arabasındaki uygun yastıklama, hareketi sınırlayıp titreşimi azaltmaya yardımcı olur.',
        'titreşimi',['bağıl nemi','ışık dozunu','kimyasal tepkimeyi'],
        'Yüzeydeki küçük düzensizlikler tekerlekler üzerinden nesneye hareket aktarabilir; destekler bu etkiyi azaltır.',
        CCI+'preventive-conservation/guidelines-collections/handling-heritage-objects.html','Orta','Malzemeye göre koruma');
    add('Müzecilik','museum-metal-fingerprints','Metal yüzeyde parmak izi',
        'Metal müze nesnelerine çıplak elle dokunmak parmak izi lekeleri bırakabilir; uygun ve temiz eldiven seçimi önemlidir.',
        'parmak izi',['kalıp izi','fırça izi','kazıma izi'],
        'Eldeki kalıntılar metal yüzeyde iz ve korozyon sorununa katkı sağlayabilir; malzemeye uygun tutuş gerekir.',
        CCI+'preventive-conservation/guidelines-collections/metal-objects.html','Orta','Malzemeye göre koruma');
    add('Müzecilik','museum-silica-gel','Nem tamponu',
        'Müze vitrini gibi kapalı hacimlerde uygun biçimde koşullandırılmış silika jel, bağıl nem değişimini tamponlamak için kullanılabilir.',
        'silika jel',['mermer tozu','yağlıboya','cam pigmenti'],
        'Malzeme su buharını alıp bırakır; miktarı ve hedef nemi vitrinin koşullarına göre belirlenir.',
        CCI+'conservation-preservation-publications/technical-bulletins/silica-gel-relative-humidity.html','Orta','Malzemeye göre koruma');
    add('Müzecilik','museum-wood-offgassing','Vitrin malzemesinden çıkan gazlar',
        'Bazı ahşap ve ahşap türevi vitrin malzemelerinin yaydığı organik asitler, yakınlarındaki metal nesnelerde korozyona katkı sağlayabilir.',
        'organik asitler',['inert gazlar','alkali tamponlar','oksijen gidericiler'],
        'Sergileme malzemesi de bir kirletici kaynağı olabilir; özellikle duyarlı metallerin çevresindeki malzemeler değerlendirilir.',
        CCI+'preventive-conservation/guidelines-collections/metal-objects.html','Orta','Malzemeye göre koruma');
    add('Müzecilik','museum-emergency-plan','Acil durum planı',
        'Müzenin acil durum planı, bir olaydan önce görevleri, iletişim kişilerini ve koleksiyon kurtarma düzenini belirler.',
        'acil durum planı',['sergi afişi','bilet kataloğu','ziyaretçi anketi'],
        'Plan önceden hazırlanan ortak bir çalışma düzenidir; olay anında kimin hangi sorumluluğu üstleneceğini netleştirir.',
        CCI+'preventive-conservation/response-planning-heritage-institutions/emergency-plan-template.html','Orta','Malzemeye göre koruma');

    // Sanat · Yeni üretim teknikleri ve çağdaş sanatın biçimleri.
    add('Sanat','art-frottage','Frottage',
        'Dokulu bir yüzeyin üzerine konan kâğıdı kalemle sürterek alttaki kabartıların izini alma tekniği frottage olarak adlandırılır.',
        'frottage',['fresk','litografi','tempera'],
        'Çizgi yalnızca elde tasarlanmaz; alttaki yüzeyin dokusu da görüntünün oluşumuna katılır.',
        'https://www.moma.org/collection/terms/frottage','Temel','Yüzeyle görüntü üret');
    add('Sanat','art-grattage','Grattage',
        'Yaş boya yüzeyini kazıyarak alttaki dokunun izlerini ortaya çıkarma tekniği grattage olarak adlandırılır.',
        'grattage',['vitray','mozaik','suluboya'],
        'Burada iz sürtme çizimiyle değil, boya tabakasının kazınmasıyla oluşur.',
        'https://www.nationalgalleries.org/art-and-artists/glossary-terms/grattage','Temel','Yüzeyle görüntü üret');
    add('Sanat','art-decalcomania','Dekalkomani',
        'Bir yüzeye sürülen boyayı başka bir yüzeye bastırıp aktararak görüntü üretmeye dekalkomani denir.',
        'dekalkomani',['rölyef','ahşap baskı','sfumato'],
        'Yüzeyler ayrıldığında rastlantısal biçimler belirebilir; sanatçı bu izleri geliştirebilir.',
        'https://www.nationalgalleries.org/art-and-artists/glossary-terms/decalcomania','Temel','Yüzeyle görüntü üret');
    add('Sanat','art-photomontage','Fotomontaj',
        'Farklı fotoğraf parçalarının yeni bir görüntüde birleştirilmesi fotomontaj olarak adlandırılır.',
        'fotomontaj',['fresk','kontrapposto','pointilizm'],
        'Kaynak görüntüler bir araya gelerek yeni ilişkiler ve anlamlar oluşturur; tek çekimden farklı bir kurgu ortaya çıkar.',
        'https://www.npg.org.uk/collections/explore/glossary-of-art-terms/photomontage','Temel','Yüzeyle görüntü üret');
    add('Sanat','art-readymade','Hazır nesne',
        'Sanatçının üretilmiş gündelik bir nesneyi seçip sanat olarak sunmasına readymade yaklaşımı denir.',
        'readymade',['suluboya','fresk','kuru kazıma'],
        'Bu yaklaşımda seçme ve sunma eylemi eserin oluşumunda belirleyicidir; nesnenin elle yeniden üretilmesi şart değildir.',
        'https://www.moma.org/collection/terms/readymade','Temel','Yüzeyle görüntü üret');
    add('Sanat','art-kinetic','Kinetik sanat',
        'Gerçek hareket içeren veya hareket eden bir bölümü bulunan yapıtlar kinetik sanat kapsamında değerlendirilir.',
        'kinetik sanat',['natürmort','fresk','kaligrafi'],
        'Hareket motorla ya da hava akımı gibi etkilerle oluşabilir; resimde hareketin yalnızca betimlenmesi aynı şey değildir.',
        'https://www.moma.org/collection/terms/kinetic-art','Orta','Hareketi ve mekânı yorumla');
    add('Sanat','art-mobile','Mobil heykel',
        'Birbirine dengeli biçimde bağlanan ayrı parçaları, çoğunlukla hava akımıyla hareket eden heykel türü mobil olarak adlandırılır.',
        'mobil',['rölyef','fresk','mozaik'],
        'Parçaların dengesi ve hareketi yapıtın görünen düzenini zaman içinde değiştirir.',
        'https://www.moma.org/collection/works/81431','Orta','Hareketi ve mekânı yorumla');
    add('Sanat','art-land','Arazi sanatı',
        'Manzaranın ve toprak gibi doğal malzemelerin yapıtın oluşumunda yer aldığı sanat yaklaşımı arazi sanatı olarak adlandırılır.',
        'arazi sanatı',['serigrafi','tempera','kaligrafi'],
        'Michael Heizer’ın Double Negative yapıtı, arazide açılan iki büyük yarıkla bu yaklaşıma örnek olur.',
        'https://www.moca.org/artworks/double-negative-2','Orta','Hareketi ve mekânı yorumla');
    add('Sanat','art-site-specific','Mekâna özgü sanat',
        'Belirli bir konum için tasarlanan yapıt, mekâna özgü sanat kapsamında değerlendirilir.',
        'mekâna özgü sanat',['rastgele sergileme','her yerde aynı kurgu','standart çoğaltma'],
        'Tasarlanan yer, yapıtı okurken dikkate alınır; konum eserin kuruluşunun bir parçasıdır.',
        moma,'Orta','Hareketi ve mekânı yorumla');
    add('Sanat','art-performance','Performans sanatı',
        'Eylem, hareket veya jest gibi canlı sunumları yapıtın parçası yapan yaklaşım performans sanatıdır.',
        'performans sanatıdır',['natürmorttur','mozaiktir','vitraydır'],
        'Sunum fotoğraf, video ve yazılı belgelerle de kayıt altına alınabilir; eylemin kendisi sanatın malzemesi olur.',
        moma,'Orta','Hareketi ve mekânı yorumla');

    // Edebiyat · Yeni şiir terimleri, satırın ve konuşmacının yorumlanması.
    add('Edebiyat','literature-enjambment','Dize taşması',
        'Bir düşüncenin dilbilgisel olarak tamamlanmadan sonraki dizeye akmasına anjambman, yani dize taşması denir.',
        'anjambman',['akrostiş','aliterasyon','mübalağa'],
        'Dize sonu, cümle sonu olmak zorunda değildir; anlam sonraki dizeyle tamamlanabilir.',
        'https://www.poetryfoundation.org/articles/70144/learning-the-poetic-line','Temel','Dizenin akışını oku');
    add('Edebiyat','literature-caesura','Dize içi durak',
        'Ölçülü bir dizede cümlecik sınırı veya noktalama ile belirebilen iç durak caesura olarak adlandırılır.',
        'caesura',['akrostiş','asonans','enjambman'],
        'Durak dize içinde bulunur ve okuma ritmini böler; satırın mutlaka ortasında olması gerekmez.',
        poetry+'caesura','Temel','Dizenin akışını oku');
    add('Edebiyat','literature-refrain','Nakarat',
        'Şiirde belirli aralıklarla tekrarlanan söz veya dize, nakarat görevini üstlenir.',
        'nakarat',['sütun başlığı','öncül','dipnot'],
        'Tekrarlanan bölüm, kıtalar arasında bağ kurabilir ve okurun belleğinde bir vurgu oluşturabilir.',
        'https://poetryarchive.org/glossary/refrain/','Temel','Dizenin akışını oku');
    add('Edebiyat','literature-end-stopped','Dize sonunda tamamlanma',
        'Anlamın veya dilbilgisel ifadenin satır sonunda tamamlandığı dize, İngilizce şiir incelemesinde end-stopped olarak adlandırılır.',
        'end-stopped',['enjambed','akrostiş','asonans'],
        'Dize sınırı ile anlam sınırı burada örtüşür; her satır sonunda nokta bulunması şart değildir.',
        poetry+'end-stopped','Temel','Dizenin akışını oku');
    add('Edebiyat','literature-couplet','İki dizelik birim',
        'İngilizce şiir incelemesinde arka arkaya gelen, çoğu kez uyaklı iki dizelik birim couplet olarak adlandırılır.',
        'couplet',['tercet','quatrain','octave'],
        'Terim iki dizelik birimi gösterir; uyak yaygın olsa da tanım bütün şiirlerde tek bir uyak düzeni dayatmaz.',
        'https://poets.org/glossary/couplet','Temel','Dizenin akışını oku');
    add('Edebiyat','literature-tercet','Üç dizelik birim',
        'Üç dizeden oluşan şiir birimine tercet denir; bu birim uyaklı ya da uyaksız olabilir.',
        'tercet',['couplet','octave','sestet'],
        'Terim dize sayısını belirtir; aynı üçlü düzen farklı uyak örüntüleriyle kullanılabilir.',
        poetry+'tercet','Orta','Biçimi ve konuşmacıyı yorumla');
    add('Edebiyat','literature-blank-verse','Blank verse',
        'İngilizce şiirde uyaksız iambik beşli ölçüyle yazılan dizeler blank verse olarak adlandırılır.',
        'blank verse',['serbest nazım','akrostiş','haiku'],
        'Bu biçimde uyak yoktur, fakat düzenli bir ölçü vardır; bu yönüyle serbest nazımdan ayrılır.',
        poetry+'blank-verse','Orta','Biçimi ve konuşmacıyı yorumla');
    add('Edebiyat','literature-ekphrasis','Ekfrasis',
        'Bir şiirin resim veya heykel gibi bir sanat yapıtını betimleyip yorumlaması ekfrasis örneği oluşturabilir.',
        'ekfrasis',['asonans','aliterasyon','akrostiş'],
        'Şiir görüntüyü sözcüklerle yeniden kurar; yapıtın ayrıntılarına düşünce ve anlatı ekleyebilir.',
        poetry+'ekphrasis','Orta','Biçimi ve konuşmacıyı yorumla');
    add('Edebiyat','literature-elegy','Elegy',
        'İngilizce şiir geleneğinde kayıp ve yas üzerine düşünmeye yönelen şiir elegy olarak adlandırılır.',
        'elegy',['fabl','akrostiş','komedya'],
        'Bu terim modern kullanımında yaslı veya düşünceli şiiri tanımlar; tek bir uyak kalıbı belirtmez.',
        'https://www.open.edu/openlearn/history-the-arts/literature/what-poetry/content-section-11','Orta','Biçimi ve konuşmacıyı yorumla');
    add('Edebiyat','literature-dramatic-monologue','Dramatik monolog',
        'Şiirde belirli bir karakterin sessiz bir dinleyiciye hitap eden konuşması üzerinden kişiliğinin açılması dramatik monolog biçiminin özelliğidir.',
        'dramatik monolog',['iç monolog','çerçeve hikâye','nesnel rapor'],
        'Konuşmacı şairle özdeş sayılmaz; söyledikleri karakterin niyetini ve sınırlarını yorumlama imkânı verir.',
        'https://www.poetryfoundation.org/collections/153447/an-introduction-to-the-victorian-era','Orta','Biçimi ve konuşmacıyı yorumla');

    // İngilizce · Cümleler özgündür. Kabul listeleri yalnızca aynı anlamı koruyan açık biçimlerdir.
    function english(slug, topic, prompt, example, translation, blank, wrong, explanation, source, level, acceptedAnswers) {
        add('İngilizce', 'english-' + slug, topic, prompt + ' “' + example + '”', blank,
            wrong, explanation, source, level, level === 'A2' ? 'Günlük mesajı doğru yaz' : 'Bağlamdan anlamı çöz',
            {unit:13, unitTitle:units['İngilizce'].title, example, translation,
                acceptedAnswers:acceptedAnswers || [blank],
                visual:{kind:'english', title:topic, focus:blank, model:example,
                    pattern:topic, translation, labels:[level,translation], detail:explanation}});
    }
    english('message-dont','Mesajda olumsuz tercih',
        'Konuşan kişi çay sevmediğini söylüyor. Do not ile aynı anlamdaki daraltmayı tamamla:',
        "I don't like tea; I prefer water.",'Çayı sevmiyorum; suyu tercih ediyorum.',
        "don't",["doesn't","isn't","aren't"],
        'I ile geniş zaman olumsuzluğunda do not kullanılır. Daraltılmış ve açık biçim aynı anlamı taşır.',
        apostrophe,'A2',["don't",'dont','do not']);
    english('message-were','Şimdiki buluşma mesajı',
        'Şimdi hazır olduğumuzu söyleyen mesajda we are daraltmasını tamamla:',
        "We're ready. Please come in.",'Hazırız. Lütfen içeri gel.',
        "We're",['Were','Where','We’ve'],
        'We’re, we are anlamındadır. Were geçmiş zaman biçimidir; bu mesajda aynı anlamı taşımaz.',
        contracts,'A2',["we're",'we are']);
    english('message-its','Hava durumu mesajı',
        'It is raining cümlesinin mesajda kullanılan daraltmasını tamamla:',
        "It's raining, so bring an umbrella.",'Yağmur yağıyor, bu yüzden şemsiye getir.',
        "It's",['Its','It','Is'],
        'Burada it’s, it is anlamına gelir. İyelik bildiren its bu fiil görevini karşılamaz.',
        apostrophe,'A2',["it's",'it is']);
    english('possessive-its','Evcil hayvanın eşyası',
        'Yemek kabının kediye ait olduğunu gösterecek iyelik sözcüğünü tamamla:',
        'The cat is eating from its bowl.','Kedi kendi kabından yemek yiyor.',
        'its',["it's",'it','them'],
        'Its, it zamirinin iyelik biçimidir ve ardından isim gelir. Kesme işareti eklemek anlamı değiştirir.',
        apostrophe,'A2',['its']);
    english('invitation-writing','E-postada davet',
        'Bir arkadaşına kibarca gelmek isteyip istemediğini soran davet kalıbını tamamla:',
        'Would you like to join us for lunch?','Öğle yemeğinde bize katılmak ister misin?',
        'Would',['Has','Did','Are'],
        'Would you like to + fiil bir davet kurar. Alıcının isteğini kibarca sorar.',
        'https://learnenglishteens.britishcouncil.org/skills/writing/a1-writing/study-date-email','A2',['would']);
    english('has-in-context','Daraltmada has anlamı',
        'She’s kısa biçimi bu cümlede tamamlanmış deneyimi anlatıyor. Seen ile kullanılan yardımcı fiili açık biçimde yaz:',
        'She has seen this film before.','Bu filmi daha önce gördü.',
        'has',['is','was','does'],
        'Seen geçmiş ortaçtır. Bu bağlamdaki ’s, has olarak açılır; is olarak açılmaz.',
        contracts,'B1',['has']);
    english('would-in-context','Daraltmada would anlamı',
        'I’d kısa biçimini aşağıdaki kibar istek cümlesinde aç:',
        'I would like a quiet room, please.','Sessiz bir oda rica ediyorum.',
        'would',['had','have','did'],
        'Would like kibar bir istek bildirir. I’d biçimindeki ’d, bu fiil kalıbında would anlamına gelir.',
        contracts,'B1',['would']);
    english('had-in-context','Daraltmada had anlamı',
        'I’d already finished cümlesindeki ’d, geçmişteki başka olaydan önce bitirmeyi anlatır. Açık biçimi tamamla:',
        'I had already finished when the phone rang.','Telefon çaldığında zaten bitirmiştim.',
        'had',['would','am','do'],
        'Finished burada geçmiş ortaçtır; had ile geçmişte daha önce tamamlanan eylem anlatılır.',
        contracts,'B1',['had']);
    english('contrast-writing','Yazıda karşıtlık',
        'İkinci cümle ilk bilginin yarattığı beklentiyi tersine çeviriyor. Karşıtlık geçişini tamamla:',
        'The room was small. However, it was comfortable.','Oda küçüktü. Ancak rahattı.',
        'However',['Therefore','For example','As a result'],
        'However iki bilgi arasında karşıtlık kurar; sonuç bildiren geçişler aynı ilişkiyi vermez.',
        'https://dictionary.cambridge.org/dictionary/learner-english/however','B1',['however']);
    english('purpose-reading','Okumada amaç',
        'Cümle, kütüphaneye gitme amacının kitap ödünç almak olduğunu söylüyor. Amaç bildiren yapıyı tamamla:',
        'I went to the library to borrow a book.','Bir kitap ödünç almak için kütüphaneye gittim.',
        'to borrow',['borrowing','borrowed','for borrow'],
        'To + fiil bir eylemin amacını bildirebilir. Burada neden kütüphaneye gidildiğini açıklar.',
        'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/infinitives','B1',['to borrow']);

    baseFacts.push(...cards);
})();
```

## dersreels/index.html

```html
<!DOCTYPE html>
<html data-boot="loading" lang="tr" data-theme="dark" data-effects="off">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, interactive-widget=resizes-content">
    <title>Lessogro</title>
    <meta name="color-scheme" content="dark">
    <style id="boot-critical">html[data-boot="loading"],html[data-boot="loading"] body{background:#090c0e!important;color:#f5f3ec}html[data-boot="loading"] body>*:not(#study-boot):not(script):not(style){visibility:hidden}
/* v44 — Sadece başlangıç ekranı. Test/akış animasyonlarına veya ses ayarına dokunmaz. */
html[data-boot="loading"],
html[data-boot="loading"] body { background:#090c0e !important; color:#f5f3ec; color-scheme:dark !important; }
html[data-boot="loading"] body { overflow:hidden; overscroll-behavior:none; }
html[data-boot="loading"] body > :not(#study-boot):not(script):not(style) { visibility:hidden; }
#study-boot {
    position:fixed; inset:0; z-index:2147483000; display:grid; place-items:center;
    background:#090c0e; color:#f5f3ec; overflow:hidden;
    box-sizing:border-box; padding:max(18px, env(safe-area-inset-top)) 18px max(18px, env(safe-area-inset-bottom));
    opacity:1; transition:opacity .22s ease; isolation:isolate;
    font-family:inherit; color-scheme:dark; -webkit-tap-highlight-color:transparent;
}
#study-boot[hidden] { display:none; }
#study-boot:focus { outline:none; }
#study-boot::before {
    content:""; position:absolute; width:min(92vw, 430px); height:430px; z-index:-1;
    background:radial-gradient(ellipse, rgba(26,65,43,.3), rgba(9,12,14,0) 68%);
    top:50%; left:50%; transform:translate(-50%,-60%); pointer-events:none;
}
#study-boot[data-state="leaving"] { opacity:0; pointer-events:none; }
#study-boot .sb-content { width:min(100%, 380px); text-align:center; }
#study-boot .sb-scene { position:relative; width:min(86vw, 340px); height:300px; margin:0 auto; }
#study-boot .sb-book { position:absolute; width:92%; left:4%; bottom:16px; }
#study-boot .sb-book > svg { display:block; width:100%; height:auto; overflow:visible; }
#study-boot .sb-owl-flight {
    position:absolute; left:calc(50% - 70px); top:0; width:140px; height:167px; z-index:2;
    transform:translate3d(0,58px,0);
    animation:sbArrival 1.75s cubic-bezier(.23,.62,.35,1) both;
}
#study-boot .sb-owl { display:block; position:relative; z-index:2; width:100%; height:100%; object-fit:contain; }
#study-boot .sb-wing { position:absolute; z-index:1; top:44px; width:88px; height:92px; overflow:visible; }
#study-boot .sb-wing-left { left:-40px; transform-origin:96% 76%; animation:sbFlapLeft .32s ease-in-out 4 alternate, sbFoldLeft .38s 1.4s ease both; }
#study-boot .sb-wing-right { right:-42px; transform-origin:4% 76%; animation:sbFlapRight .32s ease-in-out 4 alternate, sbFoldRight .38s 1.4s ease both; }
#study-boot .sb-book-cover { transform-box:fill-box; transform-origin:47% 88%; animation:sbBookOpen .55s 1.35s ease-out both; }
#study-boot .sb-open-pages { opacity:0; transform-box:fill-box; transform-origin:46% 94%; animation:sbPagesOpen .6s 1.35s ease-out both; }
#study-boot .sb-page-glow { opacity:0; animation:sbPageGlow .65s 1.55s ease both; }
#study-boot .sb-brand {
    font-size:clamp(32px, 9vw, 42px); font-weight:800; letter-spacing:-1.4px; line-height:1.15;
    margin-top:-4px; opacity:0; animation:sbBrand .4s 1.7s ease-out both;
}
#study-boot .sb-status { margin:18px auto 0; width:min(100%, 300px); min-height:52px; }
#study-boot .sb-status p { color:#aeb9b3; font-size:14px; line-height:1.6; margin:9px 0 0; overflow-wrap:break-word; }
#study-boot .sb-wait-dots { display:flex; justify-content:center; gap:5px; opacity:0; }
#study-boot .sb-wait-dots i { display:block; width:4px; height:4px; border-radius:50%; background:#b99b5d; animation:sbWaiting 1.2s ease-in-out infinite; }
#study-boot .sb-wait-dots i:nth-child(2) { animation-delay:.16s; }
#study-boot .sb-wait-dots i:nth-child(3) { animation-delay:.32s; }
#study-boot[data-state="waiting"] .sb-wait-dots { opacity:1; }
#study-boot[data-state="error"] .sb-status p { color:#e5d1a6; }
#study-boot .sb-retry {
    appearance:none; min-height:44px; padding:10px 22px; border:1px solid #7e693d; border-radius:12px;
    background:#17231d; color:#eee1be; font:inherit; font-size:14px; font-weight:600; cursor:pointer;
}
#study-boot .sb-retry[hidden] { display:none; }
#study-boot .sb-retry:disabled { opacity:.6; cursor:wait; }
#study-boot .sb-retry:focus-visible { outline:2px solid #dfba62; outline-offset:4px; }
@keyframes sbArrival {
    0% { transform:translate3d(114px,-115px,0) rotate(-12deg) scale(.72); opacity:0; }
    10% { opacity:1; }
    44% { transform:translate3d(55px,-14px,0) rotate(-5deg) scale(.88); }
    78% { transform:translate3d(2px,54px,0) rotate(1deg) scale(1); }
    89% { transform:translate3d(0,62px,0) rotate(-1deg); }
    100% { transform:translate3d(0,58px,0) rotate(0); opacity:1; }
}
@keyframes sbFlapLeft { from { transform:rotate(10deg); } to { transform:rotate(-28deg); } }
@keyframes sbFlapRight { from { transform:rotate(-10deg); } to { transform:rotate(28deg); } }
@keyframes sbFoldLeft { from { opacity:1; transform:rotate(-10deg) scale(1); } to { opacity:0; transform:rotate(-55deg) scale(.65); } }
@keyframes sbFoldRight { from { opacity:1; transform:rotate(10deg) scale(1); } to { opacity:0; transform:rotate(55deg) scale(.65); } }
@keyframes sbBookOpen { 0% { transform:scaleY(1); opacity:1; } 85% { opacity:.25; } 100% { transform:scaleY(.1); opacity:0; } }
@keyframes sbPagesOpen { from { opacity:0; transform:scaleY(.25); } to { opacity:1; transform:scaleY(1); } }
@keyframes sbPageGlow { 0%,100% { opacity:0; } 45% { opacity:.65; } }
@keyframes sbBrand { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
@keyframes sbWaiting { 0%,100% { opacity:.35; } 50% { opacity:1; } }
@media (max-height:570px) {
    #study-boot .sb-scene { height:260px; transform:scale(.88); margin-top:-18px; margin-bottom:-22px; }
    #study-boot .sb-brand { font-size:32px; }
    #study-boot .sb-status { margin-top:12px; }
}
/* Kullanıcının yeni talebi uyarınca hareket azaltma yalnız başlangıçta uygulanır. */
@media (prefers-reduced-motion:reduce) {
    #study-boot { transition:none; }
    #study-boot .sb-owl-flight, #study-boot .sb-wing, #study-boot .sb-book-cover,
    #study-boot .sb-open-pages, #study-boot .sb-page-glow, #study-boot .sb-brand,
    #study-boot .sb-wait-dots i { animation:none; }
    #study-boot .sb-wing, #study-boot .sb-book-cover, #study-boot .sb-page-glow { opacity:0; }
    #study-boot .sb-open-pages, #study-boot .sb-brand { opacity:1; }
    #study-boot .sb-wait-dots i { opacity:.6; }
}

</style>
    <script>
    window.__lessogroBootFailure=false;
    window.addEventListener('error',function(event){
        const resource=event.target?.tagName==='SCRIPT' && event.target.src && !event.target.src.includes('supabase-js');
        const runtime=event.filename?.startsWith(location.origin) && document.documentElement.dataset.boot==='loading';
        if(!resource && !runtime)return;
        window.__lessogroBootFailure=true;
        function report(){
            if(window.StudyBoot){if(StudyBoot.visible)StudyBoot.error('Açılış dosyaları yüklenemedi. Yeniden dene.',()=>location.reload());return;}
            const screen=document.getElementById('study-boot');if(!screen)return;
            screen.dataset.state='error';screen.querySelector('#study-boot-message').textContent='Açılış dosyaları yüklenemedi. Yeniden dene.';
            const retry=screen.querySelector('#study-boot-retry');retry.hidden=false;retry.onclick=()=>location.reload();
        }
        if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',report,{once:true});else report();
    },true);
    </script>
    <script defer src="boot-screen.js"></script>
    <link rel="preload" as="image" href="mascot-owl.png" fetchpriority="high">

    <!-- PWA: ana ekrana ekle → adres çubuğu olmadan tam ekran uygulama -->
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#000000">
    <script defer src="storage.js"></script>
    <script defer src="preferences.js"></script>
    <meta name="application-name" content="Lessogro">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="Lessogro">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="format-detection" content="telephone=no">
    <link rel="icon" href="favicon.ico" sizes="16x16 32x32">
    <link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="favicon-16.png">
    <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
    <link rel="apple-touch-icon" href="apple-touch-icon.png">
    <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
    <link rel="stylesheet" href="style.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="cloze.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="league.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="responsive.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="media.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="password-reset.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="preferences.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="learning-path.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="ink.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="test-layout.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="course-search.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="path-screen.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="learning-screen-v42.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="mobile-ui-v42.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="quiz-screen-v43.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="account-sync.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="modulepreload" href="image-loader.js">
    <link rel="preconnect" href="https://upload.wikimedia.org">
    <link rel="preconnect" href="https://thumb.wikimedia.org">
    <link rel="preconnect" href="https://commons.wikimedia.org" crossorigin>
    <link rel="preconnect" href="https://images.unsplash.com">
</head>
<body>
    <div id="study-boot" data-state="loading" role="dialog" aria-modal="true" aria-label="Lessogro açılıyor" tabindex="-1"><div class="sb-content">
      <div class="sb-scene" aria-hidden="true">
        <div class="sb-book">
          <svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg" focusable="false">
            <defs>
              <linearGradient id="sb-cover" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#25482f"/><stop offset="1" stop-color="#0b201a"/></linearGradient>
              <linearGradient id="sb-pages" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fbf0d0"/><stop offset="1" stop-color="#ba9560"/></linearGradient>
              <radialGradient id="sb-gold"><stop stop-color="#eacd7e" stop-opacity=".7"/><stop offset="1" stop-color="#eacd7e" stop-opacity="0"/></radialGradient>
            </defs>
            <ellipse class="sb-book-shadow" cx="180" cy="157" rx="146" ry="13" fill="#000" opacity=".35"/>
            <path d="M19 107 166 145 339 109 341 124 167 164 22 127Z" fill="#173825" stroke="#b9924e" stroke-width="2"/>
            <path d="M27 99 166 128 331 96 330 120 166 156 28 122Z" fill="url(#sb-pages)"/>
            <path d="m33 113 133 31 157-32m-288-7 131 30 157-31m-155 34v13" fill="none" stroke="#967241" stroke-opacity=".5" stroke-width="1.2"/>
            <g class="sb-open-pages">
              <path d="M166 127Q109 79 26 85L27 106Q105 104 166 144Z" fill="url(#sb-pages)" stroke="#d0ac6e"/>
              <path d="M166 127Q244 78 330 82L331 104Q247 104 166 144Z" fill="url(#sb-pages)" stroke="#d0ac6e"/>
              <path d="M166 128Q104 88 37 91M167 135Q94 105 36 101M176 128Q248 87 318 89M176 135Q245 102 319 99" fill="none" stroke="#b78e51" stroke-opacity=".34" stroke-width="1.2"/>
              <ellipse class="sb-page-glow" cx="175" cy="117" rx="138" ry="46" fill="url(#sb-gold)"/>
            </g>
            <g class="sb-book-cover">
              <path d="M19 91 159 49 339 87 166 131Z" fill="url(#sb-cover)" stroke="#bc9956" stroke-width="2.5"/>
              <path d="M35 91 159 59 319 87 166 119Z" fill="none" stroke="#b99a5e" stroke-opacity=".7"/>
              <path d="m38 90 12 1-3-9m260 4-12 1 2-6m-130 29-12-2 2 7" fill="none" stroke="#d1b071" stroke-width="1.5"/>
              <ellipse cx="174" cy="86" rx="36" ry="17" fill="none" stroke="#d1b071" stroke-width="1.5"/>
              <path d="M174 93q-23-2-25-14 18-2 25 14m1 0q5-16 20-19-1 16-20 19m-2 0-3-13" fill="#c6a05a"/>
            </g>
            <path d="M147 151 164 154 164 175 155 167 147 171Z" fill="#204d32" stroke="#c6a05a" stroke-width="1.3"/>
          </svg>
        </div>
        <div class="sb-owl-flight">
          <svg class="sb-wing sb-wing-left" viewBox="0 0 112 116" xmlns="http://www.w3.org/2000/svg" focusable="false">
            <path d="M109 87Q72 40 11 14Q1 8 9 29L24 51Q7 39 9 53L30 76Q14 65 21 82L49 105Q74 123 109 87Z" fill="#b87c42" stroke="#724320" stroke-width="1.2"/>
            <path d="M96 91Q68 61 16 22M83 99Q51 74 19 48M70 105 32 75" fill="none" stroke="#edc18c" stroke-width="8" stroke-linecap="round"/>
          </svg>
          <svg class="sb-wing sb-wing-right" viewBox="0 0 112 116" xmlns="http://www.w3.org/2000/svg" focusable="false">
            <path d="M3 87Q40 40 101 14Q111 8 103 29L88 51Q105 39 103 53L82 76Q98 65 91 82L63 105Q38 123 3 87Z" fill="#b87c42" stroke="#724320" stroke-width="1.2"/>
            <path d="M16 91Q44 61 96 22M29 99Q61 74 93 48M42 105 80 75" fill="none" stroke="#edc18c" stroke-width="8" stroke-linecap="round"/>
          </svg>
          <img class="sb-owl" src="mascot-owl.png" width="140" height="167" alt="" fetchpriority="high" decoding="async">
        </div>
      </div>
      <div class="sb-brand" aria-hidden="true">Lessogro</div>
      <div class="sb-status" role="status" aria-live="polite" aria-atomic="true">
        <span class="sb-wait-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <p id="study-boot-message"></p>
      </div>
      <button id="study-boot-retry" class="sb-retry" type="button" hidden>Yeniden dene</button>
    </div></div>

    <div id="setup-page" class="setup-overlay">
        <div class="setup-box">
            <div class="setup-logo">Lessogro</div>
            <h2 id="auth-title">Kayıt Ol</h2>
            <p id="auth-desc">Öğrenme serüvenine katılmak için bir hesap oluştur.</p>
            
            <div class="input-wrapper" id="auth-username-field">
                <span class="at-symbol">@</span>
                <input type="text" id="setup-username" placeholder="kullanici_adi" autocomplete="off">
            </div>
            <div class="input-wrapper">
                <span class="at-symbol">✉</span>
                <input type="email" id="setup-email" placeholder="E-posta adresin" autocomplete="email" aria-label="E-posta adresin">
            </div>
            
            <div class="input-wrapper">
                <span class="at-symbol" data-ico="lock" data-size="16"></span>
                <input type="password" id="setup-password" placeholder="Şifreniz (en az 8 karakter)" autocomplete="new-password">
            </div>
            
            <button onclick="handleAuth()" class="setup-btn" id="auth-btn">Kayıt Ol</button>
            <button type="button" id="auth-forgot" class="pw-forgot text-sm text-amber-500 hover:text-amber-400" aria-haspopup="dialog" aria-controls="forgot-password-modal" hidden>Şifremi Unuttum?</button>
            <button type="button" id="auth-guest" class="auth-guest" onclick="continueAsGuest()">Misafir olarak devam et</button>
            <p class="auth-switch" onclick="toggleAuthMode()">Zaten hesabın var mı? <b>Giriş Yap</b></p>
        </div>
    </div>

    <!-- Toast Bildirimi (Paylaşım vb. için) -->
    <div id="toast" class="toast"></div>

    <!-- v29: Tailwind sınıfları + mevcut projeye özel password-reset.css. -->
    <dialog id="forgot-password-modal" class="pw-dialog rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl" aria-labelledby="forgot-password-title" aria-describedby="forgot-password-desc">
        <form id="forgot-password-form" class="pw-panel p-6 sm:p-8">
            <div class="pw-heading flex items-start justify-between gap-4">
                <div>
                    <span class="pw-eyebrow text-xs font-semibold uppercase tracking-widest text-amber-500">LESSOGRO</span>
                    <h2 id="forgot-password-title" class="pw-title mt-2 text-xl font-semibold">Şifremi Unuttum</h2>
                </div>
                <button type="button" class="pw-close rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="request" aria-label="Şifre sıfırlama penceresini kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
                </button>
            </div>
            <p id="forgot-password-desc" class="pw-description mt-3 text-sm leading-relaxed text-zinc-400">Hesabına bağlı e-posta adresini yaz. Yeni şifreni belirlemek için sana bir bağlantı gönderelim.</p>
            <label for="forgot-password-email" class="pw-label mt-6 block text-sm font-medium">E-posta adresi</label>
            <input id="forgot-password-email" name="email" type="email" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="ornek@eposta.com" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" required aria-describedby="forgot-password-status">
            <p id="forgot-password-status" class="pw-status mt-4 text-sm" role="status" aria-live="polite" aria-atomic="true"></p>
            <button id="forgot-password-submit" type="submit" class="pw-primary mt-5 w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-zinc-950 hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">Bağlantıyı Gönder</button>
            <button type="button" class="pw-secondary mt-3 w-full rounded-xl px-4 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="request">Girişe Dön</button>
        </form>
    </dialog>

    <dialog id="new-password-modal" class="pw-dialog rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl" aria-labelledby="new-password-title" aria-describedby="new-password-desc">
        <form id="new-password-form" class="pw-panel p-6 sm:p-8">
            <div class="pw-heading flex items-start justify-between gap-4">
                <div>
                    <span class="pw-eyebrow text-xs font-semibold uppercase tracking-widest text-amber-500">HESAP GÜVENLİĞİ</span>
                    <h2 id="new-password-title" class="pw-title mt-2 text-xl font-semibold">Yeni Şifre Belirle</h2>
                </div>
                <button type="button" class="pw-close rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="recovery" aria-label="Yeni şifre penceresini kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
                </button>
            </div>
            <p id="new-password-desc" class="pw-description mt-3 text-sm leading-relaxed text-zinc-400">Hesabın için yeni bir şifre seç. En az 6 karakter kullanmalısın.</p>
            <label for="new-password-input" class="pw-label mt-6 block text-sm font-medium">Yeni şifre</label>
            <input id="new-password-input" name="password" type="password" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="En az 6 karakter" autocomplete="new-password" minlength="6" required aria-describedby="new-password-status">
            <label for="new-password-confirm" class="pw-label mt-4 block text-sm font-medium">Yeni şifre (tekrar)</label>
            <input id="new-password-confirm" name="passwordConfirm" type="password" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="Yeni şifreni tekrar yaz" autocomplete="new-password" minlength="6" required aria-describedby="new-password-status">
            <p id="new-password-status" class="pw-status mt-4 text-sm" role="status" aria-live="polite" aria-atomic="true"></p>
            <button id="new-password-submit" type="submit" class="pw-primary mt-5 w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-zinc-950 hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">Şifreyi Güncelle</button>
            <button type="button" class="pw-secondary mt-3 w-full rounded-xl px-4 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="recovery">Şimdi değil</button>
        </form>
    </dialog>
    <div id="password-reset-toast" class="pw-toast rounded-2xl border border-amber-500/30 bg-zinc-900 text-zinc-100" role="status" aria-live="polite" aria-atomic="true" hidden></div>

    <div class="app-container">
        
        <div id="top-controls" class="top-controls">
            <div class="top-header-row">
                <div class="brand-group">
                    <div class="logo">Lessogro</div>
                    <!-- AŞAMA 2: Günlük Seri Rozeti -->
                    <div class="streak-badge" id="streak-badge" onclick="showStreakInfo()">
                        <span class="streak-ico" data-ico="flame" data-size="16"></span><span id="streak-count">1</span>
                    </div>
                </div>
            </div>

            <!-- v37: yalnız seçili ders; diğer dersler arama alanında. -->
            <div class="category-filter-bar" id="category-filter-bar">
                <button type="button" id="selected-course-chip" class="filter-chip active" data-course="all" aria-haspopup="dialog" aria-controls="course-search-dialog" aria-expanded="false">
                    <span id="selected-course-label">Tümü</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
            </div>
        </div>

        <!-- Ana sayfa yenileme göstergesi -->
        <div id="refresh-indicator" class="refresh-indicator" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="white" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.2-8.56"></path><polyline points="21 3 21 9 15 9"></polyline></svg>
        </div>

        <div id="reels-page" class="page active">
            <div class="reels-container" id="reels-container"></div>
        </div>

        <div id="add-page" class="page">
            <div class="page-title">İçerik Stüdyosu</div>
            <div class="locked-state">
                <div class="lock-icon-wrapper">
                    <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                </div>
                <h3>Onaylı İçerik Üreticisi Değilsiniz</h3>
                <p>Platformdaki eğitim ve içerik kalitesini korumak adına, şu an sadece onaylı hesaplar gönderi paylaşabilir.</p>
                <p id="studio-access-status" role="status" aria-live="polite" hidden></p>
                <button id="studio-retry" type="button" class="apply-btn" onclick="applyStudioAccess()" hidden>Yeniden dene</button>
                <button class="apply-btn" onclick="alert('İçerik üreticisi başvuru sistemi çok yakında aktif edilecektir. Anlayışınız için teşekkürler!')">Üretici Başvurusu Yap</button>
            </div>

            <form id="add-note-form" class="add-form" style="display: none;">
                <div class="input-group">
                    <label>Dersin Adı</label>
                    <input type="text" id="add-course" placeholder="Örn: Coğrafya" required autocomplete="off">
                </div>
                <div class="input-group">
                    <label>Not İçeriği</label>
                    <textarea id="add-text" placeholder="Bilinmesi gereken önemli detay..." required></textarea>
                </div>
                <div class="input-group">
                    <label>Arka Plan Görseli</label>
                    <button type="button" class="upload-btn" onclick="document.getElementById('upload-bg').click()">Galeriden Seç</button>
                    <input type="file" id="upload-bg" accept="image/*" style="display: none;">
                    <div id="bg-preview" class="file-preview"></div>
                </div>
                <div class="input-group">
                    <label>Müzik (İsteğe Bağlı)</label>
                    <button type="button" class="upload-btn" onclick="document.getElementById('upload-audio').click()">Ses Dosyası Yükle</button>
                    <input type="file" id="upload-audio" accept="audio/*" style="display: none;">
                    <div id="audio-preview" class="file-preview"></div>
                </div>
                <button type="submit" class="submit-btn">Paylaş</button>
            </form>
        </div>

        <div id="profile-page" class="page">
            <div class="profile-header">
                <button type="button" class="settings-btn" onclick="openSettings()" aria-label="Ayarları aç" aria-haspopup="dialog" aria-controls="settings-modal">
                    <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>

                <div class="profile-pic-wrapper" onclick="document.getElementById('pp-upload').click()">
                    <img id="profile-image" src="" alt="PP" style="display: none;">
                    <div id="profile-placeholder" class="profile-pic">
                        <svg viewBox="0 0 24 24" width="40" height="40" stroke="#666" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </div>
                    <div class="edit-badge">
                        <svg viewBox="0 0 24 24" width="14" height="14" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    </div>
                </div>
                <input type="file" id="pp-upload" accept="image/*" style="display: none;">
                
                <h2 id="display-username">@kullanici</h2>
                <div class="profile-stats">
                    <div class="stat"><strong id="stat-posts">0</strong><span>Gönderi</span></div>
                    <div class="stat"><strong id="stat-likes">0</strong><span>Beğeni</span></div>
                    <div class="stat"><strong id="stat-saves">0</strong><span>Kaydedilen</span></div>
                    <!-- AŞAMA 2: Profil Seri Göstergesi -->
                    <div class="stat"><strong id="stat-streak"><span data-ico="flame" data-size="20"></span><span>1</span></strong><span>Seri</span></div>
                    <div class="stat"><strong id="stat-quiz">—</strong><span>Test</span></div>
                </div>
            </div>
            
            <div class="profile-tabs" role="tablist" aria-label="Profil içerikleri">
                <button type="button" id="profile-my-posts-tab" class="tab-btn active" role="tab" aria-label="Gönderiler" aria-controls="my-posts-tab" aria-selected="true" onclick="switchProfileTab('my-posts-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg></button>
                <button type="button" id="profile-liked-tab" class="tab-btn" role="tab" aria-label="Beğenilenler" aria-controls="liked-tab" aria-selected="false" onclick="switchProfileTab('liked-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>
                <button type="button" id="profile-saved-tab" class="tab-btn" role="tab" aria-label="Kaydedilenler" aria-controls="saved-tab" aria-selected="false" onclick="switchProfileTab('saved-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg></button>
            </div>

            <div id="my-posts-tab" role="tabpanel" aria-labelledby="profile-my-posts-tab" class="profile-content active"></div>
            <div id="liked-tab" role="tabpanel" aria-labelledby="profile-liked-tab" class="profile-content"></div>
            <div id="saved-tab" role="tabpanel" aria-labelledby="profile-saved-tab" class="profile-content"></div>
        </div>

        <div id="single-note-modal" class="full-screen-modal">
            <div class="modal-header-controls">
                <button class="back-btn" onclick="closeSingleNote()"><svg viewBox="0 0 24 24" width="24" height="24" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg></button>
                <div id="modal-delete-container"></div>
            </div>
            <div id="single-note-container" class="reel-item" style="padding-bottom:0;"></div>
        </div>

        <div id="comments-modal" class="comments-modal">
            <div class="comments-header">
                <h3>Yorumlar</h3>
                <button onclick="closeComments()" aria-label="Kapat"><span data-ico="close" data-size="22"></span></button>
            </div>
            <div id="comments-list" class="comments-list"></div>
            <div class="comment-input-area">
                <input type="text" id="comment-input" placeholder="Bir yorum ekle..." autocomplete="off">
                <button onclick="postComment()">Paylaş</button>
            </div>
        </div>

        <div id="settings-modal" class="settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title" tabindex="-1">
            <div class="settings-header">
                <h3 id="settings-title">Ayarlar</h3>
                <button onclick="closeSettings()" aria-label="Kapat"><span data-ico="close" data-size="22"></span></button>
            </div>
            <div class="settings-content">
                <section class="preferences-panel rounded-2xl border border-zinc-800 bg-zinc-950 p-5" aria-labelledby="preferences-title">
                    <h4 id="preferences-title" class="preferences-heading text-base font-semibold">Görünüm ve performans</h4>
                    <p class="preferences-description mt-2 text-sm text-zinc-400">Lessogro’yu sana uygun şekilde kullan.</p>
                    <fieldset class="preference-group mt-5">
                        <legend class="preference-label text-sm font-medium">Tema</legend>
                        <div class="theme-options mt-2 grid grid-cols-2 gap-3">
                            <button type="button" id="pref-theme-dark" class="theme-option rounded-xl border px-4 py-3" aria-pressed="true">
                                <span class="theme-swatch theme-swatch-dark" aria-hidden="true"></span><span>Siyah</span>
                            </button>
                            <button type="button" id="pref-theme-light" class="theme-option rounded-xl border px-4 py-3" aria-pressed="false">
                                <span class="theme-swatch theme-swatch-light" aria-hidden="true"></span><span>Açık</span>
                            </button>
                        </div>
                    </fieldset>
                    <div class="preference-effects-row mt-5 flex items-center justify-between gap-4">
                        <div>
                            <span id="pref-effects-label" class="preference-label text-sm font-medium">Performans modu</span>
                            <p id="pref-effects-description" class="preferences-description mt-2 text-sm text-zinc-400">Ses efektleri kapalı. Müzik tercihin ayrı tutulur.</p>
                        </div>
                        <button type="button" id="pref-effects-toggle" class="preference-switch rounded-full" role="switch" aria-checked="true" aria-labelledby="pref-effects-label" aria-describedby="pref-effects-description">
                            <span class="preference-switch-thumb" aria-hidden="true"></span>
                        </button>
                    </div>
                    <p id="preferences-status" class="preference-status mt-4 text-xs text-zinc-400" role="status" aria-live="polite" aria-atomic="true"></p>
                </section>
                <button class="settings-option" id="install-option" onclick="installApp()" style="display:none;">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"></path><polyline points="7 10 12 15 17 10"></polyline><path d="M5 21h14"></path></svg>
                    Ana Ekrana Ekle (Uygulamayı Yükle)
                </button>
                <button class="settings-option text-danger" onclick="logout()">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                    Hesaptan Çıkış Yap
                </button>
            </div>
        </div>

        <div id="install-banner" class="install-banner" role="region" aria-label="Uygulamayı yükle">
            <img src="icon-192.png" alt="" width="40" height="40">
            <span id="install-banner-text">Ana ekrana ekle, tam ekran kullan</span>
            <button id="install-banner-btn" onclick="installApp()">Yükle</button>
            <button class="install-x" aria-label="Kapat" onclick="dismissInstallBanner()"><span data-ico="close" data-size="16"></span></button>
        </div>

        <nav class="bottom-nav" aria-label="Ana gezinme">
            <button type="button" class="nav-btn active" id="nav-reels" aria-current="page" aria-label="Ana sayfa (yenile)" onclick="onHomeTap()"><span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></span><span class="nav-label">Ana sayfa</span></button>
            <button type="button" class="nav-btn" id="nav-add" aria-label="İçerik ekle" onclick="switchTab('add')"><span class="nav-icon" aria-hidden="true"><div class="add-icon-wrapper"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></div></span><span class="nav-label">Ekle</span></button>
            <button type="button" class="nav-btn" id="nav-profile" aria-label="Profil" onclick="switchTab('profile')"><span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></span><span class="nav-label">Profil</span></button>
        </nav>

    </div>

    <script defer src="viewport.js"></script>
    <script defer src="icons.js"></script>
    <script defer src="config.js"></script>
    <script id="supabase-sdk" async src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script defer src="leaderboard-reader.js"></script>
    <script defer src="supabase.js"></script>
    <script defer src="studio-service.js"></script>
    <script defer src="backend-league.js"></script>
    <script defer src="account-sync.js"></script>
    <script defer src="facts.js"></script>
    <script defer src="extra-facts-science.js"></script>
    <script defer src="extra-facts-social.js"></script>
    <script defer src="extra-facts-humanities.js"></script>
    <script defer src="extra-facts-english.js"></script>
    <script defer src="extra-facts-v45.js"></script>
    <script defer src="answer-metadata-v45.js"></script>
    <script defer src="answer-policy.js"></script>
    <script defer src="content-engine.js"></script>
    <script defer src="practice-engine.js"></script>
    <script defer src="learning-path.js"></script>
    <script defer src="test-scores.js"></script>
    <script defer src="ink-engine.js"></script>
    <script defer src="media-catalog.js"></script>
    <script defer src="media-sources.js"></script>
    <script defer src="fallback-scenes.js"></script>
    <script defer src="fallback-visuals.js"></script>
    <script defer src="media-engine.js"></script>
    <script defer src="photos.js"></script>
    <script defer src="audio-dna.js"></script>
    <script defer src="app.js"></script>
    <script defer src="league.js"></script>
    <script defer src="cloze.js"></script>
    <script defer src="account-history.js"></script>
    <script defer src="course-search.js"></script>
    <script type="module" src="password-reset.js"></script>
</body>
</html>
```

## dersreels/learning-path.js

```javascript
/* Lessogro v33 · Mevcut StudyBank içeriğinden ders yolu.
   Bu modül puan, Sikke veya lig hesabı yapmaz; yalnızca gerçek ders bitişini kaydeder. */
(() => {
    'use strict';
    const bank = window.StudyBank;
    if (!bank) return;
    const courseCodes = {
        Tarih:'tarih', Coğrafya:'cografya', Vatandaşlık:'vatandaslik', Müzecilik:'muzecilik',
        Edebiyat:'edebiyat', Psikoloji:'psikoloji', Astronomi:'astronomi', Biyoloji:'biyoloji',
        Sanat:'sanat', Felsefe:'felsefe', Fizik:'fizik', Kimya:'kimya', Matematik:'matematik',
        Tıp:'tip', Müzik:'muzik', Mimari:'mimari', Teknoloji:'teknoloji', İngilizce:'english'
    };
    const normalize = value => bank.normalize(value);
    const keyOf = fact => bank.keyOf(fact);
    const courses = Object.keys(bank.counts).filter(course => bank.facts.some(f => f.course === course && bank.valid(f)));
    const byId = new Map(), byCourse = new Map();

    // Kurallar konu/anahtar metnini sınıflandırır; içerik üretmez veya soruları değiştirmez.
    // Küçük bir konu kümesi, beş farklı soru verebilmesi için komşu üniteyle birleştirilir.
    const unitRules = {
        Tarih:[
            ['sources','Tarih araştırması ve ilk uygarlıklar', /kronoloji|arkeoloji|kaynak|katman|neolitik|göbekli|piramit|kadeş|hattuş|rosetta|fenike|polis|roma|olimpia|iskenderiye|çivi|paleografi|takvim/],
            ['ottoman','Osmanlı ve tarihî kurumlar', /osman|kaime|tahrir|vakanüvis|vakanuvis|medrese|tımar|timar|vakıf|vakif|lonca|narh|tanzimat|kanuniesasi|kervansaray|ipek yolu|malazgirt|1071|1453/],
            ['modern','Değişen dünya ve Cumhuriyet', /samsun|sakarya|lozan|çanakkale|tbmm|amasya|sivas|mudanya|tevhid|harf|sanayi|feodal|reform|gutenberg|diplomasi|1789|magna/]
        ],
        Coğrafya:[
            ['maps','Harita, konum ve yeryüzü', /harita|izohips|lejanti|meridyen|yerel saat|enlem|projeksiyon|ekvator|ağrı|and dağ|levha|deprem|ayrışma|erozyon|karst|dolin|sarkıt|sarkit|buzul|moren|kumul/],
            ['water','Su, deniz ve havzalar', /mariana|akarsu|amazon|kızılırmak|kizilirmak|delta|menderes|havza|akifer|su bölümü|su-bolumu|okyanus|pasifik|kıta sahan|tuzlu|van gölü|göl/],
            ['climate','İklim, canlı çevre ve nüfus', /yağış|yagis|muson|meltem|fön|fon|troposfer|iklim|hava|nem|çiy|ciy|mangrov|tundra|savan|nüfus|nufus|göç|goc|kent|atacama/]
        ],
        Vatandaşlık:[
            ['state','Anayasa, devlet ve hukuk', /anayasa|egemen|yasama|yargı|yargi|mahkeme|kanun|ceza|masum|danıştay|kuvvet|hukuk devleti|cumhuriyet|1923/],
            ['participation','Demokrasi ve katılım', /demokrasi|temsil|referandum|oy|seçim|secil|600|18|çoğul|cogul|azınlık|azinlik|sivil|katıl|katil|örgüt|muzakere/],
            ['rights','Haklar ve kamusal sorumluluk', /hak|onur|ayrım|ayrim|özgür|ozgur|sorumlu|hoşgörü|hosgoru|ifade|toplanma|hesap|şeffaf|seffaf|kamu|yerel|vergi|dilekçe|dilekce|arabulucu|erişile|erisile/]
        ],
        Müzecilik:[
            ['collections','Koleksiyon, kayıt ve koruma', /provenans|envanter|depo|ödünç|odunc|durum raporu|dijital|metadata|üstveri|uv|ışık|isik|zararlı|zararli|destek|önleyici|koru/],
            ['display','Sergileme ve ziyaretçi deneyimi', /küratör|kurator|müzeografi|muzeografi|sergi|replika|diorama|dokunsal|betimleme|etiket|etkileşim/],
            ['heritage','Müzeler ve kültürel miras', /müze|muze|ashmolean|louvre|hümayun|icom|arkeolojik|in situ|ekomüze|etnograf|numizmatik|epigraf|paleont|miras/]
        ],
        Edebiyat:[
            ['poetry','Şiir biçimleri ve ses', /şiir|siir|nazım|nazim|gazel|ilahi|sone|haiku|akrostiş|akrostis|aliterasyon|asonans/],
            ['narrative','Anlatım ve söz sanatları', /alegori|ironi|teşbih|tesbih|teşhis|teshis|mübalağa|mubalaga|bilinç akışı|bilinc-akisi|monolog|anlatıcı|anlatici|çerçeve|cerceve|geriye dönüş|geriye-donus|sezdirme/],
            ['genres','Türler, eserler ve yazarlar', /roman|hikâye|hikaye|fabl|anı|ani-turu|biyograf|gezi|günlük|gunluk|deneme|tragedya|şemsettin|cervantes|eylül|prens|shakespeare|karabibik|göktürk|silistre|hugo|feride/]
        ],
        Psikoloji:[
            ['memory','Bellek, dikkat ve biliş', /bellek|mandela|zeigarnik|aralıklı|stroop|geri getirme|geri-getirme|gruplama|ket vurma|girisim|dikkat|körlük|korlugu|üstbiliş|ustbilis|bilişsel yük|bilissel-yuk|yanlı|yanli|kestirme|çapa|capalama|dunning/],
            ['learning','Öğrenme ve güdülenme', /koşul|kosul|pekiştirme|pekistirme|skinner|habituasyon|sönme|sonme|gözlemsel|gozlemsel|yeterlik|güdü|gudu|maslow|fizyolojik|piaget|psikanaliz|melatonin/],
            ['research','Psikolojik araştırma ve ölçme', /korelasyon|rastgele atama|rastgele-atama|kontrol grubu|kontrol-grubu|güvenirlik|guvenirlik|geçerlik|gecerlik|işlemsel|operasyonel|onam|bağımsız değişken|bagimsiz-degisken|milgram/]
        ],
        Astronomi:[
            ['solar','Güneş Sistemi ve yörüngeler', /ay|tutulma|gelgit|kilidi|kuyruk|asteroit|kuiper|oort|ceres|ganymede|titan|europa|io|ekliptik|kepler|uranüs|uranu|venüs|venu|jüpiter|jupiter|olympus|8|buz|düşüş|dusus/],
            ['stars','Yıldızlar ve evren', /delik|sarmal|demir|kozmolojik|tayf|spektrum|yıldız rengi|yildiz-renk|füzyon|fuzyon|beyaz cüce|beyaz-cuce|nötron|notron|pulsar|süpernova|supernova|bulutsu|çift yıldız|cift-yildiz|mikrodalga|foton/],
            ['observations','Uzaklıklar ve gökbilim gözlemleri', /astronomik|ışık yılı|isik-yili|paralaks|ötegezegen|otegezegen|teleskop|optik|santimetre/]
        ],
        Biyoloji:[
            ['cells','Hücre ve yaşamsal süreçler', /ribozom|lizozom|golgi|retikulum|hücre|hucre|osmoz|taşıma|tasima|enzim|protein|denatür|denatur|homeost|mitokond|watt|deridir|206|bakır/],
            ['genetics','Kalıtım ve hücre bölünmesi', /dna|genetik|mitoz|mayoz|krossing|alel|kodon|transkripsiyon|haplodiplo|bağımsız|bezelye|1953|darwin/],
            ['living','Canlılar, bitkiler ve ekosistem', /mutual|ayrıştır|ayristir|besin|üretici|uretic|ekosistem|enerji akışı|enerji-akisi|biyoçeşit|biyocesit|virüs|virus|bakteri|mantar|liken|ksilem|floem|stoma|oksin|tozlaş|tozlas|kurbağa|kurbaga|eklem bacak|eklembacak|knidosit|evrensel|karbondioksit/]
        ],
        Sanat:[
            ['materials','Teknikler, malzemeler ve yüzey', /fresk|mozaik|vitray|suluboya|tempera|lazur|impasto|kolaj|asamblaj|rölyef|rolyef|kazıma|kazima|oyma|baskı|baski|litografi|serigrafi|kaligrafi|ebru/],
            ['visual','Kompozisyon, ışık ve renk', /negatif alan|negatif-alan|perspektif|chiaroscuro|sfumato|pointilizm|renk|doygunluk|natürmort|peyzaj|otoportre|kontrapposto/],
            ['history','Sanat akımları ve eserler', /mona lisa|kaşlar|ölümünden|davut|munch|milano|kübizm|empresyonizm|italya|sürrealizm|enstalasyon/]
        ],
        Felsefe:[
            ['argument','Mantık ve akıl yürütme', /mantık|mantik|tümdengelim|tumdengelim|tümevarım|tumevarim|argüman|arguman|ad-hominem|kişiye saldırı|saman|ikilem|döngü|dairesel|kanıt|kanit|ockham/],
            ['knowledge','Bilgi, varlık ve felsefî düşünce', /epistemoloji|ontoloji|empirizm|rasyonalizm|şüphe|suphe|pragmatizm|determinizm|özgür irade|ozgur-irade|dualizm|monizm|fenomenoloji|varoluş|varolus|düşünce deneyi|dusunce-deneyi|descartes|mağara|thales|platon|iskender|ebelik|eleştiricilik|nietzsche/],
            ['ethics','Etik ve değerler', /etik|estetik|faydacılık|faydacilik|ödev|odev|erdem|kategorik/]
        ],
        Fizik:[
            ['mechanics','Hareket, kuvvet ve enerji', /newton|eylemsiz|vektör|vektor|mekanik|kinetik|potansiyel|hooke|enerji|momentum|tork|basınç|basinc|pascal|arşimet|kaldirma|bernoulli|ısı|isi|ısıl|isil|hâl|kelvin/],
            ['waves','Dalgalar, ses ve ışık', /ışık|isik|ses|suda|boşlukta|doppler|dalga|girişim|girisim|kırınım|kirinim|polarizasyon|yansıma|yansima|kırılma|kirilma|mercek/],
            ['electric','Elektrik ve modern fizik', /amper|ohm|devre|manyetik|indüksiyon|induksiyon|kondansatör|kondansator|transformatör|transformator|fotoelektrik|yarı ömür|yari-omur|dolanıklık|einstein/]
        ],
        Kimya:[
            ['atoms','Atomlar, periyodik tablo ve bağlar', /atom|izotop|iyon|orbital|periyot|grup|bağ|bag|mendeleyev|hidrojen|sodyum|oksijen|au|karbondan/],
            ['reactions','Tepkimeler, enerji ve denge', /mol|kütle|kutle|tepkime|denkleş|denkles|ekzotermik|endotermik|denge|chatelier|redoks|yükseltgen|elektrol|galvanik/],
            ['materials','Çözeltiler, karışımlar ve organik kimya', /yoğun|7|süblim|cozelti|çözelti|damıtma|damitma|kromatografi|süzme|suzme|alaşım|alasim|polimer|hidrokarbon|alkol|izomer|tampon|gaz/]
        ],
        Matematik:[
            ['numbers','Sayılar, işlemler ve cebir', /hintli|irrasyonel|fibonacci|sıfırıncı|rasyonel|modüler|moduler|mutlak|çarpma|carpma|kesir|yüzde|yuzde|orantı|oranti|kuvvet|üs-|logaritma|kümelerin|kume-|fonksiyon|birebir|diskriminant|asal|sanal|faktöriyel|faktoriyel/],
            ['geometry','Geometri ve değişim', /pisagor|çapına|180|eğim|egim|koordinat|uzaklık|uzaklik|üçgen|ucgen|şekil|sekil|benzerlik|daire|radyan|türev|turev|integral|limit|graf/],
            ['probability','Olasılık ve istatistik', /tümleyen|tumleyen|olay|olasılık|olasilik|ortalama|medyan|mod|varyans|permütasyon|permutasyon|kombinasyon/]
        ],
        Tıp:[
            ['circulation','Solunum, kan ve dolaşım', /alveol|diyafram|hemoglobin|alyuvar|akyuvar|kalp|kulakçık|sinoatriyal|atardamar|dolaşım|dolasim|kılcal|kilcal|trombosit|lenf|dalak/],
            ['organs','Organlar, sindirim ve iç denge', /nefron|glomer|safra|bağırsak|villus|peristaltizm|pepsin|tiroid|adh|hipotalamus|pankreas|fleming|jenner|plasebo/],
            ['nerves','Sinir, duyu ve hareket', /masseter|femur|milyar|beyincik|refleks|miyelin|sinaps|retina|çubuk|cubuk|koni|koklea|vestibüler|vestibuler|kemik|kıkırdak|kikirdak|tendon|ligament|kasıl|kayan/]
        ],
        Müzik:[
            ['sound','Ritim, melodi ve ses yapısı', /tempo|ritim|ölçü|olcu|melodi|armoni|tını|tini|oktav|yarım ses|yarim-ses|majör|major|pentatonik|kromatik|monofoni|polifoni|homofoni|kanon|füg|fug/],
            ['expression','Nota, ifade ve icra', /senkop|staccato|legato|crescendo|diminuendo|fermata|sus|anahtar|transpozisyon|tremolo|forte|makam|usul/],
            ['instruments','Çalgılar ve müzik tarihi', /işitme|çelik|mozart|vivaldi|yaylı|bağlama|klavsen|klarnet/]
        ],
        Mimari:[
            ['structure','Çizim ve taşıyıcı yapılar', /plan|cephe|kesit|ölçek|olcek|konsol|taşıyıcı|tasiyici|kubbe|tonoz|pandantif|kilit taşı|kilit-tasi|lento|genleş/],
            ['spaces','Mekânlar ve tarihî mimari', /oculus|atrium|avlu|eyvan|revak|pilaster|sütun|sutun|sivri|selimiye|537|pisa|savunma|süslü|bauhaus|brütalizm|brutalizm|yerel/],
            ['sustainability','Erişilebilir ve sürdürülebilir tasarım', /rampa|havalandırma|havalandirma|güneş|gunes|yeşil çatı|yesil-cati|pasif|işlev|islev|modüler|moduler/]
        ],
        Teknoloji:[
            ['software','Programlama ve bilgisayar', /lovelace|işlemci|algoritma|akış|akis|değişken|degisken|döngü|dongu|koşul|kosul|ikili|mantık|mantik|ram|rom|ssd|işletim|isletim|derleyici|hata|api|öğrenmesi|bayt|açık kaynak|acik-kaynak|sürüm|surum|veritabani/],
            ['networks','Ağlar ve bağlantılar', /1969|1989|paket|dns|ip-adresi|router|lan|gecikme|bant|wifi|fiber|usb|bluetooth|gps/],
            ['data','Dijital medya ve güvenlik', /şifre|sifre|qr|piksel|vektör|vektor|rgb|sıkıştır|sikistir|yedek|oltalama|mfa|hash|baskı|baski/]
        ]
    };
    const englishTitles = {
        1:['Selamlaşma ve kibar ifadeler','Özne zamirleri'],
        2:['To be: olumlu, olumsuz ve soru','İyelik sıfatları'],
        3:['Artikeller ve çoğula giriş','Çoğullar ve miktar'],
        4:['Present simple: fiil ve soru','Olumsuzluk ve sıklık'],
        5:['Şimdiki zaman biçimleri','Şimdiki zaman kullanımı'],
        6:['Geçmiş zaman fiilleri','Geçmiş zaman: soru ve olumsuz'],
        7:['Gelecek: teklif, söz ve soru','Gelecek planları ve zaman'],
        8:['Beceri ve tavsiye','Zorunluluk, izin ve ihtimal'],
        9:['Yer edatları','Konum ve zaman edatları'],
        10:['Karşılaştırma biçimleri','Üstünlük ve eşitlik'],
        11:['Günlük yaşam kelimeleri','Yolculuk ve yön tarifleri'],
        12:['Present perfect ve koşula giriş','Koşullar ve cümle bağlantıları']
    };

    function score(rule, fact) {
        const matches = value => rule.test(normalize(value));
        return (matches(fact.key) ? 6 : 0) + (matches(fact.topic) ? 4 : 0)
            + (matches(fact.visual?.title) ? 2 : 0) + (matches(fact.text) ? 1 : 0);
    }
    function poolsFor(facts) {
        const pools = [];
        for (let start = 0; start < facts.length; start += 5) pools.push(facts.slice(start, start + 5));
        if (pools.length > 1 && pools.at(-1).length < 5) pools.at(-2).push(...pools.pop());
        return pools;
    }
    function makeUnit(course, group) {
        const unit = {id:courseCodes[course] + '-' + group.id, title:group.title,
            level:group.level || '', number:group.number || null, lessons:[]};
        poolsFor(group.facts).forEach((facts, index) => {
            const topics = [...new Set(facts.map(f => f.topic))];
            // Eski kartlarda topic bazen yalnızca cevap ("5", "yoğun" vb.) idi.
            // Ders başlığında bu cevapları kullanmak yerine gerçek konu kümesini göster.
            const authoredTopics = [...new Set(facts.filter(f => !f.key.startsWith('legacy-')).map(f => f.topic))];
            const title = group.lessonTitles?.[index]
                || (authoredTopics.length ? authoredTopics.slice(0,2).join(' ve ') : group.title + ' · Temel bilgiler');
            const levels = [...new Set(facts.map(f => f.level).filter(Boolean))].sort();
            const id = course === 'İngilizce' ? unit.id + '-l' + (index + 1)
                : unit.id + '-' + keyOf(facts[0]);
            const lesson = {id,course,unitId:unit.id,unitTitle:unit.title,title,topics,
                level:levels.join(' / '),levels,factKeys:facts.map(keyOf),facts:[...facts],
                index:index + 1};
            unit.lessons.push(lesson); byId.set(id,lesson);
        });
        unit.levels = [...new Set(unit.lessons.flatMap(lesson => lesson.levels))];
        unit.level = unit.levels.join(' / ');
        return unit;
    }
    function build(course) {
        const allFacts = bank.facts.filter(f => f.course === course && bank.valid(f));
        // Yeni üniteler sona eklenir. Eski derslerin soru kümeleri ve kimlikleri
        // yeniden bölünmez; kayıtlı ilerleme ve devam eden oturumlar korunur.
        const facts = allFacts.filter(f => !f.expansionUnit);
        const appendUnits = units => {
            const additions=new Map();
            allFacts.filter(f=>f.expansionUnit).forEach(f=>{
                const info=f.expansionUnit;
                if(!info || !/^[a-z0-9-]+$/.test(info.id) || !info.title)return;
                if(!additions.has(info.id))additions.set(info.id,{id:info.id,title:info.title,facts:[]});
                additions.get(info.id).facts.push(f);
            });
            for(const group of additions.values()) {
                if(group.facts.length<5)continue;
                group.number=units.length+1;
                group.lessonTitles=poolsFor(group.facts).map(pool=>pool[0]?.lessonTitle);
                units.push(makeUnit(course,group));
            }
            return units;
        };
        if (course === 'İngilizce') {
            const groups = new Map();
            facts.forEach(f => {
                const number = Number(f.unit) || 1;
                if (!groups.has(number)) groups.set(number,{id:'u' + number,number,
                    title:f.unitTitle || 'İngilizce',level:f.level || '',
                    lessonTitles:englishTitles[number],facts:[]});
                groups.get(number).facts.push(f);
            });
            return appendUnits([...groups.values()].sort((a,b) => a.number - b.number).map(g => makeUnit(course,g)));
        }
        const rules = unitRules[course] || [['fundamentals',course + ' konuları',/.*/]];
        const groups = rules.map(([id,title]) => ({id,title,facts:[]}));
        facts.forEach(f => {
            let best = 0, bestScore = -1;
            rules.forEach((rule,index) => {
                const weight = score(rule[2],f);
                if (weight > bestScore) { best = index; bestScore = weight; }
            });
            groups[best].facts.push(f);
        });
        // Beşten az soruluk bir ünite test açamaz; komşu başlığı koruyarak birleştir.
        for (let i = groups.length - 1; i >= 0; i--) {
            if (!groups[i].facts.length) { groups.splice(i,1); continue; }
            if (groups[i].facts.length >= 5 || groups.length === 1) continue;
            const target = i > 0 ? i - 1 : 1;
            groups[target].facts.push(...groups[i].facts);
            groups[target].title += ' · ' + groups[i].title;
            groups.splice(i,1);
        }
        return appendUnits(groups.map(g => makeUnit(course,g)));
    }
    courses.forEach(course => byCourse.set(course,build(course)));
    const unitsFor = course => byCourse.get(course) || [];
    const getLesson = id => byId.get(String(id)) || null;
    const lessonsFor = course => unitsFor(course).flatMap(unit => unit.lessons);
    const completed = (lesson,progress) => {
        const record = progress?.lessons?.[lesson.id];
        return !!record && record.completed === true && record.total === 5 && record.done === 5;
    };
    function state(lesson,progress) {
        if (!lesson || !byId.has(lesson.id)) return 'locked';
        if (completed(lesson,progress)) return 'completed';
        const lessons = lessonsFor(lesson.course), index = lessons.findIndex(l => l.id === lesson.id);
        return index >= 0 && lessons.slice(0,index).every(l => completed(l,progress)) ? 'next' : 'locked';
    }
    function nextLesson(lesson,progress) {
        if (!lesson) return null;
        const lessons = lessonsFor(lesson.course), index = lessons.findIndex(l => l.id === lesson.id);
        return lessons.slice(index + 1).find(l => state(l,progress) === 'next') || null;
    }
    function complete(progress,lesson,round) {
        if (!progress || !lesson || !byId.has(lesson.id) || round?.ended !== true
            || round.total !== 5 || round.done !== 5 || round.lessonId !== lesson.id
            || typeof round.clientId !== 'string' || !round.clientId) return false;
        if (state(lesson,progress) === 'locked') return false;
        if (!progress.lessons || typeof progress.lessons !== 'object' || Array.isArray(progress.lessons)) progress.lessons = {};
        const previous = progress.lessons[lesson.id];
        if ((Array.isArray(previous?.receipts) && previous.receipts.includes(round.clientId)) || previous?.clientId === round.clientId) return false;
        const first = Math.max(0,Math.min(5,Number(round.first) || 0));
        const pts = Math.max(0,Number(round.pts) || 0);
        progress.lessons[lesson.id] = {
            completed:true,total:5,done:5,course:lesson.course,unitId:lesson.unitId,
            completedAt:previous?.completedAt || new Date().toISOString(),
            lastCompletedAt:new Date().toISOString(), clientId:round.clientId,
            first,bestFirst:Math.max(Number(previous?.bestFirst) || 0,first),
            pts,bestPts:Math.max(Number(previous?.bestPts) || 0,pts),
            rounds:(Number(previous?.rounds) || 0) + 1,
            receipts:[...(Array.isArray(previous?.receipts) ? previous.receipts : []),round.clientId].slice(-256)
        };
        return true;
    }

    const svg = {
        completed:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>',
        next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/></svg>',
        locked:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
        chevron:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>'
    };
    function element(tag,className,text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    // Bir oturum yalnız onu başlatan ders/ünite/konu/düzey seçiminde görünür.
    // Boş seçim (Tümü), belirli bir seçime denk sayılmaz; oturum silinmez.
    function canonicalSelection(lesson,selection) {
        if (!lesson || !selection || selection.course !== lesson.course) return null;
        const unit = unitsFor(lesson.course).find(item => item.id === lesson.unitId);
        const selectedUnit = String(selection.unit || '');
        if (selectedUnit && selectedUnit !== unit?.id
            && (!unit?.number || selectedUnit !== String(unit.number))) return null;
        const topic = String(selection.topic || '');
        if (topic && !lesson.topics.includes(topic)) return null;
        const level = String(selection.level || '');
        if (level && (lesson.levels.length !== 1 || lesson.levels[0] !== level)) return null;
        return {course:lesson.course,unit:selectedUnit ? unit.id : '',topic,level};
    }
    function selectionMatchesDraft(selection,draft) {
        if (!draft || draft.practice) return false;
        const lesson = getLesson(draft.lessonId);
        const selected = canonicalSelection(lesson,selection);
        const saved = canonicalSelection(lesson,draft.selection);
        return !!selected && !!saved
            && ['course','unit','topic','level'].every(key => selected[key] === saved[key]);
    }

    function render(container,{course=null,unit='',topic='',level='',progress={},onOpen=()=>{},draft=null,onResume=()=>{}}={}) {
        if (!container) return;
        container.replaceChildren();
        container.classList.add('lp-path');
        const selectedUnit = String(unit || '');
        const selection = {course,unit:selectedUnit,topic,level};
        const matchesLesson = lesson => {
            const lessonUnit = unitsFor(lesson.course).find(item => item.id === lesson.unitId);
            return (!selectedUnit || selectedUnit === lesson.unitId
                    || (lessonUnit?.number && selectedUnit === String(lessonUnit.number)))
                && (!topic || lesson.topics.includes(topic))
                && (!level || (lesson.levels.length === 1 && lesson.levels[0] === level));
        };

        // Tüm dersler görünümü mevcut derslerden oluşur. Başka konuya ait
        // yarım oturum bu genel görünümde seçili bir konunun yerine geçmez.
        if (course === null || course === '') {
            const visibleCourses = courses.filter(name => lessonsFor(name).some(matchesLesson));
            visibleCourses.forEach(name => {
                const group = element('section','lp-course-group');
                group.dataset.course = name;
                render(group,{course:name,unit,topic,level,progress,onOpen,onResume,draft:null});
                container.append(group);
            });
            if (!visibleCourses.length) container.append(element('p','lp-empty',
                'Bu seçime uygun test bulunamadı. Ders veya konu seçimini değiştirebilirsin.'));
            return;
        }
        if (!byCourse.has(course)) {
            container.append(element('p','lp-empty','Seçilen derse ait kullanılabilir test bulunamadı. Ders seçimini değiştirebilirsin.'));
            return;
        }

        const all = lessonsFor(course);
        const visibleLessons = all.filter(matchesLesson);
        const draftLesson = getLesson(draft?.lessonId);
        const sameSelectionDraft = selectionMatchesDraft(selection,draft)
            && visibleLessons.some(lesson => lesson.id === draftLesson?.id);
        const current = sameSelectionDraft ? draftLesson
            : visibleLessons.find(lesson => state(lesson,progress) === 'next')
                || visibleLessons.find(lesson => state(lesson,progress) !== 'locked')
                || visibleLessons[0];
        const done = visibleLessons.filter(lesson => completed(lesson,progress)).length;
        const percent = visibleLessons.length ? Math.round(done / visibleLessons.length * 100) : 0;
        const selected = selectedUnit && unitsFor(course).find(item => item.id === selectedUnit
            || (item.number && String(item.number) === selectedUnit));
        const context = [...new Set([selected?.title || current?.unitTitle,topic,
            level || selected?.level || current?.level].filter(Boolean))];

        const hero = element('header','lp-hero');
        const title = element('h2');
        title.append(element('span','lp-course-title',course),document.createTextNode(' '),
            element('span','lp-journey-title','Yolculuğu'));
        hero.append(title,element('p','lp-description',visibleLessons.length ? context.join(' · ')
            : 'Bu seçime uygun kullanılabilir test bulunmuyor.'));
        container.append(hero);
        const summary = element('section','lp-summary');
        const summaryCopy = element('div','lp-summary-copy');
        summaryCopy.append(element('strong','',done + ' / ' + visibleLessons.length),
            element('span','','ders tamamlandı'));
        const bar = element('div','lp-progressbar');
        bar.setAttribute('role','progressbar');
        bar.setAttribute('aria-label',[course,selected?.title,topic,level].filter(Boolean).join(' · ') + ' ders ilerlemesi');
        bar.setAttribute('aria-valuemin','0');
        bar.setAttribute('aria-valuemax',String(visibleLessons.length));
        bar.setAttribute('aria-valuenow',String(done));
        const fill = element('span'); fill.style.width = percent + '%'; bar.append(fill);
        summary.append(summaryCopy,bar); container.append(summary);

        function unitContext(lesson) {
            const units = unitsFor(lesson.course);
            const info = units.find(item => item.id === lesson.unitId);
            return 'Ünite ' + (info?.number || units.findIndex(item => item.id === lesson.unitId) + 1)
                + ' · ' + lesson.unitTitle;
        }
        function requirement(lesson) {
            const previous = all[all.findIndex(item => item.id === lesson.id) - 1];
            return previous ? 'Ön koşul: ' + previous.title : 'Önce önceki dersleri tamamla.';
        }
        function lessonMeta(lesson) {
            return 'Ders ' + lesson.index + ' · 5 soru' + (lesson.level ? ' · ' + lesson.level : '');
        }
        function openAction(lesson,isDraft) {
            return () => {
                if (state(lesson,progress) === 'locked') return;
                if (isDraft) onResume(lesson.id,draft.clientId);
                else onOpen(lesson);
            };
        }
        function lessonCopy(lesson,isPrimary=false) {
            const copy = element('div','lp-test-copy');
            copy.append(element('p','lp-test-unit',unitContext(lesson)),
                element('p','lp-test-meta',lessonMeta(lesson)),
                element(isPrimary ? 'h3' : 'strong','lp-test-title',lesson.title));
            // Konular tam metin halinde korunur; etiket veya kırpılmış özet değildir.
            const topics = element('p','lp-test-description',lesson.topics.join(' · '));
            if (topics.textContent) copy.append(topics);
            return copy;
        }

        if (current) {
            const status = state(current,progress);
            const activeSection = element('section','lp-current-section');
            activeSection.setAttribute('aria-label',sameSelectionDraft ? 'Kaldığın yer' : 'Sıradaki test');
            const heading = element('div','lp-current-heading');
            heading.append(element('h3','lp-section-title',sameSelectionDraft ? 'Kaldığın yer'
                : status === 'completed' ? 'Bilgini tazele' : 'Sıradaki test'));
            const owl = element('img','lp-current-owl');
            owl.src = 'mascot-owl.png'; owl.alt = ''; owl.width = 1117; owl.height = 1368;
            owl.setAttribute('aria-hidden','true');
            heading.append(owl); activeSection.append(heading);
            const card = element('article','lp-test-card lp-test-' + status
                + (sameSelectionDraft ? ' lp-test-draft' : ''));
            card.dataset.lessonId = current.id; card.dataset.course = current.course;
            card.dataset.unitId = current.unitId; card.setAttribute('aria-current','step');
            card.append(lessonCopy(current,true));
            if (sameSelectionDraft) {
                const step = Math.max(1,Math.min(5,(Number(draft.done) || 0) + 1));
                card.append(element('p','lp-test-session',draft.completionPending
                    ? 'Test tamamlandı · Sonuç bekliyor · 5/5'
                    : (draft.paused ? 'Mürekkep bekleniyor · ' : 'Soru ') + step + '/5'));
            }
            if (status === 'locked') card.append(element('p','lp-test-requirement',requirement(current)));
            else {
                const actionText = sameSelectionDraft ? 'Teste devam et'
                    : status === 'completed' ? 'Testi tekrar çöz' : 'Teste başla';
                const action = element('button','lp-test-action',actionText); action.type = 'button';
                action.dataset.lessonOpen = current.id;
                action.setAttribute('aria-label',actionText + ' · ' + current.title);
                action.insertAdjacentHTML('beforeend',svg.chevron);
                action.addEventListener('click',openAction(current,sameSelectionDraft));
                card.append(action);
            }
            activeSection.append(card); container.append(activeSection);
        }

        const remaining = visibleLessons.filter(lesson => lesson.id !== current?.id);
        const lists = [
            {title:'Sıradaki testler',lessons:remaining.filter(lesson => !completed(lesson,progress))},
            {title:'Tamamlanan testler',lessons:remaining.filter(lesson => completed(lesson,progress))}
        ];
        lists.forEach(group => {
            if (!group.lessons.length) return;
            const listSection = element('section','lp-list-section');
            listSection.append(element('h3','lp-section-title',group.title));
            const list = element('ol','lp-test-list');
            group.lessons.forEach(lesson => {
                const status = state(lesson,progress);
                const row = element('li','lp-test-row lp-test-' + status);
                row.dataset.lessonId = lesson.id; row.dataset.course = lesson.course;
                row.dataset.unitId = lesson.unitId;
                const icon = element('span','lp-test-icon'); icon.innerHTML = svg[status];
                icon.setAttribute('aria-hidden','true');
                const copy = lessonCopy(lesson);
                const stateLabel = status === 'completed' ? 'Tamamlandı' : status === 'locked' ? 'Kilitli' : 'Sıradaki';
                copy.append(element('span','lp-test-status',stateLabel));
                if (status === 'locked') copy.append(element('p','lp-test-requirement',requirement(lesson)));
                row.append(icon,copy);
                if (status !== 'locked') {
                    const actionText = status === 'completed' ? 'Yeniden çöz' : 'Başla';
                    const action = element('button','lp-test-row-action',actionText);
                    action.type = 'button'; action.dataset.lessonOpen = lesson.id;
                    action.setAttribute('aria-label',actionText + ' · ' + lesson.title);
                    action.insertAdjacentHTML('beforeend',svg.chevron);
                    action.addEventListener('click',openAction(lesson,false)); row.append(action);
                }
                list.append(row);
            });
            listSection.append(list); container.append(listSection);
        });
        if (!visibleLessons.length) container.append(element('p','lp-empty',
            'Bu seçime uygun test bulunamadı. Ders, ünite, konu veya düzey filtresini değiştirebilirsin.'));
        if (level && unitsFor(course).some(info => (!selectedUnit || selectedUnit === info.id
            || (info.number && selectedUnit === String(info.number)))
            && info.lessons.some(lesson => lesson.levels.length > 1 && lesson.levels.includes(level)))) {
            container.append(element('p','lp-next-hint','Birden fazla düzey içeren dersleri görmek için seviye filtresinde Tüm seviyeleri seç.'));
        }
        const available = all.find(lesson => state(lesson,progress) === 'next');
        if (available && !visibleLessons.some(lesson => lesson.id === available.id)) {
            container.append(element('p','lp-next-hint','Sıradaki ders: ' + available.title
                + '. Bu ders seçili filtrelerin dışında; kilit açmak için önce onu tamamla. Filtreleri değiştirerek görebilirsin.'));
        }
    }
    window.StudyLessons = {courses,unitsFor,getLesson,state,nextLesson,complete,render,selectionMatchesDraft};
})();
```

## dersreels/sw.js

```javascript
/* Lessogro — Service Worker (v45)
   Uygulama kabuğu: önce ağ, çevrimdışıysa önbellek (eski sürüm app.js/style.css'in takılı kalmasını önler).
   Müzik/görsel isteklerine DOKUNMAZ. */

const CACHE = 'lessogro-v45';
const SHELL = ['./', 'index.html', 'style.css', 'responsive.css', 'viewport.js', 'storage.js', 'fallback-scenes.js', 'fallback-visuals.js', 'media.css', 'media-catalog.js', 'media-sources.js', 'media-engine.js', 'photos.js', 'facts.js', 'config.js', 'leaderboard-reader.js', 'supabase.js', 'backend-league.js', 'extra-facts-science.js', 'extra-facts-social.js', 'extra-facts-humanities.js', 'content-engine.js', 'audio-dna.js', 'app.js', 'cloze.js', 'cloze.css', 'league.js', 'league.css', 'icons.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
SHELL.push('password-reset.js', 'password-reset.css');
SHELL.push('image-loader.js', 'preferences.js', 'preferences.css');
SHELL.push('extra-facts-english.js', 'mascot-owl.png');
SHELL.push('learning-path.js', 'learning-path.css');
SHELL.push('ink-engine.js', 'ink.css', 'inkwell-pair.png');
SHELL.push('practice-engine.js', 'test-layout.css');
SHELL.push('course-search.js', 'course-search.css');
SHELL.push('path-screen.css');
SHELL.push('studio-service.js');
SHELL.push('test-scores.js');
SHELL.push('mobile-ui-v42.css', 'learning-screen-v42.css');
SHELL.push('quiz-screen-v43.css', 'maskable-192.png', 'maskable-512.png', 'favicon-16.png', 'favicon-32.png', 'favicon.ico');
SHELL.push('boot-screen.js', 'boot-screen.css', 'account-sync.js', 'account-sync.css', 'account-history.js');
SHELL.push('extra-facts-v45.js', 'answer-metadata-v45.js', 'answer-policy.js');

self.addEventListener('install', event => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE).then(cache =>
            Promise.allSettled(SHELL.map(f => cache.add(new Request(f, { cache: 'reload' }))))
        ).catch(() => { })
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('lessogro-') && k !== CACHE).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
            .catch(() => { })
    );
});

self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;

    let url;
    try { url = new URL(req.url); } catch (e) { return; }

    if (url.origin !== self.location.origin) return;
    if(req.mode==='navigate') {
        // Navigasyon ağı sonsuza dek beklerse HTML bile boyanamaz. Kısa
        // zaman aşımından sonra mevcut aynı uygulama kabuğunu aç.
        event.respondWith((async()=>{
            const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4500);
            try {
                const response=await fetch(req,{signal:controller.signal});
                if(!response.ok)throw new Error('NAVIGATION_FAILED');
                const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put('index.html',copy)).catch(()=>{}));
                return response;
            } catch {
                const cached=await caches.match('index.html');if(cached)return cached;
                return new Response('<!doctype html><html lang="tr"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#090c0e"><title>Lessogro</title><style>html,body{background:#090c0e;color:#f5f3ec;margin:0;font:16px/1.6 system-ui}body{min-height:100dvh;display:grid;place-items:center}main{padding:32px;text-align:center;max-width:420px}button{padding:14px 22px;border:1px solid #9f844a;border-radius:14px;background:#17271e;color:#f6d36c;font:inherit}</style><main><h1>Lessogro</h1><p>Açılış dosyaları henüz bu cihazda yok. Bağlantını kontrol edip yeniden dene.</p><button onclick="location.reload()">Yeniden dene</button></main></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
            } finally {clearTimeout(timer);}
        })());
        return;
    }
    const shellImage = /\/(?:mascot-owl|inkwell-pair|apple-touch-icon|icon-192|icon-512|maskable-192|maskable-512|favicon-16|favicon-32)\.png$/i.test(url.pathname);
    if (/\.(mp3|ogg|m4a|wav|mp4|webm|png|jpe?g|webp|gif|svg)$/i.test(url.pathname) && !shellImage) return;

    event.respondWith(
        fetch(req).then(res => {
            if (res && res.status === 200 && res.type === 'basic') {
                const copy = res.clone();
                caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
            }
            return res;
        }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined)))
    );
});
```

## CEVAP-ICERIK-GOCU.sql

```sql
-- Lessogro v45: yazılmış cevapların aynı güvenli kuralla doğrulanması ve ek içerik.
-- Önce v41 TEST-PUAN-GOCU.sql ve v44 HESAP-ESITLEME.sql kurulu olmalıdır.
-- Bu geçiş UID, geçmiş, lig, test-best, bakiye, mürekkep veya seri verilerini yeniden puanlamaz.
-- Eski/kuyruktaki v44 turlar kendi makbuz ve değerlendirme modelini korur.
begin;

do $$ begin
  perform pg_advisory_xact_lock(hashtextextended('lessogro:answers:v45',0));
  if to_regclass('lessogro_private.account_state') is null
    or to_regclass('lessogro_private.account_questions') is null
    or to_regclass('lessogro_private.account_lessons') is null
    or to_regclass('lessogro_private.account_migrations') is null
    or to_regprocedure('public.lessogro_account_operation(text,text,jsonb)') is null then
    raise exception 'V44_ACCOUNT_SCHEMA_REQUIRED';
  end if;
  if not exists(select 1 from lessogro_private.account_migrations where version='v44') then
    raise exception 'V44_ACCOUNT_SCHEMA_REQUIRED';end if;
  if obj_description('lessogro_private.account_state'::regclass,'pg_class')
    is distinct from 'Lessogro v44 authoritative account state' then
    raise exception 'ACCOUNT_SCHEMA_REVIEW_REQUIRED';
  end if;
  if current_setting('server_encoding')<>'UTF8' or current_setting('server_version_num')::integer<130000 then
    raise exception 'ANSWER_UTF8_NORMALIZATION_REQUIRED';
  end if;
end $$;

-- ICU yerelleri JS toLocaleLowerCase('en'/'tr') ile aynı harf kurallarını kullanır.
-- Özellikle İngilizce I/i ve Türkçe I/ı, İ/i ayrımı korunur.
create collation if not exists lessogro_private.answer_en_v45(provider=icu,locale='en',deterministic=true);
create collation if not exists lessogro_private.answer_tr_v45(provider=icu,locale='tr',deterministic=true);
alter collation lessogro_private.answer_en_v45 owner to postgres;
alter collation lessogro_private.answer_tr_v45 owner to postgres;

alter table lessogro_private.account_questions
  add column if not exists accepted_answers jsonb not null default '[]'::jsonb,
  add column if not exists answer_language text not null default 'tr',
  add column if not exists answer_policy jsonb not null default '{}'::jsonb;
do $$ begin
  if not exists(select 1 from pg_constraint where conrelid='lessogro_private.account_questions'::regclass
    and conname='account_questions_answer_shape_v45') then
    alter table lessogro_private.account_questions add constraint account_questions_answer_shape_v45 check(
      jsonb_typeof(accepted_answers)='array' and jsonb_array_length(accepted_answers)<=32
      and answer_language in ('en','tr') and jsonb_typeof(answer_policy)='object');
  end if;
end $$;
alter table lessogro_private.account_questions owner to postgres;
revoke all on lessogro_private.account_questions from public,anon,authenticated;

-- V45_GENERATED_CONTENT_BEGIN
-- Deterministic client model export. Existing IDs/order are preserved; every upsert is repeatable.
insert into public.lessogro_test_catalog(test_id,kind,max_points,total) values
('lesson:tarih-sources-legacy-10010','lesson',100,5),
('lesson:tarih-sources-social-kronoloji','lesson',100,5),
('lesson:tarih-sources-social-tarih-kaynak-elestirisi','lesson',100,5),
('lesson:tarih-sources-social-fenike-alfabesi','lesson',100,5),
('lesson:tarih-ottoman-legacy-10000','lesson',100,5),
('lesson:tarih-ottoman-social-tahrir-defteri','lesson',100,5),
('lesson:tarih-ottoman-social-vakif','lesson',100,5),
('lesson:tarih-modern-legacy-10030','lesson',100,5),
('lesson:tarih-modern-social-tbmm-acilisi','lesson',100,5),
('lesson:tarih-modern-social-harf-devrimi','lesson',100,5),
('lesson:cografya-maps-legacy-10001','lesson',100,5),
('lesson:cografya-maps-social-harita-lejanti','lesson',100,5),
('lesson:cografya-maps-social-levha-tektonigi','lesson',100,5),
('lesson:cografya-maps-social-dolin','lesson',100,5),
('lesson:cografya-water-legacy-10011','lesson',100,5),
('lesson:cografya-water-legacy-10078','lesson',100,5),
('lesson:cografya-water-social-akifer','lesson',100,5),
('lesson:cografya-climate-legacy-10045','lesson',100,5),
('lesson:cografya-climate-social-fon','lesson',100,5),
('lesson:cografya-climate-social-mangrov','lesson',100,5),
('lesson:vatandaslik-state-legacy-10002','lesson',100,5),
('lesson:vatandaslik-state-social-yasama','lesson',100,5),
('lesson:vatandaslik-state-social-masumiyet','lesson',100,5),
('lesson:vatandaslik-participation-legacy-10062','lesson',100,5),
('lesson:vatandaslik-participation-social-dogrudan-demokrasi','lesson',100,5),
('lesson:vatandaslik-rights-social-insan-haklari-evrensel','lesson',100,5),
('lesson:vatandaslik-rights-social-hosgoru','lesson',100,5),
('lesson:vatandaslik-rights-social-kamu-yarari','lesson',100,5),
('lesson:muzecilik-collections-legacy-10039','lesson',100,5),
('lesson:muzecilik-collections-humanities-koleksiyon-deposu','lesson',100,5),
('lesson:muzecilik-collections-humanities-metadata','lesson',100,5),
('lesson:muzecilik-display-humanities-kurator','lesson',100,5),
('lesson:muzecilik-heritage-legacy-10003','lesson',100,5),
('lesson:muzecilik-heritage-humanities-arkeolojik-baglam','lesson',100,5),
('lesson:muzecilik-v45-museum-care-v45-museum-accessioning','lesson',100,5),
('lesson:muzecilik-v45-museum-care-v45-museum-padded-cart','lesson',100,5),
('lesson:edebiyat-poetry-legacy-10092','lesson',100,5),
('lesson:edebiyat-poetry-humanities-didaktik-siir','lesson',100,5),
('lesson:edebiyat-narrative-humanities-alegori','lesson',100,5),
('lesson:edebiyat-narrative-humanities-bilinc-akisi','lesson',100,5),
('lesson:edebiyat-genres-legacy-10004','lesson',100,5),
('lesson:edebiyat-genres-legacy-10057','lesson',100,5),
('lesson:edebiyat-genres-humanities-fabl','lesson',100,5),
('lesson:edebiyat-v45-literature-reading-v45-literature-enjambment','lesson',100,5),
('lesson:edebiyat-v45-literature-reading-v45-literature-tercet','lesson',100,5),
('lesson:psikoloji-memory-legacy-10018','lesson',100,5),
('lesson:psikoloji-memory-legacy-10102','lesson',100,5),
('lesson:psikoloji-memory-humanities-geri-getirme','lesson',100,5),
('lesson:psikoloji-memory-humanities-degisim-korlugu','lesson',100,5),
('lesson:psikoloji-learning-legacy-10005','lesson',100,5),
('lesson:psikoloji-learning-legacy-10101','lesson',100,5),
('lesson:psikoloji-research-legacy-10103','lesson',100,5),
('lesson:astronomi-solar-legacy-10015','lesson',100,5),
('lesson:astronomi-solar-legacy-10108','lesson',100,5),
('lesson:astronomi-solar-science-astronomi-gelgit','lesson',100,5),
('lesson:astronomi-solar-science-astronomi-ceres','lesson',100,5),
('lesson:astronomi-stars-legacy-10006','lesson',100,5),
('lesson:astronomi-stars-science-astronomi-yildiz-spektrum','lesson',100,5),
('lesson:astronomi-stars-science-astronomi-pulsar','lesson',100,5),
('lesson:astronomi-observations-legacy-10031','lesson',100,5),
('lesson:biyoloji-cells-legacy-10014','lesson',100,5),
('lesson:biyoloji-cells-science-biyoloji-ribozom','lesson',100,5),
('lesson:biyoloji-cells-science-biyoloji-fosfolipit-zar','lesson',100,5),
('lesson:biyoloji-genetics-legacy-10007','lesson',100,5),
('lesson:biyoloji-genetics-legacy-10114','lesson',100,5),
('lesson:biyoloji-living-legacy-10109','lesson',100,5),
('lesson:biyoloji-living-science-biyoloji-enerji-akisi','lesson',100,5),
('lesson:biyoloji-living-science-biyoloji-liken','lesson',100,5),
('lesson:sanat-materials-humanities-fresk','lesson',100,5),
('lesson:sanat-materials-humanities-lazur','lesson',100,5),
('lesson:sanat-materials-humanities-kuru-kazima','lesson',100,5),
('lesson:sanat-visual-humanities-negatif-alan','lesson',100,5),
('lesson:sanat-visual-humanities-pointilizm','lesson',100,5),
('lesson:sanat-history-legacy-10008','lesson',100,5),
('lesson:sanat-history-legacy-10116','lesson',100,5),
('lesson:sanat-v45-art-practices-v45-art-frottage','lesson',100,5),
('lesson:sanat-v45-art-practices-v45-art-kinetic','lesson',100,5),
('lesson:felsefe-argument-humanities-mantik','lesson',100,5),
('lesson:felsefe-argument-humanities-ad-hominem','lesson',100,5),
('lesson:felsefe-knowledge-legacy-10009','lesson',100,5),
('lesson:felsefe-knowledge-legacy-10122','lesson',100,5),
('lesson:felsefe-knowledge-humanities-empirizm','lesson',100,5),
('lesson:felsefe-knowledge-humanities-ozgur-irade','lesson',100,5),
('lesson:felsefe-ethics-humanities-etik','lesson',100,5),
('lesson:felsefe-v45-philosophy-arguments-v45-philosophy-premise','lesson',100,5),
('lesson:felsefe-v45-philosophy-arguments-v45-philosophy-modus-ponens','lesson',100,5),
('lesson:fizik-mechanics-legacy-10125','lesson',100,5),
('lesson:fizik-mechanics-science-fizik-kinetik-enerji','lesson',100,5),
('lesson:fizik-mechanics-science-fizik-acisal-momentum','lesson',100,5),
('lesson:fizik-mechanics-science-fizik-bernoulli','lesson',100,5),
('lesson:fizik-waves-legacy-10012','lesson',100,5),
('lesson:fizik-waves-science-fizik-dalga-hizi','lesson',100,5),
('lesson:fizik-electric-legacy-10041','lesson',100,5),
('lesson:fizik-electric-science-fizik-paralel-devre','lesson',100,5),
('lesson:kimya-atoms-legacy-10033','lesson',100,5),
('lesson:kimya-atoms-legacy-10135','lesson',100,5),
('lesson:kimya-atoms-science-kimya-orbital','lesson',100,5),
('lesson:kimya-reactions-science-kimya-kutle-numarasi','lesson',100,5),
('lesson:kimya-reactions-science-kimya-ekzotermik','lesson',100,5),
('lesson:kimya-materials-legacy-10013','lesson',100,5),
('lesson:kimya-materials-science-kimya-kromatografi','lesson',100,5),
('lesson:matematik-numbers-legacy-10016','lesson',100,5),
('lesson:matematik-numbers-science-matematik-rasyonel','lesson',100,5),
('lesson:matematik-numbers-science-matematik-yuzde','lesson',100,5),
('lesson:matematik-numbers-science-matematik-kume-kesisim','lesson',100,5),
('lesson:matematik-geometry-legacy-10137','lesson',100,5),
('lesson:matematik-geometry-science-matematik-ucgen-alani','lesson',100,5),
('lesson:matematik-probability-science-matematik-tumleyen-olasilik','lesson',100,5),
('lesson:tip-circulation-legacy-10144','lesson',100,5),
('lesson:tip-circulation-science-tip-alyuvar-cekirdek','lesson',100,5),
('lesson:tip-organs-legacy-10040','lesson',100,5),
('lesson:tip-organs-science-tip-glomerulus','lesson',100,5),
('lesson:tip-nerves-legacy-10019','lesson',100,5),
('lesson:tip-nerves-science-tip-miyelin','lesson',100,5),
('lesson:tip-nerves-science-tip-vestibuler','lesson',100,5),
('lesson:muzik-sound-humanities-tempo','lesson',100,5),
('lesson:muzik-sound-humanities-tini','lesson',100,5),
('lesson:muzik-sound-humanities-kromatik-dizi','lesson',100,5),
('lesson:muzik-expression-legacy-10152','lesson',100,5),
('lesson:muzik-expression-humanities-diminuendo','lesson',100,5),
('lesson:muzik-instruments-legacy-10020','lesson',100,5),
('lesson:muzik-v45-music-reading-v45-music-dotted-note','lesson',100,5),
('lesson:muzik-v45-music-reading-v45-music-triplet','lesson',100,5),
('lesson:mimari-structure-legacy-10022','lesson',100,5),
('lesson:mimari-structure-humanities-konsol','lesson',100,5),
('lesson:mimari-spaces-legacy-10065','lesson',100,5),
('lesson:mimari-spaces-legacy-10158','lesson',100,5),
('lesson:mimari-spaces-humanities-revak','lesson',100,5),
('lesson:mimari-sustainability-humanities-rampa','lesson',100,5),
('lesson:mimari-v45-architecture-elements-v45-architecture-doric','lesson',100,5),
('lesson:mimari-v45-architecture-elements-v45-architecture-frieze','lesson',100,5),
('lesson:teknoloji-software-legacy-10038','lesson',100,5),
('lesson:teknoloji-software-social-akis-semasi','lesson',100,5),
('lesson:teknoloji-software-social-mantik-ve','lesson',100,5),
('lesson:teknoloji-software-social-derleyici','lesson',100,5),
('lesson:teknoloji-networks-legacy-10064','lesson',100,5),
('lesson:teknoloji-networks-social-router','lesson',100,5),
('lesson:teknoloji-data-legacy-10162','lesson',100,5),
('lesson:teknoloji-data-social-kayipsiz-sikistirma','lesson',100,5),
('lesson:english-u1-l1','lesson',100,5),
('lesson:english-u1-l2','lesson',100,5),
('lesson:english-u2-l1','lesson',100,5),
('lesson:english-u2-l2','lesson',100,5),
('lesson:english-u3-l1','lesson',100,5),
('lesson:english-u3-l2','lesson',100,5),
('lesson:english-u4-l1','lesson',100,5),
('lesson:english-u4-l2','lesson',100,5),
('lesson:english-u5-l1','lesson',100,5),
('lesson:english-u5-l2','lesson',100,5),
('lesson:english-u6-l1','lesson',100,5),
('lesson:english-u6-l2','lesson',100,5),
('lesson:english-u7-l1','lesson',100,5),
('lesson:english-u7-l2','lesson',100,5),
('lesson:english-u8-l1','lesson',100,5),
('lesson:english-u8-l2','lesson',100,5),
('lesson:english-u9-l1','lesson',100,5),
('lesson:english-u9-l2','lesson',100,5),
('lesson:english-u10-l1','lesson',100,5),
('lesson:english-u10-l2','lesson',100,5),
('lesson:english-u11-l1','lesson',100,5),
('lesson:english-u11-l2','lesson',100,5),
('lesson:english-u12-l1','lesson',100,5),
('lesson:english-u12-l2','lesson',100,5),
('lesson:english-v45-english-context-l1','lesson',100,5),
('lesson:english-v45-english-context-l2','lesson',100,5),
('quick:legacy-10000','quick',10,1),
('quick:legacy-10001','quick',10,1),
('quick:legacy-10002','quick',10,1),
('quick:legacy-10003','quick',10,1),
('quick:legacy-10004','quick',10,1),
('quick:legacy-10005','quick',10,1),
('quick:legacy-10006','quick',10,1),
('quick:legacy-10007','quick',10,1),
('quick:legacy-10008','quick',10,1),
('quick:legacy-10009','quick',10,1),
('quick:legacy-10010','quick',10,1),
('quick:legacy-10011','quick',10,1),
('quick:legacy-10012','quick',10,1),
('quick:legacy-10013','quick',10,1),
('quick:legacy-10014','quick',10,1),
('quick:legacy-10015','quick',10,1),
('quick:legacy-10016','quick',10,1),
('quick:legacy-10017','quick',10,1),
('quick:legacy-10018','quick',10,1),
('quick:legacy-10019','quick',10,1),
('quick:legacy-10020','quick',10,1),
('quick:legacy-10021','quick',10,1),
('quick:legacy-10022','quick',10,1),
('quick:legacy-10023','quick',10,1),
('quick:legacy-10024','quick',10,1),
('quick:legacy-10025','quick',10,1),
('quick:legacy-10026','quick',10,1),
('quick:legacy-10027','quick',10,1),
('quick:legacy-10028','quick',10,1),
('quick:legacy-10029','quick',10,1),
('quick:legacy-10030','quick',10,1),
('quick:legacy-10031','quick',10,1),
('quick:legacy-10032','quick',10,1),
('quick:legacy-10033','quick',10,1),
('quick:legacy-10034','quick',10,1),
('quick:legacy-10035','quick',10,1),
('quick:legacy-10036','quick',10,1),
('quick:legacy-10037','quick',10,1),
('quick:legacy-10038','quick',10,1),
('quick:legacy-10039','quick',10,1),
('quick:legacy-10040','quick',10,1),
('quick:legacy-10041','quick',10,1),
('quick:legacy-10042','quick',10,1),
('quick:legacy-10043','quick',10,1),
('quick:legacy-10044','quick',10,1),
('quick:legacy-10045','quick',10,1),
('quick:legacy-10046','quick',10,1),
('quick:legacy-10047','quick',10,1),
('quick:legacy-10048','quick',10,1),
('quick:legacy-10049','quick',10,1),
('quick:legacy-10050','quick',10,1),
('quick:legacy-10051','quick',10,1),
('quick:legacy-10052','quick',10,1),
('quick:legacy-10053','quick',10,1),
('quick:legacy-10054','quick',10,1),
('quick:legacy-10055','quick',10,1),
('quick:legacy-10056','quick',10,1),
('quick:legacy-10057','quick',10,1),
('quick:legacy-10058','quick',10,1),
('quick:legacy-10059','quick',10,1),
('quick:legacy-10060','quick',10,1),
('quick:legacy-10061','quick',10,1),
('quick:legacy-10062','quick',10,1),
('quick:legacy-10063','quick',10,1),
('quick:legacy-10064','quick',10,1),
('quick:legacy-10065','quick',10,1),
('quick:legacy-10066','quick',10,1),
('quick:legacy-10067','quick',10,1),
('quick:legacy-10068','quick',10,1),
('quick:legacy-10069','quick',10,1),
('quick:legacy-10070','quick',10,1),
('quick:legacy-10071','quick',10,1),
('quick:legacy-10072','quick',10,1),
('quick:legacy-10073','quick',10,1),
('quick:legacy-10074','quick',10,1),
('quick:legacy-10075','quick',10,1),
('quick:legacy-10076','quick',10,1),
('quick:legacy-10077','quick',10,1),
('quick:legacy-10078','quick',10,1),
('quick:legacy-10079','quick',10,1),
('quick:legacy-10080','quick',10,1),
('quick:legacy-10081','quick',10,1),
('quick:legacy-10082','quick',10,1),
('quick:legacy-10083','quick',10,1),
('quick:legacy-10084','quick',10,1),
('quick:legacy-10085','quick',10,1),
('quick:legacy-10086','quick',10,1),
('quick:legacy-10087','quick',10,1),
('quick:legacy-10088','quick',10,1),
('quick:legacy-10089','quick',10,1),
('quick:legacy-10090','quick',10,1),
('quick:legacy-10091','quick',10,1),
('quick:legacy-10092','quick',10,1),
('quick:legacy-10093','quick',10,1),
('quick:legacy-10094','quick',10,1),
('quick:legacy-10095','quick',10,1),
('quick:legacy-10096','quick',10,1),
('quick:legacy-10097','quick',10,1),
('quick:legacy-10098','quick',10,1),
('quick:legacy-10099','quick',10,1),
('quick:legacy-10100','quick',10,1),
('quick:legacy-10101','quick',10,1),
('quick:legacy-10102','quick',10,1),
('quick:legacy-10103','quick',10,1),
('quick:legacy-10104','quick',10,1),
('quick:legacy-10105','quick',10,1),
('quick:legacy-10106','quick',10,1),
('quick:legacy-10107','quick',10,1),
('quick:legacy-10108','quick',10,1),
('quick:legacy-10109','quick',10,1),
('quick:legacy-10110','quick',10,1),
('quick:legacy-10111','quick',10,1),
('quick:legacy-10112','quick',10,1),
('quick:legacy-10113','quick',10,1),
('quick:legacy-10114','quick',10,1),
('quick:legacy-10115','quick',10,1),
('quick:legacy-10116','quick',10,1),
('quick:legacy-10117','quick',10,1),
('quick:legacy-10118','quick',10,1),
('quick:legacy-10119','quick',10,1),
('quick:legacy-10120','quick',10,1),
('quick:legacy-10121','quick',10,1),
('quick:legacy-10122','quick',10,1),
('quick:legacy-10123','quick',10,1),
('quick:legacy-10124','quick',10,1),
('quick:legacy-10125','quick',10,1),
('quick:legacy-10126','quick',10,1),
('quick:legacy-10127','quick',10,1),
('quick:legacy-10128','quick',10,1),
('quick:legacy-10129','quick',10,1),
('quick:legacy-10130','quick',10,1),
('quick:legacy-10131','quick',10,1),
('quick:legacy-10132','quick',10,1),
('quick:legacy-10133','quick',10,1),
('quick:legacy-10134','quick',10,1),
('quick:legacy-10135','quick',10,1),
('quick:legacy-10136','quick',10,1),
('quick:legacy-10137','quick',10,1),
('quick:legacy-10138','quick',10,1),
('quick:legacy-10139','quick',10,1),
('quick:legacy-10140','quick',10,1),
('quick:legacy-10141','quick',10,1),
('quick:legacy-10142','quick',10,1),
('quick:legacy-10143','quick',10,1),
('quick:legacy-10144','quick',10,1),
('quick:legacy-10145','quick',10,1),
('quick:legacy-10146','quick',10,1),
('quick:legacy-10147','quick',10,1),
('quick:legacy-10148','quick',10,1),
('quick:legacy-10149','quick',10,1),
('quick:legacy-10150','quick',10,1),
('quick:legacy-10151','quick',10,1),
('quick:legacy-10152','quick',10,1),
('quick:legacy-10153','quick',10,1),
('quick:legacy-10154','quick',10,1),
('quick:legacy-10155','quick',10,1),
('quick:legacy-10156','quick',10,1),
('quick:legacy-10157','quick',10,1),
('quick:legacy-10158','quick',10,1),
('quick:legacy-10159','quick',10,1),
('quick:legacy-10160','quick',10,1),
('quick:legacy-10161','quick',10,1),
('quick:legacy-10162','quick',10,1),
('quick:legacy-10163','quick',10,1),
('quick:legacy-10164','quick',10,1),
('quick:science-astronomi-astronomik-birim','quick',10,1),
('quick:science-astronomi-isik-yili','quick',10,1),
('quick:science-astronomi-yildiz-paralaksi','quick',10,1),
('quick:science-astronomi-ay-evreleri','quick',10,1),
('quick:science-astronomi-gunes-tutulmasi','quick',10,1),
('quick:science-astronomi-ay-tutulmasi','quick',10,1),
('quick:science-astronomi-kutlecekim-kilidi','quick',10,1),
('quick:science-astronomi-gelgit','quick',10,1),
('quick:science-astronomi-kuyrukluyildiz','quick',10,1),
('quick:science-astronomi-asteroit-kusagi','quick',10,1),
('quick:science-astronomi-kuiper-kusagi','quick',10,1),
('quick:science-astronomi-oort-bulutu','quick',10,1),
('quick:science-astronomi-ceres','quick',10,1),
('quick:science-astronomi-ganymede','quick',10,1),
('quick:science-astronomi-titan-atmosfer','quick',10,1),
('quick:science-astronomi-europa-okyanusu','quick',10,1),
('quick:science-astronomi-io-volkanlari','quick',10,1),
('quick:science-astronomi-efemeris-ekliptik','quick',10,1),
('quick:science-astronomi-kepler-ellips','quick',10,1),
('quick:science-astronomi-kepler-alan','quick',10,1),
('quick:science-astronomi-kozmolojik-kirmizi','quick',10,1),
('quick:science-astronomi-yildiz-spektrum','quick',10,1),
('quick:science-astronomi-yildiz-renkleri','quick',10,1),
('quick:science-astronomi-gunes-fuzyon','quick',10,1),
('quick:science-astronomi-beyaz-cuce','quick',10,1),
('quick:science-astronomi-notron-yildizi','quick',10,1),
('quick:science-astronomi-pulsar','quick',10,1),
('quick:science-astronomi-supernova','quick',10,1),
('quick:science-astronomi-bulutsu','quick',10,1),
('quick:science-astronomi-cift-yildiz','quick',10,1),
('quick:science-astronomi-otegezegen-gecis','quick',10,1),
('quick:science-astronomi-radyo-teleskop','quick',10,1),
('quick:science-astronomi-uyarlamali-optik','quick',10,1),
('quick:science-astronomi-kozmik-mikrodalga','quick',10,1),
('quick:science-astronomi-yorungede-serbest-dusus','quick',10,1),
('quick:science-biyoloji-ribozom','quick',10,1),
('quick:science-biyoloji-lizozom','quick',10,1),
('quick:science-biyoloji-golgi','quick',10,1),
('quick:science-biyoloji-granullu-er','quick',10,1),
('quick:science-biyoloji-bitki-duvari','quick',10,1),
('quick:science-biyoloji-fosfolipit-zar','quick',10,1),
('quick:science-biyoloji-prokaryot','quick',10,1),
('quick:science-biyoloji-osmoz','quick',10,1),
('quick:science-biyoloji-aktif-tasima','quick',10,1),
('quick:science-biyoloji-mitoz','quick',10,1),
('quick:science-biyoloji-mayoz','quick',10,1),
('quick:science-biyoloji-krossing-over','quick',10,1),
('quick:science-biyoloji-alel','quick',10,1),
('quick:science-biyoloji-kodon','quick',10,1),
('quick:science-biyoloji-transkripsiyon','quick',10,1),
('quick:science-biyoloji-enzim','quick',10,1),
('quick:science-biyoloji-denaturasyon','quick',10,1),
('quick:science-biyoloji-homeostazi','quick',10,1),
('quick:science-biyoloji-mutualizm','quick',10,1),
('quick:science-biyoloji-ayristiricilar','quick',10,1),
('quick:science-biyoloji-ureticiler','quick',10,1),
('quick:science-biyoloji-enerji-akisi','quick',10,1),
('quick:science-biyoloji-biyocesitlilik','quick',10,1),
('quick:science-biyoloji-virus-konak','quick',10,1),
('quick:science-biyoloji-bakteri-bolunme','quick',10,1),
('quick:science-biyoloji-mantar-kitin','quick',10,1),
('quick:science-biyoloji-liken','quick',10,1),
('quick:science-biyoloji-ksilem','quick',10,1),
('quick:science-biyoloji-floem','quick',10,1),
('quick:science-biyoloji-stoma','quick',10,1),
('quick:science-biyoloji-oksin-isik','quick',10,1),
('quick:science-biyoloji-tozlasma','quick',10,1),
('quick:science-biyoloji-kurbaga-baskalasim','quick',10,1),
('quick:science-biyoloji-eklembacakli','quick',10,1),
('quick:science-biyoloji-knidosit','quick',10,1),
('quick:science-fizik-ikinci-yasa','quick',10,1),
('quick:science-fizik-vektor','quick',10,1),
('quick:science-fizik-is','quick',10,1),
('quick:science-fizik-kinetik-enerji','quick',10,1),
('quick:science-fizik-potansiyel-enerji','quick',10,1),
('quick:science-fizik-hooke','quick',10,1),
('quick:science-fizik-enerji-korunumu','quick',10,1),
('quick:science-fizik-momentum','quick',10,1),
('quick:science-fizik-acisal-momentum','quick',10,1),
('quick:science-fizik-tork','quick',10,1),
('quick:science-fizik-basinc','quick',10,1),
('quick:science-fizik-pascal','quick',10,1),
('quick:science-fizik-kaldirma-kuvveti','quick',10,1),
('quick:science-fizik-bernoulli','quick',10,1),
('quick:science-fizik-isi-iletimi','quick',10,1),
('quick:science-fizik-isi-tasinimi','quick',10,1),
('quick:science-fizik-isil-isinim','quick',10,1),
('quick:science-fizik-oz-isi','quick',10,1),
('quick:science-fizik-gizli-isi','quick',10,1),
('quick:science-fizik-doppler','quick',10,1),
('quick:science-fizik-dalga-hizi','quick',10,1),
('quick:science-fizik-girisim','quick',10,1),
('quick:science-fizik-kirinim','quick',10,1),
('quick:science-fizik-polarizasyon','quick',10,1),
('quick:science-fizik-yansima','quick',10,1),
('quick:science-fizik-ince-kenarli-mercek','quick',10,1),
('quick:science-fizik-ohm','quick',10,1),
('quick:science-fizik-seri-devre','quick',10,1),
('quick:science-fizik-paralel-devre','quick',10,1),
('quick:science-fizik-manyetik-kuvvet','quick',10,1),
('quick:science-fizik-induksiyon','quick',10,1),
('quick:science-fizik-kondansator','quick',10,1),
('quick:science-fizik-transformator','quick',10,1),
('quick:science-fizik-fotoelektrik','quick',10,1),
('quick:science-fizik-yari-omur','quick',10,1),
('quick:science-kimya-atom-numarasi','quick',10,1),
('quick:science-kimya-kutle-numarasi','quick',10,1),
('quick:science-kimya-izotop','quick',10,1),
('quick:science-kimya-iyon','quick',10,1),
('quick:science-kimya-notr-atom','quick',10,1),
('quick:science-kimya-orbital','quick',10,1),
('quick:science-kimya-periyot','quick',10,1),
('quick:science-kimya-grup','quick',10,1),
('quick:science-kimya-iyonik-bag','quick',10,1),
('quick:science-kimya-kovalent-bag','quick',10,1),
('quick:science-kimya-metalik-bag','quick',10,1),
('quick:science-kimya-hidrojen-bagi','quick',10,1),
('quick:science-kimya-mol','quick',10,1),
('quick:science-kimya-molar-kutle','quick',10,1),
('quick:science-kimya-kutle-korunumu','quick',10,1),
('quick:science-kimya-denklestirme','quick',10,1),
('quick:science-kimya-ekzotermik','quick',10,1),
('quick:science-kimya-endotermik','quick',10,1),
('quick:science-kimya-dinamik-denge','quick',10,1),
('quick:science-kimya-le-chatelier','quick',10,1),
('quick:science-kimya-redoks','quick',10,1),
('quick:science-kimya-elektroliz','quick',10,1),
('quick:science-kimya-galvanik-hucre','quick',10,1),
('quick:science-kimya-elektrolit','quick',10,1),
('quick:science-kimya-doygun-cozelti','quick',10,1),
('quick:science-kimya-damitma','quick',10,1),
('quick:science-kimya-kromatografi','quick',10,1),
('quick:science-kimya-suzme','quick',10,1),
('quick:science-kimya-alasim','quick',10,1),
('quick:science-kimya-polimer','quick',10,1),
('quick:science-kimya-hidrokarbon','quick',10,1),
('quick:science-kimya-alkol-hidroksil','quick',10,1),
('quick:science-kimya-izomer','quick',10,1),
('quick:science-kimya-tampon','quick',10,1),
('quick:science-kimya-ideal-gaz','quick',10,1),
('quick:science-matematik-rasyonel','quick',10,1),
('quick:science-matematik-moduler-aritmetik','quick',10,1),
('quick:science-matematik-mutlak-deger','quick',10,1),
('quick:science-matematik-carpma-tersi','quick',10,1),
('quick:science-matematik-kesir-toplama','quick',10,1),
('quick:science-matematik-yuzde','quick',10,1),
('quick:science-matematik-dogru-oranti','quick',10,1),
('quick:science-matematik-ters-oranti','quick',10,1),
('quick:science-matematik-us-carpimi','quick',10,1),
('quick:science-matematik-logaritma','quick',10,1),
('quick:science-matematik-kume-kesisim','quick',10,1),
('quick:science-matematik-fonksiyon','quick',10,1),
('quick:science-matematik-birebir','quick',10,1),
('quick:science-matematik-diskriminant','quick',10,1),
('quick:science-matematik-egim','quick',10,1),
('quick:science-matematik-iki-nokta-uzaklik','quick',10,1),
('quick:science-matematik-ucgen-alani','quick',10,1),
('quick:science-matematik-benzerlik','quick',10,1),
('quick:science-matematik-daire-alani','quick',10,1),
('quick:science-matematik-yay-radyan','quick',10,1),
('quick:science-matematik-tumleyen-olasilik','quick',10,1),
('quick:science-matematik-bagimsiz-olay','quick',10,1),
('quick:science-matematik-aritmetik-ortalama','quick',10,1),
('quick:science-matematik-medyan','quick',10,1),
('quick:science-matematik-mod','quick',10,1),
('quick:science-matematik-varyans','quick',10,1),
('quick:science-matematik-permutasyon','quick',10,1),
('quick:science-matematik-kombinasyon','quick',10,1),
('quick:science-matematik-faktoriyel','quick',10,1),
('quick:science-matematik-asal-carpan','quick',10,1),
('quick:science-matematik-sanal-birim','quick',10,1),
('quick:science-matematik-turev','quick',10,1),
('quick:science-matematik-integral','quick',10,1),
('quick:science-matematik-limit','quick',10,1),
('quick:science-matematik-graf-derece','quick',10,1),
('quick:science-tip-alveol','quick',10,1),
('quick:science-tip-diyafram','quick',10,1),
('quick:science-tip-hemoglobin','quick',10,1),
('quick:science-tip-alyuvar-cekirdek','quick',10,1),
('quick:science-tip-akyuvar','quick',10,1),
('quick:science-tip-sinoatriyal-dugum','quick',10,1),
('quick:science-tip-kalp-kapaklari','quick',10,1),
('quick:science-tip-atardamar','quick',10,1),
('quick:science-tip-kucuk-dolasim','quick',10,1),
('quick:science-tip-kilcal-damar','quick',10,1),
('quick:science-tip-nefron','quick',10,1),
('quick:science-tip-glomerulus','quick',10,1),
('quick:science-tip-safra','quick',10,1),
('quick:science-tip-safra-kesesi','quick',10,1),
('quick:science-tip-villus','quick',10,1),
('quick:science-tip-peristaltizm','quick',10,1),
('quick:science-tip-pepsin','quick',10,1),
('quick:science-tip-tiroid-iyot','quick',10,1),
('quick:science-tip-adh','quick',10,1),
('quick:science-tip-hipotalamus','quick',10,1),
('quick:science-tip-beyincik','quick',10,1),
('quick:science-tip-refleks-yayi','quick',10,1),
('quick:science-tip-miyelin','quick',10,1),
('quick:science-tip-sinaps','quick',10,1),
('quick:science-tip-retina','quick',10,1),
('quick:science-tip-cubuk-koni','quick',10,1),
('quick:science-tip-koklea','quick',10,1),
('quick:science-tip-vestibuler','quick',10,1),
('quick:science-tip-kemik-iligi','quick',10,1),
('quick:science-tip-eklem-kikirdagi','quick',10,1),
('quick:science-tip-tendon','quick',10,1),
('quick:science-tip-ligament','quick',10,1),
('quick:science-tip-lenf-sistemi','quick',10,1),
('quick:science-tip-dalak','quick',10,1),
('quick:science-tip-kayan-filament','quick',10,1),
('quick:social-kronoloji','quick',10,1),
('quick:social-arkeoloji','quick',10,1),
('quick:social-birincil-kaynak','quick',10,1),
('quick:social-sozlu-tarih','quick',10,1),
('quick:social-tahrir-defteri','quick',10,1),
('quick:social-paleografi','quick',10,1),
('quick:social-tarih-kaynak-elestirisi','quick',10,1),
('quick:social-arkeolojik-katman','quick',10,1),
('quick:social-neolitik-tarim','quick',10,1),
('quick:social-vakanuvis','quick',10,1),
('quick:social-hattusa','quick',10,1),
('quick:social-rosetta','quick',10,1),
('quick:social-fenike-alfabesi','quick',10,1),
('quick:social-polis','quick',10,1),
('quick:social-roma-yollari','quick',10,1),
('quick:social-roma-su-kemeri','quick',10,1),
('quick:social-roma-senatosu','quick',10,1),
('quick:social-olimpia','quick',10,1),
('quick:social-iskenderiye-kutuphanesi','quick',10,1),
('quick:social-ipek-yolu','quick',10,1),
('quick:social-kervansaray','quick',10,1),
('quick:social-medrese','quick',10,1),
('quick:social-timar','quick',10,1),
('quick:social-vakif','quick',10,1),
('quick:social-lonca','quick',10,1),
('quick:social-narh','quick',10,1),
('quick:social-tanzimat','quick',10,1),
('quick:social-kanuniesasi','quick',10,1),
('quick:social-tbmm-acilisi','quick',10,1),
('quick:social-amasya-genelgesi','quick',10,1),
('quick:social-sivas-kongresi','quick',10,1),
('quick:social-mudanya','quick',10,1),
('quick:social-tevhid','quick',10,1),
('quick:social-harf-devrimi','quick',10,1),
('quick:social-sanayi-devrimi','quick',10,1),
('quick:social-feodalite','quick',10,1),
('quick:social-reform','quick',10,1),
('quick:social-gutenberg','quick',10,1),
('quick:social-diplomasi','quick',10,1),
('quick:social-takvim-kaynak','quick',10,1),
('quick:social-izohips','quick',10,1),
('quick:social-harita-lejanti','quick',10,1),
('quick:social-meridyen','quick',10,1),
('quick:social-yerel-saat','quick',10,1),
('quick:social-enlem','quick',10,1),
('quick:social-projeksiyon','quick',10,1),
('quick:social-levha-tektonigi','quick',10,1),
('quick:social-deprem-episantiri','quick',10,1),
('quick:social-fiziksel-ayrisma','quick',10,1),
('quick:social-erozyon','quick',10,1),
('quick:social-delta','quick',10,1),
('quick:social-menderes','quick',10,1),
('quick:social-su-bolumu','quick',10,1),
('quick:social-akifer','quick',10,1),
('quick:social-karst','quick',10,1),
('quick:social-dolin','quick',10,1),
('quick:social-sarkit','quick',10,1),
('quick:social-buzul-vadisi','quick',10,1),
('quick:social-moren','quick',10,1),
('quick:social-kumul','quick',10,1),
('quick:social-orografik-yagis','quick',10,1),
('quick:social-yagis-golgesi','quick',10,1),
('quick:social-muson','quick',10,1),
('quick:social-deniz-meltemi','quick',10,1),
('quick:social-fon','quick',10,1),
('quick:social-troposfer','quick',10,1),
('quick:social-hava-iklim','quick',10,1),
('quick:social-bagil-nem','quick',10,1),
('quick:social-ciy-noktasi','quick',10,1),
('quick:social-okyanus-akintisi','quick',10,1),
('quick:social-kita-sahanligi','quick',10,1),
('quick:social-deniz-tuzlulugu','quick',10,1),
('quick:social-mangrov','quick',10,1),
('quick:social-tundra','quick',10,1),
('quick:social-savan','quick',10,1),
('quick:social-akdeniz-iklimi','quick',10,1),
('quick:social-nufus-yogunlugu','quick',10,1),
('quick:social-goc-etkenleri','quick',10,1),
('quick:social-kentlesme','quick',10,1),
('quick:social-kapali-havza','quick',10,1),
('quick:social-egemenlik','quick',10,1),
('quick:social-yasama','quick',10,1),
('quick:social-bagimsiz-yargi','quick',10,1),
('quick:social-anayasa-ustunlugu','quick',10,1),
('quick:social-kanun-onunde-esitlik','quick',10,1),
('quick:social-adil-yargilanma','quick',10,1),
('quick:social-masumiyet','quick',10,1),
('quick:social-ceza-kanunilik','quick',10,1),
('quick:social-ceza-sahsilik','quick',10,1),
('quick:social-kanuni-hakim','quick',10,1),
('quick:social-demokrasi','quick',10,1),
('quick:social-temsili-demokrasi','quick',10,1),
('quick:social-dogrudan-demokrasi','quick',10,1),
('quick:social-referandum','quick',10,1),
('quick:social-gizli-oy','quick',10,1),
('quick:social-esit-oy','quick',10,1),
('quick:social-cogulculuk','quick',10,1),
('quick:social-azinlik-haklari','quick',10,1),
('quick:social-sivil-katilim','quick',10,1),
('quick:social-sivil-toplum','quick',10,1),
('quick:social-insan-haklari-evrensel','quick',10,1),
('quick:social-insan-onuru','quick',10,1),
('quick:social-haklar-bolunmez','quick',10,1),
('quick:social-ayrimcilik','quick',10,1),
('quick:social-ozgurluk-sorumluluk','quick',10,1),
('quick:social-hosgoru','quick',10,1),
('quick:social-ifade-ozgurlugu','quick',10,1),
('quick:social-bariscil-toplanma','quick',10,1),
('quick:social-kuvvetler-ayriligi','quick',10,1),
('quick:social-hukuk-devleti','quick',10,1),
('quick:social-hesap-verebilirlik','quick',10,1),
('quick:social-seffaflik','quick',10,1),
('quick:social-kamu-yarari','quick',10,1),
('quick:social-yerel-yonetim','quick',10,1),
('quick:social-kamu-butcesi','quick',10,1),
('quick:social-vergi-kamu','quick',10,1),
('quick:social-dilekce','quick',10,1),
('quick:social-arabuluculuk','quick',10,1),
('quick:social-erisilebilirlik','quick',10,1),
('quick:social-kamusal-muzakere','quick',10,1),
('quick:social-algoritma','quick',10,1),
('quick:social-akis-semasi','quick',10,1),
('quick:social-degisken','quick',10,1),
('quick:social-dongu','quick',10,1),
('quick:social-kosullu-ifade','quick',10,1),
('quick:social-ikili-sistem','quick',10,1),
('quick:social-mantik-ve','quick',10,1),
('quick:social-ram','quick',10,1),
('quick:social-rom','quick',10,1),
('quick:social-ssd','quick',10,1),
('quick:social-isletim-sistemi','quick',10,1),
('quick:social-derleyici','quick',10,1),
('quick:social-hata-ayiklama','quick',10,1),
('quick:social-api','quick',10,1),
('quick:social-dns','quick',10,1),
('quick:social-ip-adresi','quick',10,1),
('quick:social-router','quick',10,1),
('quick:social-lan','quick',10,1),
('quick:social-gecikme','quick',10,1),
('quick:social-bant-genisligi','quick',10,1),
('quick:social-wifi','quick',10,1),
('quick:social-fiber','quick',10,1),
('quick:social-usb','quick',10,1),
('quick:social-bluetooth','quick',10,1),
('quick:social-qr','quick',10,1),
('quick:social-piksel','quick',10,1),
('quick:social-vektor','quick',10,1),
('quick:social-rgb','quick',10,1),
('quick:social-kayipsiz-sikistirma','quick',10,1),
('quick:social-kayipli-sikistirma','quick',10,1),
('quick:social-yedekleme','quick',10,1),
('quick:social-oltalama','quick',10,1),
('quick:social-mfa','quick',10,1),
('quick:social-hash','quick',10,1),
('quick:social-sifreleme','quick',10,1),
('quick:social-acik-kaynak','quick',10,1),
('quick:social-surum-kontrolu','quick',10,1),
('quick:social-veritabani-anahtar','quick',10,1),
('quick:social-gps','quick',10,1),
('quick:social-uc-boyutlu-baski','quick',10,1),
('quick:humanities-epik-siir','quick',10,1),
('quick:humanities-lirik-siir','quick',10,1),
('quick:humanities-pastoral-siir','quick',10,1),
('quick:humanities-didaktik-siir','quick',10,1),
('quick:humanities-satirik-siir','quick',10,1),
('quick:humanities-sone-bicimi','quick',10,1),
('quick:humanities-haiku-gelenegi','quick',10,1),
('quick:humanities-akrostis','quick',10,1),
('quick:humanities-aliterasyon','quick',10,1),
('quick:humanities-asonans','quick',10,1),
('quick:humanities-alegori','quick',10,1),
('quick:humanities-ironi','quick',10,1),
('quick:humanities-tesbih','quick',10,1),
('quick:humanities-teshis','quick',10,1),
('quick:humanities-mubalaga','quick',10,1),
('quick:humanities-bilinc-akisi','quick',10,1),
('quick:humanities-ic-monolog','quick',10,1),
('quick:humanities-hakim-anlatici','quick',10,1),
('quick:humanities-kahraman-anlatici','quick',10,1),
('quick:humanities-cerceve-hikaye','quick',10,1),
('quick:humanities-geriye-donus','quick',10,1),
('quick:humanities-onceden-sezdirme','quick',10,1),
('quick:humanities-fabl','quick',10,1),
('quick:humanities-ani-turu','quick',10,1),
('quick:humanities-biyografi','quick',10,1),
('quick:humanities-gezi-yazisi','quick',10,1),
('quick:humanities-gunluk-turu','quick',10,1),
('quick:humanities-deneme-turu','quick',10,1),
('quick:humanities-tragedya','quick',10,1),
('quick:humanities-serbest-nazim','quick',10,1),
('quick:humanities-fresk','quick',10,1),
('quick:humanities-mozaik','quick',10,1),
('quick:humanities-vitray','quick',10,1),
('quick:humanities-suluboya','quick',10,1),
('quick:humanities-tempera','quick',10,1),
('quick:humanities-lazur','quick',10,1),
('quick:humanities-impasto','quick',10,1),
('quick:humanities-kolaj','quick',10,1),
('quick:humanities-asamblaj','quick',10,1),
('quick:humanities-rolyef','quick',10,1),
('quick:humanities-negatif-alan','quick',10,1),
('quick:humanities-lineer-perspektif','quick',10,1),
('quick:humanities-atmosferik-perspektif','quick',10,1),
('quick:humanities-chiaroscuro','quick',10,1),
('quick:humanities-sfumato','quick',10,1),
('quick:humanities-pointilizm','quick',10,1),
('quick:humanities-tamamlayici-renk','quick',10,1),
('quick:humanities-doygunluk','quick',10,1),
('quick:humanities-natürmort','quick',10,1),
('quick:humanities-peyzaj','quick',10,1),
('quick:humanities-otoportre','quick',10,1),
('quick:humanities-kuru-kazima','quick',10,1),
('quick:humanities-asitli-oyma','quick',10,1),
('quick:humanities-ahsap-baski','quick',10,1),
('quick:humanities-litografi','quick',10,1),
('quick:humanities-serigrafi','quick',10,1),
('quick:humanities-kaligrafi','quick',10,1),
('quick:humanities-ebru','quick',10,1),
('quick:humanities-enstalasyon','quick',10,1),
('quick:humanities-kontrapposto','quick',10,1),
('quick:humanities-epistemoloji','quick',10,1),
('quick:humanities-ontoloji','quick',10,1),
('quick:humanities-etik','quick',10,1),
('quick:humanities-estetik','quick',10,1),
('quick:humanities-mantik','quick',10,1),
('quick:humanities-tumdengelim','quick',10,1),
('quick:humanities-tumevarim','quick',10,1),
('quick:humanities-gecerli-arguman','quick',10,1),
('quick:humanities-saglam-arguman','quick',10,1),
('quick:humanities-ad-hominem','quick',10,1),
('quick:humanities-saman-adam','quick',10,1),
('quick:humanities-yanlis-ikilem','quick',10,1),
('quick:humanities-dairesel-akil-yurutme','quick',10,1),
('quick:humanities-kanit-yuku','quick',10,1),
('quick:humanities-ockham','quick',10,1),
('quick:humanities-empirizm','quick',10,1),
('quick:humanities-rasyonalizm','quick',10,1),
('quick:humanities-suphecilik','quick',10,1),
('quick:humanities-pragmatizm','quick',10,1),
('quick:humanities-faydacilik','quick',10,1),
('quick:humanities-odev-etigi','quick',10,1),
('quick:humanities-erdem-etigi','quick',10,1),
('quick:humanities-kategorik-buyruk','quick',10,1),
('quick:humanities-determinizm','quick',10,1),
('quick:humanities-ozgur-irade','quick',10,1),
('quick:humanities-dualizm','quick',10,1),
('quick:humanities-monizm','quick',10,1),
('quick:humanities-fenomenoloji','quick',10,1),
('quick:humanities-varolusculuk','quick',10,1),
('quick:humanities-dusunce-deneyi','quick',10,1),
('quick:humanities-calisma-bellegi','quick',10,1),
('quick:humanities-episodik-bellek','quick',10,1),
('quick:humanities-anlamsal-bellek','quick',10,1),
('quick:humanities-islemsel-bellek','quick',10,1),
('quick:humanities-geri-getirme','quick',10,1),
('quick:humanities-gruplama','quick',10,1),
('quick:humanities-proaktif-girisim','quick',10,1),
('quick:humanities-secici-dikkat','quick',10,1),
('quick:humanities-bolunmus-dikkat','quick',10,1),
('quick:humanities-degisim-korlugu','quick',10,1),
('quick:humanities-habituasyon','quick',10,1),
('quick:humanities-olumlu-pekistirme','quick',10,1),
('quick:humanities-olumsuz-pekistirme','quick',10,1),
('quick:humanities-sonme','quick',10,1),
('quick:humanities-gozlemsel-ogrenme','quick',10,1),
('quick:humanities-oz-yeterlik','quick',10,1),
('quick:humanities-icsel-gudulenme','quick',10,1),
('quick:humanities-ustbilis','quick',10,1),
('quick:humanities-bilissel-yuk','quick',10,1),
('quick:humanities-dogrulama-yanliligi','quick',10,1),
('quick:humanities-erisilebilirlik','quick',10,1),
('quick:humanities-capalama','quick',10,1),
('quick:humanities-korelasyon','quick',10,1),
('quick:humanities-rastgele-atama','quick',10,1),
('quick:humanities-kontrol-grubu','quick',10,1),
('quick:humanities-guvenirlik','quick',10,1),
('quick:humanities-gecerlik','quick',10,1),
('quick:humanities-operasyonel-tanim','quick',10,1),
('quick:humanities-bilgilendirilmis-onam','quick',10,1),
('quick:humanities-bagimsiz-degisken','quick',10,1),
('quick:humanities-provenans','quick',10,1),
('quick:humanities-kurator','quick',10,1),
('quick:humanities-muzeoloji','quick',10,1),
('quick:humanities-muzeografi','quick',10,1),
('quick:humanities-koleksiyon-deposu','quick',10,1),
('quick:humanities-gecici-sergi','quick',10,1),
('quick:humanities-eser-odunc','quick',10,1),
('quick:humanities-durum-raporu','quick',10,1),
('quick:humanities-dijitallestirme','quick',10,1),
('quick:humanities-arkeolojik-baglam','quick',10,1),
('quick:humanities-in-situ','quick',10,1),
('quick:humanities-replika','quick',10,1),
('quick:humanities-diorama','quick',10,1),
('quick:humanities-dokunsal-kopya','quick',10,1),
('quick:humanities-sesli-betimleme','quick',10,1),
('quick:humanities-metadata','quick',10,1),
('quick:humanities-eser-etiketi','quick',10,1),
('quick:humanities-uv-filtre','quick',10,1),
('quick:humanities-isik-dozu','quick',10,1),
('quick:humanities-zararli-izleme','quick',10,1),
('quick:humanities-eser-destegi','quick',10,1),
('quick:humanities-ekomuze','quick',10,1),
('quick:humanities-acik-hava-muzesi','quick',10,1),
('quick:humanities-doga-tarihi','quick',10,1),
('quick:humanities-etnografya','quick',10,1),
('quick:humanities-etkilesimli-sergi','quick',10,1),
('quick:humanities-numizmatik','quick',10,1),
('quick:humanities-epigrafi','quick',10,1),
('quick:humanities-paleontoloji','quick',10,1),
('quick:humanities-somut-olmayan-miras','quick',10,1),
('quick:humanities-tempo','quick',10,1),
('quick:humanities-ritim','quick',10,1),
('quick:humanities-olcu','quick',10,1),
('quick:humanities-melodi','quick',10,1),
('quick:humanities-armoni','quick',10,1),
('quick:humanities-tini','quick',10,1),
('quick:humanities-oktav','quick',10,1),
('quick:humanities-yarim-ses','quick',10,1),
('quick:humanities-major-dizi','quick',10,1),
('quick:humanities-pentatonik','quick',10,1),
('quick:humanities-kromatik-dizi','quick',10,1),
('quick:humanities-monofoni','quick',10,1),
('quick:humanities-polifoni','quick',10,1),
('quick:humanities-homofoni','quick',10,1),
('quick:humanities-kanon','quick',10,1),
('quick:humanities-fug','quick',10,1),
('quick:humanities-senkop','quick',10,1),
('quick:humanities-staccato','quick',10,1),
('quick:humanities-legato','quick',10,1),
('quick:humanities-crescendo','quick',10,1),
('quick:humanities-diminuendo','quick',10,1),
('quick:humanities-fermata','quick',10,1),
('quick:humanities-sus-isareti','quick',10,1),
('quick:humanities-anahtar','quick',10,1),
('quick:humanities-transpozisyon','quick',10,1),
('quick:humanities-tremolo','quick',10,1),
('quick:humanities-klavsen','quick',10,1),
('quick:humanities-klarnet-kamis','quick',10,1),
('quick:humanities-makam','quick',10,1),
('quick:humanities-usul','quick',10,1),
('quick:humanities-kat-plani','quick',10,1),
('quick:humanities-cephe-cizimi','quick',10,1),
('quick:humanities-mimari-kesit','quick',10,1),
('quick:humanities-olcek','quick',10,1),
('quick:humanities-konsol','quick',10,1),
('quick:humanities-tasiyici-duvar','quick',10,1),
('quick:humanities-giydirme-cephe','quick',10,1),
('quick:humanities-kubbe','quick',10,1),
('quick:humanities-besik-tonoz','quick',10,1),
('quick:humanities-capraz-tonoz','quick',10,1),
('quick:humanities-pandantif','quick',10,1),
('quick:humanities-oculus','quick',10,1),
('quick:humanities-atrium','quick',10,1),
('quick:humanities-avlu','quick',10,1),
('quick:humanities-eyvan','quick',10,1),
('quick:humanities-revak','quick',10,1),
('quick:humanities-pilaster','quick',10,1),
('quick:humanities-sutun-basligi','quick',10,1),
('quick:humanities-kilit-tasi','quick',10,1),
('quick:humanities-lento','quick',10,1),
('quick:humanities-rampa','quick',10,1),
('quick:humanities-capraz-havalandirma','quick',10,1),
('quick:humanities-gunes-kirici','quick',10,1),
('quick:humanities-yesil-cati','quick',10,1),
('quick:humanities-pasif-gunes','quick',10,1),
('quick:humanities-yeniden-islevlendirme','quick',10,1),
('quick:humanities-bauhaus','quick',10,1),
('quick:humanities-brutalizm','quick',10,1),
('quick:humanities-moduler-tasarim','quick',10,1),
('quick:humanities-yerel-mimari','quick',10,1),
('quick:english-hello','quick',10,1),
('quick:english-good-morning','quick',10,1),
('quick:english-good-night','quick',10,1),
('quick:english-thank-you','quick',10,1),
('quick:english-please','quick',10,1),
('quick:english-subject-i','quick',10,1),
('quick:english-subject-she','quick',10,1),
('quick:english-subject-they','quick',10,1),
('quick:english-subject-we','quick',10,1),
('quick:english-subject-you','quick',10,1),
('quick:english-be-am','quick',10,1),
('quick:english-be-is','quick',10,1),
('quick:english-be-are','quick',10,1),
('quick:english-be-negative','quick',10,1),
('quick:english-be-question','quick',10,1),
('quick:english-possessive-my','quick',10,1),
('quick:english-possessive-your','quick',10,1),
('quick:english-possessive-his','quick',10,1),
('quick:english-possessive-our','quick',10,1),
('quick:english-possessive-its','quick',10,1),
('quick:english-article-a','quick',10,1),
('quick:english-article-an','quick',10,1),
('quick:english-article-hour','quick',10,1),
('quick:english-article-the','quick',10,1),
('quick:english-plural-books','quick',10,1),
('quick:english-plural-boxes','quick',10,1),
('quick:english-plural-children','quick',10,1),
('quick:english-plural-women','quick',10,1),
('quick:english-quantity-many','quick',10,1),
('quick:english-quantity-much','quick',10,1),
('quick:english-simple-drinks','quick',10,1),
('quick:english-simple-goes','quick',10,1),
('quick:english-simple-studies','quick',10,1),
('quick:english-simple-do-question','quick',10,1),
('quick:english-simple-does-question','quick',10,1),
('quick:english-simple-dont','quick',10,1),
('quick:english-simple-doesnt','quick',10,1),
('quick:english-simple-usually','quick',10,1),
('quick:english-simple-never','quick',10,1),
('quick:english-simple-has','quick',10,1),
('quick:english-continuous-am','quick',10,1),
('quick:english-continuous-is','quick',10,1),
('quick:english-continuous-are','quick',10,1),
('quick:english-continuous-running','quick',10,1),
('quick:english-continuous-making','quick',10,1),
('quick:english-continuous-lying','quick',10,1),
('quick:english-continuous-question','quick',10,1),
('quick:english-continuous-negative','quick',10,1),
('quick:english-continuous-now','quick',10,1),
('quick:english-continuous-habit-contrast','quick',10,1),
('quick:english-past-walked','quick',10,1),
('quick:english-past-watched','quick',10,1),
('quick:english-past-went','quick',10,1),
('quick:english-past-bought','quick',10,1),
('quick:english-past-had','quick',10,1),
('quick:english-past-was','quick',10,1),
('quick:english-past-were','quick',10,1),
('quick:english-past-did-question','quick',10,1),
('quick:english-past-didnt','quick',10,1),
('quick:english-past-yesterday','quick',10,1),
('quick:english-future-going-to','quick',10,1),
('quick:english-future-will-offer','quick',10,1),
('quick:english-future-will-promise','quick',10,1),
('quick:english-future-wont','quick',10,1),
('quick:english-future-will-question','quick',10,1),
('quick:english-future-arrangement','quick',10,1),
('quick:english-future-schedule','quick',10,1),
('quick:english-future-evidence','quick',10,1),
('quick:english-future-tomorrow','quick',10,1),
('quick:english-future-time-clause','quick',10,1),
('quick:english-modal-can','quick',10,1),
('quick:english-modal-cant','quick',10,1),
('quick:english-modal-could-past','quick',10,1),
('quick:english-modal-should','quick',10,1),
('quick:english-modal-shouldnt','quick',10,1),
('quick:english-modal-must','quick',10,1),
('quick:english-modal-mustnt','quick',10,1),
('quick:english-modal-no-obligation','quick',10,1),
('quick:english-modal-may','quick',10,1),
('quick:english-modal-might','quick',10,1),
('quick:english-preposition-in','quick',10,1),
('quick:english-preposition-on','quick',10,1),
('quick:english-preposition-at-place','quick',10,1),
('quick:english-preposition-under','quick',10,1),
('quick:english-preposition-between','quick',10,1),
('quick:english-preposition-next-to','quick',10,1),
('quick:english-preposition-front','quick',10,1),
('quick:english-preposition-at-time','quick',10,1),
('quick:english-preposition-on-day','quick',10,1),
('quick:english-preposition-in-month','quick',10,1),
('quick:english-comparative-taller','quick',10,1),
('quick:english-comparative-bigger','quick',10,1),
('quick:english-comparative-cheaper','quick',10,1),
('quick:english-comparative-more-interesting','quick',10,1),
('quick:english-comparative-better','quick',10,1),
('quick:english-comparative-worse','quick',10,1),
('quick:english-comparative-than','quick',10,1),
('quick:english-superlative-tallest','quick',10,1),
('quick:english-superlative-most','quick',10,1),
('quick:english-equal-as','quick',10,1),
('quick:english-vocab-receipt','quick',10,1),
('quick:english-vocab-recipe','quick',10,1),
('quick:english-vocab-borrow','quick',10,1),
('quick:english-vocab-lend','quick',10,1),
('quick:english-vocab-appointment','quick',10,1),
('quick:english-vocab-ingredients','quick',10,1),
('quick:english-vocab-platform','quick',10,1),
('quick:english-vocab-luggage','quick',10,1),
('quick:english-vocab-turn-left','quick',10,1),
('quick:english-vocab-excuse-me','quick',10,1),
('quick:english-perfect-have','quick',10,1),
('quick:english-perfect-has','quick',10,1),
('quick:english-perfect-since','quick',10,1),
('quick:english-perfect-for','quick',10,1),
('quick:english-conditional-first','quick',10,1),
('quick:english-conditional-zero','quick',10,1),
('quick:english-link-because','quick',10,1),
('quick:english-link-although','quick',10,1),
('quick:english-link-unless','quick',10,1),
('quick:english-link-who','quick',10,1),
('quick:v45-music-dotted-note','quick',10,1),
('quick:v45-music-tie','quick',10,1),
('quick:v45-music-ledger-line','quick',10,1),
('quick:v45-music-enharmonic','quick',10,1),
('quick:v45-music-key-signature','quick',10,1),
('quick:v45-music-triplet','quick',10,1),
('quick:v45-music-triad','quick',10,1),
('quick:v45-music-chord-inversion','quick',10,1),
('quick:v45-music-relative-minor','quick',10,1),
('quick:v45-music-half-cadence','quick',10,1),
('quick:v45-architecture-doric','quick',10,1),
('quick:v45-architecture-ionic','quick',10,1),
('quick:v45-architecture-corinthian','quick',10,1),
('quick:v45-architecture-entablature','quick',10,1),
('quick:v45-architecture-architrave','quick',10,1),
('quick:v45-architecture-frieze','quick',10,1),
('quick:v45-architecture-cornice','quick',10,1),
('quick:v45-architecture-pediment','quick',10,1),
('quick:v45-architecture-nave','quick',10,1),
('quick:v45-architecture-clerestory','quick',10,1),
('quick:v45-philosophy-premise','quick',10,1),
('quick:v45-philosophy-conclusion','quick',10,1),
('quick:v45-philosophy-necessary-condition','quick',10,1),
('quick:v45-philosophy-sufficient-condition','quick',10,1),
('quick:v45-philosophy-counterexample','quick',10,1),
('quick:v45-philosophy-modus-ponens','quick',10,1),
('quick:v45-philosophy-modus-tollens','quick',10,1),
('quick:v45-philosophy-affirming-consequent','quick',10,1),
('quick:v45-philosophy-denying-antecedent','quick',10,1),
('quick:v45-philosophy-abduction','quick',10,1),
('quick:v45-museum-accessioning','quick',10,1),
('quick:v45-museum-deaccessioning','quick',10,1),
('quick:v45-museum-dissociation','quick',10,1),
('quick:v45-museum-handling-base','quick',10,1),
('quick:v45-museum-location-update','quick',10,1),
('quick:v45-museum-padded-cart','quick',10,1),
('quick:v45-museum-metal-fingerprints','quick',10,1),
('quick:v45-museum-silica-gel','quick',10,1),
('quick:v45-museum-wood-offgassing','quick',10,1),
('quick:v45-museum-emergency-plan','quick',10,1),
('quick:v45-art-frottage','quick',10,1),
('quick:v45-art-grattage','quick',10,1),
('quick:v45-art-decalcomania','quick',10,1),
('quick:v45-art-photomontage','quick',10,1),
('quick:v45-art-readymade','quick',10,1),
('quick:v45-art-kinetic','quick',10,1),
('quick:v45-art-mobile','quick',10,1),
('quick:v45-art-land','quick',10,1),
('quick:v45-art-site-specific','quick',10,1),
('quick:v45-art-performance','quick',10,1),
('quick:v45-literature-enjambment','quick',10,1),
('quick:v45-literature-caesura','quick',10,1),
('quick:v45-literature-refrain','quick',10,1),
('quick:v45-literature-end-stopped','quick',10,1),
('quick:v45-literature-couplet','quick',10,1),
('quick:v45-literature-tercet','quick',10,1),
('quick:v45-literature-blank-verse','quick',10,1),
('quick:v45-literature-ekphrasis','quick',10,1),
('quick:v45-literature-elegy','quick',10,1),
('quick:v45-literature-dramatic-monologue','quick',10,1),
('quick:v45-english-message-dont','quick',10,1),
('quick:v45-english-message-were','quick',10,1),
('quick:v45-english-message-its','quick',10,1),
('quick:v45-english-possessive-its','quick',10,1),
('quick:v45-english-invitation-writing','quick',10,1),
('quick:v45-english-has-in-context','quick',10,1),
('quick:v45-english-would-in-context','quick',10,1),
('quick:v45-english-had-in-context','quick',10,1),
('quick:v45-english-contrast-writing','quick',10,1),
('quick:v45-english-purpose-reading','quick',10,1)
on conflict(test_id) do nothing;
insert into lessogro_private.account_lessons(lesson_id,test_id,course,unit_id,unit_title,title,ordinal,fact_keys) values
('tarih-sources-legacy-10010','lesson:tarih-sources-legacy-10010','Tarih','tarih-sources','Tarih araştırması ve ilk uygarlıklar','Tarih araştırması ve ilk uygarlıklar · Temel bilgiler',1,'["legacy-10010","legacy-10021","legacy-10036","legacy-10049","legacy-10066"]'::jsonb),
('tarih-sources-social-kronoloji','lesson:tarih-sources-social-kronoloji','Tarih','tarih-sources','Tarih araştırması ve ilk uygarlıklar','Olayları sıraya koymak ve Kazıyla gelen bilgi',2,'["social-kronoloji","social-arkeoloji","social-birincil-kaynak","social-sozlu-tarih","social-paleografi"]'::jsonb),
('tarih-sources-social-tarih-kaynak-elestirisi','lesson:tarih-sources-social-tarih-kaynak-elestirisi','Tarih','tarih-sources','Tarih araştırması ve ilk uygarlıklar','Belgeyi sorgulamak ve Toprağın zaman katmanları',3,'["social-tarih-kaynak-elestirisi","social-arkeolojik-katman","social-neolitik-tarim","social-hattusa","social-rosetta"]'::jsonb),
('tarih-sources-social-fenike-alfabesi','lesson:tarih-sources-social-fenike-alfabesi','Tarih','tarih-sources','Tarih araştırması ve ilk uygarlıklar','Akdeniz''de alfabe ve Antik kent devleti',4,'["social-fenike-alfabesi","social-polis","social-roma-yollari","social-roma-su-kemeri","social-roma-senatosu","social-olimpia","social-iskenderiye-kutuphanesi","social-ipek-yolu","social-takvim-kaynak"]'::jsonb),
('tarih-ottoman-legacy-10000','lesson:tarih-ottoman-legacy-10000','Tarih','tarih-ottoman','Osmanlı ve tarihî kurumlar','Osmanlı ve tarihî kurumlar · Temel bilgiler',5,'["legacy-10000","legacy-10069","legacy-10070","legacy-10073","legacy-10075"]'::jsonb),
('tarih-ottoman-social-tahrir-defteri','lesson:tarih-ottoman-social-tahrir-defteri','Tarih','tarih-ottoman','Osmanlı ve tarihî kurumlar','Osmanlı''nın vergi kayıtları ve Osmanlı''nın resmî tarihçisi',6,'["social-tahrir-defteri","social-vakanuvis","social-kervansaray","social-medrese","social-timar"]'::jsonb),
('tarih-ottoman-social-vakif','lesson:tarih-ottoman-social-vakif','Tarih','tarih-ottoman','Osmanlı ve tarihî kurumlar','Süreklilik kazanan hayır ve Esnafın meslek örgütü',7,'["social-vakif","social-lonca","social-narh","social-tanzimat","social-kanuniesasi"]'::jsonb),
('tarih-modern-legacy-10030','lesson:tarih-modern-legacy-10030','Tarih','tarih-modern','Değişen dünya ve Cumhuriyet','Değişen dünya ve Cumhuriyet · Temel bilgiler',8,'["legacy-10030","legacy-10042","legacy-10071","legacy-10072","legacy-10074"]'::jsonb),
('tarih-modern-social-tbmm-acilisi','lesson:tarih-modern-social-tbmm-acilisi','Tarih','tarih-modern','Değişen dünya ve Cumhuriyet','Ankara''da meclisin açılışı ve Millî iradenin vurgusu',9,'["social-tbmm-acilisi","social-amasya-genelgesi","social-sivas-kongresi","social-mudanya","social-tevhid"]'::jsonb),
('tarih-modern-social-harf-devrimi','lesson:tarih-modern-social-harf-devrimi','Tarih','tarih-modern','Değişen dünya ve Cumhuriyet','Yeni Türk alfabesi ve Makineleşen üretim',10,'["social-harf-devrimi","social-sanayi-devrimi","social-feodalite","social-reform","social-gutenberg","social-diplomasi"]'::jsonb),
('cografya-maps-legacy-10001','lesson:cografya-maps-legacy-10001','Coğrafya','cografya-maps','Harita, konum ve yeryüzü','Haritada eş yükselti',1,'["legacy-10001","legacy-10076","legacy-10079","legacy-10080","social-izohips"]'::jsonb),
('cografya-maps-social-harita-lejanti','lesson:cografya-maps-social-harita-lejanti','Coğrafya','cografya-maps','Harita, konum ve yeryüzü','Harita simgelerinin anahtarı ve Kutupları birleştiren çizgiler',2,'["social-harita-lejanti","social-meridyen","social-yerel-saat","social-enlem","social-projeksiyon"]'::jsonb),
('cografya-maps-social-levha-tektonigi','lesson:cografya-maps-social-levha-tektonigi','Coğrafya','cografya-maps','Harita, konum ve yeryüzü','Hareketli yerkabuğu ve Depremin yüzeydeki noktası',3,'["social-levha-tektonigi","social-deprem-episantiri","social-fiziksel-ayrisma","social-erozyon","social-karst"]'::jsonb),
('cografya-maps-social-dolin','lesson:cografya-maps-social-dolin','Coğrafya','cografya-maps','Harita, konum ve yeryüzü','Karstik çukur ve Mağara tavanından sarkan yapı',4,'["social-dolin","social-sarkit","social-buzul-vadisi","social-moren","social-kumul"]'::jsonb),
('cografya-water-legacy-10011','lesson:cografya-water-legacy-10011','Coğrafya','cografya-water','Su, deniz ve havzalar','Su, deniz ve havzalar · Temel bilgiler',5,'["legacy-10011","legacy-10025","legacy-10034","legacy-10050","legacy-10077"]'::jsonb),
('cografya-water-legacy-10078','lesson:cografya-water-legacy-10078','Coğrafya','cografya-water','Su, deniz ve havzalar','Akarsu ağzında birikme ve Akarsuyun kıvrımları',6,'["legacy-10078","legacy-10081","social-delta","social-menderes","social-su-bolumu"]'::jsonb),
('cografya-water-social-akifer','lesson:cografya-water-social-akifer','Coğrafya','cografya-water','Su, deniz ve havzalar','Yeraltında su depolayan katman ve Denizde taşınan ısı',7,'["social-akifer","social-okyanus-akintisi","social-kita-sahanligi","social-deniz-tuzlulugu","social-kapali-havza"]'::jsonb),
('cografya-climate-legacy-10045','lesson:cografya-climate-legacy-10045','Coğrafya','cografya-climate','İklim, canlı çevre ve nüfus','Dağ yamacında yağış ve Dağın kuru tarafı',8,'["legacy-10045","social-orografik-yagis","social-yagis-golgesi","social-muson","social-deniz-meltemi"]'::jsonb),
('cografya-climate-social-fon','lesson:cografya-climate-social-fon','Coğrafya','cografya-climate','İklim, canlı çevre ve nüfus','Yamaçtan inen sıcak hava ve Hava olaylarının katmanı',9,'["social-fon","social-troposfer","social-hava-iklim","social-bagil-nem","social-ciy-noktasi"]'::jsonb),
('cografya-climate-social-mangrov','lesson:cografya-climate-social-mangrov','Coğrafya','cografya-climate','İklim, canlı çevre ve nüfus','Tropik kıyının ağaçları ve Ağaçsız soğuk bölge',10,'["social-mangrov","social-tundra","social-savan","social-akdeniz-iklimi","social-nufus-yogunlugu","social-goc-etkenleri","social-kentlesme"]'::jsonb),
('vatandaslik-state-legacy-10002','lesson:vatandaslik-state-legacy-10002','Vatandaşlık','vatandaslik-state','Anayasa, devlet ve hukuk','Egemenliğin kaynağı',1,'["legacy-10002","legacy-10082","legacy-10083","legacy-10085","social-egemenlik"]'::jsonb),
('vatandaslik-state-social-yasama','lesson:vatandaslik-state-social-yasama','Vatandaşlık','vatandaslik-state','Anayasa, devlet ve hukuk','Yasama yetkisi ve Yargının temel niteliği',2,'["social-yasama","social-bagimsiz-yargi","social-anayasa-ustunlugu","social-kanun-onunde-esitlik","social-adil-yargilanma"]'::jsonb),
('vatandaslik-state-social-masumiyet','lesson:vatandaslik-state-social-masumiyet','Vatandaşlık','vatandaslik-state','Anayasa, devlet ve hukuk','Masumiyet karinesi ve Suçta kanunilik',3,'["social-masumiyet","social-ceza-kanunilik","social-ceza-sahsilik","social-kanuni-hakim","social-kuvvetler-ayriligi","social-hukuk-devleti"]'::jsonb),
('vatandaslik-participation-legacy-10062','lesson:vatandaslik-participation-legacy-10062','Vatandaşlık','vatandaslik-participation','Demokrasi ve katılım','Halkın yönetime etkisi ve Seçilen temsilciler',4,'["legacy-10062","legacy-10084","legacy-10086","social-demokrasi","social-temsili-demokrasi"]'::jsonb),
('vatandaslik-participation-social-dogrudan-demokrasi','lesson:vatandaslik-participation-social-dogrudan-demokrasi','Vatandaşlık','vatandaslik-participation','Demokrasi ve katılım','Karara doğrudan katılım ve Bir konu için halkoylaması',5,'["social-dogrudan-demokrasi","social-referandum","social-gizli-oy","social-esit-oy","social-cogulculuk","social-azinlik-haklari","social-sivil-katilim","social-sivil-toplum","social-kamusal-muzakere"]'::jsonb),
('vatandaslik-rights-social-insan-haklari-evrensel','lesson:vatandaslik-rights-social-insan-haklari-evrensel','Vatandaşlık','vatandaslik-rights','Haklar ve kamusal sorumluluk','Hakların evrenselliği ve İnsan onuru',6,'["social-insan-haklari-evrensel","social-insan-onuru","social-haklar-bolunmez","social-ayrimcilik","social-ozgurluk-sorumluluk"]'::jsonb),
('vatandaslik-rights-social-hosgoru','lesson:vatandaslik-rights-social-hosgoru','Vatandaşlık','vatandaslik-rights','Haklar ve kamusal sorumluluk','Farklılığa saygı ve Düşünceyi ifade etmek',7,'["social-hosgoru","social-ifade-ozgurlugu","social-bariscil-toplanma","social-hesap-verebilirlik","social-seffaflik"]'::jsonb),
('vatandaslik-rights-social-kamu-yarari','lesson:vatandaslik-rights-social-kamu-yarari','Vatandaşlık','vatandaslik-rights','Haklar ve kamusal sorumluluk','Toplumun ortak yararı ve Yakındaki ortak hizmetler',8,'["social-kamu-yarari","social-yerel-yonetim","social-kamu-butcesi","social-vergi-kamu","social-dilekce","social-arabuluculuk","social-erisilebilirlik"]'::jsonb),
('muzecilik-collections-legacy-10039','lesson:muzecilik-collections-legacy-10039','Müzecilik','muzecilik-collections','Koleksiyon, kayıt ve koruma','Provenans',1,'["legacy-10039","legacy-10089","legacy-10090","legacy-10091","humanities-provenans"]'::jsonb),
('muzecilik-collections-humanities-koleksiyon-deposu','lesson:muzecilik-collections-humanities-koleksiyon-deposu','Müzecilik','muzecilik-collections','Koleksiyon, kayıt ve koruma','Koleksiyon deposu ve Eser ödüncü',2,'["humanities-koleksiyon-deposu","humanities-eser-odunc","humanities-durum-raporu","humanities-dijitallestirme","humanities-in-situ"]'::jsonb),
('muzecilik-collections-humanities-metadata','lesson:muzecilik-collections-humanities-metadata','Müzecilik','muzecilik-collections','Koleksiyon, kayıt ve koruma','Üstveri ve UV filtresi',3,'["humanities-metadata","humanities-uv-filtre","humanities-isik-dozu","humanities-zararli-izleme","humanities-eser-destegi"]'::jsonb),
('muzecilik-display-humanities-kurator','lesson:muzecilik-display-humanities-kurator','Müzecilik','muzecilik-display','Sergileme ve ziyaretçi deneyimi','Küratör ve Müzeografi',4,'["humanities-kurator","humanities-muzeografi","humanities-gecici-sergi","humanities-replika","humanities-diorama","humanities-dokunsal-kopya","humanities-sesli-betimleme","humanities-eser-etiketi","humanities-etkilesimli-sergi"]'::jsonb),
('muzecilik-heritage-legacy-10003','lesson:muzecilik-heritage-legacy-10003','Müzecilik','muzecilik-heritage','Müzeler ve kültürel miras','Müzeoloji',5,'["legacy-10003","legacy-10063","legacy-10087","legacy-10088","humanities-muzeoloji"]'::jsonb),
('muzecilik-heritage-humanities-arkeolojik-baglam','lesson:muzecilik-heritage-humanities-arkeolojik-baglam','Müzecilik','muzecilik-heritage','Müzeler ve kültürel miras','Arkeolojik bağlam ve Ekomüze',6,'["humanities-arkeolojik-baglam","humanities-ekomuze","humanities-acik-hava-muzesi","humanities-doga-tarihi","humanities-etnografya","humanities-numizmatik","humanities-epigrafi","humanities-paleontoloji","humanities-somut-olmayan-miras"]'::jsonb),
('muzecilik-v45-museum-care-v45-museum-accessioning','lesson:muzecilik-v45-museum-care-v45-museum-accessioning','Müzecilik','muzecilik-v45-museum-care','Koleksiyon bakımı ve kayıt','Kayıt ve taşıma kararları',7,'["v45-museum-accessioning","v45-museum-deaccessioning","v45-museum-dissociation","v45-museum-handling-base","v45-museum-location-update"]'::jsonb),
('muzecilik-v45-museum-care-v45-museum-padded-cart','lesson:muzecilik-v45-museum-care-v45-museum-padded-cart','Müzecilik','muzecilik-v45-museum-care','Koleksiyon bakımı ve kayıt','Malzemeye göre koruma',8,'["v45-museum-padded-cart","v45-museum-metal-fingerprints","v45-museum-silica-gel","v45-museum-wood-offgassing","v45-museum-emergency-plan"]'::jsonb),
('edebiyat-poetry-legacy-10092','lesson:edebiyat-poetry-legacy-10092','Edebiyat','edebiyat-poetry','Şiir biçimleri ve ses','Epik şiir ve Lirik şiir',1,'["legacy-10092","legacy-10093","humanities-epik-siir","humanities-lirik-siir","humanities-pastoral-siir"]'::jsonb),
('edebiyat-poetry-humanities-didaktik-siir','lesson:edebiyat-poetry-humanities-didaktik-siir','Edebiyat','edebiyat-poetry','Şiir biçimleri ve ses','Didaktik şiir ve Satirik şiir',2,'["humanities-didaktik-siir","humanities-satirik-siir","humanities-sone-bicimi","humanities-haiku-gelenegi","humanities-akrostis","humanities-aliterasyon","humanities-asonans","humanities-serbest-nazim"]'::jsonb),
('edebiyat-narrative-humanities-alegori','lesson:edebiyat-narrative-humanities-alegori','Edebiyat','edebiyat-narrative','Anlatım ve söz sanatları','Alegori ve İroni',3,'["humanities-alegori","humanities-ironi","humanities-tesbih","humanities-teshis","humanities-mubalaga"]'::jsonb),
('edebiyat-narrative-humanities-bilinc-akisi','lesson:edebiyat-narrative-humanities-bilinc-akisi','Edebiyat','edebiyat-narrative','Anlatım ve söz sanatları','Bilinç akışı ve İç monolog',4,'["humanities-bilinc-akisi","humanities-ic-monolog","humanities-hakim-anlatici","humanities-kahraman-anlatici","humanities-cerceve-hikaye","humanities-geriye-donus","humanities-onceden-sezdirme"]'::jsonb),
('edebiyat-genres-legacy-10004','lesson:edebiyat-genres-legacy-10004','Edebiyat','edebiyat-genres','Türler, eserler ve yazarlar','Türler, eserler ve yazarlar · Temel bilgiler',5,'["legacy-10004","legacy-10017","legacy-10027","legacy-10037","legacy-10046"]'::jsonb),
('edebiyat-genres-legacy-10057','lesson:edebiyat-genres-legacy-10057','Edebiyat','edebiyat-genres','Türler, eserler ve yazarlar','Türler, eserler ve yazarlar · Temel bilgiler',6,'["legacy-10057","legacy-10094","legacy-10095","legacy-10096","legacy-10097"]'::jsonb),
('edebiyat-genres-humanities-fabl','lesson:edebiyat-genres-humanities-fabl','Edebiyat','edebiyat-genres','Türler, eserler ve yazarlar','Fabl ve Anı',7,'["humanities-fabl","humanities-ani-turu","humanities-biyografi","humanities-gezi-yazisi","humanities-gunluk-turu","humanities-deneme-turu","humanities-tragedya"]'::jsonb),
('edebiyat-v45-literature-reading-v45-literature-enjambment','lesson:edebiyat-v45-literature-reading-v45-literature-enjambment','Edebiyat','edebiyat-v45-literature-reading','Şiirde biçim ve okuma','Dizenin akışını oku',8,'["v45-literature-enjambment","v45-literature-caesura","v45-literature-refrain","v45-literature-end-stopped","v45-literature-couplet"]'::jsonb),
('edebiyat-v45-literature-reading-v45-literature-tercet','lesson:edebiyat-v45-literature-reading-v45-literature-tercet','Edebiyat','edebiyat-v45-literature-reading','Şiirde biçim ve okuma','Biçimi ve konuşmacıyı yorumla',9,'["v45-literature-tercet","v45-literature-blank-verse","v45-literature-ekphrasis","v45-literature-elegy","v45-literature-dramatic-monologue"]'::jsonb),
('psikoloji-memory-legacy-10018','lesson:psikoloji-memory-legacy-10018','Psikoloji','psikoloji-memory','Bellek, dikkat ve biliş','Bellek, dikkat ve biliş · Temel bilgiler',1,'["legacy-10018","legacy-10029","legacy-10035","legacy-10047","legacy-10056"]'::jsonb),
('psikoloji-memory-legacy-10102','lesson:psikoloji-memory-legacy-10102','Psikoloji','psikoloji-memory','Bellek, dikkat ve biliş','Çalışma belleği ve Episodik bellek',2,'["legacy-10102","humanities-calisma-bellegi","humanities-episodik-bellek","humanities-anlamsal-bellek","humanities-islemsel-bellek"]'::jsonb),
('psikoloji-memory-humanities-geri-getirme','lesson:psikoloji-memory-humanities-geri-getirme','Psikoloji','psikoloji-memory','Bellek, dikkat ve biliş','Geri getirme alıştırması ve Gruplama',3,'["humanities-geri-getirme","humanities-gruplama","humanities-proaktif-girisim","humanities-secici-dikkat","humanities-bolunmus-dikkat"]'::jsonb),
('psikoloji-memory-humanities-degisim-korlugu','lesson:psikoloji-memory-humanities-degisim-korlugu','Psikoloji','psikoloji-memory','Bellek, dikkat ve biliş','Değişim körlüğü ve Üstbiliş',4,'["humanities-degisim-korlugu","humanities-ustbilis","humanities-bilissel-yuk","humanities-dogrulama-yanliligi","humanities-erisilebilirlik","humanities-capalama"]'::jsonb),
('psikoloji-learning-legacy-10005','lesson:psikoloji-learning-legacy-10005','Psikoloji','psikoloji-learning','Öğrenme ve güdülenme','Öğrenme ve güdülenme · Temel bilgiler',5,'["legacy-10005","legacy-10068","legacy-10098","legacy-10099","legacy-10100"]'::jsonb),
('psikoloji-learning-legacy-10101','lesson:psikoloji-learning-legacy-10101','Psikoloji','psikoloji-learning','Öğrenme ve güdülenme','Habituasyon ve Olumlu pekiştirme',6,'["legacy-10101","humanities-habituasyon","humanities-olumlu-pekistirme","humanities-olumsuz-pekistirme","humanities-sonme","humanities-gozlemsel-ogrenme","humanities-oz-yeterlik","humanities-icsel-gudulenme"]'::jsonb),
('psikoloji-research-legacy-10103','lesson:psikoloji-research-legacy-10103','Psikoloji','psikoloji-research','Psikolojik araştırma ve ölçme','Korelasyon ve Rastgele atama',7,'["legacy-10103","humanities-korelasyon","humanities-rastgele-atama","humanities-kontrol-grubu","humanities-guvenirlik","humanities-gecerlik","humanities-operasyonel-tanim","humanities-bilgilendirilmis-onam","humanities-bagimsiz-degisken"]'::jsonb),
('astronomi-solar-legacy-10015','lesson:astronomi-solar-legacy-10015','Astronomi','astronomi-solar','Güneş Sistemi ve yörüngeler','Güneş Sistemi ve yörüngeler · Temel bilgiler',1,'["legacy-10015","legacy-10048","legacy-10055","legacy-10104","legacy-10106"]'::jsonb),
('astronomi-solar-legacy-10108','lesson:astronomi-solar-legacy-10108','Astronomi','astronomi-solar','Güneş Sistemi ve yörüngeler','Ay''ın evreleri ve Güneş tutulması',2,'["legacy-10108","science-astronomi-ay-evreleri","science-astronomi-gunes-tutulmasi","science-astronomi-ay-tutulmasi","science-astronomi-kutlecekim-kilidi"]'::jsonb),
('astronomi-solar-science-astronomi-gelgit','lesson:astronomi-solar-science-astronomi-gelgit','Astronomi','astronomi-solar','Güneş Sistemi ve yörüngeler','Gelgitin kaynağı ve Kuyruklu yıldız kuyruğu',3,'["science-astronomi-gelgit","science-astronomi-kuyrukluyildiz","science-astronomi-asteroit-kusagi","science-astronomi-kuiper-kusagi","science-astronomi-oort-bulutu"]'::jsonb),
('astronomi-solar-science-astronomi-ceres','lesson:astronomi-solar-science-astronomi-ceres','Astronomi','astronomi-solar','Güneş Sistemi ve yörüngeler','Ceres ve Ganymede',4,'["science-astronomi-ceres","science-astronomi-ganymede","science-astronomi-titan-atmosfer","science-astronomi-europa-okyanusu","science-astronomi-io-volkanlari","science-astronomi-efemeris-ekliptik","science-astronomi-kepler-ellips","science-astronomi-kepler-alan","science-astronomi-yorungede-serbest-dusus"]'::jsonb),
('astronomi-stars-legacy-10006','lesson:astronomi-stars-legacy-10006','Astronomi','astronomi-stars','Yıldızlar ve evren','Kozmolojik kırmızıya kayma',5,'["legacy-10006","legacy-10026","legacy-10105","legacy-10107","science-astronomi-kozmolojik-kirmizi"]'::jsonb),
('astronomi-stars-science-astronomi-yildiz-spektrum','lesson:astronomi-stars-science-astronomi-yildiz-spektrum','Astronomi','astronomi-stars','Yıldızlar ve evren','Yıldız tayfı ve Yıldız rengi ve sıcaklık',6,'["science-astronomi-yildiz-spektrum","science-astronomi-yildiz-renkleri","science-astronomi-gunes-fuzyon","science-astronomi-beyaz-cuce","science-astronomi-notron-yildizi"]'::jsonb),
('astronomi-stars-science-astronomi-pulsar','lesson:astronomi-stars-science-astronomi-pulsar','Astronomi','astronomi-stars','Yıldızlar ve evren','Pulsar ve Süpernova',7,'["science-astronomi-pulsar","science-astronomi-supernova","science-astronomi-bulutsu","science-astronomi-cift-yildiz","science-astronomi-kozmik-mikrodalga"]'::jsonb),
('astronomi-observations-legacy-10031','lesson:astronomi-observations-legacy-10031','Astronomi','astronomi-observations','Uzaklıklar ve gökbilim gözlemleri','Astronomik birim ve Işık yılı',8,'["legacy-10031","science-astronomi-astronomik-birim","science-astronomi-isik-yili","science-astronomi-yildiz-paralaksi","science-astronomi-otegezegen-gecis","science-astronomi-radyo-teleskop","science-astronomi-uyarlamali-optik"]'::jsonb),
('biyoloji-cells-legacy-10014','lesson:biyoloji-cells-legacy-10014','Biyoloji','biyoloji-cells','Hücre ve yaşamsal süreçler','Hücre ve yaşamsal süreçler · Temel bilgiler',1,'["legacy-10014","legacy-10024","legacy-10032","legacy-10054","legacy-10110"]'::jsonb),
('biyoloji-cells-science-biyoloji-ribozom','lesson:biyoloji-cells-science-biyoloji-ribozom','Biyoloji','biyoloji-cells','Hücre ve yaşamsal süreçler','Ribozomun görevi ve Lizozom',2,'["science-biyoloji-ribozom","science-biyoloji-lizozom","science-biyoloji-golgi","science-biyoloji-granullu-er","science-biyoloji-bitki-duvari"]'::jsonb),
('biyoloji-cells-science-biyoloji-fosfolipit-zar','lesson:biyoloji-cells-science-biyoloji-fosfolipit-zar','Biyoloji','biyoloji-cells','Hücre ve yaşamsal süreçler','Hücre zarı ve Prokaryot hücre',3,'["science-biyoloji-fosfolipit-zar","science-biyoloji-prokaryot","science-biyoloji-osmoz","science-biyoloji-aktif-tasima","science-biyoloji-enzim","science-biyoloji-denaturasyon","science-biyoloji-homeostazi","science-biyoloji-knidosit"]'::jsonb),
('biyoloji-genetics-legacy-10007','lesson:biyoloji-genetics-legacy-10007','Biyoloji','biyoloji-genetics','Kalıtım ve hücre bölünmesi','Kalıtım ve hücre bölünmesi · Temel bilgiler',4,'["legacy-10007","legacy-10043","legacy-10067","legacy-10111","legacy-10113"]'::jsonb),
('biyoloji-genetics-legacy-10114','lesson:biyoloji-genetics-legacy-10114','Biyoloji','biyoloji-genetics','Kalıtım ve hücre bölünmesi','Mitoz ve Mayoz',5,'["legacy-10114","science-biyoloji-mitoz","science-biyoloji-mayoz","science-biyoloji-krossing-over","science-biyoloji-alel","science-biyoloji-kodon","science-biyoloji-transkripsiyon"]'::jsonb),
('biyoloji-living-legacy-10109','lesson:biyoloji-living-legacy-10109','Biyoloji','biyoloji-living','Canlılar, bitkiler ve ekosistem','Mutualizm ve Ayrıştırıcılar',6,'["legacy-10109","legacy-10112","science-biyoloji-mutualizm","science-biyoloji-ayristiricilar","science-biyoloji-ureticiler"]'::jsonb),
('biyoloji-living-science-biyoloji-enerji-akisi','lesson:biyoloji-living-science-biyoloji-enerji-akisi','Biyoloji','biyoloji-living','Canlılar, bitkiler ve ekosistem','Ekosistemde enerji akışı ve Biyoçeşitlilik',7,'["science-biyoloji-enerji-akisi","science-biyoloji-biyocesitlilik","science-biyoloji-virus-konak","science-biyoloji-bakteri-bolunme","science-biyoloji-mantar-kitin"]'::jsonb),
('biyoloji-living-science-biyoloji-liken','lesson:biyoloji-living-science-biyoloji-liken','Biyoloji','biyoloji-living','Canlılar, bitkiler ve ekosistem','Liken ve Ksilem',8,'["science-biyoloji-liken","science-biyoloji-ksilem","science-biyoloji-floem","science-biyoloji-stoma","science-biyoloji-oksin-isik","science-biyoloji-tozlasma","science-biyoloji-kurbaga-baskalasim","science-biyoloji-eklembacakli"]'::jsonb),
('sanat-materials-humanities-fresk','lesson:sanat-materials-humanities-fresk','Sanat','sanat-materials','Teknikler, malzemeler ve yüzey','Fresk ve Mozaik',1,'["humanities-fresk","humanities-mozaik","humanities-vitray","humanities-suluboya","humanities-tempera"]'::jsonb),
('sanat-materials-humanities-lazur','lesson:sanat-materials-humanities-lazur','Sanat','sanat-materials','Teknikler, malzemeler ve yüzey','Lazur katmanı ve Impasto',2,'["humanities-lazur","humanities-impasto","humanities-kolaj","humanities-asamblaj","humanities-rolyef"]'::jsonb),
('sanat-materials-humanities-kuru-kazima','lesson:sanat-materials-humanities-kuru-kazima','Sanat','sanat-materials','Teknikler, malzemeler ve yüzey','Kuru kazıma ve Asitli oyma',3,'["humanities-kuru-kazima","humanities-asitli-oyma","humanities-ahsap-baski","humanities-litografi","humanities-serigrafi","humanities-kaligrafi","humanities-ebru"]'::jsonb),
('sanat-visual-humanities-negatif-alan','lesson:sanat-visual-humanities-negatif-alan','Sanat','sanat-visual','Kompozisyon, ışık ve renk','Negatif alan ve Çizgisel perspektif',4,'["humanities-negatif-alan","humanities-lineer-perspektif","humanities-atmosferik-perspektif","humanities-chiaroscuro","humanities-sfumato"]'::jsonb),
('sanat-visual-humanities-pointilizm','lesson:sanat-visual-humanities-pointilizm','Sanat','sanat-visual','Kompozisyon, ışık ve renk','Pointilizm ve Tamamlayıcı renkler',5,'["humanities-pointilizm","humanities-tamamlayici-renk","humanities-doygunluk","humanities-natürmort","humanities-peyzaj","humanities-otoportre","humanities-kontrapposto"]'::jsonb),
('sanat-history-legacy-10008','lesson:sanat-history-legacy-10008','Sanat','sanat-history','Sanat akımları ve eserler','Sanat akımları ve eserler · Temel bilgiler',6,'["legacy-10008","legacy-10028","legacy-10044","legacy-10058","legacy-10115"]'::jsonb),
('sanat-history-legacy-10116','lesson:sanat-history-legacy-10116','Sanat','sanat-history','Sanat akımları ve eserler','Enstalasyon',7,'["legacy-10116","legacy-10117","legacy-10118","legacy-10119","humanities-enstalasyon"]'::jsonb),
('sanat-v45-art-practices-v45-art-frottage','lesson:sanat-v45-art-practices-v45-art-frottage','Sanat','sanat-v45-art-practices','Yüzeyden mekâna sanat uygulamaları','Yüzeyle görüntü üret',8,'["v45-art-frottage","v45-art-grattage","v45-art-decalcomania","v45-art-photomontage","v45-art-readymade"]'::jsonb),
('sanat-v45-art-practices-v45-art-kinetic','lesson:sanat-v45-art-practices-v45-art-kinetic','Sanat','sanat-v45-art-practices','Yüzeyden mekâna sanat uygulamaları','Hareketi ve mekânı yorumla',9,'["v45-art-kinetic","v45-art-mobile","v45-art-land","v45-art-site-specific","v45-art-performance"]'::jsonb),
('felsefe-argument-humanities-mantik','lesson:felsefe-argument-humanities-mantik','Felsefe','felsefe-argument','Mantık ve akıl yürütme','Mantık ve Tümdengelim',1,'["humanities-mantik","humanities-tumdengelim","humanities-tumevarim","humanities-gecerli-arguman","humanities-saglam-arguman"]'::jsonb),
('felsefe-argument-humanities-ad-hominem','lesson:felsefe-argument-humanities-ad-hominem','Felsefe','felsefe-argument','Mantık ve akıl yürütme','Kişiye saldırı ve Saman adam',2,'["humanities-ad-hominem","humanities-saman-adam","humanities-yanlis-ikilem","humanities-dairesel-akil-yurutme","humanities-kanit-yuku","humanities-ockham"]'::jsonb),
('felsefe-knowledge-legacy-10009','lesson:felsefe-knowledge-legacy-10009','Felsefe','felsefe-knowledge','Bilgi, varlık ve felsefî düşünce','Bilgi, varlık ve felsefî düşünce · Temel bilgiler',3,'["legacy-10009","legacy-10023","legacy-10059","legacy-10120","legacy-10121"]'::jsonb),
('felsefe-knowledge-legacy-10122','lesson:felsefe-knowledge-legacy-10122','Felsefe','felsefe-knowledge','Bilgi, varlık ve felsefî düşünce','Epistemoloji ve Ontoloji',4,'["legacy-10122","legacy-10123","legacy-10124","humanities-epistemoloji","humanities-ontoloji"]'::jsonb),
('felsefe-knowledge-humanities-empirizm','lesson:felsefe-knowledge-humanities-empirizm','Felsefe','felsefe-knowledge','Bilgi, varlık ve felsefî düşünce','Empirizm ve Rasyonalizm',5,'["humanities-empirizm","humanities-rasyonalizm","humanities-suphecilik","humanities-pragmatizm","humanities-determinizm"]'::jsonb),
('felsefe-knowledge-humanities-ozgur-irade','lesson:felsefe-knowledge-humanities-ozgur-irade','Felsefe','felsefe-knowledge','Bilgi, varlık ve felsefî düşünce','Özgür irade ve Dualizm',6,'["humanities-ozgur-irade","humanities-dualizm","humanities-monizm","humanities-fenomenoloji","humanities-varolusculuk","humanities-dusunce-deneyi"]'::jsonb),
('felsefe-ethics-humanities-etik','lesson:felsefe-ethics-humanities-etik','Felsefe','felsefe-ethics','Etik ve değerler','Etik ve Estetik',7,'["humanities-etik","humanities-estetik","humanities-faydacilik","humanities-odev-etigi","humanities-erdem-etigi","humanities-kategorik-buyruk"]'::jsonb),
('felsefe-v45-philosophy-arguments-v45-philosophy-premise','lesson:felsefe-v45-philosophy-arguments-v45-philosophy-premise','Felsefe','felsefe-v45-philosophy-arguments','Argümanlar ve koşullar','Gerekçeleri ve koşulları ayır',8,'["v45-philosophy-premise","v45-philosophy-conclusion","v45-philosophy-necessary-condition","v45-philosophy-sufficient-condition","v45-philosophy-counterexample"]'::jsonb),
('felsefe-v45-philosophy-arguments-v45-philosophy-modus-ponens','lesson:felsefe-v45-philosophy-arguments-v45-philosophy-modus-ponens','Felsefe','felsefe-v45-philosophy-arguments','Argümanlar ve koşullar','Çıkarım biçimlerini değerlendir',9,'["v45-philosophy-modus-ponens","v45-philosophy-modus-tollens","v45-philosophy-affirming-consequent","v45-philosophy-denying-antecedent","v45-philosophy-abduction"]'::jsonb),
('fizik-mechanics-legacy-10125','lesson:fizik-mechanics-legacy-10125','Fizik','fizik-mechanics','Hareket, kuvvet ve enerji','Newton''un ikinci yasası ve Vektörel büyüklük',1,'["legacy-10125","legacy-10129","science-fizik-ikinci-yasa","science-fizik-vektor","science-fizik-is"]'::jsonb),
('fizik-mechanics-science-fizik-kinetik-enerji','lesson:fizik-mechanics-science-fizik-kinetik-enerji','Fizik','fizik-mechanics','Hareket, kuvvet ve enerji','Kinetik enerji ve Yerçekimi potansiyel enerjisi',2,'["science-fizik-kinetik-enerji","science-fizik-potansiyel-enerji","science-fizik-hooke","science-fizik-enerji-korunumu","science-fizik-momentum"]'::jsonb),
('fizik-mechanics-science-fizik-acisal-momentum','lesson:fizik-mechanics-science-fizik-acisal-momentum','Fizik','fizik-mechanics','Hareket, kuvvet ve enerji','Açısal momentum ve Tork',3,'["science-fizik-acisal-momentum","science-fizik-tork","science-fizik-basinc","science-fizik-pascal","science-fizik-kaldirma-kuvveti"]'::jsonb),
('fizik-mechanics-science-fizik-bernoulli','lesson:fizik-mechanics-science-fizik-bernoulli','Fizik','fizik-mechanics','Hareket, kuvvet ve enerji','Bernoulli ilkesi ve Isı iletimi',4,'["science-fizik-bernoulli","science-fizik-isi-iletimi","science-fizik-isi-tasinimi","science-fizik-isil-isinim","science-fizik-oz-isi","science-fizik-gizli-isi"]'::jsonb),
('fizik-waves-legacy-10012','lesson:fizik-waves-legacy-10012','Fizik','fizik-waves','Dalgalar, ses ve ışık','Doppler etkisi',5,'["legacy-10012","legacy-10051","legacy-10127","legacy-10130","science-fizik-doppler"]'::jsonb),
('fizik-waves-science-fizik-dalga-hizi','lesson:fizik-waves-science-fizik-dalga-hizi','Fizik','fizik-waves','Dalgalar, ses ve ışık','Dalga hızı ilişkisi ve Dalga girişimi',6,'["science-fizik-dalga-hizi","science-fizik-girisim","science-fizik-kirinim","science-fizik-polarizasyon","science-fizik-yansima","science-fizik-ince-kenarli-mercek"]'::jsonb),
('fizik-electric-legacy-10041','lesson:fizik-electric-legacy-10041','Fizik','fizik-electric','Elektrik ve modern fizik','Ohm yasası ve Seri devrede akım',7,'["legacy-10041","legacy-10126","legacy-10128","science-fizik-ohm","science-fizik-seri-devre"]'::jsonb),
('fizik-electric-science-fizik-paralel-devre','lesson:fizik-electric-science-fizik-paralel-devre','Fizik','fizik-electric','Elektrik ve modern fizik','Paralel devrede gerilim ve Yüke etki eden manyetik kuvvet',8,'["science-fizik-paralel-devre","science-fizik-manyetik-kuvvet","science-fizik-induksiyon","science-fizik-kondansator","science-fizik-transformator","science-fizik-fotoelektrik","science-fizik-yari-omur"]'::jsonb),
('kimya-atoms-legacy-10033','lesson:kimya-atoms-legacy-10033','Kimya','kimya-atoms','Atomlar, periyodik tablo ve bağlar','Atomlar, periyodik tablo ve bağlar · Temel bilgiler',1,'["legacy-10033","legacy-10052","legacy-10131","legacy-10133","legacy-10134"]'::jsonb),
('kimya-atoms-legacy-10135','lesson:kimya-atoms-legacy-10135','Kimya','kimya-atoms','Atomlar, periyodik tablo ve bağlar','Atom numarası ve İzotop',2,'["legacy-10135","science-kimya-atom-numarasi","science-kimya-izotop","science-kimya-iyon","science-kimya-notr-atom"]'::jsonb),
('kimya-atoms-science-kimya-orbital','lesson:kimya-atoms-science-kimya-orbital','Kimya','kimya-atoms','Atomlar, periyodik tablo ve bağlar','Atomik orbital ve Periyodik tabloda periyot',3,'["science-kimya-orbital","science-kimya-periyot","science-kimya-grup","science-kimya-iyonik-bag","science-kimya-kovalent-bag","science-kimya-metalik-bag","science-kimya-hidrojen-bagi"]'::jsonb),
('kimya-reactions-science-kimya-kutle-numarasi','lesson:kimya-reactions-science-kimya-kutle-numarasi','Kimya','kimya-reactions','Tepkimeler, enerji ve denge','Kütle numarası ve Mol',4,'["science-kimya-kutle-numarasi","science-kimya-mol","science-kimya-molar-kutle","science-kimya-kutle-korunumu","science-kimya-denklestirme"]'::jsonb),
('kimya-reactions-science-kimya-ekzotermik','lesson:kimya-reactions-science-kimya-ekzotermik','Kimya','kimya-reactions','Tepkimeler, enerji ve denge','Ekzotermik tepkime ve Endotermik tepkime',5,'["science-kimya-ekzotermik","science-kimya-endotermik","science-kimya-dinamik-denge","science-kimya-le-chatelier","science-kimya-redoks","science-kimya-elektroliz","science-kimya-galvanik-hucre","science-kimya-elektrolit"]'::jsonb),
('kimya-materials-legacy-10013','lesson:kimya-materials-legacy-10013','Kimya','kimya-materials','Çözeltiler, karışımlar ve organik kimya','Doygun çözelti ve Damıtma',6,'["legacy-10013","legacy-10132","legacy-10136","science-kimya-doygun-cozelti","science-kimya-damitma"]'::jsonb),
('kimya-materials-science-kimya-kromatografi','lesson:kimya-materials-science-kimya-kromatografi','Kimya','kimya-materials','Çözeltiler, karışımlar ve organik kimya','Kromatografi ve Süzme',7,'["science-kimya-kromatografi","science-kimya-suzme","science-kimya-alasim","science-kimya-polimer","science-kimya-hidrokarbon","science-kimya-alkol-hidroksil","science-kimya-izomer","science-kimya-tampon","science-kimya-ideal-gaz"]'::jsonb),
('matematik-numbers-legacy-10016','lesson:matematik-numbers-legacy-10016','Matematik','matematik-numbers','Sayılar, işlemler ve cebir','Sayılar, işlemler ve cebir · Temel bilgiler',1,'["legacy-10016","legacy-10053","legacy-10139","legacy-10141","legacy-10142"]'::jsonb),
('matematik-numbers-science-matematik-rasyonel','lesson:matematik-numbers-science-matematik-rasyonel','Matematik','matematik-numbers','Sayılar, işlemler ve cebir','Rasyonel sayı ve Modüler aritmetik',2,'["science-matematik-rasyonel","science-matematik-moduler-aritmetik","science-matematik-mutlak-deger","science-matematik-carpma-tersi","science-matematik-kesir-toplama"]'::jsonb),
('matematik-numbers-science-matematik-yuzde','lesson:matematik-numbers-science-matematik-yuzde','Matematik','matematik-numbers','Sayılar, işlemler ve cebir','Yüzde ve Doğru orantı',3,'["science-matematik-yuzde","science-matematik-dogru-oranti","science-matematik-ters-oranti","science-matematik-us-carpimi","science-matematik-logaritma"]'::jsonb),
('matematik-numbers-science-matematik-kume-kesisim','lesson:matematik-numbers-science-matematik-kume-kesisim','Matematik','matematik-numbers','Sayılar, işlemler ve cebir','Kümelerin kesişimi ve Fonksiyon',4,'["science-matematik-kume-kesisim","science-matematik-fonksiyon","science-matematik-birebir","science-matematik-diskriminant","science-matematik-faktoriyel","science-matematik-asal-carpan","science-matematik-sanal-birim"]'::jsonb),
('matematik-geometry-legacy-10137','lesson:matematik-geometry-legacy-10137','Matematik','matematik-geometry','Geometri ve değişim','Doğrunun eğimi ve Koordinat düzleminde uzaklık',5,'["legacy-10137","legacy-10138","legacy-10140","science-matematik-egim","science-matematik-iki-nokta-uzaklik"]'::jsonb),
('matematik-geometry-science-matematik-ucgen-alani','lesson:matematik-geometry-science-matematik-ucgen-alani','Matematik','matematik-geometry','Geometri ve değişim','Üçgenin alanı ve Benzer şekillerde alan',6,'["science-matematik-ucgen-alani","science-matematik-benzerlik","science-matematik-daire-alani","science-matematik-yay-radyan","science-matematik-turev","science-matematik-integral","science-matematik-limit","science-matematik-graf-derece"]'::jsonb),
('matematik-probability-science-matematik-tumleyen-olasilik','lesson:matematik-probability-science-matematik-tumleyen-olasilik','Matematik','matematik-probability','Olasılık ve istatistik','Tümleyen olay ve Bağımsız olaylar',7,'["science-matematik-tumleyen-olasilik","science-matematik-bagimsiz-olay","science-matematik-aritmetik-ortalama","science-matematik-medyan","science-matematik-mod","science-matematik-varyans","science-matematik-permutasyon","science-matematik-kombinasyon"]'::jsonb),
('tip-circulation-legacy-10144','lesson:tip-circulation-legacy-10144','Tıp','tip-circulation','Solunum, kan ve dolaşım','Alveollerde gaz alışverişi ve Diyafram',1,'["legacy-10144","legacy-10145","science-tip-alveol","science-tip-diyafram","science-tip-hemoglobin"]'::jsonb),
('tip-circulation-science-tip-alyuvar-cekirdek','lesson:tip-circulation-science-tip-alyuvar-cekirdek','Tıp','tip-circulation','Solunum, kan ve dolaşım','Olgun alyuvar ve Akyuvarlar',2,'["science-tip-alyuvar-cekirdek","science-tip-akyuvar","science-tip-sinoatriyal-dugum","science-tip-kalp-kapaklari","science-tip-atardamar","science-tip-kucuk-dolasim","science-tip-kilcal-damar","science-tip-lenf-sistemi","science-tip-dalak"]'::jsonb),
('tip-organs-legacy-10040','lesson:tip-organs-legacy-10040','Tıp','tip-organs','Organlar, sindirim ve iç denge','Nefron',3,'["legacy-10040","legacy-10146","legacy-10147","legacy-10148","science-tip-nefron"]'::jsonb),
('tip-organs-science-tip-glomerulus','lesson:tip-organs-science-tip-glomerulus','Tıp','tip-organs','Organlar, sindirim ve iç denge','Glomerül süzmesi ve Safranın görevi',4,'["science-tip-glomerulus","science-tip-safra","science-tip-safra-kesesi","science-tip-villus","science-tip-peristaltizm","science-tip-pepsin","science-tip-tiroid-iyot","science-tip-adh","science-tip-hipotalamus"]'::jsonb),
('tip-nerves-legacy-10019','lesson:tip-nerves-legacy-10019','Tıp','tip-nerves','Sinir, duyu ve hareket','Beyincik ve Refleks yayı',5,'["legacy-10019","legacy-10060","legacy-10143","science-tip-beyincik","science-tip-refleks-yayi"]'::jsonb),
('tip-nerves-science-tip-miyelin','lesson:tip-nerves-science-tip-miyelin','Tıp','tip-nerves','Sinir, duyu ve hareket','Miyelin ve Kimyasal sinaps',6,'["science-tip-miyelin","science-tip-sinaps","science-tip-retina","science-tip-cubuk-koni","science-tip-koklea"]'::jsonb),
('tip-nerves-science-tip-vestibuler','lesson:tip-nerves-science-tip-vestibuler','Tıp','tip-nerves','Sinir, duyu ve hareket','Vestibüler sistem ve Kırmızı kemik iliği',7,'["science-tip-vestibuler","science-tip-kemik-iligi","science-tip-eklem-kikirdagi","science-tip-tendon","science-tip-ligament","science-tip-kayan-filament"]'::jsonb),
('muzik-sound-humanities-tempo','lesson:muzik-sound-humanities-tempo','Müzik','muzik-sound','Ritim, melodi ve ses yapısı','Tempo ve Ritim',1,'["humanities-tempo","humanities-ritim","humanities-olcu","humanities-melodi","humanities-armoni"]'::jsonb),
('muzik-sound-humanities-tini','lesson:muzik-sound-humanities-tini','Müzik','muzik-sound','Ritim, melodi ve ses yapısı','Tını ve Oktav',2,'["humanities-tini","humanities-oktav","humanities-yarim-ses","humanities-major-dizi","humanities-pentatonik"]'::jsonb),
('muzik-sound-humanities-kromatik-dizi','lesson:muzik-sound-humanities-kromatik-dizi','Müzik','muzik-sound','Ritim, melodi ve ses yapısı','Kromatik dizi ve Monofoni',3,'["humanities-kromatik-dizi","humanities-monofoni","humanities-polifoni","humanities-homofoni","humanities-kanon","humanities-fug"]'::jsonb),
('muzik-expression-legacy-10152','lesson:muzik-expression-legacy-10152','Müzik','muzik-expression','Nota, ifade ve icra','Senkop ve Staccato',4,'["legacy-10152","humanities-senkop","humanities-staccato","humanities-legato","humanities-crescendo"]'::jsonb),
('muzik-expression-humanities-diminuendo','lesson:muzik-expression-humanities-diminuendo','Müzik','muzik-expression','Nota, ifade ve icra','Diminuendo ve Fermata',5,'["humanities-diminuendo","humanities-fermata","humanities-sus-isareti","humanities-anahtar","humanities-transpozisyon","humanities-tremolo","humanities-makam","humanities-usul"]'::jsonb),
('muzik-instruments-legacy-10020','lesson:muzik-instruments-legacy-10020','Müzik','muzik-instruments','Çalgılar ve müzik tarihi','Klavsen ve Klarnetin kamışı',6,'["legacy-10020","legacy-10061","legacy-10149","legacy-10150","legacy-10151","legacy-10153","humanities-klavsen","humanities-klarnet-kamis"]'::jsonb),
('muzik-v45-music-reading-v45-music-dotted-note','lesson:muzik-v45-music-reading-v45-music-dotted-note','Müzik','muzik-v45-music-reading','Nota okuma ve armonik ilişkiler','Süreleri ve notaları oku',7,'["v45-music-dotted-note","v45-music-tie","v45-music-ledger-line","v45-music-enharmonic","v45-music-key-signature"]'::jsonb),
('muzik-v45-music-reading-v45-music-triplet','lesson:muzik-v45-music-reading-v45-music-triplet','Müzik','muzik-v45-music-reading','Nota okuma ve armonik ilişkiler','Ritim ve akor ilişkilerini çöz',8,'["v45-music-triplet","v45-music-triad","v45-music-chord-inversion","v45-music-relative-minor","v45-music-half-cadence"]'::jsonb),
('mimari-structure-legacy-10022','lesson:mimari-structure-legacy-10022','Mimari','mimari-structure','Çizim ve taşıyıcı yapılar','Kat planı ve Cephe çizimi',1,'["legacy-10022","humanities-kat-plani","humanities-cephe-cizimi","humanities-mimari-kesit","humanities-olcek"]'::jsonb),
('mimari-structure-humanities-konsol','lesson:mimari-structure-humanities-konsol','Mimari','mimari-structure','Çizim ve taşıyıcı yapılar','Konsol ve Taşıyıcı duvar',2,'["humanities-konsol","humanities-tasiyici-duvar","humanities-giydirme-cephe","humanities-kubbe","humanities-besik-tonoz","humanities-capraz-tonoz","humanities-pandantif","humanities-kilit-tasi","humanities-lento"]'::jsonb),
('mimari-spaces-legacy-10065','lesson:mimari-spaces-legacy-10065','Mimari','mimari-spaces','Mekânlar ve tarihî mimari','Mekânlar ve tarihî mimari · Temel bilgiler',3,'["legacy-10065","legacy-10154","legacy-10155","legacy-10156","legacy-10157"]'::jsonb),
('mimari-spaces-legacy-10158','lesson:mimari-spaces-legacy-10158','Mimari','mimari-spaces','Mekânlar ve tarihî mimari','Oculus ve Atrium',4,'["legacy-10158","humanities-oculus","humanities-atrium","humanities-avlu","humanities-eyvan"]'::jsonb),
('mimari-spaces-humanities-revak','lesson:mimari-spaces-humanities-revak','Mimari','mimari-spaces','Mekânlar ve tarihî mimari','Revak ve Pilaster',5,'["humanities-revak","humanities-pilaster","humanities-sutun-basligi","humanities-bauhaus","humanities-brutalizm","humanities-yerel-mimari"]'::jsonb),
('mimari-sustainability-humanities-rampa','lesson:mimari-sustainability-humanities-rampa','Mimari','mimari-sustainability','Erişilebilir ve sürdürülebilir tasarım','Rampa ve Çapraz havalandırma',6,'["humanities-rampa","humanities-capraz-havalandirma","humanities-gunes-kirici","humanities-yesil-cati","humanities-pasif-gunes","humanities-yeniden-islevlendirme","humanities-moduler-tasarim"]'::jsonb),
('mimari-v45-architecture-elements-v45-architecture-doric','lesson:mimari-v45-architecture-elements-v45-architecture-doric','Mimari','mimari-v45-architecture-elements','Klasik öğeler ve mekân okuma','Klasik düzenleri tanı',7,'["v45-architecture-doric","v45-architecture-ionic","v45-architecture-corinthian","v45-architecture-entablature","v45-architecture-architrave"]'::jsonb),
('mimari-v45-architecture-elements-v45-architecture-frieze','lesson:mimari-v45-architecture-elements-v45-architecture-frieze','Mimari','mimari-v45-architecture-elements','Klasik öğeler ve mekân okuma','Cepheyi ve iç mekânı oku',8,'["v45-architecture-frieze","v45-architecture-cornice","v45-architecture-pediment","v45-architecture-nave","v45-architecture-clerestory"]'::jsonb),
('teknoloji-software-legacy-10038','lesson:teknoloji-software-legacy-10038','Teknoloji','teknoloji-software','Programlama ve bilgisayar','Çözümün adımları',1,'["legacy-10038","legacy-10160","legacy-10163","legacy-10164","social-algoritma"]'::jsonb),
('teknoloji-software-social-akis-semasi','lesson:teknoloji-software-social-akis-semasi','Teknoloji','teknoloji-software','Programlama ve bilgisayar','Adımları çizmek ve Programda adlandırılan değer',2,'["social-akis-semasi","social-degisken","social-dongu","social-kosullu-ifade","social-ikili-sistem"]'::jsonb),
('teknoloji-software-social-mantik-ve','lesson:teknoloji-software-social-mantik-ve','Teknoloji','teknoloji-software','Programlama ve bilgisayar','İki koşul da doğruysa ve Çalışırken kullanılan bellek',3,'["social-mantik-ve","social-ram","social-rom","social-ssd","social-isletim-sistemi"]'::jsonb),
('teknoloji-software-social-derleyici','lesson:teknoloji-software-social-derleyici','Teknoloji','teknoloji-software','Programlama ve bilgisayar','Kodu başka biçime çevirmek ve Yazılım hatasını bulmak',4,'["social-derleyici","social-hata-ayiklama","social-api","social-acik-kaynak","social-surum-kontrolu","social-veritabani-anahtar"]'::jsonb),
('teknoloji-networks-legacy-10064','lesson:teknoloji-networks-legacy-10064','Teknoloji','teknoloji-networks','Ağlar ve bağlantılar','Alan adını adrese çevirmek ve Ağdaki adres',5,'["legacy-10064","legacy-10159","legacy-10161","social-dns","social-ip-adresi"]'::jsonb),
('teknoloji-networks-social-router','lesson:teknoloji-networks-social-router','Teknoloji','teknoloji-networks','Ağlar ve bağlantılar','Ağlar arasında yönlendirme ve Yakındaki aygıtların ağı',6,'["social-router","social-lan","social-gecikme","social-bant-genisligi","social-wifi","social-fiber","social-usb","social-bluetooth","social-gps"]'::jsonb),
('teknoloji-data-legacy-10162','lesson:teknoloji-data-legacy-10162','Teknoloji','teknoloji-data','Dijital medya ve güvenlik','İki boyutlu kod ve Raster görüntünün parçaları',7,'["legacy-10162","social-qr","social-piksel","social-vektor","social-rgb"]'::jsonb),
('teknoloji-data-social-kayipsiz-sikistirma','lesson:teknoloji-data-social-kayipsiz-sikistirma','Teknoloji','teknoloji-data','Dijital medya ve güvenlik','Veriyi aynen geri getirmek ve Boyut için ayrıntı azaltmak',8,'["social-kayipsiz-sikistirma","social-kayipli-sikistirma","social-yedekleme","social-oltalama","social-mfa","social-hash","social-sifreleme","social-uc-boyutlu-baski"]'::jsonb),
('english-u1-l1','lesson:english-u1-l1','İngilizce','english-u1','Selamlaşma ve zamirler','Selamlaşma ve kibar ifadeler',1,'["english-hello","english-good-morning","english-good-night","english-thank-you","english-please"]'::jsonb),
('english-u1-l2','lesson:english-u1-l2','İngilizce','english-u1','Selamlaşma ve zamirler','Özne zamirleri',2,'["english-subject-i","english-subject-she","english-subject-they","english-subject-we","english-subject-you"]'::jsonb),
('english-u2-l1','lesson:english-u2-l1','İngilizce','english-u2','To be ve iyelik','To be: olumlu, olumsuz ve soru',3,'["english-be-am","english-be-is","english-be-are","english-be-negative","english-be-question"]'::jsonb),
('english-u2-l2','lesson:english-u2-l2','İngilizce','english-u2','To be ve iyelik','İyelik sıfatları',4,'["english-possessive-my","english-possessive-your","english-possessive-his","english-possessive-our","english-possessive-its"]'::jsonb),
('english-u3-l1','lesson:english-u3-l1','İngilizce','english-u3','Artikeller ve çoğullar','Artikeller ve çoğula giriş',5,'["english-article-a","english-article-an","english-article-hour","english-article-the","english-plural-books"]'::jsonb),
('english-u3-l2','lesson:english-u3-l2','İngilizce','english-u3','Artikeller ve çoğullar','Çoğullar ve miktar',6,'["english-plural-boxes","english-plural-children","english-plural-women","english-quantity-many","english-quantity-much"]'::jsonb),
('english-u4-l1','lesson:english-u4-l1','İngilizce','english-u4','Present simple','Present simple: fiil ve soru',7,'["english-simple-drinks","english-simple-goes","english-simple-studies","english-simple-do-question","english-simple-does-question"]'::jsonb),
('english-u4-l2','lesson:english-u4-l2','İngilizce','english-u4','Present simple','Olumsuzluk ve sıklık',8,'["english-simple-dont","english-simple-doesnt","english-simple-usually","english-simple-never","english-simple-has"]'::jsonb),
('english-u5-l1','lesson:english-u5-l1','İngilizce','english-u5','Present continuous','Şimdiki zaman biçimleri',9,'["english-continuous-am","english-continuous-is","english-continuous-are","english-continuous-running","english-continuous-making"]'::jsonb),
('english-u5-l2','lesson:english-u5-l2','İngilizce','english-u5','Present continuous','Şimdiki zaman kullanımı',10,'["english-continuous-lying","english-continuous-question","english-continuous-negative","english-continuous-now","english-continuous-habit-contrast"]'::jsonb),
('english-u6-l1','lesson:english-u6-l1','İngilizce','english-u6','Past simple','Geçmiş zaman fiilleri',11,'["english-past-walked","english-past-watched","english-past-went","english-past-bought","english-past-had"]'::jsonb),
('english-u6-l2','lesson:english-u6-l2','İngilizce','english-u6','Past simple','Geçmiş zaman: soru ve olumsuz',12,'["english-past-was","english-past-were","english-past-did-question","english-past-didnt","english-past-yesterday"]'::jsonb),
('english-u7-l1','lesson:english-u7-l1','İngilizce','english-u7','Gelecek planları','Gelecek: teklif, söz ve soru',13,'["english-future-going-to","english-future-will-offer","english-future-will-promise","english-future-wont","english-future-will-question"]'::jsonb),
('english-u7-l2','lesson:english-u7-l2','İngilizce','english-u7','Gelecek planları','Gelecek planları ve zaman',14,'["english-future-arrangement","english-future-schedule","english-future-evidence","english-future-tomorrow","english-future-time-clause"]'::jsonb),
('english-u8-l1','lesson:english-u8-l1','İngilizce','english-u8','Modal fiiller','Beceri ve tavsiye',15,'["english-modal-can","english-modal-cant","english-modal-could-past","english-modal-should","english-modal-shouldnt"]'::jsonb),
('english-u8-l2','lesson:english-u8-l2','İngilizce','english-u8','Modal fiiller','Zorunluluk, izin ve ihtimal',16,'["english-modal-must","english-modal-mustnt","english-modal-no-obligation","english-modal-may","english-modal-might"]'::jsonb),
('english-u9-l1','lesson:english-u9-l1','İngilizce','english-u9','Yer ve zaman edatları','Yer edatları',17,'["english-preposition-in","english-preposition-on","english-preposition-at-place","english-preposition-under","english-preposition-between"]'::jsonb),
('english-u9-l2','lesson:english-u9-l2','İngilizce','english-u9','Yer ve zaman edatları','Konum ve zaman edatları',18,'["english-preposition-next-to","english-preposition-front","english-preposition-at-time","english-preposition-on-day","english-preposition-in-month"]'::jsonb),
('english-u10-l1','lesson:english-u10-l1','İngilizce','english-u10','Karşılaştırmalar','Karşılaştırma biçimleri',19,'["english-comparative-taller","english-comparative-bigger","english-comparative-cheaper","english-comparative-more-interesting","english-comparative-better"]'::jsonb),
('english-u10-l2','lesson:english-u10-l2','İngilizce','english-u10','Karşılaştırmalar','Üstünlük ve eşitlik',20,'["english-comparative-worse","english-comparative-than","english-superlative-tallest","english-superlative-most","english-equal-as"]'::jsonb),
('english-u11-l1','lesson:english-u11-l1','İngilizce','english-u11','Günlük kelimeler','Günlük yaşam kelimeleri',21,'["english-vocab-receipt","english-vocab-recipe","english-vocab-borrow","english-vocab-lend","english-vocab-appointment"]'::jsonb),
('english-u11-l2','lesson:english-u11-l2','İngilizce','english-u11','Günlük kelimeler','Yolculuk ve yön tarifleri',22,'["english-vocab-ingredients","english-vocab-platform","english-vocab-luggage","english-vocab-turn-left","english-vocab-excuse-me"]'::jsonb),
('english-u12-l1','lesson:english-u12-l1','İngilizce','english-u12','B1 cümle bağlantıları','Present perfect ve koşula giriş',23,'["english-perfect-have","english-perfect-has","english-perfect-since","english-perfect-for","english-conditional-first"]'::jsonb),
('english-u12-l2','lesson:english-u12-l2','İngilizce','english-u12','B1 cümle bağlantıları','Koşullar ve cümle bağlantıları',24,'["english-conditional-zero","english-link-because","english-link-although","english-link-unless","english-link-who"]'::jsonb),
('english-v45-english-context-l1','lesson:english-v45-english-context-l1','İngilizce','english-v45-english-context','Mesajları oku, bağlama göre yaz','Günlük mesajı doğru yaz',25,'["v45-english-message-dont","v45-english-message-were","v45-english-message-its","v45-english-possessive-its","v45-english-invitation-writing"]'::jsonb),
('english-v45-english-context-l2','lesson:english-v45-english-context-l2','İngilizce','english-v45-english-context','Mesajları oku, bağlama göre yaz','Bağlamdan anlamı çöz',26,'["v45-english-has-in-context","v45-english-would-in-context","v45-english-had-in-context","v45-english-contrast-writing","v45-english-purpose-reading"]'::jsonb)
on conflict(lesson_id) do update set test_id=excluded.test_id,course=excluded.course,unit_id=excluded.unit_id,unit_title=excluded.unit_title,title=excluded.title,ordinal=excluded.ordinal,fact_keys=excluded.fact_keys;
insert into lessogro_private.account_questions(question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy) values
('legacy-10000',10000,'Tarih','Kaime','["Kaime"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10001',10001,'Coğrafya','Doğu','["Doğu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10002',10002,'Vatandaşlık','5','["5"]'::jsonb,'tr','{}'::jsonb),
('legacy-10003',10003,'Müzecilik','Ashmolean','["Ashmolean"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10004',10004,'Edebiyat','Şemsettin','["Şemsettin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10005',10005,'Psikoloji','Klasik','["Klasik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10006',10006,'Astronomi','Delik','["Delik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10007',10007,'Biyoloji','DNA','["DNA"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10008',10008,'Sanat','kaşlar','["kaşlar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10009',10009,'Felsefe','Platon','["Platon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10010',10010,'Tarih','Kadeş','["Kadeş"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10011',10011,'Coğrafya','Mariana','["Mariana"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10012',10012,'Fizik','ışık','["ışık"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10013',10013,'Kimya','yoğun','["yoğun"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10014',10014,'Biyoloji','bakır','["bakır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10015',10015,'Astronomi','Uranüs','["Uranüs"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10016',10016,'Matematik','Hintli','["Hintli"]'::jsonb,'tr','{}'::jsonb),
('legacy-10017',10017,'Edebiyat','Cervantes','["Cervantes"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10018',10018,'Psikoloji','Mandela','["Mandela"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10019',10019,'Tıp','Masseter','["Masseter"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10020',10020,'Müzik','işitme','["işitme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10021',10021,'Tarih','kızaklar','["kızaklar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10022',10022,'Mimari','genleştiği','["genleştiği"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10023',10023,'Felsefe','Descartes','["Descartes"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10024',10024,'Biyoloji','206','["206"]'::jsonb,'tr','{}'::jsonb),
('legacy-10025',10025,'Coğrafya','tuzludur','["tuzludur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10026',10026,'Astronomi','fotonun','["fotonun"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10027',10027,'Edebiyat','Eylül','["Eylül"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10028',10028,'Sanat','ölümünden','["ölümünden"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10029',10029,'Psikoloji','Zeigarnik','["Zeigarnik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10030',10030,'Tarih','Sakarya','["Sakarya"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10031',10031,'Astronomi','santimetre','["santimetre"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10032',10032,'Biyoloji','watt','["watt"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10033',10033,'Kimya','karbondan','["karbondan"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10034',10034,'Coğrafya','Amazon','["Amazon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10035',10035,'Psikoloji','Dunning','["Dunning"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10036',10036,'Tarih','Göbeklitepe','["Göbeklitepe"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10037',10037,'Edebiyat','Prens','["Prens"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10038',10038,'Teknoloji','Lovelace','["Lovelace"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10039',10039,'Müzecilik','1989','["1989"]'::jsonb,'tr','{}'::jsonb),
('legacy-10040',10040,'Tıp','Plasebo','["Plasebo"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10041',10041,'Fizik','Dolanıklık','["Dolanıklık"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10042',10042,'Tarih','1215','["1215"]'::jsonb,'tr','{}'::jsonb),
('legacy-10043',10043,'Biyoloji','bağımsız','["bağımsız"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10044',10044,'Sanat','Davut','["Davut"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10045',10045,'Coğrafya','Atacama','["Atacama"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10046',10046,'Edebiyat','Shakespeare','["Shakespeare"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10047',10047,'Psikoloji','Bilişsel','["Bilişsel"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10048',10048,'Astronomi','Jüpiter','["Jüpiter"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10049',10049,'Tarih','330','["330"]'::jsonb,'tr','{}'::jsonb),
('legacy-10050',10050,'Coğrafya','11','["11"]'::jsonb,'tr','{}'::jsonb),
('legacy-10051',10051,'Fizik','suda','["suda"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10052',10052,'Kimya','Mendeleyev','["Mendeleyev"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10053',10053,'Matematik','irrasyoneldir','["irrasyoneldir"]'::jsonb,'tr','{}'::jsonb),
('legacy-10054',10054,'Biyoloji','deridir','["deridir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10055',10055,'Astronomi','Olympus','["Olympus"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10056',10056,'Psikoloji','Aralıklı','["Aralıklı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10057',10057,'Edebiyat','Karabibik','["Karabibik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10058',10058,'Sanat','Munch','["Munch"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10059',10059,'Felsefe','Mağara','["Mağara"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10060',10060,'Tıp','milyar','["milyar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10061',10061,'Müzik','çelik','["çelik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10062',10062,'Vatandaşlık','18','["18"]'::jsonb,'tr','{}'::jsonb),
('legacy-10063',10063,'Müzecilik','Hümayun','["Hümayun"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10064',10064,'Teknoloji','1969','["1969"]'::jsonb,'tr','{}'::jsonb),
('legacy-10065',10065,'Mimari','sivri','["sivri"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10066',10066,'Tarih','çivi','["çivi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10067',10067,'Biyoloji','haplodiploidi','["haplodiploidi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10068',10068,'Psikoloji','melatonin','["melatonin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10069',10069,'Tarih','1071','["1071"]'::jsonb,'tr','{}'::jsonb),
('legacy-10070',10070,'Tarih','1453','["1453"]'::jsonb,'tr','{}'::jsonb),
('legacy-10071',10071,'Tarih','1789','["1789"]'::jsonb,'tr','{}'::jsonb),
('legacy-10072',10072,'Tarih','Lozan','["Lozan"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10073',10073,'Tarih','Osman','["Osman"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10074',10074,'Tarih','Samsun','["Samsun"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10075',10075,'Tarih','1915','["1915"]'::jsonb,'tr','{}'::jsonb),
('legacy-10076',10076,'Coğrafya','Ağrı','["Ağrı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10077',10077,'Coğrafya','Kızılırmak','["Kızılırmak"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10078',10078,'Coğrafya','Pasifik','["Pasifik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10079',10079,'Coğrafya','Ekvator','["Ekvator"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10080',10080,'Coğrafya','And','["And"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10081',10081,'Coğrafya','Van','["Van"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10082',10082,'Vatandaşlık','1923','["1923"]'::jsonb,'tr','{}'::jsonb),
('legacy-10083',10083,'Vatandaşlık','iki','["iki"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10084',10084,'Vatandaşlık','600','["600"]'::jsonb,'tr','{}'::jsonb),
('legacy-10085',10085,'Vatandaşlık','Danıştay','["Danıştay"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10086',10086,'Vatandaşlık','18','["18"]'::jsonb,'tr','{}'::jsonb),
('legacy-10087',10087,'Müzecilik','1924','["1924"]'::jsonb,'tr','{}'::jsonb),
('legacy-10088',10088,'Müzecilik','ICOM','["ICOM"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10089',10089,'Müzecilik','Louvre','["Louvre"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10090',10090,'Müzecilik','önleyici','["önleyici"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10091',10091,'Müzecilik','envanter','["envanter"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10092',10092,'Edebiyat','gazeldir','["gazeldir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10093',10093,'Edebiyat','ilahilerle','["ilahilerle"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10094',10094,'Edebiyat','Göktürkler','["Göktürkler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10095',10095,'Edebiyat','Silistre','["Silistre"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10096',10096,'Edebiyat','Hugo','["Hugo"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10097',10097,'Edebiyat','Feride','["Feride"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10098',10098,'Psikoloji','psikanalizin','["psikanalizin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10099',10099,'Psikoloji','fizyolojik','["fizyolojik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10100',10100,'Psikoloji','Piaget','["Piaget"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10101',10101,'Psikoloji','Skinner','["Skinner"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10102',10102,'Psikoloji','Stroop','["Stroop"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10103',10103,'Psikoloji','Milgram','["Milgram"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10104',10104,'Astronomi','Venüs','["Venüs"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10105',10105,'Astronomi','sarmal','["sarmal"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10106',10106,'Astronomi','8','["8"]'::jsonb,'tr','{}'::jsonb),
('legacy-10107',10107,'Astronomi','demir','["demir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10108',10108,'Astronomi','buz','["buz"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10109',10109,'Biyoloji','karbondioksit','["karbondioksit"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10110',10110,'Biyoloji','mitokondridir','["mitokondridir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10111',10111,'Biyoloji','1953','["1953"]'::jsonb,'tr','{}'::jsonb),
('legacy-10112',10112,'Biyoloji','evrensel','["evrensel"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10113',10113,'Biyoloji','Darwin','["Darwin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10114',10114,'Biyoloji','bezelye','["bezelye"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10115',10115,'Sanat','Milano','["Milano"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10116',10116,'Sanat','Kübizm','["Kübizm"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10117',10117,'Sanat','Empresyonizm','["Empresyonizm"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10118',10118,'Sanat','İtalya','["İtalya"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10119',10119,'Sanat','Sürrealizm','["Sürrealizm"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10120',10120,'Felsefe','İskender','["İskender"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10121',10121,'Felsefe','eleştiricilik','["eleştiricilik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10122',10122,'Felsefe','Thales','["Thales"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10123',10123,'Felsefe','ebelik','["ebelik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10124',10124,'Felsefe','Nietzsche','["Nietzsche"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10125',10125,'Fizik','eylemsizlik','["eylemsizlik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10126',10126,'Fizik','amperdir','["amperdir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10127',10127,'Fizik','boşlukta','["boşlukta"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10128',10128,'Fizik','Einstein','["Einstein"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10129',10129,'Fizik','kelvindir','["kelvindir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10130',10130,'Fizik','kırılma','["kırılma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10131',10131,'Kimya','hidrojendir','["hidrojendir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10132',10132,'Kimya','7','["7"]'::jsonb,'tr','{}'::jsonb),
('legacy-10133',10133,'Kimya','sodyum','["sodyum"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10134',10134,'Kimya','Au','["Au"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10135',10135,'Kimya','oksijen','["oksijen"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10136',10136,'Kimya','süblimleşme','["süblimleşme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10137',10137,'Matematik','Pisagor','["Pisagor"]'::jsonb,'tr','{}'::jsonb),
('legacy-10138',10138,'Matematik','çapına','["çapına"]'::jsonb,'tr','{}'::jsonb),
('legacy-10139',10139,'Matematik','2','["2"]'::jsonb,'tr','{}'::jsonb),
('legacy-10140',10140,'Matematik','180','["180"]'::jsonb,'tr','{}'::jsonb),
('legacy-10141',10141,'Matematik','Fibonacci','["Fibonacci"]'::jsonb,'tr','{}'::jsonb),
('legacy-10142',10142,'Matematik','sıfırıncı','["sıfırıncı"]'::jsonb,'tr','{}'::jsonb),
('legacy-10143',10143,'Tıp','femurdur','["femurdur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10144',10144,'Tıp','trombosit','["trombosit"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10145',10145,'Tıp','kulakçık','["kulakçık"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10146',10146,'Tıp','Fleming','["Fleming"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10147',10147,'Tıp','pankreasta','["pankreasta"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10148',10148,'Tıp','Jenner','["Jenner"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10149',10149,'Müzik','Mozart','["Mozart"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10150',10150,'Müzik','Vivaldi','["Vivaldi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10151',10151,'Müzik','yaylı','["yaylı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10152',10152,'Müzik','forte','["forte"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10153',10153,'Müzik','Bağlama','["Bağlama"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10154',10154,'Mimari','Selimiye','["Selimiye"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10155',10155,'Mimari','537','["537"]'::jsonb,'tr','{}'::jsonb),
('legacy-10156',10156,'Mimari','Pisa','["Pisa"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10157',10157,'Mimari','savunma','["savunma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10158',10158,'Mimari','süslü','["süslü"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10159',10159,'Teknoloji','1989','["1989"]'::jsonb,'tr','{}'::jsonb),
('legacy-10160',10160,'Teknoloji','işlemci','["işlemci"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10161',10161,'Teknoloji','paketler','["paketler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10162',10162,'Teknoloji','şifrelenerek','["şifrelenerek"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10163',10163,'Teknoloji','öğrenmesi','["öğrenmesi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('legacy-10164',10164,'Teknoloji','bayt','["bayt"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-astronomik-birim',3265838140,'Astronomi','Astronomik birim','["astronomik birim"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-isik-yili',294754969,'Astronomi','Işık yılı','["uzaklık"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-yildiz-paralaksi',2067667271,'Astronomi','Yıldız paralaksı','["paralaks"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-ay-evreleri',546924570,'Astronomi','Ay''ın evreleri','["Güneş"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-gunes-tutulmasi',2005953426,'Astronomi','Güneş tutulması','["Ay"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-ay-tutulmasi',4195590396,'Astronomi','Ay tutulması','["Dünya"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-kutlecekim-kilidi',4078357442,'Astronomi','Kütleçekim kilidi','["Kütleçekim kilidi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-gelgit',2029420841,'Astronomi','Gelgitin kaynağı','["kütleçekim"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-kuyrukluyildiz',1568886444,'Astronomi','Kuyruklu yıldız kuyruğu','["Güneş rüzgârı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-asteroit-kusagi',1308730171,'Astronomi','Ana asteroit kuşağı','["Mars ile Jüpiter"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-kuiper-kusagi',928974634,'Astronomi','Kuiper Kuşağı','["Neptün"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-oort-bulutu',2549514421,'Astronomi','Oort Bulutu','["Oort Bulutu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-ceres',1418037437,'Astronomi','Ceres','["Ceres"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-ganymede',1038874157,'Astronomi','Ganymede','["Ganymede"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-titan-atmosfer',3374830083,'Astronomi','Titan''ın atmosferi','["azot"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-europa-okyanusu',686075923,'Astronomi','Europa''nın buz örtüsü','["Europa"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-io-volkanlari',2890245371,'Astronomi','Io''nun volkanları','["gelgit ısınması"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-efemeris-ekliptik',1039443153,'Astronomi','Ekliptik','["ekliptik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-kepler-ellips',3317141098,'Astronomi','Kepler''in elips yasası','["elips"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-kepler-alan',407545243,'Astronomi','Kepler''in alan yasası','["eşit alanlar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-kozmolojik-kirmizi',1194789860,'Astronomi','Kozmolojik kırmızıya kayma','["dalga boyu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-yildiz-spektrum',2476418220,'Astronomi','Yıldız tayfı','["tayf çizgileri"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-yildiz-renkleri',3788581395,'Astronomi','Yıldız rengi ve sıcaklık','["Mavi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-gunes-fuzyon',2667726037,'Astronomi','Güneş''in enerji kaynağı','["Nükleer füzyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-beyaz-cuce',124515695,'Astronomi','Beyaz cüce','["beyaz cüce"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-notron-yildizi',3747024452,'Astronomi','Nötron yıldızı','["nötron yıldızı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-pulsar',3783901684,'Astronomi','Pulsar','["Pulsarlar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-supernova',387054822,'Astronomi','Süpernova','["Süpernova"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-bulutsu',3133796593,'Astronomi','Bulutsu','["bulutsu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-cift-yildiz',1076012639,'Astronomi','Çift yıldız sistemi','["ortak kütle merkezi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-otegezegen-gecis',192070150,'Astronomi','Ötegezegen geçişi','["Geçiş yöntemi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-radyo-teleskop',2960699170,'Astronomi','Radyo teleskobu','["radyo dalgaları"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-uyarlamali-optik',2163996066,'Astronomi','Uyarlamalı optik','["uyarlamalı optik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-kozmik-mikrodalga',2172270232,'Astronomi','Kozmik mikrodalga arka plan','["Kozmik mikrodalga arka plan"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-astronomi-yorungede-serbest-dusus',660493157,'Astronomi','Yörüngede serbest düşüş','["serbest düşüş"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-ribozom',3314946156,'Biyoloji','Ribozomun görevi','["Ribozom"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-lizozom',3505356186,'Biyoloji','Lizozom','["Lizozom"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-golgi',1234042998,'Biyoloji','Golgi aygıtı','["Golgi aygıtı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-granullu-er',3154567952,'Biyoloji','Granüllü endoplazmik retikulum','["ribozomlar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-bitki-duvari',1088596909,'Biyoloji','Bitki hücre duvarı','["selüloz"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-fosfolipit-zar',848034233,'Biyoloji','Hücre zarı','["fosfolipit"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-prokaryot',1826590781,'Biyoloji','Prokaryot hücre','["çekirdek"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-osmoz',1464870740,'Biyoloji','Osmoz','["osmoz"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-aktif-tasima',683827627,'Biyoloji','Aktif taşıma','["aktif taşıma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-mitoz',2406919143,'Biyoloji','Mitoz','["Mitoz"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-mayoz',190278968,'Biyoloji','Mayoz','["Mayoz"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-krossing-over',2107345085,'Biyoloji','Krossing over','["Krossing over"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-alel',1691738324,'Biyoloji','Alel','["alel"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-kodon',1102777723,'Biyoloji','Kodon','["kodon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-transkripsiyon',2882295024,'Biyoloji','Transkripsiyon','["transkripsiyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-enzim',388415721,'Biyoloji','Enzim ve aktivasyon enerjisi','["aktivasyon enerjisi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-denaturasyon',4111966725,'Biyoloji','Protein denatürasyonu','["Denatürasyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-homeostazi',1061890099,'Biyoloji','Homeostazi','["homeostazi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-mutualizm',596599214,'Biyoloji','Mutualizm','["mutualizm"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-ayristiricilar',2137262153,'Biyoloji','Ayrıştırıcılar','["Ayrıştırıcı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-ureticiler',4190096556,'Biyoloji','Besin ağında üreticiler','["üreticiler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-enerji-akisi',3140504379,'Biyoloji','Ekosistemde enerji akışı','["ısı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-biyocesitlilik',732902912,'Biyoloji','Biyoçeşitlilik','["Genetik çeşitlilik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-virus-konak',3507764484,'Biyoloji','Virüs ve konak hücre','["konak hücre"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-bakteri-bolunme',2384653629,'Biyoloji','Bakterilerde ikiye bölünme','["ikiye bölünme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-mantar-kitin',746806393,'Biyoloji','Mantar hücre duvarı','["kitin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-liken',3281681151,'Biyoloji','Liken','["Liken"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-ksilem',3331894757,'Biyoloji','Ksilem','["ksilem"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-floem',17002561,'Biyoloji','Floem','["floem"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-stoma',1166834578,'Biyoloji','Stoma','["stoma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-oksin-isik',4176530399,'Biyoloji','Işığa yönelme','["oksin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-tozlasma',2731155009,'Biyoloji','Tozlaşma','["tozlaşma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-kurbaga-baskalasim',1825197370,'Biyoloji','Kurbağada başkalaşım','["Başkalaşım"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-eklembacakli',1183703803,'Biyoloji','Eklem bacaklılar','["eklem bacaklılar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-biyoloji-knidosit',3641188887,'Biyoloji','Sölenterlerde yakıcı hücre','["knidosit"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-ikinci-yasa',446888936,'Fizik','Newton''un ikinci yasası','["ivmenin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-vektor',2913929443,'Fizik','Vektörel büyüklük','["Vektörel"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-is',2043780756,'Fizik','Mekanik iş','["dikse"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-kinetik-enerji',2597814875,'Fizik','Kinetik enerji','["dört"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-potansiyel-enerji',1046425320,'Fizik','Yerçekimi potansiyel enerjisi','["potansiyel enerjisi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-hooke',2969976314,'Fizik','Hooke yasası','["Hooke yasası"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-enerji-korunumu',2678014588,'Fizik','Enerjinin korunumu','["enerji"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-momentum',1762126046,'Fizik','Momentumun korunumu','["momentumu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-acisal-momentum',248019790,'Fizik','Açısal momentum','["açısal momentum"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-tork',2461645546,'Fizik','Tork','["Tork"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-basinc',2367629102,'Fizik','Basınç','["Basınç"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-pascal',1931380672,'Fizik','Pascal ilkesi','["Pascal ilkesi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-kaldirma-kuvveti',1507780176,'Fizik','Arşimet ilkesi','["Arşimet ilkesi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-bernoulli',3385226964,'Fizik','Bernoulli ilkesi','["basınç"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-isi-iletimi',2916055727,'Fizik','Isı iletimi','["Isı iletimi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-isi-tasinimi',1359743558,'Fizik','Isı taşınımı','["Isı taşınımı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-isil-isinim',1158793561,'Fizik','Isıl ışınım','["elektromanyetik dalgalar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-oz-isi',1963993431,'Fizik','Öz ısı','["Öz ısı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-gizli-isi',2269285611,'Fizik','Hâl değişimi enerjisi','["hâl değişimi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-doppler',4081770352,'Fizik','Doppler etkisi','["Doppler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-dalga-hizi',609778318,'Fizik','Dalga hızı ilişkisi','["dalga boyu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-girisim',170983972,'Fizik','Dalga girişimi','["Faz"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-kirinim',755949123,'Fizik','Kırınım','["kırınım"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-polarizasyon',3612024379,'Fizik','Polarizasyon','["enine"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-yansima',1700369062,'Fizik','Yansıma yasası','["normal"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-ince-kenarli-mercek',486892138,'Fizik','İnce kenarlı mercek','["ince kenarlı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-ohm',600785210,'Fizik','Ohm yasası','["Ohm yasası"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-seri-devre',3622758886,'Fizik','Seri devrede akım','["aynı akım"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-paralel-devre',746089588,'Fizik','Paralel devrede gerilim','["aynı gerilim"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-manyetik-kuvvet',3478723160,'Fizik','Yüke etki eden manyetik kuvvet','["diktir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-induksiyon',2718588181,'Fizik','Elektromanyetik indüksiyon','["Elektromanyetik indüksiyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-kondansator',724478412,'Fizik','Kondansatör','["Kondansatör"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-transformator',317415708,'Fizik','Transformatör','["alternatif gerilim"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-fotoelektrik',807639753,'Fizik','Fotoelektrik etki','["elektron"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-fizik-yari-omur',821462321,'Fizik','Yarı ömür','["yarı ömür"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-atom-numarasi',2366682466,'Kimya','Atom numarası','["proton"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-kutle-numarasi',3661326052,'Kimya','Kütle numarası','["proton ve nötron"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-izotop',853176027,'Kimya','İzotop','["izotop"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-iyon',3785420507,'Kimya','İyon','["iyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-notr-atom',144312569,'Kimya','Nötr atom','["elektron"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-orbital',3166548769,'Kimya','Atomik orbital','["Orbital"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-periyot',437915278,'Kimya','Periyodik tabloda periyot','["periyot"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-grup',3547006124,'Kimya','Periyodik tabloda grup','["grup"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-iyonik-bag',3179202008,'Kimya','İyonik bağ','["İyonik bağ"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-kovalent-bag',1601486945,'Kimya','Kovalent bağ','["Kovalent bağ"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-metalik-bag',4187608332,'Kimya','Metalik bağ','["değerlik elektronları"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-hidrojen-bagi',1853446111,'Kimya','Hidrojen bağı','["Hidrojen bağı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-mol',1721967384,'Kimya','Mol','["Mol"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-molar-kutle',1271264645,'Kimya','Molar kütle','["molar kütle"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-kutle-korunumu',870303278,'Kimya','Kimyasal tepkimede kütle','["kütle"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-denklestirme',4043632369,'Kimya','Tepkime denkleştirme','["katsayılar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-ekzotermik',1341199769,'Kimya','Ekzotermik tepkime','["Ekzotermik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-endotermik',879787888,'Kimya','Endotermik tepkime','["Endotermik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-dinamik-denge',2419735023,'Kimya','Dinamik kimyasal denge','["hızları"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-le-chatelier',1435873823,'Kimya','Le Chatelier ilkesi','["Le Chatelier ilkesi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-redoks',3655207666,'Kimya','Yükseltgenme ve indirgenme','["elektron"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-elektroliz',261492815,'Kimya','Elektroliz','["Elektroliz"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-galvanik-hucre',3453502545,'Kimya','Galvanik hücre','["Galvanik hücre"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-elektrolit',362158529,'Kimya','Elektrolit','["elektrolit"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-doygun-cozelti',3758334433,'Kimya','Doygun çözelti','["doygun"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-damitma',3891485637,'Kimya','Damıtma','["Damıtma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-kromatografi',3022293410,'Kimya','Kromatografi','["Kromatografi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-suzme',203645436,'Kimya','Süzme','["Süzme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-alasim',2800959911,'Kimya','Alaşım','["Alaşım"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-polimer',2268737526,'Kimya','Polimer','["Polimerler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-hidrokarbon',3354076171,'Kimya','Hidrokarbon','["karbon ve hidrojen"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-alkol-hidroksil',3613974625,'Kimya','Alkollerde hidroksil grubu','["hidroksil"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-izomer',815112364,'Kimya','İzomer','["izomer"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-tampon',1002792239,'Kimya','Tampon çözelti','["Tampon çözelti"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-kimya-ideal-gaz',4086754790,'Kimya','İdeal gaz denklemi','["kelvin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-matematik-rasyonel',135182381,'Matematik','Rasyonel sayı','["rasyonel"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-moduler-aritmetik',4052877791,'Matematik','Modüler aritmetik','["kalanlarını"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-mutlak-deger',4262457268,'Matematik','Mutlak değer','["mutlak değer"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-carpma-tersi',3322360282,'Matematik','Çarpmaya göre ters','["bir"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-kesir-toplama',4142495033,'Matematik','Kesir toplama','["ortak payda"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-yuzde',2012969475,'Matematik','Yüzde','["yüz"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-dogru-oranti',2604293423,'Matematik','Doğru orantı','["oranı"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-ters-oranti',92108746,'Matematik','Ters orantı','["çarpımı"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-us-carpimi',3911116794,'Matematik','Aynı tabanlı kuvvetler','["toplanır"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-logaritma',2243659062,'Matematik','Logaritma','["Logaritma"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-kume-kesisim',3938013496,'Matematik','Kümelerin kesişimi','["kesişimi"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-fonksiyon',85564846,'Matematik','Fonksiyon','["bir"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-birebir',1420244877,'Matematik','Bire bir fonksiyon','["Bire bir"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-diskriminant',936064961,'Matematik','Diskriminant','["diskriminant"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-egim',3534303858,'Matematik','Doğrunun eğimi','["dikey değişimin"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-iki-nokta-uzaklik',3090166557,'Matematik','Koordinat düzleminde uzaklık','["kareköküdür"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-ucgen-alani',317182798,'Matematik','Üçgenin alanı','["yarısıdır"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-benzerlik',3662846618,'Matematik','Benzer şekillerde alan','["k²"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-daire-alani',2143143723,'Matematik','Dairenin alanı','["πr²"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-yay-radyan',1623361881,'Matematik','Radyan ve yay uzunluğu','["radyan"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-tumleyen-olasilik',341501400,'Matematik','Tümleyen olay','["birdir"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-bagimsiz-olay',1860780048,'Matematik','Bağımsız olaylar','["çarpımıdır"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-aritmetik-ortalama',2443059368,'Matematik','Aritmetik ortalama','["Aritmetik ortalama"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-medyan',973655382,'Matematik','Medyan','["Medyan"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-mod',1162503148,'Matematik','Mod','["mod"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-varyans',4179553052,'Matematik','Varyans','["Varyans"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-permutasyon',3496753815,'Matematik','Permütasyon','["Permütasyon"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-kombinasyon',2449074588,'Matematik','Kombinasyon','["Kombinasyon"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-faktoriyel',1424766948,'Matematik','Faktöriyel','["faktöriyeli"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-asal-carpan',3690593077,'Matematik','Asal çarpanlara ayırma','["asal"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-sanal-birim',248554333,'Matematik','Sanal birim','["−1"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-turev',838778348,'Matematik','Türev','["Türev"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-integral',3335113668,'Matematik','Belirli integral','["işaretli alan"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-limit',3527004043,'Matematik','Limit','["Limit"]'::jsonb,'tr','{}'::jsonb),
('science-matematik-graf-derece',3867933263,'Matematik','Graf ve düğüm derecesi','["iki"]'::jsonb,'tr','{}'::jsonb),
('science-tip-alveol',2273489567,'Tıp','Alveollerde gaz alışverişi','["alveoller"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-diyafram',3757567467,'Tıp','Diyafram','["Diyafram"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-hemoglobin',238747510,'Tıp','Hemoglobin','["Hemoglobin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-alyuvar-cekirdek',3722005097,'Tıp','Olgun alyuvar','["çekirdek"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-akyuvar',1064475967,'Tıp','Akyuvarlar','["Akyuvarlar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-sinoatriyal-dugum',225398836,'Tıp','Kalbin doğal ritim merkezi','["Sinoatriyal düğüm"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-kalp-kapaklari',965684699,'Tıp','Kalp kapakları','["Kalp kapakları"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-atardamar',1012905223,'Tıp','Atardamarın tanımı','["kalpten uzaklaştıran"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-kucuk-dolasim',160259509,'Tıp','Küçük dolaşım','["Küçük dolaşım"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-kilcal-damar',2547470944,'Tıp','Kılcal damar','["Kılcal damar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-nefron',1026997956,'Tıp','Nefron','["Nefron"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-glomerulus',2644045461,'Tıp','Glomerül süzmesi','["glomerül"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-safra',1467400235,'Tıp','Safranın görevi','["safra"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-safra-kesesi',4134423222,'Tıp','Safra kesesi','["Safra kesesi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-villus',3314897597,'Tıp','İnce bağırsak villusları','["villuslar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-peristaltizm',2967702094,'Tıp','Peristaltizm','["peristaltizm"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-pepsin',1627156245,'Tıp','Pepsin','["Pepsin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-tiroid-iyot',617345909,'Tıp','Tiroid ve iyot','["iyot"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-adh',2355823959,'Tıp','ADH ve su dengesi','["ADH"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-hipotalamus',3295830585,'Tıp','Hipotalamus','["Hipotalamus"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-beyincik',2015434772,'Tıp','Beyincik','["Beyincik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-refleks-yayi',1214457723,'Tıp','Refleks yayı','["omurilik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-miyelin',2860422711,'Tıp','Miyelin','["Miyelin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-sinaps',3784176336,'Tıp','Kimyasal sinaps','["nörotransmiter"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-retina',2244943175,'Tıp','Retina','["Retina"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-cubuk-koni',3334383406,'Tıp','Çubuk ve koni hücreleri','["koni"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-koklea',207426587,'Tıp','Koklea','["koklea"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-vestibuler',3824797551,'Tıp','Vestibüler sistem','["vestibüler sistem"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-kemik-iligi',4121246182,'Tıp','Kırmızı kemik iliği','["Kırmızı kemik iliği"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-eklem-kikirdagi',1253741162,'Tıp','Eklem kıkırdağı','["kıkırdak"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-tendon',1116128108,'Tıp','Tendon','["Tendon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-ligament',208717399,'Tıp','Ligament','["Ligamentler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-lenf-sistemi',715286078,'Tıp','Lenf sisteminin sıvı dönüşü','["Lenf sistemi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-dalak',1476986305,'Tıp','Dalak','["Dalak"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('science-tip-kayan-filament',2573975805,'Tıp','Kasılmada kayan filamentler','["sarkomer"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kronoloji',1257157858,'Tarih','Olayları sıraya koymak','["kronoloji"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-arkeoloji',1108059443,'Tarih','Kazıyla gelen bilgi','["maddi kalıntılar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-birincil-kaynak',3587229733,'Tarih','Olayın kendi döneminden','["birincil kaynak"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-sozlu-tarih',491282267,'Tarih','Tanıkların anlatıları','["Sözlü tarih"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-tahrir-defteri',206372143,'Tarih','Osmanlı''nın vergi kayıtları','["tahrir defterleri"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-paleografi',3131633435,'Tarih','Eski el yazılarını okumak','["Paleografi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-tarih-kaynak-elestirisi',868296045,'Tarih','Belgeyi sorgulamak','["kaynak eleştirisi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-arkeolojik-katman',3431071163,'Tarih','Toprağın zaman katmanları','["stratigrafi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-neolitik-tarim',1465864346,'Tarih','Üretici yaşama geçiş','["yerleşik yaşamın"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-vakanuvis',308869825,'Tarih','Osmanlı''nın resmî tarihçisi','["vakanüvis"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-hattusa',2573992529,'Tarih','Hitit başkenti','["Hattuşa"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-rosetta',3108378509,'Tarih','Bir metin üç yazı','["Rosetta Taşı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-fenike-alfabesi',712720973,'Tarih','Akdeniz''de alfabe','["Fenikelilerin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-polis',1041664340,'Tarih','Antik kent devleti','["polis"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-roma-yollari',724035795,'Tarih','İmparatorluğu bağlayan yollar','["Roma yolları"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-roma-su-kemeri',866938621,'Tarih','Antik kente su taşımak','["su kemerleriyle"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-roma-senatosu',2371871795,'Tarih','Roma''da senato','["Senato"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-olimpia',3423202614,'Tarih','Antik Olimpiyatların yeri','["Olympia"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-iskenderiye-kutuphanesi',2933777435,'Tarih','Antik bilgi merkezi','["İskenderiye Kütüphanesi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-ipek-yolu',318719228,'Tarih','Ticaretle taşınan fikirler','["İpek Yolları"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kervansaray',3965822490,'Tarih','Yolcuların konaklama yeri','["Kervansaraylar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-medrese',2939472336,'Tarih','Tarihî eğitim kurumu','["Medreseler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-timar',3481744918,'Tarih','Gelir ve askerî hizmet','["tımar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-vakif',2467327818,'Tarih','Süreklilik kazanan hayır','["vakıflar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-lonca',362441890,'Tarih','Esnafın meslek örgütü','["loncalar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-narh',2770153682,'Tarih','Tarihî fiyat düzenlemesi','["narh"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-tanzimat',241320445,'Tarih','Tanzimat''ın başlangıcı','["Tanzimat Fermanı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kanuniesasi',1802122172,'Tarih','Osmanlı''nın anayasası','["Kanun-ı Esasi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-tbmm-acilisi',2232713876,'Tarih','Ankara''da meclisin açılışı','["Ankara"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-amasya-genelgesi',3384775847,'Tarih','Millî iradenin vurgusu','["Amasya Genelgesi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-sivas-kongresi',889984124,'Tarih','Cemiyetlerin birleşmesi','["Sivas Kongresi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-mudanya',3709303912,'Tarih','Ateşkes ve barış görüşmeleri','["Mudanya"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-tevhid',468307529,'Tarih','Öğretimde birlik','["Tevhid-i Tedrisat"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-harf-devrimi',1037705599,'Tarih','Yeni Türk alfabesi','["Latin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-sanayi-devrimi',3215252575,'Tarih','Makineleşen üretim','["fabrika"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-feodalite',2976731286,'Tarih','Toprak ve bağlılık ilişkileri','["feodalite"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-reform',3412348318,'Tarih','Dinî düzenin değişimi','["Reform"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-gutenberg',2600645474,'Tarih','Matbaanın yaygın etkisi','["hareketli metal harfli"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-diplomasi',2034940961,'Tarih','Devletler arasında görüşme','["Diplomasi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-takvim-kaynak',1778103407,'Tarih','Tarihler neden çevrilir?','["takvim farkı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-izohips',1739109445,'Coğrafya','Haritada eş yükselti','["izohips"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-harita-lejanti',928316034,'Coğrafya','Harita simgelerinin anahtarı','["lejant"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-meridyen',3840166286,'Coğrafya','Kutupları birleştiren çizgiler','["boylamı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-yerel-saat',3383953052,'Coğrafya','Doğuda saat ileridir','["ileridir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-enlem',1758726672,'Coğrafya','Kuzey veya güneye uzaklık','["Enlem"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-projeksiyon',2056761348,'Coğrafya','Küreyi düzleme aktarmak','["projeksiyonu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-levha-tektonigi',3574603050,'Coğrafya','Hareketli yerkabuğu','["Levha tektoniği"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-deprem-episantiri',388190261,'Coğrafya','Depremin yüzeydeki noktası','["episantır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-fiziksel-ayrisma',499290329,'Coğrafya','Kayaçların parçalanması','["fiziksel ayrışma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-erozyon',930102719,'Coğrafya','Toprağın taşınması','["Erozyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-delta',3478215177,'Coğrafya','Akarsu ağzında birikme','["delta"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-menderes',3927395246,'Coğrafya','Akarsuyun kıvrımları','["menderes"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-su-bolumu',4023151334,'Coğrafya','Havzaları ayıran sınır','["su bölümü çizgisi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-akifer',1622131577,'Coğrafya','Yeraltında su depolayan katman','["akifer"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-karst',3985546854,'Coğrafya','Çözünmeyle oluşan şekiller','["karstik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-dolin',2173510559,'Coğrafya','Karstik çukur','["dolin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-sarkit',2728705067,'Coğrafya','Mağara tavanından sarkan yapı','["sarkıt"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-buzul-vadisi',2651351908,'Coğrafya','Buzulun açtığı vadi','["U"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-moren',2890799090,'Coğrafya','Buzulun bıraktığı malzeme','["moren"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kumul',2551878145,'Coğrafya','Rüzgârın kum tepeleri','["kumul"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-orografik-yagis',2180425453,'Coğrafya','Dağ yamacında yağış','["orografik yağış"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-yagis-golgesi',3045717003,'Coğrafya','Dağın kuru tarafı','["yağış gölgesi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-muson',2278131677,'Coğrafya','Mevsimle değişen rüzgâr','["Muson"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-deniz-meltemi',3571452145,'Coğrafya','Gündüz kıyıdaki esinti','["denizden karaya"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-fon',1106963036,'Coğrafya','Yamaçtan inen sıcak hava','["fön"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-troposfer',1297473255,'Coğrafya','Hava olaylarının katmanı','["troposferde"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-hava-iklim',1798105036,'Coğrafya','Hava ile iklim farkı','["iklim"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-bagil-nem',3550431929,'Coğrafya','Havanın doygunluğa yakınlığı','["Bağıl nem"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-ciy-noktasi',4005975586,'Coğrafya','Yoğunlaşmanın başladığı sıcaklık','["çiy noktası"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-okyanus-akintisi',2462570292,'Coğrafya','Denizde taşınan ısı','["ısıyı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kita-sahanligi',3593185987,'Coğrafya','Kıtanın deniz altındaki uzantısı','["Kıta sahanlığı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-deniz-tuzlulugu',688281149,'Coğrafya','Tuzluluk neden değişir?','["buharlaşma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-mangrov',3181789335,'Coğrafya','Tropik kıyının ağaçları','["Mangrov"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-tundra',2221458893,'Coğrafya','Ağaçsız soğuk bölge','["Tundra"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-savan',1987650486,'Coğrafya','Otlar ve seyrek ağaçlar','["Savan"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-akdeniz-iklimi',4158318735,'Coğrafya','Yaz kuraklığı','["sıcak ve kurak"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-nufus-yogunlugu',979356670,'Coğrafya','Alan başına nüfus','["yüzölçümüne"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-goc-etkenleri',157852022,'Coğrafya','Göçün itici ve çekici nedenleri','["çekici etken"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kentlesme',2593461383,'Coğrafya','Kentlerde yoğunlaşma','["Kentleşme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kapali-havza',181096850,'Coğrafya','Denize ulaşmayan sular','["kapalı havza"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-egemenlik',3521303364,'Vatandaşlık','Egemenliğin kaynağı','["millete"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-yasama',1305449677,'Vatandaşlık','Yasama yetkisi','["Türkiye Büyük Millet Meclisi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-bagimsiz-yargi',2490420914,'Vatandaşlık','Yargının temel niteliği','["bağımsız ve tarafsız"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-anayasa-ustunlugu',3264885510,'Vatandaşlık','Anayasanın bağlayıcılığı','["Anayasaya"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kanun-onunde-esitlik',3799289734,'Vatandaşlık','Kanun önünde eşitlik','["eşitliği"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-adil-yargilanma',3065648633,'Vatandaşlık','Hak arama güvencesi','["adil yargılanma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-masumiyet',1512134925,'Vatandaşlık','Masumiyet karinesi','["Masumiyet karinesi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-ceza-kanunilik',1111885037,'Vatandaşlık','Suçta kanunilik','["kanunilik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-ceza-sahsilik',1795191039,'Vatandaşlık','Ceza sorumluluğu','["şahsi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kanuni-hakim',1614014206,'Vatandaşlık','Önceden belirlenmiş mahkeme','["Kanuni hâkim güvencesi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-demokrasi',1774302318,'Vatandaşlık','Halkın yönetime etkisi','["halkın iradesine"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-temsili-demokrasi',233208966,'Vatandaşlık','Seçilen temsilciler','["Temsili demokraside"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-dogrudan-demokrasi',1874939191,'Vatandaşlık','Karara doğrudan katılım','["Doğrudan demokrasi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-referandum',992663044,'Vatandaşlık','Bir konu için halkoylaması','["referandum"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-gizli-oy',3909314449,'Vatandaşlık','Oy tercihinin gizliliği','["Gizli oy"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-esit-oy',3278982335,'Vatandaşlık','Oyların eşit ağırlığı','["Eşit oy"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-cogulculuk',26551135,'Vatandaşlık','Farklı görüşlere alan','["Çoğulculuk"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-azinlik-haklari',1916541164,'Vatandaşlık','Çoğunluğun sınırı','["azınlıkların"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-sivil-katilim',3245586406,'Vatandaşlık','Katılım seçimden ibaret değildir','["yurttaş katılımının"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-sivil-toplum',751838596,'Vatandaşlık','Ortak amaçla örgütlenmek','["gönüllü"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-insan-haklari-evrensel',3061268134,'Vatandaşlık','Hakların evrenselliği','["bütün insanlara"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-insan-onuru',3721766452,'Vatandaşlık','İnsan onuru','["İnsan onuru"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-haklar-bolunmez',829607503,'Vatandaşlık','Haklar birbirini destekler','["bölünmezliği"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-ayrimcilik',1505107931,'Vatandaşlık','Ayrımcılığın anlamı','["Ayrımcılık"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-ozgurluk-sorumluluk',3196346718,'Vatandaşlık','Hakla birlikte sorumluluk','["Başkalarının haklarına"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-hosgoru',3330337430,'Vatandaşlık','Farklılığa saygı','["Hoşgörü"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-ifade-ozgurlugu',143893433,'Vatandaşlık','Düşünceyi ifade etmek','["İfade özgürlüğü"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-bariscil-toplanma',1398209549,'Vatandaşlık','Birlikte görüş açıklamak','["Barışçıl toplanma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kuvvetler-ayriligi',2414885322,'Vatandaşlık','Devlet görevlerinin ayrılması','["Kuvvetler ayrılığı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-hukuk-devleti',1207835953,'Vatandaşlık','Devlet de hukukla bağlıdır','["Hukuk devleti"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-hesap-verebilirlik',2159588105,'Vatandaşlık','Kararların gerekçesi','["Hesap verebilirlik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-seffaflik',2536149506,'Vatandaşlık','Kamusal bilgiye açıklık','["Şeffaflık"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kamu-yarari',2918887396,'Vatandaşlık','Toplumun ortak yararı','["Kamu yararı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-yerel-yonetim',1534191142,'Vatandaşlık','Yakındaki ortak hizmetler','["yerel ihtiyaçlarına"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kamu-butcesi',1868977877,'Vatandaşlık','Gelir ve gider planı','["gelir ve giderlerini"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-vergi-kamu',657672563,'Vatandaşlık','Verginin işlevi','["kamu hizmetlerinin"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-dilekce',1214893126,'Vatandaşlık','Yazılı başvuru','["Dilekçe"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-arabuluculuk',660527673,'Vatandaşlık','Anlaşmazlıkta ortak çözüm','["Arabuluculukta"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-erisilebilirlik',399016442,'Vatandaşlık','Hizmete erişimde engeller','["Erişilebilirlik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kamusal-muzakere',593417906,'Vatandaşlık','Karar öncesi ortak tartışma','["Müzakere"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-algoritma',2586748703,'Teknoloji','Çözümün adımları','["Algoritma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-akis-semasi',786877194,'Teknoloji','Adımları çizmek','["Akış şeması"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-degisken',2086625891,'Teknoloji','Programda adlandırılan değer','["değişken"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-dongu',1670984498,'Teknoloji','Tekrarlanan işlemler','["döngü"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kosullu-ifade',2873669746,'Teknoloji','Koşula göre karar','["Koşullu ifadeler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-ikili-sistem',4171813347,'Teknoloji','Sıfır ve bir','["0 ve 1"]'::jsonb,'tr','{}'::jsonb),
('social-mantik-ve',3757901593,'Teknoloji','İki koşul da doğruysa','["ikisi de doğru"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-ram',2732425803,'Teknoloji','Çalışırken kullanılan bellek','["RAM"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-rom',2797962161,'Teknoloji','Kalıcı temel bellek','["salt okunur bellek"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-ssd',1131240541,'Teknoloji','Hareketli parçasız depolama','["SSD"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-isletim-sistemi',3218747425,'Teknoloji','Donanım ile programlar arasında','["İşletim sistemi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-derleyici',2842541881,'Teknoloji','Kodu başka biçime çevirmek','["Derleyici"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-hata-ayiklama',100984795,'Teknoloji','Yazılım hatasını bulmak','["Hata ayıklama"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-api',2974368463,'Teknoloji','Yazılımlar arası arayüz','["API"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-dns',1704784836,'Teknoloji','Alan adını adrese çevirmek','["DNS"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-ip-adresi',2862095499,'Teknoloji','Ağdaki adres','["IP adresi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-router',2363684316,'Teknoloji','Ağlar arasında yönlendirme','["Yönlendirici"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-lan',34687624,'Teknoloji','Yakındaki aygıtların ağı','["Yerel alan ağı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-gecikme',3880457768,'Teknoloji','Veri ne kadar sürede gider?','["milisaniye"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-bant-genisligi',683214482,'Teknoloji','Bağlantının taşıma kapasitesi','["veri miktarıyla"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-wifi',1931650768,'Teknoloji','Kablosuz ağın taşıyıcısı','["radyo dalgaları"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-fiber',734969801,'Teknoloji','Işıkla veri taşımak','["ışık sinyalleriyle"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-usb',2680144377,'Teknoloji','Ortak bağlantı arabirimi','["USB"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-bluetooth',2931945589,'Teknoloji','Kısa mesafede bağlantı','["Bluetooth"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-qr',1007426770,'Teknoloji','İki boyutlu kod','["iki boyutlu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-piksel',487058217,'Teknoloji','Raster görüntünün parçaları','["piksel"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-vektor',3897982306,'Teknoloji','Matematikle çizilen görüntü','["Vektör grafikler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-rgb',3487124468,'Teknoloji','Ekranın temel ışık renkleri','["kırmızı, yeşil ve mavi"]'::jsonb,'tr','{}'::jsonb),
('social-kayipsiz-sikistirma',2484987562,'Teknoloji','Veriyi aynen geri getirmek','["Kayıpsız sıkıştırma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-kayipli-sikistirma',290316167,'Teknoloji','Boyut için ayrıntı azaltmak','["bazı bilgileri çıkarır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-yedekleme',2897649364,'Teknoloji','Verinin ayrı kopyası','["ayrı bir kopyasını"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-oltalama',4062411008,'Teknoloji','Sahte mesajla bilgi istemek','["Oltalama"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-mfa',2352815305,'Teknoloji','Birden fazla doğrulama türü','["farklı türden bir kanıt"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-hash',3648083545,'Teknoloji','Verinin özet değeri','["özet değeri"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-sifreleme',1996726773,'Teknoloji','Anahtarla korunan veri','["Şifreleme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-acik-kaynak',3907222003,'Teknoloji','Kaynak koda erişim','["kaynak kodunun"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-surum-kontrolu',813981730,'Teknoloji','Değişiklik geçmişini tutmak','["Sürüm kontrolü"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-veritabani-anahtar',3854989534,'Teknoloji','Kaydı benzersiz tanımlamak','["birincil anahtar"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-gps',3395963643,'Teknoloji','Uydu sinyalleriyle konum','["uydulardan"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('social-uc-boyutlu-baski',1837381467,'Teknoloji','Katmanlarla nesne üretmek','["katman katman ekleyerek"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-epik-siir',2977469408,'Edebiyat','Epik şiir','["epik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-lirik-siir',1080867772,'Edebiyat','Lirik şiir','["lirik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-pastoral-siir',2799468239,'Edebiyat','Pastoral şiir','["pastoral"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-didaktik-siir',191500130,'Edebiyat','Didaktik şiir','["didaktik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-satirik-siir',2875008712,'Edebiyat','Satirik şiir','["satirik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-sone-bicimi',2567128598,'Edebiyat','Sone','["on dört"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-haiku-gelenegi',2705740522,'Edebiyat','Haiku','["haiku"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-akrostis',1136486985,'Edebiyat','Akrostiş','["akrostiş"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-aliterasyon',2292172996,'Edebiyat','Aliterasyon','["aliterasyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-asonans',2014001524,'Edebiyat','Asonans','["asonans"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-alegori',223619828,'Edebiyat','Alegori','["alegori"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ironi',2529090486,'Edebiyat','İroni','["ironi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-tesbih',2875950338,'Edebiyat','Teşbih','["teşbih"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-teshis',3702214097,'Edebiyat','Teşhis','["teşhis"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-mubalaga',1441976465,'Edebiyat','Mübalağa','["mübalağa"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-bilinc-akisi',2544392038,'Edebiyat','Bilinç akışı','["bilinç akışı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ic-monolog',1486521359,'Edebiyat','İç monolog','["iç monolog"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-hakim-anlatici',989141491,'Edebiyat','Hâkim anlatıcı','["hâkim anlatıcı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kahraman-anlatici',2991484874,'Edebiyat','Kahraman anlatıcı','["kahraman anlatıcı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-cerceve-hikaye',3802995178,'Edebiyat','Çerçeve hikâye','["çerçeve hikâye"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-geriye-donus',4167991118,'Edebiyat','Geriye dönüş','["geriye dönüş"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-onceden-sezdirme',2554664657,'Edebiyat','Önceden sezdirme','["önceden sezdirme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-fabl',934041462,'Edebiyat','Fabl','["fabldır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ani-turu',1595781690,'Edebiyat','Anı','["anıdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-biyografi',2616878429,'Edebiyat','Biyografi','["biyografi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-gezi-yazisi',1211554312,'Edebiyat','Gezi yazısı','["gezi yazısıdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-gunluk-turu',4214088056,'Edebiyat','Günlük','["günlüktür"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-deneme-turu',3653460074,'Edebiyat','Deneme','["deneme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-tragedya',3263831600,'Edebiyat','Tragedya','["tragedyadır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-serbest-nazim',1235960177,'Edebiyat','Serbest nazım','["serbest nazım"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-fresk',4133830946,'Sanat','Fresk','["fresk"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-mozaik',2424007940,'Sanat','Mozaik','["mozaik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-vitray',750295032,'Sanat','Vitray','["vitraydır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-suluboya',1294833663,'Sanat','Suluboya','["suluboyadır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-tempera',3496532135,'Sanat','Tempera','["tempera"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-lazur',862618795,'Sanat','Lazur katmanı','["lazur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-impasto',2519090712,'Sanat','Impasto','["impasto"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kolaj',2263526710,'Sanat','Kolaj','["kolajdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-asamblaj',266948722,'Sanat','Asamblaj','["asamblaj"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-rolyef',2427644026,'Sanat','Rölyef','["rölyef"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-negatif-alan',762265628,'Sanat','Negatif alan','["negatif alan"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-lineer-perspektif',3202333248,'Sanat','Çizgisel perspektif','["çizgisel perspektif"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-atmosferik-perspektif',3738968634,'Sanat','Atmosferik perspektif','["atmosferik perspektif"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-chiaroscuro',866743131,'Sanat','Işık ve gölge','["chiaroscuro"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-sfumato',677529864,'Sanat','Sfumato','["sfumato"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-pointilizm',3548030166,'Sanat','Pointilizm','["pointilizm"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-tamamlayici-renk',4260335035,'Sanat','Tamamlayıcı renkler','["tamamlayıcı renkler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-doygunluk',4117914921,'Sanat','Renk doygunluğu','["doygunluk"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-natürmort',1452866148,'Sanat','Natürmort','["natürmort"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-peyzaj',491432362,'Sanat','Peyzaj','["peyzaj"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-otoportre',3688456317,'Sanat','Otoportre','["otoportre"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kuru-kazima',2450670124,'Sanat','Kuru kazıma','["kuru kazımadır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-asitli-oyma',403026768,'Sanat','Asitli oyma','["asitle"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ahsap-baski',667585391,'Sanat','Ahşap baskı','["yüksek baskı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-litografi',3358894396,'Sanat','Litografi','["Litografi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-serigrafi',2529305793,'Sanat','Serigrafi','["serigrafidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kaligrafi',195010823,'Sanat','Kaligrafi','["kaligrafi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ebru',2104034379,'Sanat','Ebru','["ebrudur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-enstalasyon',577567550,'Sanat','Enstalasyon','["enstalasyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kontrapposto',4247172579,'Sanat','Kontrapposto','["kontrapposto"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-epistemoloji',366681219,'Felsefe','Epistemoloji','["epistemolojidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ontoloji',3135966229,'Felsefe','Ontoloji','["ontolojidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-etik',346766028,'Felsefe','Etik','["etiktir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-estetik',1034773906,'Felsefe','Estetik','["estetiktir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-mantik',2597596297,'Felsefe','Mantık','["mantıktır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-tumdengelim',177371250,'Felsefe','Tümdengelim','["tümdengelim"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-tumevarim',251120983,'Felsefe','Tümevarım','["tümevarım"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-gecerli-arguman',3307408578,'Felsefe','Geçerli argüman','["geçerli"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-saglam-arguman',1351979448,'Felsefe','Sağlam argüman','["sağlam"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ad-hominem',3883559056,'Felsefe','Kişiye saldırı','["ad hominem"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-saman-adam',3654662877,'Felsefe','Saman adam','["saman adam"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-yanlis-ikilem',1059371895,'Felsefe','Yanlış ikilem','["yanlış ikilem"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-dairesel-akil-yurutme',2931657340,'Felsefe','Kısır döngü','["kısır döngü"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kanit-yuku',2717331725,'Felsefe','Kanıt yükü','["kanıt yükü"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ockham',3092835574,'Felsefe','Ockham usturası','["Ockham"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-empirizm',3485125524,'Felsefe','Empirizm','["empirizm"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-rasyonalizm',2726794490,'Felsefe','Rasyonalizm','["rasyonalizmdir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-suphecilik',3707266772,'Felsefe','Şüphecilik','["şüphecilik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-pragmatizm',3252125619,'Felsefe','Pragmatizm','["pragmatizmdir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-faydacilik',2323765552,'Felsefe','Faydacılık','["faydacılıktır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-odev-etigi',3660153924,'Felsefe','Ödev etiği','["ödev etiğidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-erdem-etigi',2688827729,'Felsefe','Erdem etiği','["erdem etiğidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kategorik-buyruk',3452270511,'Felsefe','Kategorik buyruk','["kategorik buyruk"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-determinizm',1411804423,'Felsefe','Determinizm','["determinizmdir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ozgur-irade',3995901014,'Felsefe','Özgür irade','["özgür irade"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-dualizm',747652543,'Felsefe','Dualizm','["dualizm"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-monizm',2943822193,'Felsefe','Monizm','["monizmdir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-fenomenoloji',1332314994,'Felsefe','Fenomenoloji','["fenomenolojidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-varolusculuk',3837648319,'Felsefe','Varoluşçuluk','["varoluşçuluktur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-dusunce-deneyi',3109882563,'Felsefe','Düşünce deneyi','["düşünce deneyi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-calisma-bellegi',2661008260,'Psikoloji','Çalışma belleği','["çalışma belleği"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-episodik-bellek',4011676243,'Psikoloji','Episodik bellek','["episodik bellek"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-anlamsal-bellek',4133555290,'Psikoloji','Anlamsal bellek','["anlamsal bellek"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-islemsel-bellek',366880319,'Psikoloji','İşlemsel bellek','["işlemsel bellek"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-geri-getirme',2586242076,'Psikoloji','Geri getirme alıştırması','["geri getirme alıştırmasıdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-gruplama',4017184980,'Psikoloji','Gruplama','["gruplama"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-proaktif-girisim',999509962,'Psikoloji','İleriye ket vurma','["ileriye ket vurma"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-secici-dikkat',3181172456,'Psikoloji','Seçici dikkat','["seçici dikkat"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-bolunmus-dikkat',3913753463,'Psikoloji','Bölünmüş dikkat','["bölünmüş dikkat"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-degisim-korlugu',1771030687,'Psikoloji','Değişim körlüğü','["değişim körlüğü"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-habituasyon',878956638,'Psikoloji','Habituasyon','["habituasyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-olumlu-pekistirme',3803390871,'Psikoloji','Olumlu pekiştirme','["olumlu pekiştirme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-olumsuz-pekistirme',1948610212,'Psikoloji','Olumsuz pekiştirme','["olumsuz pekiştirme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-sonme',211925157,'Psikoloji','Sönme','["sönme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-gozlemsel-ogrenme',1608342737,'Psikoloji','Gözlemsel öğrenme','["gözlemsel öğrenme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-oz-yeterlik',993549080,'Psikoloji','Öz yeterlik','["öz yeterlik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-icsel-gudulenme',494266622,'Psikoloji','İçsel güdülenme','["içsel güdülenmedir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ustbilis',1094935822,'Psikoloji','Üstbiliş','["üstbiliş"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-bilissel-yuk',2117466026,'Psikoloji','Bilişsel yük','["bilişsel yük"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-dogrulama-yanliligi',995420472,'Psikoloji','Doğrulama yanlılığı','["doğrulama yanlılığı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-erisilebilirlik',3387935218,'Psikoloji','Erişilebilirlik kestirmesi','["erişilebilirlik kestirmesidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-capalama',159116539,'Psikoloji','Çapa etkisi','["çapa etkisi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-korelasyon',2147316,'Psikoloji','Korelasyon','["korelasyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-rastgele-atama',3288169023,'Psikoloji','Rastgele atama','["rastgele atama"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kontrol-grubu',2786276582,'Psikoloji','Kontrol grubu','["kontrol grubu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-guvenirlik',2673268187,'Psikoloji','Güvenirlik','["güvenirlik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-gecerlik',2418943195,'Psikoloji','Geçerlik','["geçerlik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-operasyonel-tanim',2357576240,'Psikoloji','İşlemsel tanım','["işlemsel tanımdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-bilgilendirilmis-onam',4183235490,'Psikoloji','Bilgilendirilmiş onam','["bilgilendirilmiş onam"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-bagimsiz-degisken',2930440216,'Psikoloji','Bağımsız değişken','["bağımsız değişken"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-provenans',4152520739,'Müzecilik','Provenans','["provenans"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kurator',2491535373,'Müzecilik','Küratör','["küratör"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-muzeoloji',3136034335,'Müzecilik','Müzeoloji','["müzeolojidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-muzeografi',883715164,'Müzecilik','Müzeografi','["Müzeografi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-koleksiyon-deposu',3651667926,'Müzecilik','Koleksiyon deposu','["koleksiyon deposu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-gecici-sergi',3978483470,'Müzecilik','Geçici sergi','["geçici sergi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-eser-odunc',2633009122,'Müzecilik','Eser ödüncü','["eser ödüncü"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-durum-raporu',2475661152,'Müzecilik','Durum raporu','["durum raporudur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-dijitallestirme',4111004109,'Müzecilik','Dijitalleştirme','["dijitalleştirme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-arkeolojik-baglam',2585737127,'Müzecilik','Arkeolojik bağlam','["arkeolojik bağlam"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-in-situ',2372632418,'Müzecilik','In situ','["in situ"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-replika',620596751,'Müzecilik','Replika','["replika"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-diorama',1163790112,'Müzecilik','Diorama','["dioramadır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-dokunsal-kopya',1414338523,'Müzecilik','Dokunsal kopya','["dokunsal kopya"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-sesli-betimleme',1483266508,'Müzecilik','Sesli betimleme','["sesli betimleme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-metadata',1166700832,'Müzecilik','Üstveri','["üstveri"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-eser-etiketi',980058468,'Müzecilik','Eser etiketi','["eser etiketidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-uv-filtre',2549092081,'Müzecilik','UV filtresi','["UV filtresi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-isik-dozu',296134308,'Müzecilik','Birikimli ışık etkisi','["toplam ışık dozu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-zararli-izleme',113060135,'Müzecilik','Zararlı izleme','["zararlı izleme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-eser-destegi',1851979660,'Müzecilik','Koruyucu destek','["koruyucu destek"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ekomuze',1570785841,'Müzecilik','Ekomüze','["ekomüze"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-acik-hava-muzesi',671025330,'Müzecilik','Açık hava müzesi','["açık hava müzesidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-doga-tarihi',2027445890,'Müzecilik','Doğa tarihi müzesi','["doğa tarihi müzesi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-etnografya',1220344375,'Müzecilik','Etnografya','["etnografyadır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-etkilesimli-sergi',76649594,'Müzecilik','Etkileşimli sergi','["etkileşimli sergidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-numizmatik',914425074,'Müzecilik','Numizmatik','["numizmatiktir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-epigrafi',607442108,'Müzecilik','Epigrafi','["epigrafidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-paleontoloji',631443077,'Müzecilik','Paleontoloji','["paleontolojidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-somut-olmayan-miras',4104036268,'Müzecilik','Somut olmayan miras','["somut olmayan miras"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-tempo',1925020632,'Müzik','Tempo','["tempo"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-ritim',3110011122,'Müzik','Ritim','["ritim"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-olcu',2582738542,'Müzik','Ölçü','["üç"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-melodi',842081513,'Müzik','Melodi','["melodi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-armoni',472692971,'Müzik','Armoni','["armoni"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-tini',2356743291,'Müzik','Tını','["tını"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-oktav',3688536962,'Müzik','Oktav','["oktavdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-yarim-ses',2620284253,'Müzik','Yarım ses','["on iki"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-major-dizi',515184887,'Müzik','Majör dizi','["Majör"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-pentatonik',4138542676,'Müzik','Pentatonik dizi','["pentatonik"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kromatik-dizi',2343377946,'Müzik','Kromatik dizi','["kromatik dizi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-monofoni',2447451500,'Müzik','Monofoni','["monofoni"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-polifoni',4040432981,'Müzik','Polifoni','["polifoni"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-homofoni',1649359414,'Müzik','Homofoni','["homofoni"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kanon',3622321144,'Müzik','Kanon','["kanon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-fug',117648825,'Müzik','Füg','["füg"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-senkop',736302425,'Müzik','Senkop','["senkop"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-staccato',1863769463,'Müzik','Staccato','["staccatodur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-legato',821225879,'Müzik','Legato','["legatodur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-crescendo',1019530911,'Müzik','Crescendo','["crescendo"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-diminuendo',2787340759,'Müzik','Diminuendo','["diminuendo"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-fermata',1022452355,'Müzik','Fermata','["fermatadır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-sus-isareti',3625911454,'Müzik','Sus işareti','["sus işareti"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-anahtar',865242510,'Müzik','Nota anahtarı','["nota anahtarıdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-transpozisyon',717685424,'Müzik','Transpozisyon','["transpozisyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-tremolo',2277906211,'Müzik','Tremolo','["tremolo"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-klavsen',2930648985,'Müzik','Klavsen','["Klavsende"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-klarnet-kamis',456400894,'Müzik','Klarnetin kamışı','["tek kamışın"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-makam',1563521130,'Müzik','Makam','["makam"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-usul',1796857176,'Müzik','Usul','["usul"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kat-plani',3545454780,'Mimari','Kat planı','["kat planı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-cephe-cizimi',2264054748,'Mimari','Cephe çizimi','["cephe çizimidir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-mimari-kesit',2656889229,'Mimari','Mimari kesit','["mimari kesit"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-olcek',3073004751,'Mimari','Çizim ölçeği','["100"]'::jsonb,'tr','{}'::jsonb),
('humanities-konsol',2429116627,'Mimari','Konsol','["konsol"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-tasiyici-duvar',445967789,'Mimari','Taşıyıcı duvar','["taşıyıcı duvardır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-giydirme-cephe',4098561275,'Mimari','Giydirme cephe','["giydirme cephedir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kubbe',1357444184,'Mimari','Kubbe','["kubbedir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-besik-tonoz',3117916472,'Mimari','Beşik tonoz','["beşik tonozdur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-capraz-tonoz',3779353237,'Mimari','Çapraz tonoz','["çapraz tonoz"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-pandantif',2523609210,'Mimari','Pandantif','["pandantif"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-oculus',2117111446,'Mimari','Oculus','["oculus"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-atrium',1039009415,'Mimari','Atrium','["atrium"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-avlu',22106057,'Mimari','Avlu','["avlu"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-eyvan',1629909604,'Mimari','Eyvan','["eyvan"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-revak',9280102,'Mimari','Revak','["revaktır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-pilaster',2391666417,'Mimari','Pilaster','["pilaster"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-sutun-basligi',707378460,'Mimari','Sütun başlığı','["sütun başlığıdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-kilit-tasi',2952759050,'Mimari','Kilit taşı','["kilit taşıdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-lento',3278566629,'Mimari','Lento','["lento"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-rampa',4155751288,'Mimari','Rampa','["rampadır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-capraz-havalandirma',820684561,'Mimari','Çapraz havalandırma','["çapraz havalandırmadır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-gunes-kirici',2436952397,'Mimari','Güneş kırıcı','["güneş kırıcıdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-yesil-cati',2203564191,'Mimari','Yeşil çatı','["yeşil çatı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-pasif-gunes',36511843,'Mimari','Pasif güneş tasarımı','["pasif güneş tasarımıdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-yeniden-islevlendirme',729529547,'Mimari','Yeniden işlevlendirme','["yeniden işlevlendirme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-bauhaus',796607244,'Mimari','Bauhaus','["Walter Gropius"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-brutalizm',1719904545,'Mimari','Brütalizm','["brütalizmdir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-moduler-tasarim',3508125085,'Mimari','Modüler tasarım','["modüler tasarımdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('humanities-yerel-mimari',2818985664,'Mimari','Yerel mimari','["yerel mimari"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-hello',1027696874,'İngilizce','Günlük selam','["Hello"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-good-morning',3115590202,'İngilizce','Sabah selamı','["Good morning"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-good-night',2126749924,'İngilizce','Uyumadan önce','["Good night"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-thank-you',1301507312,'İngilizce','Teşekkür etmek','["Thank you"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-please',233906996,'İngilizce','Kibar istek','["please"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-subject-i',476027288,'İngilizce','Ben zamiri','["I"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-subject-she',2962169453,'İngilizce','Kadın için özne zamiri','["She"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-subject-they',613111355,'İngilizce','Onlar zamiri','["They"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-subject-we',3067485765,'İngilizce','Biz zamiri','["We"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-subject-you',434205360,'İngilizce','Sen ve siz zamiri','["You"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-be-am',456196744,'İngilizce','I ile to be','["am"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-be-is',424024602,'İngilizce','She ile to be','["is"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-be-are',3862076384,'İngilizce','They ile to be','["are"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-be-negative',646185433,'İngilizce','To be olumsuzluğu','["not"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-be-question',1449164038,'İngilizce','To be sorusu','["Are"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-possessive-my',1808885437,'İngilizce','Benim eşyam','["my"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-possessive-your',1881747884,'İngilizce','Senin eşyan','["your"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-possessive-his',3575411365,'İngilizce','Erkeğin eşyası','["his"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-possessive-our',3953242583,'İngilizce','Bizim eşyamız','["our"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-possessive-its',1616231939,'İngilizce','Cansız varlıkta iyelik','["its"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-article-a',663645098,'İngilizce','Ünsüz sesle belirsiz artikel','["a"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-article-an',1147669900,'İngilizce','Ünlü sesle belirsiz artikel','["an"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-article-hour',989927321,'İngilizce','Hour ve başlangıç sesi','["an"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-article-the',1608288394,'İngilizce','Belirli nesne','["the"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-plural-books',1529028535,'İngilizce','Düzenli çoğul','["books"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-plural-boxes',3793764864,'İngilizce','Box çoğulu','["boxes"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-plural-children',3878452972,'İngilizce','Düzensiz çoğul','["children"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-plural-women',3728281503,'İngilizce','Woman çoğulu','["women"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-quantity-many',198581189,'İngilizce','Sayılabilir miktar','["many"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-quantity-much',742252315,'İngilizce','Sayılamayan miktar','["much"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-simple-drinks',329049304,'İngilizce','He ve fiile s','["drinks"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-simple-goes',2005524609,'İngilizce','Go fiilinin geniş zamanı','["goes"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-simple-studies',7052772,'İngilizce','Study yazımı','["studies"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-simple-do-question',2398126605,'İngilizce','You ile geniş zaman sorusu','["Do"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-simple-does-question',1707989869,'İngilizce','She ile geniş zaman sorusu','["Does"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-simple-dont',3062622736,'İngilizce','I ile geniş zaman olumsuzu','["don''t"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-simple-doesnt',2283965808,'İngilizce','He ile geniş zaman olumsuzu','["doesn''t"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-simple-usually',4045094844,'İngilizce','Alışkanlıkta sıklık','["usually"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-simple-never',4034217603,'İngilizce','Hiç olmayan alışkanlık','["never"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-simple-has',2797275045,'İngilizce','Have ve üçüncü tekil kişi','["has"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-continuous-am',1663888338,'İngilizce','I ile devam eden eylem','["am"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-continuous-is',1696060480,'İngilizce','She ile devam eden eylem','["is"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-continuous-are',572190842,'İngilizce','They ile devam eden eylem','["are"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-continuous-running',3032196887,'İngilizce','Run ve çift ünsüz','["running"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-continuous-making',1362739029,'İngilizce','Make ve son e','["making"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-continuous-lying',3842034473,'İngilizce','Lie ve ie değişimi','["lying"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-continuous-question',3439350324,'İngilizce','Devam eden eylemi sormak','["Are"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-continuous-negative',838142455,'İngilizce','Şu anda olmayan eylem','["not"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-continuous-now',3089328784,'İngilizce','Şimdiki zaman sözcüğü','["now"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-continuous-habit-contrast',3106879799,'İngilizce','Alışkanlık ve şu an','["works"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-past-walked',2791271993,'İngilizce','Düzenli geçmiş ek','["walked"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-past-watched',2878213841,'İngilizce','Watch geçmiş biçimi','["watched"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-past-went',3718739771,'İngilizce','Go geçmiş biçimi','["went"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-past-bought',2763420326,'İngilizce','Buy geçmiş biçimi','["bought"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-past-had',2220876922,'İngilizce','Have geçmiş biçimi','["had"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-past-was',1706219082,'İngilizce','I ile geçmiş to be','["was"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-past-were',3965769556,'İngilizce','They ile geçmiş to be','["were"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-past-did-question',1322215321,'İngilizce','Geçmiş zaman sorusu','["Did"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-past-didnt',3671201508,'İngilizce','Geçmiş zaman olumsuzu','["didn''t"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-past-yesterday',4040797311,'İngilizce','Bir önceki gün','["yesterday"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-future-going-to',501583256,'İngilizce','Önceden düşünülmüş plan','["going to"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-future-will-offer',2982185035,'İngilizce','Konuşma anında teklif','["will"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-future-will-promise',680006860,'İngilizce','Gelecek için söz vermek','["will"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-future-wont',2801713696,'İngilizce','Will olumsuz kısaltması','["won''t"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-future-will-question',4096240395,'İngilizce','Gelecek zaman sorusu','["Will"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-future-arrangement',3477150992,'İngilizce','Kesinleşmiş buluşma','["are meeting"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-future-schedule',814897737,'İngilizce','Tarife ve geniş zaman','["leaves"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-future-evidence',227907097,'İngilizce','Görünen kanıtla tahmin','["going to"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-future-tomorrow',2327513235,'İngilizce','Bir sonraki gün','["tomorrow"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-future-time-clause',865743669,'İngilizce','When ve gelecek anlamı','["arrives"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-modal-can',120961064,'İngilizce','Şimdiki beceri','["can"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-modal-cant',4039483604,'İngilizce','Becerinin olmaması','["can''t"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-modal-could-past',2842782946,'İngilizce','Geçmişte genel beceri','["could"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-modal-should',3455802853,'İngilizce','Olumlu tavsiye','["should"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-modal-shouldnt',3908268735,'İngilizce','Olumsuz tavsiye','["shouldn''t"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-modal-must',2378778719,'İngilizce','Güçlü zorunluluk','["must"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-modal-mustnt',2407977205,'İngilizce','Yasak bildirmek','["mustn''t"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-modal-no-obligation',149280308,'İngilizce','Zorunlu olmamak','["don''t have to"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-modal-may',4006784663,'İngilizce','Resmî izin sorusu','["May"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-modal-might',2822109869,'İngilizce','Kesin olmayan ihtimal','["might"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-preposition-in',1718854468,'İngilizce','Bir şeyin içinde','["in"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-preposition-on',2254752538,'İngilizce','Yüzeyin üzerinde','["on"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-preposition-at-place',461218812,'İngilizce','Bir noktada','["at"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-preposition-under',2716615467,'İngilizce','Altında','["under"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-preposition-between',3438658513,'İngilizce','İki nesnenin arasında','["between"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-preposition-next-to',3349134616,'İngilizce','Hemen yanında','["next to"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-preposition-front',1615948598,'İngilizce','Önünde','["in front of"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-preposition-at-time',3054485220,'İngilizce','Saatlerle zaman edatı','["at"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-preposition-on-day',1267703821,'İngilizce','Günlerle zaman edatı','["on"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-preposition-in-month',2383305119,'İngilizce','Aylarla zaman edatı','["in"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-comparative-taller',4021891710,'İngilizce','Tall karşılaştırması','["taller"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-comparative-bigger',2359684118,'İngilizce','Big ve çift ünsüz','["bigger"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-comparative-cheaper',1310855226,'İngilizce','Cheap karşılaştırması','["cheaper"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-comparative-more-interesting',131894820,'İngilizce','Uzun sıfat','["more"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-comparative-better',4262218064,'İngilizce','Good karşılaştırması','["better"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-comparative-worse',3750482474,'İngilizce','Bad karşılaştırması','["worse"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-comparative-than',2003918197,'İngilizce','Karşılaştırmanın bağlantısı','["than"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-superlative-tallest',2319596944,'İngilizce','Tall üstünlük biçimi','["tallest"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-superlative-most',2025187100,'İngilizce','Uzun sıfatla üstünlük','["most"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-equal-as',1017401289,'İngilizce','Eşitlik karşılaştırması','["as heavy as"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-vocab-receipt',2305020628,'İngilizce','Alışveriş fişi','["receipt"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-vocab-recipe',813967646,'İngilizce','Yemek tarifi','["recipe"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-vocab-borrow',2328146769,'İngilizce','Ödünç almak','["borrow"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-vocab-lend',1549107593,'İngilizce','Ödünç vermek','["lend"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-vocab-appointment',2974492589,'İngilizce','Randevu','["appointment"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-vocab-ingredients',3935182084,'İngilizce','Malzemeler','["ingredients"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-vocab-platform',1993187387,'İngilizce','Tren peronu','["platform"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-vocab-luggage',1992846912,'İngilizce','Seyahat bagajı','["luggage"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-vocab-turn-left',1239751763,'İngilizce','Yön tarifi','["Turn left"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-vocab-excuse-me',2070236590,'İngilizce','Dikkat çekmek','["Excuse me"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-perfect-have',3242707224,'İngilizce','Present perfect yardımcısı','["have"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-perfect-has',1898324238,'İngilizce','Present perfect ve tekil özne','["has"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-perfect-since',193660488,'İngilizce','Başlangıç zamanı','["since"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-perfect-for',1129327749,'İngilizce','Süre belirtmek','["for"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-conditional-first',2164290961,'İngilizce','Olası gelecek koşulu','["rains"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-conditional-zero',1163811187,'İngilizce','Genel gerçek koşulu','["melts"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-link-because',22446955,'İngilizce','Sebep bildirmek','["because"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-link-although',624514563,'İngilizce','Zıt beklenti','["Although"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-link-unless',409651027,'İngilizce','Olumsuz koşul','["unless"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('english-link-who',615819263,'İngilizce','Kişiyi tanımlamak','["who"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-music-dotted-note',295899502,'Müzik','Noktalı nota','["yarısı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-music-tie',4005512919,'Müzik','Uzatma bağı','["uzatma bağı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-music-ledger-line',2640547803,'Müzik','Ek çizgi','["ek çizgiler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-music-enharmonic',99823391,'Müzik','Enharmonik eşitlik','["enharmonik eşitliktir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-music-key-signature',3724253785,'Müzik','Donanım','["donanım"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-music-triplet',794852293,'Müzik','Üçleme','["üçleme"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-music-triad',2497942629,'Müzik','Üçlü akor','["üçlü akor"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-music-chord-inversion',553113307,'Müzik','Akor çevrimi','["akor çevrimi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-music-relative-minor',3554997903,'Müzik','İlgili minör','["la minördür"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-music-half-cadence',1359949044,'Müzik','Yarım kadans','["yarım kadans"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-architecture-doric',3559609306,'Mimari','Dor düzeni','["Dor"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-architecture-ionic',1193856065,'Mimari','İyon başlığı','["volüt"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-architecture-corinthian',2266224212,'Mimari','Korint başlığı','["akantus"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-architecture-entablature',726324484,'Mimari','Entablatür','["entablatür"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-architecture-architrave',2524974436,'Mimari','Arşitrav','["arşitravdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-architecture-frieze',1427717018,'Mimari','Friz','["frizdir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-architecture-cornice',1327252466,'Mimari','Korniş','["korniştir"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-architecture-pediment',97140185,'Mimari','Alınlık','["alınlık"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-architecture-nave',3419324761,'Mimari','Orta nef','["orta nef"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-architecture-clerestory',3149430161,'Mimari','Üst pencere kuşağı','["clerestory"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-philosophy-premise',1164604400,'Felsefe','Öncül','["öncüldür"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-philosophy-conclusion',4259464754,'Felsefe','Argümanın sonucu','["sonuçtur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-philosophy-necessary-condition',2803665688,'Felsefe','Gerekli koşul','["gerekli koşuldur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-philosophy-sufficient-condition',1372525709,'Felsefe','Yeterli koşul','["yeterli koşuldur"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-philosophy-counterexample',3044770959,'Felsefe','Karşı örnek','["karşı örnek"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-philosophy-modus-ponens',1732695469,'Felsefe','Modus ponens','["modus ponens"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-philosophy-modus-tollens',3457108237,'Felsefe','Modus tollens','["modus tollens"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-philosophy-affirming-consequent',3573014234,'Felsefe','Sonucu onaylama','["sonucu onaylama"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-philosophy-denying-antecedent',2055494105,'Felsefe','Ön bileşeni inkâr','["ön bileşeni inkâr"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-philosophy-abduction',540428360,'Felsefe','Abdüksiyon','["abdüksiyon"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-museum-accessioning',1604384208,'Müzecilik','Koleksiyona resmî kabul','["accessioning"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-museum-deaccessioning',2698245939,'Müzecilik','Koleksiyondan resmî çıkarma','["deaccessioning"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-museum-dissociation',3128661679,'Müzecilik','Nesne ile kaydın ayrılması','["dissociation"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-museum-handling-base',3156992237,'Müzecilik','Taşırken ağırlığı destekleme','["tabanından"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-museum-location-update',2622197947,'Müzecilik','Yeni konumu kaydetme','["konum"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-museum-padded-cart',700877211,'Müzecilik','Taşıma arabasında yastıklama','["titreşimi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-museum-metal-fingerprints',46962847,'Müzecilik','Metal yüzeyde parmak izi','["parmak izi"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-museum-silica-gel',3712596790,'Müzecilik','Nem tamponu','["silika jel"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-museum-wood-offgassing',821300857,'Müzecilik','Vitrin malzemesinden çıkan gazlar','["organik asitler"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-museum-emergency-plan',672081127,'Müzecilik','Acil durum planı','["acil durum planı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-art-frottage',3527002177,'Sanat','Frottage','["frottage"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-art-grattage',4041429106,'Sanat','Grattage','["grattage"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-art-decalcomania',2822218630,'Sanat','Dekalkomani','["dekalkomani"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-art-photomontage',2391480496,'Sanat','Fotomontaj','["fotomontaj"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-art-readymade',2537365757,'Sanat','Hazır nesne','["readymade"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-art-kinetic',4044395904,'Sanat','Kinetik sanat','["kinetik sanat"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-art-mobile',48707619,'Sanat','Mobil heykel','["mobil"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-art-land',3170176144,'Sanat','Arazi sanatı','["arazi sanatı"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-art-site-specific',774976665,'Sanat','Mekâna özgü sanat','["mekâna özgü sanat"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-art-performance',2191918201,'Sanat','Performans sanatı','["performans sanatıdır"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-literature-enjambment',2495173136,'Edebiyat','Dize taşması','["anjambman"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-literature-caesura',1014261337,'Edebiyat','Dize içi durak','["caesura"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-literature-refrain',4221886748,'Edebiyat','Nakarat','["nakarat"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-literature-end-stopped',3828971106,'Edebiyat','Dize sonunda tamamlanma','["end-stopped"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-literature-couplet',191904535,'Edebiyat','İki dizelik birim','["couplet"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-literature-tercet',2543632524,'Edebiyat','Üç dizelik birim','["tercet"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-literature-blank-verse',459351885,'Edebiyat','Blank verse','["blank verse"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-literature-ekphrasis',1332790189,'Edebiyat','Ekfrasis','["ekfrasis"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-literature-elegy',2040526035,'Edebiyat','Elegy','["elegy"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-literature-dramatic-monologue',2725207856,'Edebiyat','Dramatik monolog','["dramatik monolog"]'::jsonb,'tr','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-english-message-dont',1937136315,'İngilizce','Mesajda olumsuz tercih','["don''t","dont","do not"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-english-message-were',1974951649,'İngilizce','Şimdiki buluşma mesajı','["We''re","we are"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-english-message-its',1906616194,'İngilizce','Hava durumu mesajı','["It''s","it is"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-english-possessive-its',3025612967,'İngilizce','Evcil hayvanın eşyası','["its"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-english-invitation-writing',1638513872,'İngilizce','E-postada davet','["Would"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-english-has-in-context',1912559252,'İngilizce','Daraltmada has anlamı','["has"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-english-would-in-context',4216395139,'İngilizce','Daraltmada would anlamı','["would"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-english-had-in-context',238440159,'İngilizce','Daraltmada had anlamı','["had"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-english-contrast-writing',2044914345,'İngilizce','Yazıda karşıtlık','["However"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb),
('v45-english-purpose-reading',1119133673,'İngilizce','Okumada amaç','["to borrow"]'::jsonb,'en','{"permittedPunctuation":[".",",","!","?",";",":"]}'::jsonb)
on conflict(question_key) do update set note_id=excluded.note_id,course=excluded.course,topic=excluded.topic,accepted_answers=excluded.accepted_answers,answer_language=excluded.answer_language,answer_policy=excluded.answer_policy;
-- V45_GENERATED_CONTENT_END

create or replace function lessogro_private.account_answer_normalize_v45(p_value text,p_language text default 'tr')
returns text language plpgsql immutable set search_path='' as $$
declare normalized text;
begin
  normalized:=normalize(coalesce(p_value,''),NFKC);
  if p_language='en' then normalized:=lower(normalized collate lessogro_private.answer_en_v45);
  else normalized:=lower(normalized collate lessogro_private.answer_tr_v45);end if;
  normalized:=replace(replace(normalized,chr(8216),chr(39)),chr(8217),chr(39));
  -- ECMAScript /\s+/g kümesinin tamamı; U+0085 gibi JS dışı boşluklar eklenmez.
  return btrim(regexp_replace(normalized,U&'[\0009-\000D\0020\00A0\1680\2000-\200A\2028\2029\202F\205F\3000\FEFF]+',' ','g'));
end $$;

-- V45_UNICODE_CATEGORY_FUNCTIONS_BEGIN
-- JS Unicode L/N sınıfları; sayı olmayan sayısal simgeler tahminen harf sayılmaz.
-- Üretimde yalnız kaynak kod oluşturulmuştur; SQL veya hesap işlemi çalıştırılmaz.
create or replace function lessogro_private.account_answer_has_letter_v45(p_value text)
returns boolean language sql immutable set search_path='' as $$
  select coalesce(p_value,'') collate "C" ~ $v45_letters$[A-Za-zªµºÀ-ÖØ-öø-ˁˆ-ˑˠ-ˤˬˮͰ-ʹͶ-ͷͺ-ͽͿΆΈ-ΊΌΎ-ΡΣ-ϵϷ-ҁҊ-ԯԱ-Ֆՙՠ-ֈא-תׯ-ײؠ-يٮ-ٯٱ-ۓەۥ-ۦۮ-ۯۺ-ۼۿܐܒ-ܯݍ-ޥޱߊ-ߪߴ-ߵߺࠀ-ࠕࠚࠤࠨࡀ-ࡘࡠ-ࡪࡰ-ࢇࢉ-࢏ࢠ-ࣉऄ-हऽॐक़-ॡॱ-ঀঅ-ঌএ-ঐও-নপ-রলশ-হঽৎড়-ঢ়য়-ৡৰ-ৱৼਅ-ਊਏ-ਐਓ-ਨਪ-ਰਲ-ਲ਼ਵ-ਸ਼ਸ-ਹਖ਼-ੜਫ਼ੲ-ੴઅ-ઍએ-ઑઓ-નપ-રલ-ળવ-હઽૐૠ-ૡૹଅ-ଌଏ-ଐଓ-ନପ-ରଲ-ଳଵ-ହଽଡ଼-ଢ଼ୟ-ୡୱஃஅ-ஊஎ-ஐஒ-கங-சஜஞ-டண-தந-பம-ஹௐఅ-ఌఎ-ఐఒ-నప-హఽౘ-ౚ౜-ౝౠ-ౡಀಅ-ಌಎ-ಐಒ-ನಪ-ಳವ-ಹಽ೜-ೞೠ-ೡೱ-ೲഄ-ഌഎ-ഐഒ-ഺഽൎൔ-ൖൟ-ൡൺ-ൿඅ-ඖක-නඳ-රලව-ෆก-ะา-ำเ-ๆກ-ຂຄຆ-ຊຌ-ຣລວ-ະາ-ຳຽເ-ໄໆໜ-ໟༀཀ-ཇཉ-ཬྈ-ྌက-ဪဿၐ-ၕၚ-ၝၡၥ-ၦၮ-ၰၵ-ႁႎႠ-ჅჇჍა-ჺჼ-ቈቊ-ቍቐ-ቖቘቚ-ቝበ-ኈኊ-ኍነ-ኰኲ-ኵኸ-ኾዀዂ-ዅወ-ዖዘ-ጐጒ-ጕጘ-ፚᎀ-ᎏᎠ-Ᏽᏸ-ᏽᐁ-ᙬᙯ-ᙿᚁ-ᚚᚠ-ᛪᛱ-ᛸᜀ-ᜑᜟ-ᜱᝀ-ᝑᝠ-ᝬᝮ-ᝰក-ឳៗៜᠠ-ᡸᢀ-ᢄᢇ-ᢨᢪᢰ-ᣵᤀ-ᤞᥐ-ᥭᥰ-ᥴᦀ-ᦫᦰ-ᧉᨀ-ᨖᨠ-ᩔᪧᬅ-ᬳᭅ-ᭌᮃ-ᮠᮮ-ᮯᮺ-ᯥᰀ-ᰣᱍ-ᱏᱚ-ᱽᲀ-ᲊᲐ-ᲺᲽ-Ჿᳩ-ᳬᳮ-ᳳᳵ-ᳶᳺᴀ-ᶿḀ-ἕἘ-Ἕἠ-ὅὈ-Ὅὐ-ὗὙὛὝὟ-ώᾀ-ᾴᾶ-ᾼιῂ-ῄῆ-ῌῐ-ΐῖ-Ίῠ-Ῥῲ-ῴῶ-ῼⁱⁿₐ-ₜℂℇℊ-ℓℕℙ-ℝℤΩℨK-ℭℯ-ℹℼ-ℿⅅ-ⅉⅎↃ-ↄⰀ-ⳤⳫ-ⳮⳲ-ⳳⴀ-ⴥⴧⴭⴰ-ⵧⵯⶀ-ⶖⶠ-ⶦⶨ-ⶮⶰ-ⶶⶸ-ⶾⷀ-ⷆⷈ-ⷎⷐ-ⷖⷘ-ⷞⸯ々-〆〱-〵〻-〼ぁ-ゖゝ-ゟァ-ヺー-ヿㄅ-ㄯㄱ-ㆎㆠ-ㆿㇰ-ㇿ㐀-䶿一-ꒌꓐ-ꓽꔀ-ꘌꘐ-ꘟꘪ-ꘫꙀ-ꙮꙿ-ꚝꚠ-ꛥꜗ-ꜟꜢ-ꞈꞋ-Ƛ꟱-ꠁꠃ-ꠅꠇ-ꠊꠌ-ꠢꡀ-ꡳꢂ-ꢳꣲ-ꣷꣻꣽ-ꣾꤊ-ꤥꤰ-ꥆꥠ-ꥼꦄ-ꦲꧏꧠ-ꧤꧦ-ꧯꧺ-ꧾꨀ-ꨨꩀ-ꩂꩄ-ꩋꩠ-ꩶꩺꩾ-ꪯꪱꪵ-ꪶꪹ-ꪽꫀꫂꫛ-ꫝꫠ-ꫪꫲ-ꫴꬁ-ꬆꬉ-ꬎꬑ-ꬖꬠ-ꬦꬨ-ꬮꬰ-ꭚꭜ-ꭩꭰ-ꯢ가-힣ힰ-ퟆퟋ-ퟻ豈-舘並-龎ﬀ-ﬆﬓ-ﬗיִײַ-ﬨשׁ-זּטּ-לּמּנּ-סּףּ-פּצּ-ﮱﯓ-ﴽﵐ-ﶏﶒ-ﷇﷰ-ﷻﹰ-ﹴﹶ-ﻼＡ-Ｚａ-ｚｦ-ﾾￂ-ￇￊ-ￏￒ-ￗￚ-ￜ𐀀-𐀋𐀍-𐀦𐀨-𐀺𐀼-𐀽𐀿-𐁍𐁐-𐁝𐂀-𐃺𐊀-𐊜𐊠-𐋐𐌀-𐌟𐌭-𐍀𐍂-𐍉𐍐-𐍵𐎀-𐎝𐎠-𐏃𐏈-𐏏𐐀-𐒝𐒰-𐓓𐓘-𐓻𐔀-𐔧𐔰-𐕣𐕰-𐕺𐕼-𐖊𐖌-𐖒𐖔-𐖕𐖗-𐖡𐖣-𐖱𐖳-𐖹𐖻-𐖼𐗀-𐗳𐘀-𐜶𐝀-𐝕𐝠-𐝧𐞀-𐞅𐞇-𐞰𐞲-𐞺𐠀-𐠅𐠈𐠊-𐠵𐠷-𐠸𐠼𐠿-𐡕𐡠-𐡶𐢀-𐢞𐣠-𐣲𐣴-𐣵𐤀-𐤕𐤠-𐤹𐥀-𐥙𐦀-𐦷𐦾-𐦿𐨀𐨐-𐨓𐨕-𐨗𐨙-𐨵𐩠-𐩼𐪀-𐪜𐫀-𐫇𐫉-𐫤𐬀-𐬵𐭀-𐭕𐭠-𐭲𐮀-𐮑𐰀-𐱈𐲀-𐲲𐳀-𐳲𐴀-𐴣𐵊-𐵥𐵯-𐶅𐺀-𐺩𐺰-𐺱𐻂-𐻇𐼀-𐼜𐼧𐼰-𐽅𐽰-𐾁𐾰-𐿄𐿠-𐿶𑀃-𑀷𑁱-𑁲𑁵𑂃-𑂯𑃐-𑃨𑄃-𑄦𑅄𑅇𑅐-𑅲𑅶𑆃-𑆲𑇁-𑇄𑇚𑇜𑈀-𑈑𑈓-𑈫𑈿-𑉀𑊀-𑊆𑊈𑊊-𑊍𑊏-𑊝𑊟-𑊨𑊰-𑋞𑌅-𑌌𑌏-𑌐𑌓-𑌨𑌪-𑌰𑌲-𑌳𑌵-𑌹𑌽𑍐𑍝-𑍡𑎀-𑎉𑎋𑎎𑎐-𑎵𑎷𑏑𑏓𑐀-𑐴𑑇-𑑊𑑟-𑑡𑒀-𑒯𑓄-𑓅𑓇𑖀-𑖮𑗘-𑗛𑘀-𑘯𑙄𑚀-𑚪𑚸𑜀-𑜚𑝀-𑝆𑠀-𑠫𑢠-𑣟𑣿-𑤆𑤉𑤌-𑤓𑤕-𑤖𑤘-𑤯𑤿𑥁𑦠-𑦧𑦪-𑧐𑧡𑧣𑨀𑨋-𑨲𑨺𑩐𑩜-𑪉𑪝𑪰-𑫸𑯀-𑯠𑰀-𑰈𑰊-𑰮𑱀𑱲-𑲏𑴀-𑴆𑴈-𑴉𑴋-𑴰𑵆𑵠-𑵥𑵧-𑵨𑵪-𑶉𑶘𑶰-𑷛𑻠-𑻲𑼂𑼄-𑼐𑼒-𑼳𑾰𒀀-𒎙𒒀-𒕃𒾐-𒿰𓀀-𓐯𓑁-𓑆𓑠-𔏺𔐀-𔙆𖄀-𖄝𖠀-𖨸𖩀-𖩞𖩰-𖪾𖫐-𖫭𖬀-𖬯𖭀-𖭃𖭣-𖭷𖭽-𖮏𖵀-𖵬𖹀-𖹿𖺠-𖺸𖺻-𖻓𖼀-𖽊𖽐𖾓-𖾟𖿠-𖿡𖿣𖿲-𖿳𗀀-𘳕𘳿-𘴞𘶀-𘷲𚿰-𚿳𚿵-𚿻𚿽-𚿾𛀀-𛄢𛄲𛅐-𛅒𛅕𛅤-𛅧𛅰-𛋻𛰀-𛱪𛱰-𛱼𛲀-𛲈𛲐-𛲙𝐀-𝑔𝑖-𝒜𝒞-𝒟𝒢𝒥-𝒦𝒩-𝒬𝒮-𝒹𝒻𝒽-𝓃𝓅-𝔅𝔇-𝔊𝔍-𝔔𝔖-𝔜𝔞-𝔹𝔻-𝔾𝕀-𝕄𝕆𝕊-𝕐𝕒-𝚥𝚨-𝛀𝛂-𝛚𝛜-𝛺𝛼-𝜔𝜖-𝜴𝜶-𝝎𝝐-𝝮𝝰-𝞈𝞊-𝞨𝞪-𝟂𝟄-𝟋𝼀-𝼞𝼥-𝼪𞀰-𞁭𞄀-𞄬𞄷-𞄽𞅎𞊐-𞊭𞋀-𞋫𞓐-𞓫𞗐-𞗭𞗰𞛀-𞛞𞛠-𞛢𞛤-𞛥𞛧-𞛭𞛰-𞛴𞛾-𞛿𞟠-𞟦𞟨-𞟫𞟭-𞟮𞟰-𞟾𞠀-𞣄𞤀-𞥃𞥋𞸀-𞸃𞸅-𞸟𞸡-𞸢𞸤𞸧𞸩-𞸲𞸴-𞸷𞸹𞸻𞹂𞹇𞹉𞹋𞹍-𞹏𞹑-𞹒𞹔𞹗𞹙𞹛𞹝𞹟𞹡-𞹢𞹤𞹧-𞹪𞹬-𞹲𞹴-𞹷𞹹-𞹼𞹾𞺀-𞺉𞺋-𞺛𞺡-𞺣𞺥-𞺩𞺫-𞺻𠀀-𪛟𪜀-𫠝𫠠-𬺭𬺰-𮯠𮯰-𮹝丽-𪘀𰀀-𱍊𱍐-𳑹]$v45_letters$;
$$;
create or replace function lessogro_private.account_answer_has_number_v45(p_value text)
returns boolean language sql immutable set search_path='' as $$
  select coalesce(p_value,'') collate "C" ~ $v45_numbers$[0-9²-³¹¼-¾٠-٩۰-۹߀-߉०-९০-৯৴-৹੦-੯૦-૯୦-୯୲-୷௦-௲౦-౯౸-౾೦-೯൘-൞൦-൸෦-෯๐-๙໐-໙༠-༳၀-၉႐-႙፩-፼ᛮ-ᛰ០-៩៰-៹᠐-᠙᥆-᥏᧐-᧚᪀-᪉᪐-᪙᭐-᭙᮰-᮹᱀-᱉᱐-᱙⁰⁴-⁹₀-₉⅐-ↂↅ-↉①-⒛⓪-⓿❶-➓⳽〇〡-〩〸-〺㆒-㆕㈠-㈩㉈-㉏㉑-㉟㊀-㊉㊱-㊿꘠-꘩ꛦ-ꛯ꠰-꠵꣐-꣙꤀-꤉꧐-꧙꧰-꧹꩐-꩙꯰-꯹０-９𐄇-𐄳𐅀-𐅸𐆊-𐆋𐋡-𐋻𐌠-𐌣𐍁𐍊𐏑-𐏕𐒠-𐒩𐡘-𐡟𐡹-𐡿𐢧-𐢯𐣻-𐣿𐤖-𐤛𐦼-𐦽𐧀-𐧏𐧒-𐧿𐩀-𐩈𐩽-𐩾𐪝-𐪟𐫫-𐫯𐭘-𐭟𐭸-𐭿𐮩-𐮯𐳺-𐳿𐴰-𐴹𐵀-𐵉𐹠-𐹾𐼝-𐼦𐽑-𐽔𐿅-𐿋𑁒-𑁯𑃰-𑃹𑄶-𑄿𑇐-𑇙𑇡-𑇴𑋰-𑋹𑑐-𑑙𑓐-𑓙𑙐-𑙙𑛀-𑛉𑛐-𑛣𑜰-𑜻𑣠-𑣲𑥐-𑥙𑯰-𑯹𑱐-𑱬𑵐-𑵙𑶠-𑶩𑷠-𑷩𑽐-𑽙𑿀-𑿔𒐀-𒑮𖄰-𖄹𖩠-𖩩𖫀-𖫉𖭐-𖭙𖭛-𖭡𖵰-𖵹𖺀-𖺖𖿴-𖿶𜳰-𜳹𝋀-𝋓𝋠-𝋳𝍠-𝍸𝟎-𝟿𞅀-𞅉𞋰-𞋹𞓰-𞓹𞗱-𞗺𞣇-𞣏𞥐-𞥙𞱱-𞲫𞲭-𞲯𞲱-𞲴𞴁-𞴭𞴯-𞴽🄀-🄌🯰-🯹]$v45_numbers$;
$$;
-- V45_UNICODE_CATEGORY_FUNCTIONS_END

create or replace function lessogro_private.account_answer_punctuation_v45(p_value text,p_policy jsonb default '{}')
returns text language plpgsql immutable set search_path='' as $$
declare allowed text:='';piece text;answer text:=coalesce(p_value,'');value jsonb;
begin
  -- Noktalama yalnız açıkça izin verildiyse ve sayısız metinsel cevapta kaldırılır.
  -- İşaret, ondalık/ölçü sembolü, apostrof veya iç noktalama silinmez.
  if not lessogro_private.account_answer_has_letter_v45(answer)
    or lessogro_private.account_answer_has_number_v45(answer) then return answer;end if;
  value:=coalesce(p_policy,'{}')->'permittedPunctuation';
  if jsonb_typeof(value)='string' then allowed:=value#>>'{}';
  elsif jsonb_typeof(value)='array' then
    for piece in select x#>>'{}' from jsonb_array_elements(value) x where jsonb_typeof(x)='string' loop
      allowed:=allowed||piece;
    end loop;
  end if;
  allowed:=regexp_replace(allowed,'[^.,!?;:]','','g');
  if allowed='' then return answer;end if;
  while length(answer)>0 and strpos(allowed,right(answer,1))>0 loop
    answer:=rtrim(substr(answer,1,length(answer)-1));
  end loop;
  return answer;
end $$;

create or replace function lessogro_private.account_answer_apostrophes_v45(p_value text)
returns text language plpgsql immutable set search_path='' as $$
declare answer text:=coalesce(p_value,'');result text:='';token text:='';before_token text:='';ch text;i integer;
  safe text[]:=array['don''t','doesn''t','didn''t','isn''t','aren''t','wasn''t','weren''t',
    'hasn''t','haven''t','hadn''t','can''t','couldn''t','shouldn''t','wouldn''t','mustn''t',
    'needn''t','shan''t','mightn''t','won''t','i''m','i''ve','you''re','you''ve',
    'they''ll','they''re','they''ve','we''ve','that''ll','that''s','what''s','who''s',
    'where''s','when''s','why''s','how''s','there''s','here''s'];
begin
  -- Yalnız listedeki bütün sözcükler: its/it's, were/we're, ill/I'll, well/we'll eklenmez.
  for i in 1..length(answer) loop
    ch:=substr(answer,i,1);
    if ch collate "C" ~ '^[a-z]$' or ch=chr(39) then token:=token||ch;
    else
      if token<>'' then
        if token=any(safe)
          and not lessogro_private.account_answer_has_letter_v45(before_token)
          and not lessogro_private.account_answer_has_number_v45(before_token)
          and before_token<>chr(39)
          and not lessogro_private.account_answer_has_letter_v45(ch)
          and not lessogro_private.account_answer_has_number_v45(ch) and ch<>chr(39) then
          token:=replace(token,chr(39),'');
        end if;
        result:=result||token;token:='';
      end if;
      result:=result||ch;before_token:=ch;
    end if;
  end loop;
  if token=any(safe)
    and not lessogro_private.account_answer_has_letter_v45(before_token)
    and not lessogro_private.account_answer_has_number_v45(before_token) and before_token<>chr(39) then
    token:=replace(token,chr(39),'');
  end if;
  return result||token;
end $$;

create or replace function lessogro_private.account_answer_accepts_v45(p_value text,p_answers jsonb,p_language text,p_policy jsonb default '{}')
returns boolean language plpgsql immutable set search_path='' as $$
declare answer text;candidate text;value jsonb;punctuation_answer text;punctuation_candidate text;
  omit boolean:=p_language='en' and coalesce(p_policy,'{}')->'allowApostropheOmission' is distinct from 'false'::jsonb;
begin
  if jsonb_typeof(p_answers) is distinct from 'array' then return false;end if;
  answer:=lessogro_private.account_answer_normalize_v45(p_value,p_language);
  if answer='' then return false;end if;
  punctuation_answer:=lessogro_private.account_answer_punctuation_v45(answer,p_policy);
  for value in select x from jsonb_array_elements(p_answers) x where jsonb_typeof(x)='string' loop
    candidate:=lessogro_private.account_answer_normalize_v45(value#>>'{}',p_language);
    if candidate='' then continue;end if;
    if answer=candidate then return true;end if;
    punctuation_candidate:=lessogro_private.account_answer_punctuation_v45(candidate,p_policy);
    if punctuation_answer<>'' and punctuation_answer=punctuation_candidate then return true;end if;
    -- Only an authored contraction authorizes omission; bare lexical words
    -- (cant/wont) do not make the contractions equivalent in the other direction.
    if omit and punctuation_answer<>''
      and lessogro_private.account_answer_apostrophes_v45(punctuation_candidate)<>punctuation_candidate
      and lessogro_private.account_answer_apostrophes_v45(punctuation_answer)
        =lessogro_private.account_answer_apostrophes_v45(punctuation_candidate) then return true;end if;
  end loop;
  return false;
end $$;

create or replace function lessogro_private.account_answer_status_v45(p_item jsonb)
returns text language plpgsql stable set search_path='' as $$
declare q lessogro_private.account_questions%rowtype;attempt jsonb;accepted boolean;attempt_n integer:=0;
  previous_correct boolean:=false;status text:='wrong';
begin
  select * into q from lessogro_private.account_questions where question_key=p_item->>'key';
  if not found or jsonb_array_length(q.accepted_answers)=0 then raise exception 'ANSWER_CATALOG_REQUIRED';end if;
  if jsonb_typeof(p_item->'attempts') is distinct from 'array'
    or jsonb_array_length(p_item->'attempts') not between 1 and 2 then raise exception 'INVALID_ANSWERS';end if;
  for attempt in select value from jsonb_array_elements(p_item->'attempts') loop
    attempt_n:=attempt_n+1;
    if jsonb_typeof(attempt) is distinct from 'object'
      or jsonb_typeof(attempt->'answer') is distinct from 'string' or length(attempt->>'answer')>1000
      or jsonb_typeof(attempt->'correct') is distinct from 'boolean'
      or jsonb_typeof(attempt->'retry') is distinct from 'boolean'
      or (attempt->>'retry')::boolean is distinct from (attempt_n=2) or previous_correct then
      raise exception 'INVALID_ANSWERS';end if;
    accepted:=lessogro_private.account_answer_accepts_v45(attempt->>'answer',q.accepted_answers,q.answer_language,q.answer_policy);
    if (attempt->>'correct')::boolean is distinct from accepted then raise exception 'ANSWER_POLICY_MISMATCH';end if;
    if accepted then status:=case when attempt_n=1 then 'first' else 'retry' end;end if;
    previous_correct:=accepted;
  end loop;
  if p_item->>'status' is distinct from status then raise exception 'ANSWER_POLICY_MISMATCH';end if;
  return status;
end $$;

-- V45_ACCOUNT_OPERATION_BEGIN
create or replace function public.lessogro_account_operation(p_kind text,p_operation_id text,p_payload jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid();s lessogro_private.account_state%rowtype;op lessogro_private.account_operations%rowtype;
  natural text;round_id text;qkey text;ad_id text;start_op lessogro_private.account_operations%rowtype;
  outcome jsonb;result jsonb;payload jsonb:=coalesce(p_payload,'{}');delta bigint:=0;ok boolean:=true;reason text:='ok';
  today date;coins integer:=0;requested integer:=0;remaining integer;receipt public.leaderboard_rounds%rowtype;
  l lessogro_private.account_lessons%rowtype;score jsonb;cutoff timestamptz;first_n integer;retry_n integer;points_n integer;
  quick_key text;correct boolean;seen integer;event_at timestamptz;millis bigint;event_day date;
  arr jsonb;positions jsonb;v jsonb;item jsonb;details jsonb;legacy_ids text[]:='{}';
begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501';end if;
  if p_operation_id is null or length(p_operation_id) not between 6 and 256
    or jsonb_typeof(payload)<>'object' or octet_length(payload::text)>65536 then raise exception 'INVALID_OPERATION';end if;
  if p_kind is null or p_kind not in ('login','hint','ad_start','ad_claim','ink_consume','ink_purchase','test_complete','quick_history','activity') then
    raise exception 'INVALID_OPERATION_KIND';end if;
  -- Mevcut v41 skor/profil RPC ile aynı kilit sırası: UID advisory -> hesap satırı -> skor satırı.
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  select * into s from lessogro_private.account_state where owner_id=uid for update;
  if not found then raise exception 'ACCOUNT_REQUIRED';end if;
  perform lessogro_private.account_refresh(uid);perform lessogro_private.account_backfill(uid);
  select * into s from lessogro_private.account_state where owner_id=uid for update;
  today:=(now() at time zone s.timezone)::date;

  if p_kind in ('hint','ink_consume') then
    round_id:=payload->>'roundId';qkey:=payload->>'questionKey';
    if round_id is null or length(round_id) not between 6 and 128 or not exists(select 1 from lessogro_private.account_questions where question_key=qkey) then
      raise exception 'INVALID_QUESTION_OPERATION';end if;
    natural:=jsonb_build_array(round_id,qkey)::text;
  elsif p_kind='ink_purchase' then
    natural:=coalesce(payload->>'transactionId',p_operation_id);
    if length(natural) not between 1 and 256 then raise exception 'INVALID_OPERATION';end if;
  elsif p_kind in ('ad_start','ad_claim') then
    ad_id:=coalesce(payload->>'adId',p_operation_id);
    if length(ad_id) not between 6 and 256 then raise exception 'INVALID_AD';end if;natural:=ad_id;
  elsif p_kind='test_complete' then
    natural:=payload->>'clientId';if natural is null or length(natural) not between 6 and 128 then raise exception 'INVALID_ROUND';end if;
  elsif p_kind='quick_history' then
    natural:=coalesce(payload->>'clientId',p_operation_id);if length(natural) not between 6 and 128 then raise exception 'INVALID_QUICK';end if;
  elsif p_kind='login' then
    event_day:=coalesce(lessogro_private.account_date(payload->>'day'),today);
    if event_day>today then raise exception 'INVALID_OPERATION';end if;
    natural:=event_day::text;
  else
    qkey:=payload->>'key';
    select question_key into qkey from lessogro_private.account_questions where question_key=qkey or note_id::text=qkey limit 1;
    if not found then raise exception 'INVALID_ACTIVITY';end if;
    millis:=lessogro_private.account_int(payload->'at',1,round(extract(epoch from now())*1000)::bigint+300000);
    event_at:=case when millis is null then now() else to_timestamp(millis/1000.0) end;
    if event_at<now()-interval '7 days' then raise exception 'EXPIRED_ACTIVITY';end if;
    event_day:=(least(event_at,now()) at time zone s.timezone)::date;
    natural:=jsonb_build_array(event_day,qkey)::text;
  end if;
  select * into op from lessogro_private.account_operations
    where owner_id=uid and (operation_id=p_operation_id or (kind=p_kind and natural_key=natural)) order by operation_id=p_operation_id desc limit 1;
  if found then
    if op.kind<>p_kind or op.natural_key is distinct from natural or (p_kind<>'activity' and op.payload is not null and op.payload<>payload) then
      raise exception 'REQUEST_CONFLICT';end if;
    outcome:=op.outcome;result:=coalesce(outcome->'result','{}');
    if coalesce((outcome->>'ok')::boolean,false) then
      result:=result||jsonb_build_object('reason',case when p_kind='test_complete' or p_kind='login' then 'claimed' else 'duplicate' end);
      if p_kind in ('test_complete','ad_claim','login') then result:=result||jsonb_build_object('coins',0);end if;
    end if;
    return outcome||jsonb_build_object('delta',0,'balance',s.wallet_balance,'persistent',true,'duplicate',true,
      'result',result,'snapshot',lessogro_private.account_snapshot(uid));
  end if;

  if p_kind='login' then
    if event_day<today or s.last_login_day>=today then coins:=0;reason:='claimed';else
      delta:=3;coins:=3;update lessogro_private.account_state set last_login_day=today where owner_id=uid;
    end if;
    result:=jsonb_build_object('kind','login','coins',coins,'reason',reason);
  elsif p_kind='ink_consume' then
    if s.ink_level=0 then reason:='empty';ok:=false;else
      update lessogro_private.account_state set ink_level=ink_level-1,
        ink_next_at=case when ink_level=5 then now()+interval '30 minutes' else ink_next_at end where owner_id=uid;
      reason:='consumed';
    end if;
    result:=jsonb_build_object('kind','ink','action','consume','reason',reason,'consumed',ok,'receipt',natural);
  elsif p_kind='ink_purchase' then
    if s.ink_level=5 then reason:='full';ok:=false;
    elsif s.wallet_balance<30 then reason:='insufficient';ok:=false;
    else
      delta:=-30;reason:='purchased';
      update lessogro_private.account_state set ink_level=ink_level+1,
        ink_next_at=case when ink_level+1=5 then null else ink_next_at end where owner_id=uid;
    end if;
    result:=jsonb_build_object('kind','ink','action','purchase','reason',reason,'purchased',ok,'transactionId',natural,
      'cost',case when ok then 30 else 0 end,'added',case when ok then 1 else 0 end);
  elsif p_kind='hint' then
    if payload->>'kind' is null or payload->>'kind' not in ('mc','cloze') or jsonb_typeof(payload->'positions') is distinct from 'array'
      or jsonb_array_length(payload->'positions') not between 1 and 2 then raise exception 'INVALID_HINT';end if;
    positions:='[]';
    for v in select value from jsonb_array_elements(payload->'positions') loop
      if lessogro_private.account_int(v,0,63) is null or positions @> jsonb_build_array(v) then raise exception 'INVALID_HINT';end if;
      positions:=positions||jsonb_build_array(v);
    end loop;
    if payload->>'kind'='mc' and (jsonb_array_length(positions)<>2 or exists(select 1 from jsonb_array_elements(positions) x where x::text::integer>3)) then
      raise exception 'INVALID_HINT';end if;
    if s.wallet_balance<10 then reason:='insufficient';ok:=false;else delta:=-10;reason:='used';end if;
    result:=jsonb_build_object('kind','hint','reason',reason,'positions',positions,'cost',case when ok then 10 else 0 end);
  elsif p_kind='ad_start' then
    reason:='started';result:=jsonb_build_object('kind','ad','reason',reason,'adId',ad_id,
      'startedAt',round(extract(epoch from now())*1000)::bigint,'claimAfterMs',2500);
  elsif p_kind='ad_claim' then
    select * into start_op from lessogro_private.account_operations where owner_id=uid and kind='ad_start' and natural_key=ad_id;
    if not found then raise exception 'AD_NOT_STARTED';end if;
    if now()<start_op.created_at+interval '2.5 seconds' then
      return jsonb_build_object('ok',false,'reason','waiting','balance',s.wallet_balance,'persistent',true,'delta',0,
        'result',jsonb_build_object('kind','ad','reason','waiting','retryAfterMs',ceil(extract(epoch from(start_op.created_at+interval '2.5 seconds'-now()))*1000)::integer),
        'snapshot',lessogro_private.account_snapshot(uid));
    end if;
    delta:=10;coins:=10;reason:='earned';result:=jsonb_build_object('kind','ad','reason',reason,'coins',10,'adId',ad_id);
  elsif p_kind='test_complete' then
    select * into l from lessogro_private.account_lessons where test_id=payload->>'testId' and lesson_id=payload->>'lessonId';
    if not found then raise exception 'INVALID_TEST_ID';end if;
    first_n:=lessogro_private.account_int(payload->'first',0,5)::integer;
    retry_n:=lessogro_private.account_int(payload->'retry',0,5)::integer;
    points_n:=lessogro_private.account_int(payload->'points',0,100)::integer;
    if first_n is null or retry_n is null or first_n+retry_n>5 or payload->>'total' is distinct from '5'
      or points_n is distinct from least(100,round(20*(first_n+retry_n*0.48))::integer) then raise exception 'INVALID_ROUND';end if;
    if not coalesce((s.progress->'lessons'->l.lesson_id->>'completed')::boolean,false)
      and exists(select 1 from lessogro_private.account_lessons prev where prev.course=l.course and prev.ordinal<l.ordinal
        and not coalesce((s.progress->'lessons'->prev.lesson_id->>'completed')::boolean,false)) then raise exception 'LESSON_LOCKED';end if;
    -- V45 yalnız yeni tur makbuzlarında gerçek metni doğrular. V44 kuyruğu değişmez.
    if payload ? 'answerPolicyVersion' and coalesce(payload->>'answerPolicyVersion','') not in ('v44','v45') then
      raise exception 'UNSUPPORTED_ANSWER_POLICY';end if;
    if payload->>'answerPolicyVersion'='v45' then
      if jsonb_typeof(payload->'questions') is distinct from 'array'
        or jsonb_array_length(payload->'questions')<>5 then raise exception 'INVALID_ANSWERS';end if;
      positions:='[]';seen:=0;remaining:=0;
      for item in select value from jsonb_array_elements(payload->'questions') loop
        qkey:=item->>'key';
        if jsonb_typeof(item) is distinct from 'object' or qkey is null
          or not l.fact_keys @> jsonb_build_array(qkey) or positions @> jsonb_build_array(qkey)
          or item->>'kind' is null or item->>'kind' not in ('mc','cloze') then raise exception 'INVALID_ANSWERS';end if;
        positions:=positions||jsonb_build_array(qkey);
        perform lessogro_private.account_answer_status_v45(item);
        seen:=seen+case when item->>'status'='first' then 1 else 0 end;
        remaining:=remaining+case when item->>'status'='retry' then 1 else 0 end;
      end loop;
      if seen<>first_n or remaining<>retry_n then raise exception 'ANSWER_COUNT_MISMATCH';end if;
    end if;
    if payload ? 'legacyClientIds' then
      if jsonb_typeof(payload->'legacyClientIds')<>'array' or jsonb_array_length(payload->'legacyClientIds')>256 then raise exception 'INVALID_LEGACY_IDS';end if;
      for v in select value from jsonb_array_elements(payload->'legacyClientIds') loop
        if jsonb_typeof(v)<>'string' or length(v#>>'{}') not between 6 and 128 then raise exception 'INVALID_LEGACY_IDS';end if;
        legacy_ids:=array_append(legacy_ids,v#>>'{}');
      end loop;
    end if;
    -- Aynı clientId/backend kuyruğu v41 makbuzunu tekrar kullanır; 100 puan tavanı değişmez.
    begin
      score:=public.lessogro_submit_test(payload->>'username',l.test_id,natural,points_n,
        lessogro_private.account_date(payload->>'week'),first_n,retry_n,5,legacy_ids);
    exception when others then
      if sqlerrm<>'EXPIRED_SCORE' then raise;end if;
      score:=jsonb_build_object('saved',false,'code','EXPIRED_SCORE','delta',0,'testId',l.test_id,'clientId',natural);
    end;
    select * into receipt from public.leaderboard_rounds where owner_id=uid and client_id=natural;
    if not found and score->>'code'='EXPIRED_SCORE' then
      receipt.test_id:=l.test_id;receipt.attempt_points:=points_n;receipt."first":=first_n;receipt."retry":=retry_n;receipt."total":=5;receipt.points:=0;
      millis:=lessogro_private.account_int(payload->'completedAt',1,round(extract(epoch from now())*1000)::bigint+300000);
      receipt.created_at:=case when millis is null then now() else least(to_timestamp(millis/1000.0),now()) end;
    end if;
    if receipt.test_id is distinct from l.test_id or receipt.attempt_points is distinct from points_n
      or receipt."first" is distinct from first_n or receipt."retry" is distinct from retry_n or receipt."total" is distinct from 5 then
      raise exception 'UNVERIFIED_TEST_RECEIPT';end if;
    details:=jsonb_build_object('course',l.course,'unitId',l.unit_id,'title',l.title,'score',score);
    if payload ? 'answerPolicyVersion' then
      details:=details||jsonb_build_object('answerPolicyVersion',payload->>'answerPolicyVersion');end if;
    if payload ? 'questions' then
      if jsonb_typeof(payload->'questions')<>'array' or jsonb_array_length(payload->'questions')<>5 then raise exception 'INVALID_ANSWERS';end if;
      arr:='[]';positions:='[]';seen:=0;remaining:=0;
      for item in select value from jsonb_array_elements(payload->'questions') loop
        qkey:=item->>'key';
        if qkey is null or not l.fact_keys @> jsonb_build_array(qkey) or positions @> jsonb_build_array(qkey)
          or item->>'kind' is null or item->>'status' is null or item->>'kind' not in ('mc','cloze') or item->>'status' not in ('first','retry','wrong') then raise exception 'INVALID_ANSWERS';end if;
        positions:=positions||jsonb_build_array(qkey);
        seen:=seen+case when item->>'status'='first' then 1 else 0 end;
        remaining:=remaining+case when item->>'status'='retry' then 1 else 0 end;
        if jsonb_typeof(item->'attempts')='array' and jsonb_array_length(item->'attempts')<=2 then
          for v in select value from jsonb_array_elements(item->'attempts') loop
            if length(coalesce(v->>'answer',''))>1000 then raise exception 'INVALID_ANSWERS';end if;
          end loop;
        elsif item ? 'attempts' then raise exception 'INVALID_ANSWERS';end if;
        arr:=arr||jsonb_build_array(jsonb_build_object('key',qkey,'kind',item->>'kind','status',item->>'status','attempts',coalesce(item->'attempts','[]')));
      end loop;
      if seen<>first_n or remaining<>retry_n then raise exception 'ANSWER_COUNT_MISMATCH';end if;
      details:=details||jsonb_build_object('questions',arr);
    end if;
    insert into lessogro_private.account_history(owner_id,client_id,kind,test_id,lesson_id,attempt_points,delta,first_correct,retry_correct,total,at,details,source)
    values(uid,natural,'lesson',l.test_id,l.lesson_id,points_n,receipt.points,first_n,retry_n,5,receipt.created_at,details,'v44')
    on conflict(owner_id,client_id) do update set details=excluded.details,
      source=case when lessogro_private.account_history.source='legacy' then 'legacy' else 'v44' end;
    perform lessogro_private.account_apply_test(uid,natural);
    select m.cutoff into cutoff from lessogro_private.account_migrations m where version='v44';
    if score->>'code'='EXPIRED_SCORE' then reason:='date';coins:=0;
    elsif exists(select 1 from lessogro_private.account_test_rewards where owner_id=uid and client_id=natural) or receipt.created_at<cutoff then
      reason:='claimed';coins:=0;
    elsif (receipt.created_at at time zone s.timezone)<today::timestamp then reason:='date';coins:=0;
    else
      requested:=case when points_n>=80 then 2 when points_n>=50 then 1 else 0 end;
      remaining:=10-s.daily_test_coins;coins:=least(requested,remaining);
      reason:=case when remaining<=0 then 'cap' when requested=0 then 'score' else 'earned' end;
    end if;
    insert into lessogro_private.account_test_rewards(owner_id,client_id,coins,day,source)
      values(uid,natural,coins,today,case when receipt.created_at<cutoff then 'legacy' else 'v44' end) on conflict do nothing;
    if coins>0 then delta:=coins;update lessogro_private.account_state set daily_test_coins=daily_test_coins+coins where owner_id=uid;end if;
    result:=jsonb_build_object('kind','test','reason',reason,'coins',coins,'dailyEarned',s.daily_test_coins+coins,
      'capped',s.daily_test_coins+coins=10,'score',score,'testId',l.test_id,'clientId',natural);
  elsif p_kind='quick_history' then
    quick_key:=coalesce(payload->>'key',payload->>'questionKey');
    if quick_key is null and payload->>'testId' like 'quick:%' then quick_key:=substring(payload->>'testId' from 7);end if;
    if not exists(select 1 from lessogro_private.account_questions where question_key=quick_key)
      or jsonb_typeof(payload->'correct') is distinct from 'boolean' then raise exception 'INVALID_QUICK';end if;
    correct:=(payload->>'correct')::boolean;
    -- Hızlı testte eski +10 / best farkı backend score kuyruğunda kalır; burada ikinci puan yok.
    insert into lessogro_private.account_applied_quick(owner_id,client_id) values(uid,natural) on conflict do nothing;
    if found then
      update lessogro_private.account_state set quiz_correct=quiz_correct+case when correct then 1 else 0 end,
        quiz_wrong=quiz_wrong+case when correct then 0 else 1 end where owner_id=uid;
    end if;
    insert into lessogro_private.account_history(owner_id,client_id,kind,test_id,attempt_points,total,at,details,source)
    values(uid,natural,'quick','quick:'||quick_key,case when correct then 10 else 0 end,1,now(),
      jsonb_build_object('key',quick_key,'correct',correct,'answer',left(coalesce(payload->>'answer',''),1000)),'v44')
      on conflict(owner_id,client_id) do update set details=lessogro_private.account_history.details||excluded.details;
    result:=jsonb_build_object('kind','quick','reason','recorded','correct',correct);
  else
    insert into lessogro_private.account_views(owner_id,day,question_key,observed_at) values(uid,event_day,qkey,least(event_at,now())) on conflict do nothing;
    select count(*) into seen from lessogro_private.account_views where owner_id=uid and day=event_day;
    insert into lessogro_private.account_activity_days(owner_id,day,qualified) values(uid,event_day,seen>=5)
      on conflict(owner_id,day) do update set qualified=lessogro_private.account_activity_days.qualified or excluded.qualified;
    result:=jsonb_build_object('kind','activity','reason','recorded','day',event_day,'viewed',seen,'qualified',seen>=5);
  end if;
  -- Başarısız bakiye/kapasite denemesi ücret kesmez ve doğal soru kimliğini tüketmez.
  -- Kullanıcı aynı ipucunu veya bekleyen mürekkep kaydını bakiye/yenilenme sonrası deneyebilir.
  if not ok then
    return jsonb_build_object('ok',false,'reason',reason,'persistent',true,'delta',0,'balance',s.wallet_balance,
      'result',result,'snapshot',lessogro_private.account_snapshot(uid));
  end if;
  if s.wallet_balance+delta not between 0 and 9007199254740991 then raise exception 'BALANCE_LIMIT';end if;
  update lessogro_private.account_state set wallet_balance=wallet_balance+delta where owner_id=uid;
  outcome:=jsonb_build_object('ok',ok,'reason',reason,'persistent',true,'delta',delta,'result',result);
  insert into lessogro_private.account_operations(owner_id,operation_id,kind,natural_key,payload,outcome)
    values(uid,p_operation_id,p_kind,natural,payload,outcome);
  perform lessogro_private.account_touch(uid);
  select wallet_balance into s.wallet_balance from lessogro_private.account_state where owner_id=uid;
  return outcome||jsonb_build_object('balance',s.wallet_balance,'snapshot',lessogro_private.account_snapshot(uid));
end $$;
-- V45_ACCOUNT_OPERATION_END

insert into lessogro_private.account_migrations(version) values('v45') on conflict(version) do nothing;
do $$ declare f record;begin
  for f in select p.oid::regprocedure signature from pg_proc p join pg_namespace n on n.oid=p.pronamespace
    where n.nspname='lessogro_private' and p.proname like 'account_answer_%_v45' loop
    execute format('alter function %s owner to postgres',f.signature);
    execute format('revoke all on function %s from public,anon,authenticated',f.signature);
  end loop;
end $$;
revoke all on schema lessogro_private from public,anon,authenticated;
alter function public.lessogro_account_operation(text,text,jsonb) owner to postgres;
revoke all on function public.lessogro_account_operation(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.lessogro_account_operation(text,text,jsonb) to authenticated;
notify pgrst,'reload schema';
commit;
```
