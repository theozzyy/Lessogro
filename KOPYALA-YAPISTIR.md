# Lessogro v44 — Eksiksiz değişen kodlar

Önce README ve ACILIS-HESAP-KILAVUZU.md kurulum sırasını uygula. Kodları belirtilen dosyalarla bütünüyle değiştir; eski fonksiyonların altına ikinci kopya ekleme. Görsel varlıklar tam ZIP içinde korunmuştur.

## dersreels/account-history.js

```javascript
/* Mevcut Profil > Test istatistiği doğrulanmış hesabın kalıcı geçmişini açar. */
(() => {
    'use strict';
    let dialog=null,owner=null,returnFocus=null,cursor=null,hasMore=false,busy=false,token=0;
    const rows=new Set();
    const text=(tag,value)=>{const node=document.createElement(tag);node.textContent=value;return node;};
    const find=selector=>dialog.querySelector(selector);
    function create() {
        if(dialog)return;
        dialog=document.createElement('dialog');dialog.className='account-history-dialog';dialog.setAttribute('aria-labelledby','account-history-title');
        const header=document.createElement('header'),title=text('h2','Test geçmişi');title.id='account-history-title';
        const close=text('button','Kapat');close.type='button';close.onclick=()=>dialog.close();header.append(title,close);
        const status=text('p','');status.dataset.historyStatus='';status.setAttribute('role','status');
        const list=document.createElement('div');list.dataset.historyList='';
        const more=text('button','Daha eski sonuçları göster');more.type='button';more.dataset.historyMore='';more.hidden=true;more.onclick=()=>loadMore();
        const retry=text('button','Yeniden dene');retry.type='button';retry.dataset.historyRetry='';retry.hidden=true;retry.onclick=()=>open();
        dialog.append(header,status,list,more,retry);document.body.append(dialog);
        dialog.addEventListener('close',()=>{++token;busy=false;if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});});
    }
    function row(item) {
        const id=String(item.clientId || item.id);if(rows.has(id))return;rows.add(id);
        const lesson=StudyLessons.getLesson(item.lessonId),question=StudyBank.facts.find(f=>f.key===item.details?.key);
        const title=lesson?.title || item.details?.title || question?.topic || (item.kind==='quick'?'Hızlı test':'Eski test kaydı');
        const article=document.createElement('article');article.append(text('h3',title));
        const course=lesson?.course || item.details?.course || question?.course,at=Number(item.at);
        const date=Number.isFinite(at)?new Intl.DateTimeFormat('tr-TR',{dateStyle:'medium',timeStyle:'short',timeZone:StudyAccount.snapshot()?.timezone || 'Europe/Istanbul'}).format(new Date(at)):'';
        article.append(text('p',[course,date].filter(Boolean).join(' · ')));
        if(item.points!=null && Number.isFinite(Number(item.points)))article.append(text('p','Sonuç: '+item.points+'/'+(item.kind==='quick'?10:100)+(item.kind==='lesson'?' · Lig katkısı: +'+(Number(item.delta)||0):'')));
        if(Number.isInteger(item.first) && Number.isInteger(item.total))article.append(text('p',item.first+'/'+item.total+' ilk denemede doğru'+(Number.isInteger(item.retry)?' · '+item.retry+' tekrar denemede doğru':'')));
        const answers=item.details?.questions;
        if(Array.isArray(answers) && answers.length) {
            const details=document.createElement('details');details.append(text('summary','Cevapları gözden geçir'));
            answers.forEach((answer,index)=>{
                const fact=StudyBank.facts.find(f=>f.key===answer.key),section=document.createElement('section');
                section.append(text('p',(index+1)+'. '+(fact?.text || answer.key)));
                section.append(text('p',answer.status==='first'?'İlk denemede doğru':answer.status==='retry'?'Tekrar denemede doğru':'Yanlış'));
                (Array.isArray(answer.attempts)?answer.attempts:[]).forEach(attempt=>section.append(text('p','Cevabın: '+String(attempt.answer || '—'))));
                if(fact?.blank)section.append(text('p','Doğru cevap: '+fact.blank));
                if(fact?.explanation)section.append(text('p',fact.explanation));
                details.append(section);
            });article.append(details);
        } else if(item.source!=='v44')article.append(text('p','Bu eski kayıtta ayrıntılı cevaplar saklanmamış.'));
        find('[data-history-list]').append(article);
    }
    function render(items) {(Array.isArray(items)?items:[]).forEach(row);find('[data-history-more]').hidden=!hasMore || !StudyAccount.isReady();}
    async function open() {
        create();if(busy)return;
        if(!StudyAccount.isCloud()){showToast('Hesap geçmişini eşitlemek için giriş yapmalısın.');return;}
        owner=StudyAccount.owner();returnFocus=document.activeElement;const epoch=++token;
        rows.clear();cursor=null;hasMore=false;find('[data-history-list]').replaceChildren();
        find('[data-history-status]').textContent='Test geçmişin yükleniyor…';find('[data-history-retry]').hidden=true;find('[data-history-more]').hidden=true;
        if(!dialog.open)dialog.showModal();busy=true;
        try {
            const result=await StudyAccount.sync();
            if(epoch!==token || owner!==StudyAccount.owner() || !dialog.open)return;
            const snapshot=StudyAccount.snapshot();
            if(!snapshot){find('[data-history-status]').textContent='Geçmiş yüklenemedi. Kayıtların silinmedi.';find('[data-history-retry]').hidden=false;return;}
            cursor=snapshot.historyCursor;hasMore=!!snapshot.historyHasMore;
            find('[data-history-status]').textContent=!result.ok?'Son eşitlenen geçmiş gösteriliyor. Bağlantı gelince yeniden deneyebilirsin.':snapshot.history?.length?'Hesabına kaydedilen puanlı dersler ve hızlı testler.':'Henüz bu hesaba kaydedilen test sonucu yok.';
            render(snapshot.history);find('[data-history-retry]').hidden=!!result.ok;
        } catch {if(epoch===token){find('[data-history-status]').textContent='Geçmiş yüklenemedi. Yeniden deneyebilirsin.';find('[data-history-retry]').hidden=false;}}
        finally {if(epoch===token)busy=false;}
    }
    async function loadMore() {
        if(busy || !hasMore || !StudyAccount.isReady())return;
        const epoch=token,button=find('[data-history-more]');busy=true;button.disabled=true;
        try {
            const result=await StudyAccount.historyPage(cursor,100);
            if(epoch!==token || owner!==StudyAccount.owner() || !dialog.open)return;
            if(!result.ok){find('[data-history-status]').textContent='Eski sonuçlar yüklenemedi. Gösterilen kayıtların korunuyor.';return;}
            cursor=result.cursor;hasMore=!!result.hasMore;render(result.history);
        } finally {if(epoch===token){busy=false;button.disabled=false;}}
    }
    function bind() {
        const stat=document.getElementById('stat-quiz')?.closest('.stat');if(!stat || stat.dataset.accountHistory)return;
        stat.dataset.accountHistory='1';stat.setAttribute('role','button');stat.tabIndex=0;stat.setAttribute('aria-label','Test geçmişini aç');stat.setAttribute('aria-haspopup','dialog');
        stat.addEventListener('click',open);stat.addEventListener('keydown',event=>{if(['Enter',' '].includes(event.key)){event.preventDefault();stat.click();}});
    }
    window.addEventListener('lessogro:account-ready',bind);
    window.addEventListener('lessogro:account-status',()=>{bind();if(dialog?.open && owner!==StudyAccount.owner())dialog.close();});
    document.addEventListener('DOMContentLoaded',bind,{once:true});
    const target=document.querySelector('.profile-stats');if(target)new MutationObserver(bind).observe(target,{childList:true});
    bind();
})();
```

## dersreels/account-sync.css

```css
/* Hesap eşitleme durumu: hiçbir tutar sıfırmış gibi gösterilmez. */
.account-sync-status[hidden] { display: none; }
html[data-account-pending="true"] .app-container .page { visibility: hidden; }
.account-sync-status {
    position: fixed; z-index: 12000; inset: auto 12px calc(var(--nav-h, 74px) + env(safe-area-inset-bottom, 0px) + 12px);
    display: flex; align-items: center; gap: 12px;
    max-width: 600px; margin-inline: auto; padding: 12px 14px;
    border: 1px solid #62502b; border-radius: 14px;
    color: #f5f3ec; background: #202016; box-shadow: 0 6px 24px #0006;
    font: 500 13px/1.5 system-ui, sans-serif;
}
.account-sync-status span { flex: 1; min-width: 0; overflow-wrap: normal; }
.account-sync-status button {
    flex: 0 0 auto; min-height: 44px; padding: 8px 12px;
    border: 1px solid #9a7836; border-radius: 10px; color: #f6d36c;
    background: #302817; font: inherit; cursor: pointer;
}
.account-sync-status button:disabled { opacity: .65; cursor: wait; }
.account-sync-status button:focus-visible { outline: 2px solid #f6d36c; outline-offset: 3px; }
.account-history-dialog {
    width: min(94vw, 540px); max-height: 78dvh; padding: 20px;
    color: #f5f3ec; background: #141719; border: 1px solid #373c40; border-radius: 20px;
}
.account-history-dialog::backdrop { background: #000b; }
.account-history-dialog header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.account-history-dialog h2 { flex: 1; margin: 0; font-size: 20px; }
.account-history-dialog button { min-height: 44px; padding: 10px 14px; color: #f5f3ec; background: #272b2e; border: 1px solid #3c4246; border-radius: 10px; font: inherit; }
.account-history-dialog article { padding: 14px 0; border-bottom: 1px solid #303539; }
.account-history-dialog h3 { margin: 0 0 6px; font-size: 16px; line-height: 1.5; }
.account-history-dialog p { margin: 4px 0; color: #b9c0c5; line-height: 1.6; }
.account-history-dialog details { margin-top: 10px; }
.account-history-dialog summary { cursor: pointer; min-height: 44px; padding-block: 10px; color: #f6d36c; }
.account-history-dialog section { padding: 8px 0; border-top: 1px solid #303539; }
#profile-page .stat[data-account-history] { cursor: pointer; }
#profile-page .stat[data-account-history]:focus-visible { outline: 2px solid #f6d36c; outline-offset: 4px; border-radius: 6px; }
```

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
        'ANSWER_COUNT_MISMATCH','UNVERIFIED_TEST_RECEIPT','INVALID_LEGACY_IDS','EXPIRED_SCORE','INVALID_AD','AD_NOT_STARTED']);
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
            || /function .*does not exist|schema cache|ACCOUNT_MIGRATION_REQUIRED/i.test(message)) return 'SETUP_REQUIRED';
        for(const value of STOPPED) if(message.includes(value) || code === value) return value;
        if(/JWT|token.*expired/i.test(message) || ['PGRST301','401'].includes(code)) return 'AUTH_REQUIRED';
        return code || 'CONNECTION_UNAVAILABLE';
    }
    function publicError(code) {
        return {code,message:code === 'SETUP_REQUIRED'
            ? 'Hesap eşitlemesi için v44 veritabanı güncellemesi gerekli.'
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
    const at = StudyBank.locate(f.text, f.blank);
    const wrong = f.wrong[Math.floor(Math.random() * 3)];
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

## dersreels/boot-screen.css

```css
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
```

## dersreels/boot-screen.js

```javascript
/* v44 — Yalnız başlangıç yüklemesi. Veri hazır sinyali uygulama tarafından verilir.
 * StudyBoot.ready(): doğrulanmış oturum + hesap verileri hazır olduğunda.
 * StudyBoot.error(metin, yenidenDene): yükleme başarısızsa kilidi korur.
 * StudyBoot.waiting(metin): uzun işlemin okunaklı durumunu bildirir.
 * Bu modül hesap verisi okumaz/yazmaz; mevcut Supabase akışına ikinci bir katman kurmaz.
 */
(() => {
    'use strict';
    if (window.StudyBoot) return;

    // Aynı işaretleme ilk body öğesi olarak index.html'e de yerleştirilir.
    // Böylece betik/CDN indirilmeden önce bile koyu ve anlamlı bir ekran vardır.
    const MARKUP = `<div class="sb-content">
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
    </div>`;

    const root = document.documentElement;
    let screen = document.getElementById('study-boot');
    if (!screen) {
        screen = document.createElement('div');
        screen.id = 'study-boot';
        document.body.prepend(screen);
    }
    if (!screen.querySelector('.sb-content')) screen.innerHTML = MARKUP;
    root.dataset.boot = 'loading';
    screen.dataset.state = 'loading';
    screen.setAttribute('role', 'dialog');
    screen.setAttribute('aria-modal', 'true');
    screen.setAttribute('aria-label', 'Lessogro açılıyor');
    screen.setAttribute('tabindex', '-1');
    const message = screen.querySelector('#study-boot-message');
    const retryButton = screen.querySelector('#study-boot-retry');
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
    const minimum = reducedMotion ? 120 : 2100;
    const started = performance.now();
    const previousBusy = document.body.getAttribute('aria-busy');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const previousTheme = themeMeta?.getAttribute('content');
    const inertElements = new Set();
    const timers = new Set();
    let state = 'loading';
    let retry = null;
    let hideTimer = null;
    let shown = true;
    document.body.setAttribute('aria-busy', 'true');
    themeMeta?.setAttribute('content', '#090c0e');
    // preferences.js açılış sırasında beyaz tema tercihini okuyabilir. Kişisel
    // tercih korunur; yalnız başlangıç bitene kadar tarayıcı çerçevesi koyu kalır.
    const themeObserver = themeMeta && typeof MutationObserver === 'function'
        ? new MutationObserver(() => {
            if (shown && themeMeta.getAttribute('content') !== '#090c0e') {
                themeMeta.setAttribute('content', '#090c0e');
            }
        }) : null;
    themeObserver?.observe(themeMeta, { attributes:true, attributeFilter:['content'] });

    function isolate() {
        for (const child of document.body.children) {
            if (child === screen || /^(SCRIPT|STYLE|LINK)$/.test(child.tagName) || child.inert) continue;
            child.inert = true;
            inertElements.add(child);
        }
    }
    isolate();
    document.addEventListener('DOMContentLoaded', () => {
        if (shown) isolate();
    }, { once:true });
    screen.focus({ preventScroll:true });

    function later(fn, delay) {
        const id = setTimeout(() => { timers.delete(id); fn(); }, delay);
        timers.add(id);
        return id;
    }
    function clearTimers() {
        for (const id of timers) clearTimeout(id);
        timers.clear();
    }
    function waiting(text) {
        if (!shown || state === 'error' || state === 'ready') return;
        // Normal açılışta marka animasyonuna ek metin yığma. Açık bir hata/işlem
        // mesajı bekletilmez; genel bekleme göstergesi ancak yükleme uzayınca açılır.
        if (text === undefined && performance.now() - started < 6000) return;
        screen.dataset.state = 'waiting';
        message.textContent = text === undefined ? 'Hesabın hazırlanıyor…' : String(text);
    }
    function release() {
        if (!shown || state !== 'ready') return;
        shown = false;
        clearTimers();
        themeObserver?.disconnect();
        for (const child of inertElements) child.inert = false;
        inertElements.clear();
        if (previousBusy === null) document.body.removeAttribute('aria-busy');
        else document.body.setAttribute('aria-busy', previousBusy);
        delete root.dataset.boot;
        screen.dataset.state = 'leaving';
        const theme = window.StudyPreferences?.get?.().theme;
        themeMeta?.setAttribute('content',
            theme === 'light' ? '#ffffff' : theme === 'dark' ? '#000000' : previousTheme || '#000000');
        // Açılış dışında hiçbir geçiş bu animasyonu yeniden oluşturmaz.
        later(() => {
            screen.hidden = true;
            screen.setAttribute('aria-hidden', 'true');
            window.dispatchEvent(new CustomEvent('lessogro:boot-finished'));
        }, reducedMotion ? 0 : 220);
    }
    function ready() {
        if (!shown || state === 'ready') return;
        state = 'ready';
        retryButton.hidden = true;
        message.textContent = '';
        screen.dataset.state = 'ready';
        clearTimers();
        hideTimer = later(release, Math.max(0, minimum - (performance.now() - started)));
    }
    function error(text, retryFn) {
        if (!shown) return;
        if (hideTimer !== null) clearTimeout(hideTimer);
        state = 'error';
        screen.dataset.state = 'error';
        message.textContent = typeof text === 'string' && text.trim()
            ? text : 'Hesap verilerin yüklenemedi. Bağlantını kontrol edip yeniden dene.';
        retry = typeof retryFn === 'function' ? retryFn : null;
        retryButton.hidden = false;
        retryButton.disabled = false;
        retryButton.textContent = 'Yeniden dene';
        clearTimers();
        retryButton.focus({ preventScroll:true });
    }
    function scheduleWait() {
        later(() => waiting(), 6000);
        later(() => waiting('Yükleme beklenenden uzun sürüyor. Bağlantın kontrol ediliyor…'), 12000);
        later(() => {
            if (!shown || state === 'ready' || state === 'error') return;
            waiting('Veriler henüz hazır değil. Bekleyebilir veya yeniden deneyebilirsin.');
            retryButton.hidden = false;
        }, 20000);
    }
    retryButton.addEventListener('click', async () => {
        if (!shown || retryButton.disabled) return;
        retryButton.disabled = true;
        retryButton.textContent = 'Yükleniyor…';
        state = 'loading';
        screen.dataset.state = 'waiting';
        message.textContent = 'Hesabın yeniden hazırlanıyor…';
        clearTimers();
        scheduleWait();
        if (!retry) { window.location.reload(); return; }
        try {
            // Ana uygulama başarılı oturum/veri kontrolü sonunda ready() çağırır.
            // Promise'in tamamlanması tek başına veriyi hazır kabul etmez.
            await retry();
            if (shown && state !== 'ready' && state !== 'error') {
                retryButton.disabled = false;
                retryButton.textContent = 'Yeniden dene';
            }
        } catch {
            error('Hesap verilerin yüklenemedi. Bağlantını kontrol edip yeniden dene.', retry);
        }
    });
    screen.addEventListener('keydown', event => {
        if (event.key !== 'Tab' || !shown) return;
        event.preventDefault();
        if (!retryButton.hidden && !retryButton.disabled) retryButton.focus();
        else screen.focus();
    });
    // CSS hareket tercihi yalnız bu açılış görselini etkiler; test/akış animasyonları ayrıdır.
    screen.dataset.reducedMotion = String(reducedMotion);
    scheduleWait();
    window.StudyBoot = Object.freeze({
        ready, error, waiting,
        get visible() { return shown; },
        get state() { return state; }
    });
})();
```

## dersreels/cloze.js

```javascript
/* Lessogro v43 — Test sorusu ekranı ve ortak Kontrol et eylemi.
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
<label class="cz-text-answer" for="cz-answer-text">Cevabın<input id="cz-answer-text" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="160" placeholder="Cevabı yaz" aria-describedby="cz-hint-letters"></label><p id="cz-hint-letters" class="cz-hint-letters" aria-live="polite" hidden></p><div id="cz-bank" class="cz-bank"></div>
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
    const text = g('cz-economy-status')?.textContent || '';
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
            username:round.user,clientId:round.clientId,testId:round.testId,points,
            first:round.first,retry:round.retryOk,total:round.total,week:round.scoreWeek || null,completedAt:round.completedAt,
            legacyClientIds:round.legacyClientIds || [],lessonId:round.lessonId,course:round.category,
            questions:round.questions.map(q=>({key:q.f.key,kind:q.kind,status:q.status,attempts:q.attempts,lastAnswer:q.lastAnswer || ''}))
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
        .filter(item => lc(item.value, q.f) !== lc(q.word, q.f)).map(item => item.index);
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
    const aliases = [word, ...(Array.isArray(f.acceptedAnswers) ? f.acceptedAnswers : []),
        ...(Array.isArray(f.answers) ? f.answers : [])].filter(value => typeof value === 'string' && value.trim());
    const excluded = new Set(aliases.map(value => StudyBank.normalize(value,lang(f))));
    const candidates = [...f.wrong, ...StudyBank.facts.filter(item => item.course === f.course).flatMap(item => item.wrong || [])];
    const wrong = [...new Map(candidates.filter(value => typeof value === 'string' && !excluded.has(StudyBank.normalize(value,lang(f))))
        .map(value => [StudyBank.normalize(value,lang(f)),value])).values()].slice(0,3);
    return { f, id:x.i, kind, i, word, accepted:aliases, retried:false, feedback:false,
        hintUsed:false, hintPositions:[], eliminatedIndices:[], attempts:[], draftChars:[], inkCharged:false, inkPending:false, inkBusy:false,
        selectedIndex:-1, opts:kind === 'mc' ? shuffle([word, ...wrong]) : null };
}
const answerNorm = (value, fact) => StudyBank.normalize(value, lang(fact));
const correctAnswer = (value, q) => q.accepted.some(answer => answerNorm(value, q.f) === answerNorm(answer, q.f));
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
        opts:q.opts, attempts:q.attempts, status:q.status || '', lastAnswer:q.lastAnswer || '',
        draftChars:q.draftChars || [], answerText:q.answerText || '', selectedIndex:Number.isInteger(q.selectedIndex) ? q.selectedIndex : -1, inkCharged:!!q.inkCharged, inkPending:!!q.inkPending }));
    const data = { version:1, clientId:round.clientId, testId:round.testId, scoreWeek:round.scoreWeek, completedAt:round.completedAt, legacyClientIds:round.legacyClientIds, scoreOwnerId:round.scoreOwnerId, user:round.user, economyOwner:round.economyOwner,
        selection:round.practice ? null : lessonContext(StudyLessons.getLesson(round.lessonId),round.selection),
        lessonId:round.lessonId, done:round.done, first:round.first, retryOk:round.retryOk, combo:round.combo, completionPending:round.ended || round.done === TOTAL, paused:!!round.paused, pauseReason:round.pauseReason || '', practice:!!round.practice, questions };
    try { StudyStorage.setItem(round.practice ? PRACTICE_DRAFT_KEY + round.economyOwner : draftKey(round.economyOwner), JSON.stringify(data)); } catch (_) { }
}
function readDraft() {
    try {
        const draft = JSON.parse(StudyStorage.getItem(draftKey()) || 'null');
        const lesson = draft && StudyLessons.getLesson(draft.lessonId);
        if (!lesson || draft.practice || draft.version !== 1 || draft.user !== me() || draft.economyOwner !== economyOwner()
            || (draft.scoreWeek != null && (!/^\d{4}-\d{2}-\d{2}$/.test(draft.scoreWeek) || !Number.isFinite(Date.parse(draft.scoreWeek+'T00:00:00Z')) || new Date(draft.scoreWeek+'T00:00:00Z').toISOString().slice(0,10)!==draft.scoreWeek))
            || (draft.testId && draft.testId !== StudyTestScores.forLesson(lesson))
            || typeof draft.clientId !== 'string' || !Array.isArray(draft.questions) || draft.questions.length !== TOTAL
            || new Set(draft.questions.map(q => q.key)).size !== TOTAL
            || !Number.isInteger(draft.done) || draft.done < 0 || (draft.done > TOTAL || (draft.done === TOTAL && !draft.completionPending))
            || !Number.isInteger(draft.first) || !Number.isInteger(draft.retryOk) || draft.first < 0 || draft.retryOk < 0 || draft.first + draft.retryOk > TOTAL
            || draft.questions.some(q => !lesson.factKeys.includes(q.key) || !['cloze','mc'].includes(q.kind)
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
    updateCheckButton(); persistDraft();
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
    if (syncText) {
        S.answerText = S.chars.map((c,k) => c || (isCh([...S.q.word][k]) ? ' ' : [...S.q.word][k])).join('');
        g('cz-answer-text').value = S.answerText;
    }
    const hints = g('cz-hint-letters'), revealed = S.q.hintPositions.length || S.start;
    hints.hidden = !revealed;
    hints.textContent = revealed ? 'Açılan harfler: ' + [...S.q.word].map((ch,k) => !isCh(ch) || k < S.start || S.q.hintPositions.includes(k) ? uc(ch,S.q.f) : '·').join('') : '';
    updateCheckButton();
    updateHint(); persistDraft();
}
function editAnswer(value) {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
    S.answerText = value;
    const entered = [...lc(String(value).trim(), S.q.f)];
    S.chars = [...S.q.word].map((ch,k) => !isCh(ch) || k < S.start || S.q.hintPositions.includes(k) ? lc(ch,S.q.f) : entered[k] || '');
    paint(false);
}
function put(ch) {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
    const k = S.chars.findIndex((c,i) => i >= S.start && !c && isCh([...S.q.word][i]));
    if (k < 0) return;
    S.chars[k] = lc(ch); sfx('tap'); paint();
}
function del() {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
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
    sfx('tap'); S.locked = true; g('cz-input').blur(); g('cz-answer-text').blur();
    S.q.lastAnswer = String(S.answerText).trim();
    const ok = correctAnswer(S.q.lastAnswer, S.q); markCloze(ok); result(ok);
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
    d.innerHTML = `<h3>${head}</h3><p lang="tr">${sent}</p>${explanation ? `<p class="cz-explanation" lang="tr">${explanation}</p>` : ''}${q.f.source ? `<a class="cz-source" href="${esc(q.f.source)}" target="_blank" rel="noopener noreferrer">Bilginin kaynağı</a>` : ''}<div class="cz-feedback-actions">${!ok && !q.retried ? '<button type="button" id="cz-retry" class="cz-retry">Tekrar Dene</button>' : ''}<button type="button" id="cz-next">Devam Et</button></div>`;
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
    else if(['TEST_ID_REQUIRED','UNKNOWN_TEST','INVALID_TEST_ID','REQUEST_CONFLICT','INVALID_SCORE','INVALID_ROUND'].includes(result.code))line.textContent='Skor kaydı doğrulanamadı; test sonucun korunuyor.';
    else if(result.storageFull)line.textContent='Turun bu oturumda bekliyor; tarayıcı kalıcı kayda izin vermedi.';
    else if(result.pending)line.textContent='Turun cihazda kaydedildi; bağlantı gelince yalnız en iyi puanındaki artış gönderilecek.';
    else line.textContent='Skor verisi gönderilemedi; yeni bir tur başlatabilirsin.';
    if(!result.saved && rewardLine)rewardLine.textContent='Yeni lig kazanımı: sunucu onayı bekleniyor; test puanın ' + round.pts + '/100.';
    if(!result.saved && !(result.queued && result.persistent)) {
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
    if(outcome.saved || (outcome.queued && outcome.persistent))round.scoreDurable=true;
    if(round.scoreDurable && round.coinsSettled) {
        round.finalizing=false; clearCompletedScoreDraft(round);
    }
}
function sendCompletedScore(round,line=g('cz-rank')) {
    if(round.scoreSending)return round.scoreSending;
    round.scoreSending=backendLeague.saveScore(round.pts,{username:round.user,clientId:round.clientId,testId:round.testId,
        legacyClientIds:round.legacyClientIds,ownerId:round.scoreOwnerId || undefined,week:round.scoreWeek,
        round:{first:round.first,retry:round.retryOk,total:TOTAL},onQueued:outcome=>markScoreDurable(round,outcome)
    }).then(result=>{
        markScoreDurable(round,result);
        if(S?.clientId===round.clientId && line?.isConnected && scoreResultMatches(round,result))renderScoreResult(result,line,round);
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

## dersreels/supabase.js

```javascript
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
    function authMessage(e) {
        const code=String(e?.code || ''), text=String(e?.message || ''), status=Number(e?.status) || 0;
        const safeCode=/^[a-zA-Z0-9_]{1,64}$/.test(code)?code:'';
        const reference=[safeCode,status>=400 && status<=599?'HTTP '+status:''].filter(Boolean).join(' · ');
        const result=value=>value+(reference?' ['+reference+']':'');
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
        subscribeLeaderboard,signUp,signIn,restore,signOut,message,authMessage,
        identity,passwordRecoveryState,finishPasswordRecovery,invalidatePasswordRecovery,ensureAnonymousSession};
})();
```

## dersreels/sw.js

```javascript
/* Lessogro — Service Worker (v44)
   Uygulama kabuğu: önce ağ, çevrimdışıysa önbellek (eski sürüm app.js/style.css'in takılı kalmasını önler).
   Müzik/görsel isteklerine DOKUNMAZ. */

const CACHE = 'lessogro-v44';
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

## dersreels/test-scores.js

```javascript
/* Lessogro v41 · Kalıcı test kimliği ve eski cihaz makbuzlarının dar kapsamlı eşlemesi.
   En iyi puanın ve ödül farkının tek otoritesi Supabase RPC'sidir. */
(() => {
    'use strict';
    const PROGRESS = 'Lessogro_ClozeProg_v1::', DRAFT = 'Lessogro_LessonDraft_v1::';
    const read = key => { try { return JSON.parse(StudyStorage.getItem(key) || 'null'); } catch { return null; } };
    const username = () => window.backendLeague?.getUsername?.() || '';
    const receiptId = value => typeof value === 'string' && value.length >= 6 && value.length <= 128;
    function forLesson(value) {
        const lesson = window.StudyLessons?.getLesson(typeof value === 'string' ? value : value?.id);
        return lesson ? 'lesson:' + lesson.id : null;
    }
    function forQuick(key) {
        const fact = window.StudyBank?.facts.find(f => f.key === key && StudyBank.valid(f));
        return fact ? 'quick:' + fact.key : null;
    }
    function legacyReceipts(lessonId, user = username(), exclude = '') {
        if (!forLesson(lessonId) || !user || user !== username()) return [];
        const record = read(PROGRESS + (window.StudyAccount?.owner() || user))?.lessons?.[lessonId];
        if (!record || record.course !== StudyLessons.getLesson(lessonId).course) return [];
        return [...new Set([...(Array.isArray(record.receipts) ? record.receipts : []), record.clientId]
            .filter(id => receiptId(id) && id !== exclude))].slice(-256);
    }
    function resolveLegacyEntry(entry) {
        // Eski toplamlar, tarih, soru sayısı veya benzer ders adı test kimliği değildir.
        if (!entry || entry.testId || !receiptId(entry.clientId) || !entry.username || entry.username !== username()) return null;
        const identity = window.SupabaseLeague?.identity?.();
        if (entry.ownerId && identity?.ownerId && entry.ownerId !== identity.ownerId) return null;
        const matches = new Set(), progress = read(PROGRESS + (window.StudyAccount?.owner() || entry.username));
        Object.entries(progress?.lessons || {}).forEach(([id, record]) => {
            const lesson = StudyLessons.getLesson(id);
            if (!lesson || record?.course !== lesson.course) return;
            if (record.clientId === entry.clientId || (Array.isArray(record.receipts) && record.receipts.includes(entry.clientId))) matches.add(id);
        });
        const draft = read(DRAFT + (window.StudyAccount?.owner() || entry.username)), lesson = draft && StudyLessons.getLesson(draft.lessonId);
        if (lesson && !draft.practice && draft.version === 1 && draft.user === entry.username
            && draft.economyOwner === (window.StudyAccount?.owner() || entry.username) && draft.clientId === entry.clientId
            && (!draft.testId || draft.testId === forLesson(lesson))
            && Array.isArray(draft.questions) && draft.questions.length === 5
            && new Set(draft.questions.map(q => q?.key)).size === 5
            && draft.questions.every(q => q && lesson.factKeys.includes(q.key))) matches.add(lesson.id);
        if (matches.size !== 1) return null;
        const id = [...matches][0];
        return {testId:forLesson(id), legacyClientIds:legacyReceipts(id, entry.username, entry.clientId)};
    }
    window.StudyTestScores = Object.freeze({forLesson,forQuick,legacyReceipts,resolveLegacyEntry});
})();
```

## HESAP-ESITLEME.sql

```sql
-- Lessogro v44 / mevcut Supabase hesabı için kalıcı kaynaklar ve geçmiş.
-- Önce mevcut supabase-online.sql / v41 TEST-PUAN-GOCU.sql kurulmuş olmalıdır.
-- Eski lig puanı, test-best, kullanıcı, içerik ve yerel veriler silinmez.
-- İlk aktarım doğrulanmış UID + mevcut profil adıyla yalnız BİR KEZ alınır.
-- Tarihî yerel bakiye kriptografik kanıt değildir; ilk aktarım güven sınırı belgelenmiştir.
begin;

do $$ begin
  perform pg_advisory_xact_lock(hashtextextended('lessogro:account:v44',0));
  if to_regclass('public.leaderboard_rounds') is null
    or to_regclass('public.lessogro_test_catalog') is null
    or to_regprocedure('public.lessogro_submit_test(text,text,text,integer,date,integer,integer,integer,text[])') is null then
    raise exception 'V41_SCORE_SCHEMA_REQUIRED';
  end if;
  if to_regclass('lessogro_private.account_state') is not null
    and obj_description('lessogro_private.account_state'::regclass,'pg_class')
      is distinct from 'Lessogro v44 authoritative account state' then
    raise exception 'ACCOUNT_SCHEMA_REVIEW_REQUIRED';
  end if;
end $$;

create schema if not exists lessogro_private;
alter schema lessogro_private owner to postgres;
revoke all on schema lessogro_private from public,anon,authenticated;
create table if not exists lessogro_private.account_migrations(
  version text primary key,cutoff timestamptz not null default now()
);
insert into lessogro_private.account_migrations(version) values('v44') on conflict(version) do nothing;

-- İstemcinin course/unit/lesson kimliği yerine mevcut gerçek katalog ilişkileri.
create table if not exists lessogro_private.account_lessons(
  lesson_id text primary key,test_id text unique not null references public.lessogro_test_catalog(test_id),
  course text not null,unit_id text not null,unit_title text not null,title text not null,
  ordinal integer not null check(ordinal>0),fact_keys jsonb not null
);
create table if not exists lessogro_private.account_questions(
  question_key text primary key,note_id bigint unique not null,course text not null,topic text not null
);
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
('edebiyat-poetry-legacy-10092','lesson:edebiyat-poetry-legacy-10092','Edebiyat','edebiyat-poetry','Şiir biçimleri ve ses','Epik şiir ve Lirik şiir',1,'["legacy-10092","legacy-10093","humanities-epik-siir","humanities-lirik-siir","humanities-pastoral-siir"]'::jsonb),
('edebiyat-poetry-humanities-didaktik-siir','lesson:edebiyat-poetry-humanities-didaktik-siir','Edebiyat','edebiyat-poetry','Şiir biçimleri ve ses','Didaktik şiir ve Satirik şiir',2,'["humanities-didaktik-siir","humanities-satirik-siir","humanities-sone-bicimi","humanities-haiku-gelenegi","humanities-akrostis","humanities-aliterasyon","humanities-asonans","humanities-serbest-nazim"]'::jsonb),
('edebiyat-narrative-humanities-alegori','lesson:edebiyat-narrative-humanities-alegori','Edebiyat','edebiyat-narrative','Anlatım ve söz sanatları','Alegori ve İroni',3,'["humanities-alegori","humanities-ironi","humanities-tesbih","humanities-teshis","humanities-mubalaga"]'::jsonb),
('edebiyat-narrative-humanities-bilinc-akisi','lesson:edebiyat-narrative-humanities-bilinc-akisi','Edebiyat','edebiyat-narrative','Anlatım ve söz sanatları','Bilinç akışı ve İç monolog',4,'["humanities-bilinc-akisi","humanities-ic-monolog","humanities-hakim-anlatici","humanities-kahraman-anlatici","humanities-cerceve-hikaye","humanities-geriye-donus","humanities-onceden-sezdirme"]'::jsonb),
('edebiyat-genres-legacy-10004','lesson:edebiyat-genres-legacy-10004','Edebiyat','edebiyat-genres','Türler, eserler ve yazarlar','Türler, eserler ve yazarlar · Temel bilgiler',5,'["legacy-10004","legacy-10017","legacy-10027","legacy-10037","legacy-10046"]'::jsonb),
('edebiyat-genres-legacy-10057','lesson:edebiyat-genres-legacy-10057','Edebiyat','edebiyat-genres','Türler, eserler ve yazarlar','Türler, eserler ve yazarlar · Temel bilgiler',6,'["legacy-10057","legacy-10094","legacy-10095","legacy-10096","legacy-10097"]'::jsonb),
('edebiyat-genres-humanities-fabl','lesson:edebiyat-genres-humanities-fabl','Edebiyat','edebiyat-genres','Türler, eserler ve yazarlar','Fabl ve Anı',7,'["humanities-fabl","humanities-ani-turu","humanities-biyografi","humanities-gezi-yazisi","humanities-gunluk-turu","humanities-deneme-turu","humanities-tragedya"]'::jsonb),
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
('felsefe-argument-humanities-mantik','lesson:felsefe-argument-humanities-mantik','Felsefe','felsefe-argument','Mantık ve akıl yürütme','Mantık ve Tümdengelim',1,'["humanities-mantik","humanities-tumdengelim","humanities-tumevarim","humanities-gecerli-arguman","humanities-saglam-arguman"]'::jsonb),
('felsefe-argument-humanities-ad-hominem','lesson:felsefe-argument-humanities-ad-hominem','Felsefe','felsefe-argument','Mantık ve akıl yürütme','Kişiye saldırı ve Saman adam',2,'["humanities-ad-hominem","humanities-saman-adam","humanities-yanlis-ikilem","humanities-dairesel-akil-yurutme","humanities-kanit-yuku","humanities-ockham"]'::jsonb),
('felsefe-knowledge-legacy-10009','lesson:felsefe-knowledge-legacy-10009','Felsefe','felsefe-knowledge','Bilgi, varlık ve felsefî düşünce','Bilgi, varlık ve felsefî düşünce · Temel bilgiler',3,'["legacy-10009","legacy-10023","legacy-10059","legacy-10120","legacy-10121"]'::jsonb),
('felsefe-knowledge-legacy-10122','lesson:felsefe-knowledge-legacy-10122','Felsefe','felsefe-knowledge','Bilgi, varlık ve felsefî düşünce','Epistemoloji ve Ontoloji',4,'["legacy-10122","legacy-10123","legacy-10124","humanities-epistemoloji","humanities-ontoloji"]'::jsonb),
('felsefe-knowledge-humanities-empirizm','lesson:felsefe-knowledge-humanities-empirizm','Felsefe','felsefe-knowledge','Bilgi, varlık ve felsefî düşünce','Empirizm ve Rasyonalizm',5,'["humanities-empirizm","humanities-rasyonalizm","humanities-suphecilik","humanities-pragmatizm","humanities-determinizm"]'::jsonb),
('felsefe-knowledge-humanities-ozgur-irade','lesson:felsefe-knowledge-humanities-ozgur-irade','Felsefe','felsefe-knowledge','Bilgi, varlık ve felsefî düşünce','Özgür irade ve Dualizm',6,'["humanities-ozgur-irade","humanities-dualizm","humanities-monizm","humanities-fenomenoloji","humanities-varolusculuk","humanities-dusunce-deneyi"]'::jsonb),
('felsefe-ethics-humanities-etik','lesson:felsefe-ethics-humanities-etik','Felsefe','felsefe-ethics','Etik ve değerler','Etik ve Estetik',7,'["humanities-etik","humanities-estetik","humanities-faydacilik","humanities-odev-etigi","humanities-erdem-etigi","humanities-kategorik-buyruk"]'::jsonb),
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
('mimari-structure-legacy-10022','lesson:mimari-structure-legacy-10022','Mimari','mimari-structure','Çizim ve taşıyıcı yapılar','Kat planı ve Cephe çizimi',1,'["legacy-10022","humanities-kat-plani","humanities-cephe-cizimi","humanities-mimari-kesit","humanities-olcek"]'::jsonb),
('mimari-structure-humanities-konsol','lesson:mimari-structure-humanities-konsol','Mimari','mimari-structure','Çizim ve taşıyıcı yapılar','Konsol ve Taşıyıcı duvar',2,'["humanities-konsol","humanities-tasiyici-duvar","humanities-giydirme-cephe","humanities-kubbe","humanities-besik-tonoz","humanities-capraz-tonoz","humanities-pandantif","humanities-kilit-tasi","humanities-lento"]'::jsonb),
('mimari-spaces-legacy-10065','lesson:mimari-spaces-legacy-10065','Mimari','mimari-spaces','Mekânlar ve tarihî mimari','Mekânlar ve tarihî mimari · Temel bilgiler',3,'["legacy-10065","legacy-10154","legacy-10155","legacy-10156","legacy-10157"]'::jsonb),
('mimari-spaces-legacy-10158','lesson:mimari-spaces-legacy-10158','Mimari','mimari-spaces','Mekânlar ve tarihî mimari','Oculus ve Atrium',4,'["legacy-10158","humanities-oculus","humanities-atrium","humanities-avlu","humanities-eyvan"]'::jsonb),
('mimari-spaces-humanities-revak','lesson:mimari-spaces-humanities-revak','Mimari','mimari-spaces','Mekânlar ve tarihî mimari','Revak ve Pilaster',5,'["humanities-revak","humanities-pilaster","humanities-sutun-basligi","humanities-bauhaus","humanities-brutalizm","humanities-yerel-mimari"]'::jsonb),
('mimari-sustainability-humanities-rampa','lesson:mimari-sustainability-humanities-rampa','Mimari','mimari-sustainability','Erişilebilir ve sürdürülebilir tasarım','Rampa ve Çapraz havalandırma',6,'["humanities-rampa","humanities-capraz-havalandirma","humanities-gunes-kirici","humanities-yesil-cati","humanities-pasif-gunes","humanities-yeniden-islevlendirme","humanities-moduler-tasarim"]'::jsonb),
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
('english-u12-l2','lesson:english-u12-l2','İngilizce','english-u12','B1 cümle bağlantıları','Koşullar ve cümle bağlantıları',24,'["english-conditional-zero","english-link-because","english-link-although","english-link-unless","english-link-who"]'::jsonb)
on conflict(lesson_id) do update set course=excluded.course,unit_id=excluded.unit_id,unit_title=excluded.unit_title,title=excluded.title,ordinal=excluded.ordinal,fact_keys=excluded.fact_keys;
insert into lessogro_private.account_questions(question_key,note_id,course,topic) values
('legacy-10000',10000,'Tarih','Kaime'),
('legacy-10001',10001,'Coğrafya','Doğu'),
('legacy-10002',10002,'Vatandaşlık','5'),
('legacy-10003',10003,'Müzecilik','Ashmolean'),
('legacy-10004',10004,'Edebiyat','Şemsettin'),
('legacy-10005',10005,'Psikoloji','Klasik'),
('legacy-10006',10006,'Astronomi','Delik'),
('legacy-10007',10007,'Biyoloji','DNA'),
('legacy-10008',10008,'Sanat','kaşlar'),
('legacy-10009',10009,'Felsefe','Platon'),
('legacy-10010',10010,'Tarih','Kadeş'),
('legacy-10011',10011,'Coğrafya','Mariana'),
('legacy-10012',10012,'Fizik','ışık'),
('legacy-10013',10013,'Kimya','yoğun'),
('legacy-10014',10014,'Biyoloji','bakır'),
('legacy-10015',10015,'Astronomi','Uranüs'),
('legacy-10016',10016,'Matematik','Hintli'),
('legacy-10017',10017,'Edebiyat','Cervantes'),
('legacy-10018',10018,'Psikoloji','Mandela'),
('legacy-10019',10019,'Tıp','Masseter'),
('legacy-10020',10020,'Müzik','işitme'),
('legacy-10021',10021,'Tarih','kızaklar'),
('legacy-10022',10022,'Mimari','genleştiği'),
('legacy-10023',10023,'Felsefe','Descartes'),
('legacy-10024',10024,'Biyoloji','206'),
('legacy-10025',10025,'Coğrafya','tuzludur'),
('legacy-10026',10026,'Astronomi','fotonun'),
('legacy-10027',10027,'Edebiyat','Eylül'),
('legacy-10028',10028,'Sanat','ölümünden'),
('legacy-10029',10029,'Psikoloji','Zeigarnik'),
('legacy-10030',10030,'Tarih','Sakarya'),
('legacy-10031',10031,'Astronomi','santimetre'),
('legacy-10032',10032,'Biyoloji','watt'),
('legacy-10033',10033,'Kimya','karbondan'),
('legacy-10034',10034,'Coğrafya','Amazon'),
('legacy-10035',10035,'Psikoloji','Dunning'),
('legacy-10036',10036,'Tarih','Göbeklitepe'),
('legacy-10037',10037,'Edebiyat','Prens'),
('legacy-10038',10038,'Teknoloji','Lovelace'),
('legacy-10039',10039,'Müzecilik','1989'),
('legacy-10040',10040,'Tıp','Plasebo'),
('legacy-10041',10041,'Fizik','Dolanıklık'),
('legacy-10042',10042,'Tarih','1215'),
('legacy-10043',10043,'Biyoloji','bağımsız'),
('legacy-10044',10044,'Sanat','Davut'),
('legacy-10045',10045,'Coğrafya','Atacama'),
('legacy-10046',10046,'Edebiyat','Shakespeare'),
('legacy-10047',10047,'Psikoloji','Bilişsel'),
('legacy-10048',10048,'Astronomi','Jüpiter'),
('legacy-10049',10049,'Tarih','330'),
('legacy-10050',10050,'Coğrafya','11'),
('legacy-10051',10051,'Fizik','suda'),
('legacy-10052',10052,'Kimya','Mendeleyev'),
('legacy-10053',10053,'Matematik','irrasyoneldir'),
('legacy-10054',10054,'Biyoloji','deridir'),
('legacy-10055',10055,'Astronomi','Olympus'),
('legacy-10056',10056,'Psikoloji','Aralıklı'),
('legacy-10057',10057,'Edebiyat','Karabibik'),
('legacy-10058',10058,'Sanat','Munch'),
('legacy-10059',10059,'Felsefe','Mağara'),
('legacy-10060',10060,'Tıp','milyar'),
('legacy-10061',10061,'Müzik','çelik'),
('legacy-10062',10062,'Vatandaşlık','18'),
('legacy-10063',10063,'Müzecilik','Hümayun'),
('legacy-10064',10064,'Teknoloji','1969'),
('legacy-10065',10065,'Mimari','sivri'),
('legacy-10066',10066,'Tarih','çivi'),
('legacy-10067',10067,'Biyoloji','haplodiploidi'),
('legacy-10068',10068,'Psikoloji','melatonin'),
('legacy-10069',10069,'Tarih','1071'),
('legacy-10070',10070,'Tarih','1453'),
('legacy-10071',10071,'Tarih','1789'),
('legacy-10072',10072,'Tarih','Lozan'),
('legacy-10073',10073,'Tarih','Osman'),
('legacy-10074',10074,'Tarih','Samsun'),
('legacy-10075',10075,'Tarih','1915'),
('legacy-10076',10076,'Coğrafya','Ağrı'),
('legacy-10077',10077,'Coğrafya','Kızılırmak'),
('legacy-10078',10078,'Coğrafya','Pasifik'),
('legacy-10079',10079,'Coğrafya','Ekvator'),
('legacy-10080',10080,'Coğrafya','And'),
('legacy-10081',10081,'Coğrafya','Van'),
('legacy-10082',10082,'Vatandaşlık','1923'),
('legacy-10083',10083,'Vatandaşlık','iki'),
('legacy-10084',10084,'Vatandaşlık','600'),
('legacy-10085',10085,'Vatandaşlık','Danıştay'),
('legacy-10086',10086,'Vatandaşlık','18'),
('legacy-10087',10087,'Müzecilik','1924'),
('legacy-10088',10088,'Müzecilik','ICOM'),
('legacy-10089',10089,'Müzecilik','Louvre'),
('legacy-10090',10090,'Müzecilik','önleyici'),
('legacy-10091',10091,'Müzecilik','envanter'),
('legacy-10092',10092,'Edebiyat','gazeldir'),
('legacy-10093',10093,'Edebiyat','ilahilerle'),
('legacy-10094',10094,'Edebiyat','Göktürkler'),
('legacy-10095',10095,'Edebiyat','Silistre'),
('legacy-10096',10096,'Edebiyat','Hugo'),
('legacy-10097',10097,'Edebiyat','Feride'),
('legacy-10098',10098,'Psikoloji','psikanalizin'),
('legacy-10099',10099,'Psikoloji','fizyolojik'),
('legacy-10100',10100,'Psikoloji','Piaget'),
('legacy-10101',10101,'Psikoloji','Skinner'),
('legacy-10102',10102,'Psikoloji','Stroop'),
('legacy-10103',10103,'Psikoloji','Milgram'),
('legacy-10104',10104,'Astronomi','Venüs'),
('legacy-10105',10105,'Astronomi','sarmal'),
('legacy-10106',10106,'Astronomi','8'),
('legacy-10107',10107,'Astronomi','demir'),
('legacy-10108',10108,'Astronomi','buz'),
('legacy-10109',10109,'Biyoloji','karbondioksit'),
('legacy-10110',10110,'Biyoloji','mitokondridir'),
('legacy-10111',10111,'Biyoloji','1953'),
('legacy-10112',10112,'Biyoloji','evrensel'),
('legacy-10113',10113,'Biyoloji','Darwin'),
('legacy-10114',10114,'Biyoloji','bezelye'),
('legacy-10115',10115,'Sanat','Milano'),
('legacy-10116',10116,'Sanat','Kübizm'),
('legacy-10117',10117,'Sanat','Empresyonizm'),
('legacy-10118',10118,'Sanat','İtalya'),
('legacy-10119',10119,'Sanat','Sürrealizm'),
('legacy-10120',10120,'Felsefe','İskender'),
('legacy-10121',10121,'Felsefe','eleştiricilik'),
('legacy-10122',10122,'Felsefe','Thales'),
('legacy-10123',10123,'Felsefe','ebelik'),
('legacy-10124',10124,'Felsefe','Nietzsche'),
('legacy-10125',10125,'Fizik','eylemsizlik'),
('legacy-10126',10126,'Fizik','amperdir'),
('legacy-10127',10127,'Fizik','boşlukta'),
('legacy-10128',10128,'Fizik','Einstein'),
('legacy-10129',10129,'Fizik','kelvindir'),
('legacy-10130',10130,'Fizik','kırılma'),
('legacy-10131',10131,'Kimya','hidrojendir'),
('legacy-10132',10132,'Kimya','7'),
('legacy-10133',10133,'Kimya','sodyum'),
('legacy-10134',10134,'Kimya','Au'),
('legacy-10135',10135,'Kimya','oksijen'),
('legacy-10136',10136,'Kimya','süblimleşme'),
('legacy-10137',10137,'Matematik','Pisagor'),
('legacy-10138',10138,'Matematik','çapına'),
('legacy-10139',10139,'Matematik','2'),
('legacy-10140',10140,'Matematik','180'),
('legacy-10141',10141,'Matematik','Fibonacci'),
('legacy-10142',10142,'Matematik','sıfırıncı'),
('legacy-10143',10143,'Tıp','femurdur'),
('legacy-10144',10144,'Tıp','trombosit'),
('legacy-10145',10145,'Tıp','kulakçık'),
('legacy-10146',10146,'Tıp','Fleming'),
('legacy-10147',10147,'Tıp','pankreasta'),
('legacy-10148',10148,'Tıp','Jenner'),
('legacy-10149',10149,'Müzik','Mozart'),
('legacy-10150',10150,'Müzik','Vivaldi'),
('legacy-10151',10151,'Müzik','yaylı'),
('legacy-10152',10152,'Müzik','forte'),
('legacy-10153',10153,'Müzik','Bağlama'),
('legacy-10154',10154,'Mimari','Selimiye'),
('legacy-10155',10155,'Mimari','537'),
('legacy-10156',10156,'Mimari','Pisa'),
('legacy-10157',10157,'Mimari','savunma'),
('legacy-10158',10158,'Mimari','süslü'),
('legacy-10159',10159,'Teknoloji','1989'),
('legacy-10160',10160,'Teknoloji','işlemci'),
('legacy-10161',10161,'Teknoloji','paketler'),
('legacy-10162',10162,'Teknoloji','şifrelenerek'),
('legacy-10163',10163,'Teknoloji','öğrenmesi'),
('legacy-10164',10164,'Teknoloji','bayt'),
('science-astronomi-astronomik-birim',3265838140,'Astronomi','Astronomik birim'),
('science-astronomi-isik-yili',294754969,'Astronomi','Işık yılı'),
('science-astronomi-yildiz-paralaksi',2067667271,'Astronomi','Yıldız paralaksı'),
('science-astronomi-ay-evreleri',546924570,'Astronomi','Ay''ın evreleri'),
('science-astronomi-gunes-tutulmasi',2005953426,'Astronomi','Güneş tutulması'),
('science-astronomi-ay-tutulmasi',4195590396,'Astronomi','Ay tutulması'),
('science-astronomi-kutlecekim-kilidi',4078357442,'Astronomi','Kütleçekim kilidi'),
('science-astronomi-gelgit',2029420841,'Astronomi','Gelgitin kaynağı'),
('science-astronomi-kuyrukluyildiz',1568886444,'Astronomi','Kuyruklu yıldız kuyruğu'),
('science-astronomi-asteroit-kusagi',1308730171,'Astronomi','Ana asteroit kuşağı'),
('science-astronomi-kuiper-kusagi',928974634,'Astronomi','Kuiper Kuşağı'),
('science-astronomi-oort-bulutu',2549514421,'Astronomi','Oort Bulutu'),
('science-astronomi-ceres',1418037437,'Astronomi','Ceres'),
('science-astronomi-ganymede',1038874157,'Astronomi','Ganymede'),
('science-astronomi-titan-atmosfer',3374830083,'Astronomi','Titan''ın atmosferi'),
('science-astronomi-europa-okyanusu',686075923,'Astronomi','Europa''nın buz örtüsü'),
('science-astronomi-io-volkanlari',2890245371,'Astronomi','Io''nun volkanları'),
('science-astronomi-efemeris-ekliptik',1039443153,'Astronomi','Ekliptik'),
('science-astronomi-kepler-ellips',3317141098,'Astronomi','Kepler''in elips yasası'),
('science-astronomi-kepler-alan',407545243,'Astronomi','Kepler''in alan yasası'),
('science-astronomi-kozmolojik-kirmizi',1194789860,'Astronomi','Kozmolojik kırmızıya kayma'),
('science-astronomi-yildiz-spektrum',2476418220,'Astronomi','Yıldız tayfı'),
('science-astronomi-yildiz-renkleri',3788581395,'Astronomi','Yıldız rengi ve sıcaklık'),
('science-astronomi-gunes-fuzyon',2667726037,'Astronomi','Güneş''in enerji kaynağı'),
('science-astronomi-beyaz-cuce',124515695,'Astronomi','Beyaz cüce'),
('science-astronomi-notron-yildizi',3747024452,'Astronomi','Nötron yıldızı'),
('science-astronomi-pulsar',3783901684,'Astronomi','Pulsar'),
('science-astronomi-supernova',387054822,'Astronomi','Süpernova'),
('science-astronomi-bulutsu',3133796593,'Astronomi','Bulutsu'),
('science-astronomi-cift-yildiz',1076012639,'Astronomi','Çift yıldız sistemi'),
('science-astronomi-otegezegen-gecis',192070150,'Astronomi','Ötegezegen geçişi'),
('science-astronomi-radyo-teleskop',2960699170,'Astronomi','Radyo teleskobu'),
('science-astronomi-uyarlamali-optik',2163996066,'Astronomi','Uyarlamalı optik'),
('science-astronomi-kozmik-mikrodalga',2172270232,'Astronomi','Kozmik mikrodalga arka plan'),
('science-astronomi-yorungede-serbest-dusus',660493157,'Astronomi','Yörüngede serbest düşüş'),
('science-biyoloji-ribozom',3314946156,'Biyoloji','Ribozomun görevi'),
('science-biyoloji-lizozom',3505356186,'Biyoloji','Lizozom'),
('science-biyoloji-golgi',1234042998,'Biyoloji','Golgi aygıtı'),
('science-biyoloji-granullu-er',3154567952,'Biyoloji','Granüllü endoplazmik retikulum'),
('science-biyoloji-bitki-duvari',1088596909,'Biyoloji','Bitki hücre duvarı'),
('science-biyoloji-fosfolipit-zar',848034233,'Biyoloji','Hücre zarı'),
('science-biyoloji-prokaryot',1826590781,'Biyoloji','Prokaryot hücre'),
('science-biyoloji-osmoz',1464870740,'Biyoloji','Osmoz'),
('science-biyoloji-aktif-tasima',683827627,'Biyoloji','Aktif taşıma'),
('science-biyoloji-mitoz',2406919143,'Biyoloji','Mitoz'),
('science-biyoloji-mayoz',190278968,'Biyoloji','Mayoz'),
('science-biyoloji-krossing-over',2107345085,'Biyoloji','Krossing over'),
('science-biyoloji-alel',1691738324,'Biyoloji','Alel'),
('science-biyoloji-kodon',1102777723,'Biyoloji','Kodon'),
('science-biyoloji-transkripsiyon',2882295024,'Biyoloji','Transkripsiyon'),
('science-biyoloji-enzim',388415721,'Biyoloji','Enzim ve aktivasyon enerjisi'),
('science-biyoloji-denaturasyon',4111966725,'Biyoloji','Protein denatürasyonu'),
('science-biyoloji-homeostazi',1061890099,'Biyoloji','Homeostazi'),
('science-biyoloji-mutualizm',596599214,'Biyoloji','Mutualizm'),
('science-biyoloji-ayristiricilar',2137262153,'Biyoloji','Ayrıştırıcılar'),
('science-biyoloji-ureticiler',4190096556,'Biyoloji','Besin ağında üreticiler'),
('science-biyoloji-enerji-akisi',3140504379,'Biyoloji','Ekosistemde enerji akışı'),
('science-biyoloji-biyocesitlilik',732902912,'Biyoloji','Biyoçeşitlilik'),
('science-biyoloji-virus-konak',3507764484,'Biyoloji','Virüs ve konak hücre'),
('science-biyoloji-bakteri-bolunme',2384653629,'Biyoloji','Bakterilerde ikiye bölünme'),
('science-biyoloji-mantar-kitin',746806393,'Biyoloji','Mantar hücre duvarı'),
('science-biyoloji-liken',3281681151,'Biyoloji','Liken'),
('science-biyoloji-ksilem',3331894757,'Biyoloji','Ksilem'),
('science-biyoloji-floem',17002561,'Biyoloji','Floem'),
('science-biyoloji-stoma',1166834578,'Biyoloji','Stoma'),
('science-biyoloji-oksin-isik',4176530399,'Biyoloji','Işığa yönelme'),
('science-biyoloji-tozlasma',2731155009,'Biyoloji','Tozlaşma'),
('science-biyoloji-kurbaga-baskalasim',1825197370,'Biyoloji','Kurbağada başkalaşım'),
('science-biyoloji-eklembacakli',1183703803,'Biyoloji','Eklem bacaklılar'),
('science-biyoloji-knidosit',3641188887,'Biyoloji','Sölenterlerde yakıcı hücre'),
('science-fizik-ikinci-yasa',446888936,'Fizik','Newton''un ikinci yasası'),
('science-fizik-vektor',2913929443,'Fizik','Vektörel büyüklük'),
('science-fizik-is',2043780756,'Fizik','Mekanik iş'),
('science-fizik-kinetik-enerji',2597814875,'Fizik','Kinetik enerji'),
('science-fizik-potansiyel-enerji',1046425320,'Fizik','Yerçekimi potansiyel enerjisi'),
('science-fizik-hooke',2969976314,'Fizik','Hooke yasası'),
('science-fizik-enerji-korunumu',2678014588,'Fizik','Enerjinin korunumu'),
('science-fizik-momentum',1762126046,'Fizik','Momentumun korunumu'),
('science-fizik-acisal-momentum',248019790,'Fizik','Açısal momentum'),
('science-fizik-tork',2461645546,'Fizik','Tork'),
('science-fizik-basinc',2367629102,'Fizik','Basınç'),
('science-fizik-pascal',1931380672,'Fizik','Pascal ilkesi'),
('science-fizik-kaldirma-kuvveti',1507780176,'Fizik','Arşimet ilkesi'),
('science-fizik-bernoulli',3385226964,'Fizik','Bernoulli ilkesi'),
('science-fizik-isi-iletimi',2916055727,'Fizik','Isı iletimi'),
('science-fizik-isi-tasinimi',1359743558,'Fizik','Isı taşınımı'),
('science-fizik-isil-isinim',1158793561,'Fizik','Isıl ışınım'),
('science-fizik-oz-isi',1963993431,'Fizik','Öz ısı'),
('science-fizik-gizli-isi',2269285611,'Fizik','Hâl değişimi enerjisi'),
('science-fizik-doppler',4081770352,'Fizik','Doppler etkisi'),
('science-fizik-dalga-hizi',609778318,'Fizik','Dalga hızı ilişkisi'),
('science-fizik-girisim',170983972,'Fizik','Dalga girişimi'),
('science-fizik-kirinim',755949123,'Fizik','Kırınım'),
('science-fizik-polarizasyon',3612024379,'Fizik','Polarizasyon'),
('science-fizik-yansima',1700369062,'Fizik','Yansıma yasası'),
('science-fizik-ince-kenarli-mercek',486892138,'Fizik','İnce kenarlı mercek'),
('science-fizik-ohm',600785210,'Fizik','Ohm yasası'),
('science-fizik-seri-devre',3622758886,'Fizik','Seri devrede akım'),
('science-fizik-paralel-devre',746089588,'Fizik','Paralel devrede gerilim'),
('science-fizik-manyetik-kuvvet',3478723160,'Fizik','Yüke etki eden manyetik kuvvet'),
('science-fizik-induksiyon',2718588181,'Fizik','Elektromanyetik indüksiyon'),
('science-fizik-kondansator',724478412,'Fizik','Kondansatör'),
('science-fizik-transformator',317415708,'Fizik','Transformatör'),
('science-fizik-fotoelektrik',807639753,'Fizik','Fotoelektrik etki'),
('science-fizik-yari-omur',821462321,'Fizik','Yarı ömür'),
('science-kimya-atom-numarasi',2366682466,'Kimya','Atom numarası'),
('science-kimya-kutle-numarasi',3661326052,'Kimya','Kütle numarası'),
('science-kimya-izotop',853176027,'Kimya','İzotop'),
('science-kimya-iyon',3785420507,'Kimya','İyon'),
('science-kimya-notr-atom',144312569,'Kimya','Nötr atom'),
('science-kimya-orbital',3166548769,'Kimya','Atomik orbital'),
('science-kimya-periyot',437915278,'Kimya','Periyodik tabloda periyot'),
('science-kimya-grup',3547006124,'Kimya','Periyodik tabloda grup'),
('science-kimya-iyonik-bag',3179202008,'Kimya','İyonik bağ'),
('science-kimya-kovalent-bag',1601486945,'Kimya','Kovalent bağ'),
('science-kimya-metalik-bag',4187608332,'Kimya','Metalik bağ'),
('science-kimya-hidrojen-bagi',1853446111,'Kimya','Hidrojen bağı'),
('science-kimya-mol',1721967384,'Kimya','Mol'),
('science-kimya-molar-kutle',1271264645,'Kimya','Molar kütle'),
('science-kimya-kutle-korunumu',870303278,'Kimya','Kimyasal tepkimede kütle'),
('science-kimya-denklestirme',4043632369,'Kimya','Tepkime denkleştirme'),
('science-kimya-ekzotermik',1341199769,'Kimya','Ekzotermik tepkime'),
('science-kimya-endotermik',879787888,'Kimya','Endotermik tepkime'),
('science-kimya-dinamik-denge',2419735023,'Kimya','Dinamik kimyasal denge'),
('science-kimya-le-chatelier',1435873823,'Kimya','Le Chatelier ilkesi'),
('science-kimya-redoks',3655207666,'Kimya','Yükseltgenme ve indirgenme'),
('science-kimya-elektroliz',261492815,'Kimya','Elektroliz'),
('science-kimya-galvanik-hucre',3453502545,'Kimya','Galvanik hücre'),
('science-kimya-elektrolit',362158529,'Kimya','Elektrolit'),
('science-kimya-doygun-cozelti',3758334433,'Kimya','Doygun çözelti'),
('science-kimya-damitma',3891485637,'Kimya','Damıtma'),
('science-kimya-kromatografi',3022293410,'Kimya','Kromatografi'),
('science-kimya-suzme',203645436,'Kimya','Süzme'),
('science-kimya-alasim',2800959911,'Kimya','Alaşım'),
('science-kimya-polimer',2268737526,'Kimya','Polimer'),
('science-kimya-hidrokarbon',3354076171,'Kimya','Hidrokarbon'),
('science-kimya-alkol-hidroksil',3613974625,'Kimya','Alkollerde hidroksil grubu'),
('science-kimya-izomer',815112364,'Kimya','İzomer'),
('science-kimya-tampon',1002792239,'Kimya','Tampon çözelti'),
('science-kimya-ideal-gaz',4086754790,'Kimya','İdeal gaz denklemi'),
('science-matematik-rasyonel',135182381,'Matematik','Rasyonel sayı'),
('science-matematik-moduler-aritmetik',4052877791,'Matematik','Modüler aritmetik'),
('science-matematik-mutlak-deger',4262457268,'Matematik','Mutlak değer'),
('science-matematik-carpma-tersi',3322360282,'Matematik','Çarpmaya göre ters'),
('science-matematik-kesir-toplama',4142495033,'Matematik','Kesir toplama'),
('science-matematik-yuzde',2012969475,'Matematik','Yüzde'),
('science-matematik-dogru-oranti',2604293423,'Matematik','Doğru orantı'),
('science-matematik-ters-oranti',92108746,'Matematik','Ters orantı'),
('science-matematik-us-carpimi',3911116794,'Matematik','Aynı tabanlı kuvvetler'),
('science-matematik-logaritma',2243659062,'Matematik','Logaritma'),
('science-matematik-kume-kesisim',3938013496,'Matematik','Kümelerin kesişimi'),
('science-matematik-fonksiyon',85564846,'Matematik','Fonksiyon'),
('science-matematik-birebir',1420244877,'Matematik','Bire bir fonksiyon'),
('science-matematik-diskriminant',936064961,'Matematik','Diskriminant'),
('science-matematik-egim',3534303858,'Matematik','Doğrunun eğimi'),
('science-matematik-iki-nokta-uzaklik',3090166557,'Matematik','Koordinat düzleminde uzaklık'),
('science-matematik-ucgen-alani',317182798,'Matematik','Üçgenin alanı'),
('science-matematik-benzerlik',3662846618,'Matematik','Benzer şekillerde alan'),
('science-matematik-daire-alani',2143143723,'Matematik','Dairenin alanı'),
('science-matematik-yay-radyan',1623361881,'Matematik','Radyan ve yay uzunluğu'),
('science-matematik-tumleyen-olasilik',341501400,'Matematik','Tümleyen olay'),
('science-matematik-bagimsiz-olay',1860780048,'Matematik','Bağımsız olaylar'),
('science-matematik-aritmetik-ortalama',2443059368,'Matematik','Aritmetik ortalama'),
('science-matematik-medyan',973655382,'Matematik','Medyan'),
('science-matematik-mod',1162503148,'Matematik','Mod'),
('science-matematik-varyans',4179553052,'Matematik','Varyans'),
('science-matematik-permutasyon',3496753815,'Matematik','Permütasyon'),
('science-matematik-kombinasyon',2449074588,'Matematik','Kombinasyon'),
('science-matematik-faktoriyel',1424766948,'Matematik','Faktöriyel'),
('science-matematik-asal-carpan',3690593077,'Matematik','Asal çarpanlara ayırma'),
('science-matematik-sanal-birim',248554333,'Matematik','Sanal birim'),
('science-matematik-turev',838778348,'Matematik','Türev'),
('science-matematik-integral',3335113668,'Matematik','Belirli integral'),
('science-matematik-limit',3527004043,'Matematik','Limit'),
('science-matematik-graf-derece',3867933263,'Matematik','Graf ve düğüm derecesi'),
('science-tip-alveol',2273489567,'Tıp','Alveollerde gaz alışverişi'),
('science-tip-diyafram',3757567467,'Tıp','Diyafram'),
('science-tip-hemoglobin',238747510,'Tıp','Hemoglobin'),
('science-tip-alyuvar-cekirdek',3722005097,'Tıp','Olgun alyuvar'),
('science-tip-akyuvar',1064475967,'Tıp','Akyuvarlar'),
('science-tip-sinoatriyal-dugum',225398836,'Tıp','Kalbin doğal ritim merkezi'),
('science-tip-kalp-kapaklari',965684699,'Tıp','Kalp kapakları'),
('science-tip-atardamar',1012905223,'Tıp','Atardamarın tanımı'),
('science-tip-kucuk-dolasim',160259509,'Tıp','Küçük dolaşım'),
('science-tip-kilcal-damar',2547470944,'Tıp','Kılcal damar'),
('science-tip-nefron',1026997956,'Tıp','Nefron'),
('science-tip-glomerulus',2644045461,'Tıp','Glomerül süzmesi'),
('science-tip-safra',1467400235,'Tıp','Safranın görevi'),
('science-tip-safra-kesesi',4134423222,'Tıp','Safra kesesi'),
('science-tip-villus',3314897597,'Tıp','İnce bağırsak villusları'),
('science-tip-peristaltizm',2967702094,'Tıp','Peristaltizm'),
('science-tip-pepsin',1627156245,'Tıp','Pepsin'),
('science-tip-tiroid-iyot',617345909,'Tıp','Tiroid ve iyot'),
('science-tip-adh',2355823959,'Tıp','ADH ve su dengesi'),
('science-tip-hipotalamus',3295830585,'Tıp','Hipotalamus'),
('science-tip-beyincik',2015434772,'Tıp','Beyincik'),
('science-tip-refleks-yayi',1214457723,'Tıp','Refleks yayı'),
('science-tip-miyelin',2860422711,'Tıp','Miyelin'),
('science-tip-sinaps',3784176336,'Tıp','Kimyasal sinaps'),
('science-tip-retina',2244943175,'Tıp','Retina'),
('science-tip-cubuk-koni',3334383406,'Tıp','Çubuk ve koni hücreleri'),
('science-tip-koklea',207426587,'Tıp','Koklea'),
('science-tip-vestibuler',3824797551,'Tıp','Vestibüler sistem'),
('science-tip-kemik-iligi',4121246182,'Tıp','Kırmızı kemik iliği'),
('science-tip-eklem-kikirdagi',1253741162,'Tıp','Eklem kıkırdağı'),
('science-tip-tendon',1116128108,'Tıp','Tendon'),
('science-tip-ligament',208717399,'Tıp','Ligament'),
('science-tip-lenf-sistemi',715286078,'Tıp','Lenf sisteminin sıvı dönüşü'),
('science-tip-dalak',1476986305,'Tıp','Dalak'),
('science-tip-kayan-filament',2573975805,'Tıp','Kasılmada kayan filamentler'),
('social-kronoloji',1257157858,'Tarih','Olayları sıraya koymak'),
('social-arkeoloji',1108059443,'Tarih','Kazıyla gelen bilgi'),
('social-birincil-kaynak',3587229733,'Tarih','Olayın kendi döneminden'),
('social-sozlu-tarih',491282267,'Tarih','Tanıkların anlatıları'),
('social-tahrir-defteri',206372143,'Tarih','Osmanlı''nın vergi kayıtları'),
('social-paleografi',3131633435,'Tarih','Eski el yazılarını okumak'),
('social-tarih-kaynak-elestirisi',868296045,'Tarih','Belgeyi sorgulamak'),
('social-arkeolojik-katman',3431071163,'Tarih','Toprağın zaman katmanları'),
('social-neolitik-tarim',1465864346,'Tarih','Üretici yaşama geçiş'),
('social-vakanuvis',308869825,'Tarih','Osmanlı''nın resmî tarihçisi'),
('social-hattusa',2573992529,'Tarih','Hitit başkenti'),
('social-rosetta',3108378509,'Tarih','Bir metin üç yazı'),
('social-fenike-alfabesi',712720973,'Tarih','Akdeniz''de alfabe'),
('social-polis',1041664340,'Tarih','Antik kent devleti'),
('social-roma-yollari',724035795,'Tarih','İmparatorluğu bağlayan yollar'),
('social-roma-su-kemeri',866938621,'Tarih','Antik kente su taşımak'),
('social-roma-senatosu',2371871795,'Tarih','Roma''da senato'),
('social-olimpia',3423202614,'Tarih','Antik Olimpiyatların yeri'),
('social-iskenderiye-kutuphanesi',2933777435,'Tarih','Antik bilgi merkezi'),
('social-ipek-yolu',318719228,'Tarih','Ticaretle taşınan fikirler'),
('social-kervansaray',3965822490,'Tarih','Yolcuların konaklama yeri'),
('social-medrese',2939472336,'Tarih','Tarihî eğitim kurumu'),
('social-timar',3481744918,'Tarih','Gelir ve askerî hizmet'),
('social-vakif',2467327818,'Tarih','Süreklilik kazanan hayır'),
('social-lonca',362441890,'Tarih','Esnafın meslek örgütü'),
('social-narh',2770153682,'Tarih','Tarihî fiyat düzenlemesi'),
('social-tanzimat',241320445,'Tarih','Tanzimat''ın başlangıcı'),
('social-kanuniesasi',1802122172,'Tarih','Osmanlı''nın anayasası'),
('social-tbmm-acilisi',2232713876,'Tarih','Ankara''da meclisin açılışı'),
('social-amasya-genelgesi',3384775847,'Tarih','Millî iradenin vurgusu'),
('social-sivas-kongresi',889984124,'Tarih','Cemiyetlerin birleşmesi'),
('social-mudanya',3709303912,'Tarih','Ateşkes ve barış görüşmeleri'),
('social-tevhid',468307529,'Tarih','Öğretimde birlik'),
('social-harf-devrimi',1037705599,'Tarih','Yeni Türk alfabesi'),
('social-sanayi-devrimi',3215252575,'Tarih','Makineleşen üretim'),
('social-feodalite',2976731286,'Tarih','Toprak ve bağlılık ilişkileri'),
('social-reform',3412348318,'Tarih','Dinî düzenin değişimi'),
('social-gutenberg',2600645474,'Tarih','Matbaanın yaygın etkisi'),
('social-diplomasi',2034940961,'Tarih','Devletler arasında görüşme'),
('social-takvim-kaynak',1778103407,'Tarih','Tarihler neden çevrilir?'),
('social-izohips',1739109445,'Coğrafya','Haritada eş yükselti'),
('social-harita-lejanti',928316034,'Coğrafya','Harita simgelerinin anahtarı'),
('social-meridyen',3840166286,'Coğrafya','Kutupları birleştiren çizgiler'),
('social-yerel-saat',3383953052,'Coğrafya','Doğuda saat ileridir'),
('social-enlem',1758726672,'Coğrafya','Kuzey veya güneye uzaklık'),
('social-projeksiyon',2056761348,'Coğrafya','Küreyi düzleme aktarmak'),
('social-levha-tektonigi',3574603050,'Coğrafya','Hareketli yerkabuğu'),
('social-deprem-episantiri',388190261,'Coğrafya','Depremin yüzeydeki noktası'),
('social-fiziksel-ayrisma',499290329,'Coğrafya','Kayaçların parçalanması'),
('social-erozyon',930102719,'Coğrafya','Toprağın taşınması'),
('social-delta',3478215177,'Coğrafya','Akarsu ağzında birikme'),
('social-menderes',3927395246,'Coğrafya','Akarsuyun kıvrımları'),
('social-su-bolumu',4023151334,'Coğrafya','Havzaları ayıran sınır'),
('social-akifer',1622131577,'Coğrafya','Yeraltında su depolayan katman'),
('social-karst',3985546854,'Coğrafya','Çözünmeyle oluşan şekiller'),
('social-dolin',2173510559,'Coğrafya','Karstik çukur'),
('social-sarkit',2728705067,'Coğrafya','Mağara tavanından sarkan yapı'),
('social-buzul-vadisi',2651351908,'Coğrafya','Buzulun açtığı vadi'),
('social-moren',2890799090,'Coğrafya','Buzulun bıraktığı malzeme'),
('social-kumul',2551878145,'Coğrafya','Rüzgârın kum tepeleri'),
('social-orografik-yagis',2180425453,'Coğrafya','Dağ yamacında yağış'),
('social-yagis-golgesi',3045717003,'Coğrafya','Dağın kuru tarafı'),
('social-muson',2278131677,'Coğrafya','Mevsimle değişen rüzgâr'),
('social-deniz-meltemi',3571452145,'Coğrafya','Gündüz kıyıdaki esinti'),
('social-fon',1106963036,'Coğrafya','Yamaçtan inen sıcak hava'),
('social-troposfer',1297473255,'Coğrafya','Hava olaylarının katmanı'),
('social-hava-iklim',1798105036,'Coğrafya','Hava ile iklim farkı'),
('social-bagil-nem',3550431929,'Coğrafya','Havanın doygunluğa yakınlığı'),
('social-ciy-noktasi',4005975586,'Coğrafya','Yoğunlaşmanın başladığı sıcaklık'),
('social-okyanus-akintisi',2462570292,'Coğrafya','Denizde taşınan ısı'),
('social-kita-sahanligi',3593185987,'Coğrafya','Kıtanın deniz altındaki uzantısı'),
('social-deniz-tuzlulugu',688281149,'Coğrafya','Tuzluluk neden değişir?'),
('social-mangrov',3181789335,'Coğrafya','Tropik kıyının ağaçları'),
('social-tundra',2221458893,'Coğrafya','Ağaçsız soğuk bölge'),
('social-savan',1987650486,'Coğrafya','Otlar ve seyrek ağaçlar'),
('social-akdeniz-iklimi',4158318735,'Coğrafya','Yaz kuraklığı'),
('social-nufus-yogunlugu',979356670,'Coğrafya','Alan başına nüfus'),
('social-goc-etkenleri',157852022,'Coğrafya','Göçün itici ve çekici nedenleri'),
('social-kentlesme',2593461383,'Coğrafya','Kentlerde yoğunlaşma'),
('social-kapali-havza',181096850,'Coğrafya','Denize ulaşmayan sular'),
('social-egemenlik',3521303364,'Vatandaşlık','Egemenliğin kaynağı'),
('social-yasama',1305449677,'Vatandaşlık','Yasama yetkisi'),
('social-bagimsiz-yargi',2490420914,'Vatandaşlık','Yargının temel niteliği'),
('social-anayasa-ustunlugu',3264885510,'Vatandaşlık','Anayasanın bağlayıcılığı'),
('social-kanun-onunde-esitlik',3799289734,'Vatandaşlık','Kanun önünde eşitlik'),
('social-adil-yargilanma',3065648633,'Vatandaşlık','Hak arama güvencesi'),
('social-masumiyet',1512134925,'Vatandaşlık','Masumiyet karinesi'),
('social-ceza-kanunilik',1111885037,'Vatandaşlık','Suçta kanunilik'),
('social-ceza-sahsilik',1795191039,'Vatandaşlık','Ceza sorumluluğu'),
('social-kanuni-hakim',1614014206,'Vatandaşlık','Önceden belirlenmiş mahkeme'),
('social-demokrasi',1774302318,'Vatandaşlık','Halkın yönetime etkisi'),
('social-temsili-demokrasi',233208966,'Vatandaşlık','Seçilen temsilciler'),
('social-dogrudan-demokrasi',1874939191,'Vatandaşlık','Karara doğrudan katılım'),
('social-referandum',992663044,'Vatandaşlık','Bir konu için halkoylaması'),
('social-gizli-oy',3909314449,'Vatandaşlık','Oy tercihinin gizliliği'),
('social-esit-oy',3278982335,'Vatandaşlık','Oyların eşit ağırlığı'),
('social-cogulculuk',26551135,'Vatandaşlık','Farklı görüşlere alan'),
('social-azinlik-haklari',1916541164,'Vatandaşlık','Çoğunluğun sınırı'),
('social-sivil-katilim',3245586406,'Vatandaşlık','Katılım seçimden ibaret değildir'),
('social-sivil-toplum',751838596,'Vatandaşlık','Ortak amaçla örgütlenmek'),
('social-insan-haklari-evrensel',3061268134,'Vatandaşlık','Hakların evrenselliği'),
('social-insan-onuru',3721766452,'Vatandaşlık','İnsan onuru'),
('social-haklar-bolunmez',829607503,'Vatandaşlık','Haklar birbirini destekler'),
('social-ayrimcilik',1505107931,'Vatandaşlık','Ayrımcılığın anlamı'),
('social-ozgurluk-sorumluluk',3196346718,'Vatandaşlık','Hakla birlikte sorumluluk'),
('social-hosgoru',3330337430,'Vatandaşlık','Farklılığa saygı'),
('social-ifade-ozgurlugu',143893433,'Vatandaşlık','Düşünceyi ifade etmek'),
('social-bariscil-toplanma',1398209549,'Vatandaşlık','Birlikte görüş açıklamak'),
('social-kuvvetler-ayriligi',2414885322,'Vatandaşlık','Devlet görevlerinin ayrılması'),
('social-hukuk-devleti',1207835953,'Vatandaşlık','Devlet de hukukla bağlıdır'),
('social-hesap-verebilirlik',2159588105,'Vatandaşlık','Kararların gerekçesi'),
('social-seffaflik',2536149506,'Vatandaşlık','Kamusal bilgiye açıklık'),
('social-kamu-yarari',2918887396,'Vatandaşlık','Toplumun ortak yararı'),
('social-yerel-yonetim',1534191142,'Vatandaşlık','Yakındaki ortak hizmetler'),
('social-kamu-butcesi',1868977877,'Vatandaşlık','Gelir ve gider planı'),
('social-vergi-kamu',657672563,'Vatandaşlık','Verginin işlevi'),
('social-dilekce',1214893126,'Vatandaşlık','Yazılı başvuru'),
('social-arabuluculuk',660527673,'Vatandaşlık','Anlaşmazlıkta ortak çözüm'),
('social-erisilebilirlik',399016442,'Vatandaşlık','Hizmete erişimde engeller'),
('social-kamusal-muzakere',593417906,'Vatandaşlık','Karar öncesi ortak tartışma'),
('social-algoritma',2586748703,'Teknoloji','Çözümün adımları'),
('social-akis-semasi',786877194,'Teknoloji','Adımları çizmek'),
('social-degisken',2086625891,'Teknoloji','Programda adlandırılan değer'),
('social-dongu',1670984498,'Teknoloji','Tekrarlanan işlemler'),
('social-kosullu-ifade',2873669746,'Teknoloji','Koşula göre karar'),
('social-ikili-sistem',4171813347,'Teknoloji','Sıfır ve bir'),
('social-mantik-ve',3757901593,'Teknoloji','İki koşul da doğruysa'),
('social-ram',2732425803,'Teknoloji','Çalışırken kullanılan bellek'),
('social-rom',2797962161,'Teknoloji','Kalıcı temel bellek'),
('social-ssd',1131240541,'Teknoloji','Hareketli parçasız depolama'),
('social-isletim-sistemi',3218747425,'Teknoloji','Donanım ile programlar arasında'),
('social-derleyici',2842541881,'Teknoloji','Kodu başka biçime çevirmek'),
('social-hata-ayiklama',100984795,'Teknoloji','Yazılım hatasını bulmak'),
('social-api',2974368463,'Teknoloji','Yazılımlar arası arayüz'),
('social-dns',1704784836,'Teknoloji','Alan adını adrese çevirmek'),
('social-ip-adresi',2862095499,'Teknoloji','Ağdaki adres'),
('social-router',2363684316,'Teknoloji','Ağlar arasında yönlendirme'),
('social-lan',34687624,'Teknoloji','Yakındaki aygıtların ağı'),
('social-gecikme',3880457768,'Teknoloji','Veri ne kadar sürede gider?'),
('social-bant-genisligi',683214482,'Teknoloji','Bağlantının taşıma kapasitesi'),
('social-wifi',1931650768,'Teknoloji','Kablosuz ağın taşıyıcısı'),
('social-fiber',734969801,'Teknoloji','Işıkla veri taşımak'),
('social-usb',2680144377,'Teknoloji','Ortak bağlantı arabirimi'),
('social-bluetooth',2931945589,'Teknoloji','Kısa mesafede bağlantı'),
('social-qr',1007426770,'Teknoloji','İki boyutlu kod'),
('social-piksel',487058217,'Teknoloji','Raster görüntünün parçaları'),
('social-vektor',3897982306,'Teknoloji','Matematikle çizilen görüntü'),
('social-rgb',3487124468,'Teknoloji','Ekranın temel ışık renkleri'),
('social-kayipsiz-sikistirma',2484987562,'Teknoloji','Veriyi aynen geri getirmek'),
('social-kayipli-sikistirma',290316167,'Teknoloji','Boyut için ayrıntı azaltmak'),
('social-yedekleme',2897649364,'Teknoloji','Verinin ayrı kopyası'),
('social-oltalama',4062411008,'Teknoloji','Sahte mesajla bilgi istemek'),
('social-mfa',2352815305,'Teknoloji','Birden fazla doğrulama türü'),
('social-hash',3648083545,'Teknoloji','Verinin özet değeri'),
('social-sifreleme',1996726773,'Teknoloji','Anahtarla korunan veri'),
('social-acik-kaynak',3907222003,'Teknoloji','Kaynak koda erişim'),
('social-surum-kontrolu',813981730,'Teknoloji','Değişiklik geçmişini tutmak'),
('social-veritabani-anahtar',3854989534,'Teknoloji','Kaydı benzersiz tanımlamak'),
('social-gps',3395963643,'Teknoloji','Uydu sinyalleriyle konum'),
('social-uc-boyutlu-baski',1837381467,'Teknoloji','Katmanlarla nesne üretmek'),
('humanities-epik-siir',2977469408,'Edebiyat','Epik şiir'),
('humanities-lirik-siir',1080867772,'Edebiyat','Lirik şiir'),
('humanities-pastoral-siir',2799468239,'Edebiyat','Pastoral şiir'),
('humanities-didaktik-siir',191500130,'Edebiyat','Didaktik şiir'),
('humanities-satirik-siir',2875008712,'Edebiyat','Satirik şiir'),
('humanities-sone-bicimi',2567128598,'Edebiyat','Sone'),
('humanities-haiku-gelenegi',2705740522,'Edebiyat','Haiku'),
('humanities-akrostis',1136486985,'Edebiyat','Akrostiş'),
('humanities-aliterasyon',2292172996,'Edebiyat','Aliterasyon'),
('humanities-asonans',2014001524,'Edebiyat','Asonans'),
('humanities-alegori',223619828,'Edebiyat','Alegori'),
('humanities-ironi',2529090486,'Edebiyat','İroni'),
('humanities-tesbih',2875950338,'Edebiyat','Teşbih'),
('humanities-teshis',3702214097,'Edebiyat','Teşhis'),
('humanities-mubalaga',1441976465,'Edebiyat','Mübalağa'),
('humanities-bilinc-akisi',2544392038,'Edebiyat','Bilinç akışı'),
('humanities-ic-monolog',1486521359,'Edebiyat','İç monolog'),
('humanities-hakim-anlatici',989141491,'Edebiyat','Hâkim anlatıcı'),
('humanities-kahraman-anlatici',2991484874,'Edebiyat','Kahraman anlatıcı'),
('humanities-cerceve-hikaye',3802995178,'Edebiyat','Çerçeve hikâye'),
('humanities-geriye-donus',4167991118,'Edebiyat','Geriye dönüş'),
('humanities-onceden-sezdirme',2554664657,'Edebiyat','Önceden sezdirme'),
('humanities-fabl',934041462,'Edebiyat','Fabl'),
('humanities-ani-turu',1595781690,'Edebiyat','Anı'),
('humanities-biyografi',2616878429,'Edebiyat','Biyografi'),
('humanities-gezi-yazisi',1211554312,'Edebiyat','Gezi yazısı'),
('humanities-gunluk-turu',4214088056,'Edebiyat','Günlük'),
('humanities-deneme-turu',3653460074,'Edebiyat','Deneme'),
('humanities-tragedya',3263831600,'Edebiyat','Tragedya'),
('humanities-serbest-nazim',1235960177,'Edebiyat','Serbest nazım'),
('humanities-fresk',4133830946,'Sanat','Fresk'),
('humanities-mozaik',2424007940,'Sanat','Mozaik'),
('humanities-vitray',750295032,'Sanat','Vitray'),
('humanities-suluboya',1294833663,'Sanat','Suluboya'),
('humanities-tempera',3496532135,'Sanat','Tempera'),
('humanities-lazur',862618795,'Sanat','Lazur katmanı'),
('humanities-impasto',2519090712,'Sanat','Impasto'),
('humanities-kolaj',2263526710,'Sanat','Kolaj'),
('humanities-asamblaj',266948722,'Sanat','Asamblaj'),
('humanities-rolyef',2427644026,'Sanat','Rölyef'),
('humanities-negatif-alan',762265628,'Sanat','Negatif alan'),
('humanities-lineer-perspektif',3202333248,'Sanat','Çizgisel perspektif'),
('humanities-atmosferik-perspektif',3738968634,'Sanat','Atmosferik perspektif'),
('humanities-chiaroscuro',866743131,'Sanat','Işık ve gölge'),
('humanities-sfumato',677529864,'Sanat','Sfumato'),
('humanities-pointilizm',3548030166,'Sanat','Pointilizm'),
('humanities-tamamlayici-renk',4260335035,'Sanat','Tamamlayıcı renkler'),
('humanities-doygunluk',4117914921,'Sanat','Renk doygunluğu'),
('humanities-natürmort',1452866148,'Sanat','Natürmort'),
('humanities-peyzaj',491432362,'Sanat','Peyzaj'),
('humanities-otoportre',3688456317,'Sanat','Otoportre'),
('humanities-kuru-kazima',2450670124,'Sanat','Kuru kazıma'),
('humanities-asitli-oyma',403026768,'Sanat','Asitli oyma'),
('humanities-ahsap-baski',667585391,'Sanat','Ahşap baskı'),
('humanities-litografi',3358894396,'Sanat','Litografi'),
('humanities-serigrafi',2529305793,'Sanat','Serigrafi'),
('humanities-kaligrafi',195010823,'Sanat','Kaligrafi'),
('humanities-ebru',2104034379,'Sanat','Ebru'),
('humanities-enstalasyon',577567550,'Sanat','Enstalasyon'),
('humanities-kontrapposto',4247172579,'Sanat','Kontrapposto'),
('humanities-epistemoloji',366681219,'Felsefe','Epistemoloji'),
('humanities-ontoloji',3135966229,'Felsefe','Ontoloji'),
('humanities-etik',346766028,'Felsefe','Etik'),
('humanities-estetik',1034773906,'Felsefe','Estetik'),
('humanities-mantik',2597596297,'Felsefe','Mantık'),
('humanities-tumdengelim',177371250,'Felsefe','Tümdengelim'),
('humanities-tumevarim',251120983,'Felsefe','Tümevarım'),
('humanities-gecerli-arguman',3307408578,'Felsefe','Geçerli argüman'),
('humanities-saglam-arguman',1351979448,'Felsefe','Sağlam argüman'),
('humanities-ad-hominem',3883559056,'Felsefe','Kişiye saldırı'),
('humanities-saman-adam',3654662877,'Felsefe','Saman adam'),
('humanities-yanlis-ikilem',1059371895,'Felsefe','Yanlış ikilem'),
('humanities-dairesel-akil-yurutme',2931657340,'Felsefe','Kısır döngü'),
('humanities-kanit-yuku',2717331725,'Felsefe','Kanıt yükü'),
('humanities-ockham',3092835574,'Felsefe','Ockham usturası'),
('humanities-empirizm',3485125524,'Felsefe','Empirizm'),
('humanities-rasyonalizm',2726794490,'Felsefe','Rasyonalizm'),
('humanities-suphecilik',3707266772,'Felsefe','Şüphecilik'),
('humanities-pragmatizm',3252125619,'Felsefe','Pragmatizm'),
('humanities-faydacilik',2323765552,'Felsefe','Faydacılık'),
('humanities-odev-etigi',3660153924,'Felsefe','Ödev etiği'),
('humanities-erdem-etigi',2688827729,'Felsefe','Erdem etiği'),
('humanities-kategorik-buyruk',3452270511,'Felsefe','Kategorik buyruk'),
('humanities-determinizm',1411804423,'Felsefe','Determinizm'),
('humanities-ozgur-irade',3995901014,'Felsefe','Özgür irade'),
('humanities-dualizm',747652543,'Felsefe','Dualizm'),
('humanities-monizm',2943822193,'Felsefe','Monizm'),
('humanities-fenomenoloji',1332314994,'Felsefe','Fenomenoloji'),
('humanities-varolusculuk',3837648319,'Felsefe','Varoluşçuluk'),
('humanities-dusunce-deneyi',3109882563,'Felsefe','Düşünce deneyi'),
('humanities-calisma-bellegi',2661008260,'Psikoloji','Çalışma belleği'),
('humanities-episodik-bellek',4011676243,'Psikoloji','Episodik bellek'),
('humanities-anlamsal-bellek',4133555290,'Psikoloji','Anlamsal bellek'),
('humanities-islemsel-bellek',366880319,'Psikoloji','İşlemsel bellek'),
('humanities-geri-getirme',2586242076,'Psikoloji','Geri getirme alıştırması'),
('humanities-gruplama',4017184980,'Psikoloji','Gruplama'),
('humanities-proaktif-girisim',999509962,'Psikoloji','İleriye ket vurma'),
('humanities-secici-dikkat',3181172456,'Psikoloji','Seçici dikkat'),
('humanities-bolunmus-dikkat',3913753463,'Psikoloji','Bölünmüş dikkat'),
('humanities-degisim-korlugu',1771030687,'Psikoloji','Değişim körlüğü'),
('humanities-habituasyon',878956638,'Psikoloji','Habituasyon'),
('humanities-olumlu-pekistirme',3803390871,'Psikoloji','Olumlu pekiştirme'),
('humanities-olumsuz-pekistirme',1948610212,'Psikoloji','Olumsuz pekiştirme'),
('humanities-sonme',211925157,'Psikoloji','Sönme'),
('humanities-gozlemsel-ogrenme',1608342737,'Psikoloji','Gözlemsel öğrenme'),
('humanities-oz-yeterlik',993549080,'Psikoloji','Öz yeterlik'),
('humanities-icsel-gudulenme',494266622,'Psikoloji','İçsel güdülenme'),
('humanities-ustbilis',1094935822,'Psikoloji','Üstbiliş'),
('humanities-bilissel-yuk',2117466026,'Psikoloji','Bilişsel yük'),
('humanities-dogrulama-yanliligi',995420472,'Psikoloji','Doğrulama yanlılığı'),
('humanities-erisilebilirlik',3387935218,'Psikoloji','Erişilebilirlik kestirmesi'),
('humanities-capalama',159116539,'Psikoloji','Çapa etkisi'),
('humanities-korelasyon',2147316,'Psikoloji','Korelasyon'),
('humanities-rastgele-atama',3288169023,'Psikoloji','Rastgele atama'),
('humanities-kontrol-grubu',2786276582,'Psikoloji','Kontrol grubu'),
('humanities-guvenirlik',2673268187,'Psikoloji','Güvenirlik'),
('humanities-gecerlik',2418943195,'Psikoloji','Geçerlik'),
('humanities-operasyonel-tanim',2357576240,'Psikoloji','İşlemsel tanım'),
('humanities-bilgilendirilmis-onam',4183235490,'Psikoloji','Bilgilendirilmiş onam'),
('humanities-bagimsiz-degisken',2930440216,'Psikoloji','Bağımsız değişken'),
('humanities-provenans',4152520739,'Müzecilik','Provenans'),
('humanities-kurator',2491535373,'Müzecilik','Küratör'),
('humanities-muzeoloji',3136034335,'Müzecilik','Müzeoloji'),
('humanities-muzeografi',883715164,'Müzecilik','Müzeografi'),
('humanities-koleksiyon-deposu',3651667926,'Müzecilik','Koleksiyon deposu'),
('humanities-gecici-sergi',3978483470,'Müzecilik','Geçici sergi'),
('humanities-eser-odunc',2633009122,'Müzecilik','Eser ödüncü'),
('humanities-durum-raporu',2475661152,'Müzecilik','Durum raporu'),
('humanities-dijitallestirme',4111004109,'Müzecilik','Dijitalleştirme'),
('humanities-arkeolojik-baglam',2585737127,'Müzecilik','Arkeolojik bağlam'),
('humanities-in-situ',2372632418,'Müzecilik','In situ'),
('humanities-replika',620596751,'Müzecilik','Replika'),
('humanities-diorama',1163790112,'Müzecilik','Diorama'),
('humanities-dokunsal-kopya',1414338523,'Müzecilik','Dokunsal kopya'),
('humanities-sesli-betimleme',1483266508,'Müzecilik','Sesli betimleme'),
('humanities-metadata',1166700832,'Müzecilik','Üstveri'),
('humanities-eser-etiketi',980058468,'Müzecilik','Eser etiketi'),
('humanities-uv-filtre',2549092081,'Müzecilik','UV filtresi'),
('humanities-isik-dozu',296134308,'Müzecilik','Birikimli ışık etkisi'),
('humanities-zararli-izleme',113060135,'Müzecilik','Zararlı izleme'),
('humanities-eser-destegi',1851979660,'Müzecilik','Koruyucu destek'),
('humanities-ekomuze',1570785841,'Müzecilik','Ekomüze'),
('humanities-acik-hava-muzesi',671025330,'Müzecilik','Açık hava müzesi'),
('humanities-doga-tarihi',2027445890,'Müzecilik','Doğa tarihi müzesi'),
('humanities-etnografya',1220344375,'Müzecilik','Etnografya'),
('humanities-etkilesimli-sergi',76649594,'Müzecilik','Etkileşimli sergi'),
('humanities-numizmatik',914425074,'Müzecilik','Numizmatik'),
('humanities-epigrafi',607442108,'Müzecilik','Epigrafi'),
('humanities-paleontoloji',631443077,'Müzecilik','Paleontoloji'),
('humanities-somut-olmayan-miras',4104036268,'Müzecilik','Somut olmayan miras'),
('humanities-tempo',1925020632,'Müzik','Tempo'),
('humanities-ritim',3110011122,'Müzik','Ritim'),
('humanities-olcu',2582738542,'Müzik','Ölçü'),
('humanities-melodi',842081513,'Müzik','Melodi'),
('humanities-armoni',472692971,'Müzik','Armoni'),
('humanities-tini',2356743291,'Müzik','Tını'),
('humanities-oktav',3688536962,'Müzik','Oktav'),
('humanities-yarim-ses',2620284253,'Müzik','Yarım ses'),
('humanities-major-dizi',515184887,'Müzik','Majör dizi'),
('humanities-pentatonik',4138542676,'Müzik','Pentatonik dizi'),
('humanities-kromatik-dizi',2343377946,'Müzik','Kromatik dizi'),
('humanities-monofoni',2447451500,'Müzik','Monofoni'),
('humanities-polifoni',4040432981,'Müzik','Polifoni'),
('humanities-homofoni',1649359414,'Müzik','Homofoni'),
('humanities-kanon',3622321144,'Müzik','Kanon'),
('humanities-fug',117648825,'Müzik','Füg'),
('humanities-senkop',736302425,'Müzik','Senkop'),
('humanities-staccato',1863769463,'Müzik','Staccato'),
('humanities-legato',821225879,'Müzik','Legato'),
('humanities-crescendo',1019530911,'Müzik','Crescendo'),
('humanities-diminuendo',2787340759,'Müzik','Diminuendo'),
('humanities-fermata',1022452355,'Müzik','Fermata'),
('humanities-sus-isareti',3625911454,'Müzik','Sus işareti'),
('humanities-anahtar',865242510,'Müzik','Nota anahtarı'),
('humanities-transpozisyon',717685424,'Müzik','Transpozisyon'),
('humanities-tremolo',2277906211,'Müzik','Tremolo'),
('humanities-klavsen',2930648985,'Müzik','Klavsen'),
('humanities-klarnet-kamis',456400894,'Müzik','Klarnetin kamışı'),
('humanities-makam',1563521130,'Müzik','Makam'),
('humanities-usul',1796857176,'Müzik','Usul'),
('humanities-kat-plani',3545454780,'Mimari','Kat planı'),
('humanities-cephe-cizimi',2264054748,'Mimari','Cephe çizimi'),
('humanities-mimari-kesit',2656889229,'Mimari','Mimari kesit'),
('humanities-olcek',3073004751,'Mimari','Çizim ölçeği'),
('humanities-konsol',2429116627,'Mimari','Konsol'),
('humanities-tasiyici-duvar',445967789,'Mimari','Taşıyıcı duvar'),
('humanities-giydirme-cephe',4098561275,'Mimari','Giydirme cephe'),
('humanities-kubbe',1357444184,'Mimari','Kubbe'),
('humanities-besik-tonoz',3117916472,'Mimari','Beşik tonoz'),
('humanities-capraz-tonoz',3779353237,'Mimari','Çapraz tonoz'),
('humanities-pandantif',2523609210,'Mimari','Pandantif'),
('humanities-oculus',2117111446,'Mimari','Oculus'),
('humanities-atrium',1039009415,'Mimari','Atrium'),
('humanities-avlu',22106057,'Mimari','Avlu'),
('humanities-eyvan',1629909604,'Mimari','Eyvan'),
('humanities-revak',9280102,'Mimari','Revak'),
('humanities-pilaster',2391666417,'Mimari','Pilaster'),
('humanities-sutun-basligi',707378460,'Mimari','Sütun başlığı'),
('humanities-kilit-tasi',2952759050,'Mimari','Kilit taşı'),
('humanities-lento',3278566629,'Mimari','Lento'),
('humanities-rampa',4155751288,'Mimari','Rampa'),
('humanities-capraz-havalandirma',820684561,'Mimari','Çapraz havalandırma'),
('humanities-gunes-kirici',2436952397,'Mimari','Güneş kırıcı'),
('humanities-yesil-cati',2203564191,'Mimari','Yeşil çatı'),
('humanities-pasif-gunes',36511843,'Mimari','Pasif güneş tasarımı'),
('humanities-yeniden-islevlendirme',729529547,'Mimari','Yeniden işlevlendirme'),
('humanities-bauhaus',796607244,'Mimari','Bauhaus'),
('humanities-brutalizm',1719904545,'Mimari','Brütalizm'),
('humanities-moduler-tasarim',3508125085,'Mimari','Modüler tasarım'),
('humanities-yerel-mimari',2818985664,'Mimari','Yerel mimari'),
('english-hello',1027696874,'İngilizce','Günlük selam'),
('english-good-morning',3115590202,'İngilizce','Sabah selamı'),
('english-good-night',2126749924,'İngilizce','Uyumadan önce'),
('english-thank-you',1301507312,'İngilizce','Teşekkür etmek'),
('english-please',233906996,'İngilizce','Kibar istek'),
('english-subject-i',476027288,'İngilizce','Ben zamiri'),
('english-subject-she',2962169453,'İngilizce','Kadın için özne zamiri'),
('english-subject-they',613111355,'İngilizce','Onlar zamiri'),
('english-subject-we',3067485765,'İngilizce','Biz zamiri'),
('english-subject-you',434205360,'İngilizce','Sen ve siz zamiri'),
('english-be-am',456196744,'İngilizce','I ile to be'),
('english-be-is',424024602,'İngilizce','She ile to be'),
('english-be-are',3862076384,'İngilizce','They ile to be'),
('english-be-negative',646185433,'İngilizce','To be olumsuzluğu'),
('english-be-question',1449164038,'İngilizce','To be sorusu'),
('english-possessive-my',1808885437,'İngilizce','Benim eşyam'),
('english-possessive-your',1881747884,'İngilizce','Senin eşyan'),
('english-possessive-his',3575411365,'İngilizce','Erkeğin eşyası'),
('english-possessive-our',3953242583,'İngilizce','Bizim eşyamız'),
('english-possessive-its',1616231939,'İngilizce','Cansız varlıkta iyelik'),
('english-article-a',663645098,'İngilizce','Ünsüz sesle belirsiz artikel'),
('english-article-an',1147669900,'İngilizce','Ünlü sesle belirsiz artikel'),
('english-article-hour',989927321,'İngilizce','Hour ve başlangıç sesi'),
('english-article-the',1608288394,'İngilizce','Belirli nesne'),
('english-plural-books',1529028535,'İngilizce','Düzenli çoğul'),
('english-plural-boxes',3793764864,'İngilizce','Box çoğulu'),
('english-plural-children',3878452972,'İngilizce','Düzensiz çoğul'),
('english-plural-women',3728281503,'İngilizce','Woman çoğulu'),
('english-quantity-many',198581189,'İngilizce','Sayılabilir miktar'),
('english-quantity-much',742252315,'İngilizce','Sayılamayan miktar'),
('english-simple-drinks',329049304,'İngilizce','He ve fiile s'),
('english-simple-goes',2005524609,'İngilizce','Go fiilinin geniş zamanı'),
('english-simple-studies',7052772,'İngilizce','Study yazımı'),
('english-simple-do-question',2398126605,'İngilizce','You ile geniş zaman sorusu'),
('english-simple-does-question',1707989869,'İngilizce','She ile geniş zaman sorusu'),
('english-simple-dont',3062622736,'İngilizce','I ile geniş zaman olumsuzu'),
('english-simple-doesnt',2283965808,'İngilizce','He ile geniş zaman olumsuzu'),
('english-simple-usually',4045094844,'İngilizce','Alışkanlıkta sıklık'),
('english-simple-never',4034217603,'İngilizce','Hiç olmayan alışkanlık'),
('english-simple-has',2797275045,'İngilizce','Have ve üçüncü tekil kişi'),
('english-continuous-am',1663888338,'İngilizce','I ile devam eden eylem'),
('english-continuous-is',1696060480,'İngilizce','She ile devam eden eylem'),
('english-continuous-are',572190842,'İngilizce','They ile devam eden eylem'),
('english-continuous-running',3032196887,'İngilizce','Run ve çift ünsüz'),
('english-continuous-making',1362739029,'İngilizce','Make ve son e'),
('english-continuous-lying',3842034473,'İngilizce','Lie ve ie değişimi'),
('english-continuous-question',3439350324,'İngilizce','Devam eden eylemi sormak'),
('english-continuous-negative',838142455,'İngilizce','Şu anda olmayan eylem'),
('english-continuous-now',3089328784,'İngilizce','Şimdiki zaman sözcüğü'),
('english-continuous-habit-contrast',3106879799,'İngilizce','Alışkanlık ve şu an'),
('english-past-walked',2791271993,'İngilizce','Düzenli geçmiş ek'),
('english-past-watched',2878213841,'İngilizce','Watch geçmiş biçimi'),
('english-past-went',3718739771,'İngilizce','Go geçmiş biçimi'),
('english-past-bought',2763420326,'İngilizce','Buy geçmiş biçimi'),
('english-past-had',2220876922,'İngilizce','Have geçmiş biçimi'),
('english-past-was',1706219082,'İngilizce','I ile geçmiş to be'),
('english-past-were',3965769556,'İngilizce','They ile geçmiş to be'),
('english-past-did-question',1322215321,'İngilizce','Geçmiş zaman sorusu'),
('english-past-didnt',3671201508,'İngilizce','Geçmiş zaman olumsuzu'),
('english-past-yesterday',4040797311,'İngilizce','Bir önceki gün'),
('english-future-going-to',501583256,'İngilizce','Önceden düşünülmüş plan'),
('english-future-will-offer',2982185035,'İngilizce','Konuşma anında teklif'),
('english-future-will-promise',680006860,'İngilizce','Gelecek için söz vermek'),
('english-future-wont',2801713696,'İngilizce','Will olumsuz kısaltması'),
('english-future-will-question',4096240395,'İngilizce','Gelecek zaman sorusu'),
('english-future-arrangement',3477150992,'İngilizce','Kesinleşmiş buluşma'),
('english-future-schedule',814897737,'İngilizce','Tarife ve geniş zaman'),
('english-future-evidence',227907097,'İngilizce','Görünen kanıtla tahmin'),
('english-future-tomorrow',2327513235,'İngilizce','Bir sonraki gün'),
('english-future-time-clause',865743669,'İngilizce','When ve gelecek anlamı'),
('english-modal-can',120961064,'İngilizce','Şimdiki beceri'),
('english-modal-cant',4039483604,'İngilizce','Becerinin olmaması'),
('english-modal-could-past',2842782946,'İngilizce','Geçmişte genel beceri'),
('english-modal-should',3455802853,'İngilizce','Olumlu tavsiye'),
('english-modal-shouldnt',3908268735,'İngilizce','Olumsuz tavsiye'),
('english-modal-must',2378778719,'İngilizce','Güçlü zorunluluk'),
('english-modal-mustnt',2407977205,'İngilizce','Yasak bildirmek'),
('english-modal-no-obligation',149280308,'İngilizce','Zorunlu olmamak'),
('english-modal-may',4006784663,'İngilizce','Resmî izin sorusu'),
('english-modal-might',2822109869,'İngilizce','Kesin olmayan ihtimal'),
('english-preposition-in',1718854468,'İngilizce','Bir şeyin içinde'),
('english-preposition-on',2254752538,'İngilizce','Yüzeyin üzerinde'),
('english-preposition-at-place',461218812,'İngilizce','Bir noktada'),
('english-preposition-under',2716615467,'İngilizce','Altında'),
('english-preposition-between',3438658513,'İngilizce','İki nesnenin arasında'),
('english-preposition-next-to',3349134616,'İngilizce','Hemen yanında'),
('english-preposition-front',1615948598,'İngilizce','Önünde'),
('english-preposition-at-time',3054485220,'İngilizce','Saatlerle zaman edatı'),
('english-preposition-on-day',1267703821,'İngilizce','Günlerle zaman edatı'),
('english-preposition-in-month',2383305119,'İngilizce','Aylarla zaman edatı'),
('english-comparative-taller',4021891710,'İngilizce','Tall karşılaştırması'),
('english-comparative-bigger',2359684118,'İngilizce','Big ve çift ünsüz'),
('english-comparative-cheaper',1310855226,'İngilizce','Cheap karşılaştırması'),
('english-comparative-more-interesting',131894820,'İngilizce','Uzun sıfat'),
('english-comparative-better',4262218064,'İngilizce','Good karşılaştırması'),
('english-comparative-worse',3750482474,'İngilizce','Bad karşılaştırması'),
('english-comparative-than',2003918197,'İngilizce','Karşılaştırmanın bağlantısı'),
('english-superlative-tallest',2319596944,'İngilizce','Tall üstünlük biçimi'),
('english-superlative-most',2025187100,'İngilizce','Uzun sıfatla üstünlük'),
('english-equal-as',1017401289,'İngilizce','Eşitlik karşılaştırması'),
('english-vocab-receipt',2305020628,'İngilizce','Alışveriş fişi'),
('english-vocab-recipe',813967646,'İngilizce','Yemek tarifi'),
('english-vocab-borrow',2328146769,'İngilizce','Ödünç almak'),
('english-vocab-lend',1549107593,'İngilizce','Ödünç vermek'),
('english-vocab-appointment',2974492589,'İngilizce','Randevu'),
('english-vocab-ingredients',3935182084,'İngilizce','Malzemeler'),
('english-vocab-platform',1993187387,'İngilizce','Tren peronu'),
('english-vocab-luggage',1992846912,'İngilizce','Seyahat bagajı'),
('english-vocab-turn-left',1239751763,'İngilizce','Yön tarifi'),
('english-vocab-excuse-me',2070236590,'İngilizce','Dikkat çekmek'),
('english-perfect-have',3242707224,'İngilizce','Present perfect yardımcısı'),
('english-perfect-has',1898324238,'İngilizce','Present perfect ve tekil özne'),
('english-perfect-since',193660488,'İngilizce','Başlangıç zamanı'),
('english-perfect-for',1129327749,'İngilizce','Süre belirtmek'),
('english-conditional-first',2164290961,'İngilizce','Olası gelecek koşulu'),
('english-conditional-zero',1163811187,'İngilizce','Genel gerçek koşulu'),
('english-link-because',22446955,'İngilizce','Sebep bildirmek'),
('english-link-although',624514563,'İngilizce','Zıt beklenti'),
('english-link-unless',409651027,'İngilizce','Olumsuz koşul'),
('english-link-who',615819263,'İngilizce','Kişiyi tanımlamak')
on conflict(question_key) do update set note_id=excluded.note_id,course=excluded.course,topic=excluded.topic;


create table if not exists lessogro_private.account_state(
  owner_id uuid primary key references auth.users(id) on delete cascade,
  wallet_balance bigint not null default 50 check(wallet_balance between 0 and 9007199254740991),
  ink_level smallint not null default 5 check(ink_level between 0 and 5),
  ink_next_at timestamptz,
  timezone text not null default 'Europe/Istanbul',
  reward_day date not null,daily_test_coins smallint not null default 0 check(daily_test_coins between 0 and 10),
  last_login_day date,progress jsonb not null default '{}',
  quiz_correct bigint not null default 0 check(quiz_correct>=0),
  quiz_wrong bigint not null default 0 check(quiz_wrong>=0),
  quiz_answered jsonb not null default '[]',
  streak_baseline_day date,streak_baseline_count integer not null default 0 check(streak_baseline_count>=0),
  revision bigint not null default 1,
  imported_at timestamptz,legacy_progress_before timestamptz,legacy_quiz_before timestamptz,
  created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
  constraint account_ink_clock check((ink_level=5 and ink_next_at is null) or (ink_level<5 and ink_next_at is not null))
);
alter table lessogro_private.account_state add column if not exists legacy_progress_before timestamptz;
alter table lessogro_private.account_state add column if not exists legacy_quiz_before timestamptz;
comment on table lessogro_private.account_state is 'Lessogro v44 authoritative account state';
create table if not exists lessogro_private.account_operations(
  owner_id uuid not null references auth.users(id) on delete cascade,operation_id text not null,
  kind text not null,natural_key text,payload jsonb,outcome jsonb not null,
  created_at timestamptz not null default now(),primary key(owner_id,operation_id)
);
create unique index if not exists account_operation_entity_once
  on lessogro_private.account_operations(owner_id,kind,natural_key) where natural_key is not null;
create table if not exists lessogro_private.account_test_rewards(
  owner_id uuid not null references auth.users(id) on delete cascade,client_id text not null,
  coins smallint not null check(coins between 0 and 2),day date not null,
  source text not null check(source in ('v44','legacy')),primary key(owner_id,client_id)
);
create table if not exists lessogro_private.account_applied_tests(
  owner_id uuid not null references auth.users(id) on delete cascade,client_id text not null,
  primary key(owner_id,client_id)
);
create table if not exists lessogro_private.account_applied_quick(
  owner_id uuid not null references auth.users(id) on delete cascade,client_id text not null,
  primary key(owner_id,client_id)
);
create table if not exists lessogro_private.account_history(
  id bigint generated by default as identity primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,client_id text not null,
  kind text not null check(kind in ('lesson','quick','legacy')),test_id text,lesson_id text,
  attempt_points integer,delta integer not null default 0 check(delta>=0),
  first_correct integer,retry_correct integer,total integer,at timestamptz not null,
  details jsonb not null default '{}',source text not null check(source in ('v44','v41','legacy')),
  unique(owner_id,client_id)
);
create index if not exists account_history_owner_page on lessogro_private.account_history(owner_id,id desc);
create table if not exists lessogro_private.account_views(
  owner_id uuid not null references auth.users(id) on delete cascade,day date not null,question_key text not null,
  observed_at timestamptz not null,primary key(owner_id,day,question_key)
);
create table if not exists lessogro_private.account_activity_days(
  owner_id uuid not null references auth.users(id) on delete cascade,day date not null,
  qualified boolean not null default false,primary key(owner_id,day)
);

-- Realtime yalnız aynı kullanıcıya ait sürüm numarasını yayımlar; özel içerik yok.
create table if not exists public.lessogro_account_versions(
  owner_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null,updated_at timestamptz not null default now()
);
alter table public.lessogro_account_versions owner to postgres;
alter table public.lessogro_account_versions enable row level security;
revoke all on public.lessogro_account_versions from public,anon,authenticated;
grant select on public.lessogro_account_versions to authenticated;
drop policy if exists lessogro_account_version_own_read on public.lessogro_account_versions;
create policy lessogro_account_version_own_read on public.lessogro_account_versions
  for select to authenticated using(owner_id=(select auth.uid()));

-- Bütün yardımcı veriler kapalı şemada; istemci DML yapamaz.
do $$ declare relation_name text; begin
  foreach relation_name in array array['account_migrations','account_lessons','account_questions','account_state',
    'account_operations','account_test_rewards','account_applied_tests','account_applied_quick','account_history','account_views','account_activity_days'] loop
    execute format('alter table lessogro_private.%I owner to postgres',relation_name);
    execute format('alter table lessogro_private.%I enable row level security',relation_name);
    execute format('revoke all on table lessogro_private.%I from public,anon,authenticated',relation_name);
  end loop;
end $$;
revoke all on all sequences in schema lessogro_private from public,anon,authenticated;

create or replace function lessogro_private.account_int(p_value jsonb,p_min bigint,p_max bigint,p_default bigint default null)
returns bigint language plpgsql immutable security definer set search_path='' as $$
declare n numeric; begin
  if jsonb_typeof(p_value) is distinct from 'number' or p_value::text !~ '^-?[0-9]+$' then return p_default; end if;
  n:=p_value::text::numeric;
  if n<p_min or n>p_max then return p_default; end if;
  return n::bigint;
end $$;
create or replace function lessogro_private.account_day(p_uid uuid)
returns date language sql stable security definer set search_path='' as $$
  select (now() at time zone s.timezone)::date from lessogro_private.account_state s where owner_id=p_uid
$$;
create or replace function lessogro_private.account_touch(p_uid uuid)
returns void language plpgsql security definer set search_path='' as $$ begin
  update lessogro_private.account_state set revision=revision+1,updated_at=now() where owner_id=p_uid;
  insert into public.lessogro_account_versions(owner_id,revision,updated_at)
    select owner_id,revision,updated_at from lessogro_private.account_state where owner_id=p_uid
    on conflict(owner_id) do update set revision=excluded.revision,updated_at=excluded.updated_at;
end $$;
create or replace function lessogro_private.account_refresh(p_uid uuid)
returns void language plpgsql security definer set search_path='' as $$
declare s lessogro_private.account_state%rowtype; steps integer; today date; changed boolean:=false;
begin
  select * into s from lessogro_private.account_state where owner_id=p_uid for update;
  if not found then raise exception 'ACCOUNT_REQUIRED'; end if;
  today:=(now() at time zone s.timezone)::date;
  if s.ink_level<5 and s.ink_next_at<=now() then
    steps:=least(5-s.ink_level,floor(extract(epoch from (now()-s.ink_next_at))/1800)::integer+1);
    s.ink_level:=s.ink_level+steps;
    s.ink_next_at:=case when s.ink_level=5 then null else s.ink_next_at+steps*interval '30 minutes' end;
    changed:=true;
  end if;
  if s.reward_day<today then s.reward_day:=today;s.daily_test_coins:=0;changed:=true; end if;
  if changed then
    update lessogro_private.account_state set ink_level=s.ink_level,ink_next_at=s.ink_next_at,
      reward_day=s.reward_day,daily_test_coins=s.daily_test_coins where owner_id=p_uid;
    perform lessogro_private.account_touch(p_uid);
  end if;
end $$;

-- Tek tamamlanma makbuzu -> mevcut StudyLessons.complete biçimi. Yeni puan üretmez.
create or replace function lessogro_private.account_apply_test(p_uid uuid,p_client_id text)
returns void language plpgsql security definer set search_path='' as $$
declare r public.leaderboard_rounds%rowtype;l lessogro_private.account_lessons%rowtype;h lessogro_private.account_history%rowtype;
  p jsonb;old jsonb;c jsonb;receipts jsonb;fresh boolean;latest boolean;pts integer;first_n integer;retry_n integer;
  baseline_before timestamptz;
begin
  select * into r from public.leaderboard_rounds where owner_id=p_uid and client_id=p_client_id;
  if not found then
    -- Eski hafta için lig katkısı verilmeyen sonuç kişisel geçmişte korunur.
    select * into h from lessogro_private.account_history where owner_id=p_uid and client_id=p_client_id and kind='lesson';
    if not found then return;end if;
    r.test_id:=h.test_id;r.attempt_points:=h.attempt_points;r."first":=h.first_correct;r."retry":=h.retry_correct;r."total":=h.total;r.created_at:=h.at;
  end if;
  if r.test_id is null then return;end if;
  select * into l from lessogro_private.account_lessons where test_id=r.test_id;
  if not found or r."total" is distinct from 5 or r."first" is null or r."retry" is null or r.attempt_points is null or r."first" not between 0 and 5
    or r."retry" not between 0 and 5 or r."first"+r."retry">5
    or r.attempt_points is distinct from least(100,round(20*(r."first"+r."retry"*0.48))::integer) then return; end if;
  select progress,legacy_progress_before into p,baseline_before from lessogro_private.account_state where owner_id=p_uid;
  insert into lessogro_private.account_applied_tests(owner_id,client_id) values(p_uid,p_client_id)
    on conflict do nothing;
  -- Sınırlı yerel makbuz listesi eski toplamın bütünlüğünü belirleyemez.
  -- Eski uzak/haftası geçmiş kayıt tekilleştirilir; aktarılmış toplam yeniden artırılmaz.
  fresh:=found and (baseline_before is null or r.created_at>=baseline_before);
  if jsonb_typeof(p) is distinct from 'object' then p:='{}';end if;
  old:=coalesce(p->'lessons'->l.lesson_id,'{}');c:=coalesce(p->'courses'->l.course,'{}');
  pts:=r.attempt_points;first_n:=r."first";retry_n:=r."retry";
  latest:=r.created_at>=coalesce((old->>'lastCompletedAt')::timestamptz,'-infinity'::timestamptz);
  receipts:=coalesce(old->'receipts','[]');
  if jsonb_typeof(receipts)<>'array' then receipts:='[]';end if;
  if not receipts @> jsonb_build_array(p_client_id) then receipts:=receipts||jsonb_build_array(p_client_id);end if;
  select coalesce(jsonb_agg(value),'[]') into receipts from
    (select value from jsonb_array_elements(receipts) with ordinality a(value,ord) order by ord desc limit 256) q;
  old:=old||jsonb_build_object('completed',true,'total',5,'done',5,'course',l.course,'unitId',l.unit_id,
    'completedAt',coalesce(old->>'completedAt',r.created_at::text),'lastCompletedAt',case when latest then r.created_at::text else old->>'lastCompletedAt' end,
    'clientId',case when latest then p_client_id else old->>'clientId' end,'first',case when latest then first_n else (old->>'first')::integer end,'bestFirst',greatest(coalesce((old->>'bestFirst')::integer,0),first_n),
    'pts',case when latest then pts else (old->>'pts')::integer end,'bestPts',greatest(coalesce((old->>'bestPts')::integer,0),pts),
    'rounds',coalesce((old->>'rounds')::integer,0)+case when fresh then 1 else 0 end,'receipts',receipts);
  p:=jsonb_set(p,'{lessons}',coalesce(p->'lessons','{}')||jsonb_build_object(l.lesson_id,old),true);
  p:=p||jsonb_build_object('best',greatest(coalesce((p->>'best')::integer,0),first_n),
    'bestPts',greatest(coalesce((p->>'bestPts')::integer,0),pts));
  if fresh then
    p:=p||jsonb_build_object('played',coalesce((p->>'played')::bigint,0)+1);
    c:=c||jsonb_build_object('played',coalesce((c->>'played')::bigint,0)+1,
      'bestPts',greatest(coalesce((c->>'bestPts')::integer,0),pts),
      'answered',coalesce((c->>'answered')::bigint,0)+5,'first',coalesce((c->>'first')::bigint,0)+first_n,
      'retry',coalesce((c->>'retry')::bigint,0)+retry_n);
    p:=jsonb_set(p,'{courses}',coalesce(p->'courses','{}')||jsonb_build_object(l.course,c),true);
  end if;
  receipts:=coalesce(p->'roundReceipts','[]');
  if not receipts @> jsonb_build_array(p_client_id) then receipts:=receipts||jsonb_build_array(p_client_id);end if;
  select coalesce(jsonb_agg(value),'[]') into receipts from
    (select value from jsonb_array_elements(receipts) with ordinality a(value,ord) order by ord desc limit 256) q;
  p:=p||jsonb_build_object('roundReceipts',receipts);
  update lessogro_private.account_state set progress=p where owner_id=p_uid;
end $$;

-- Bu düzeltmeden önce aktarılmış sunucu toplamları da kendi başlangıç tabanıdır.
-- İlk aktarımın quiz/progress alanları ayrı saklanmadığı için geçmiş toplamları
-- tahminle geri alınmaz; imported_at öncesi kayıtlar ikinci kez eklenmez.
do $$ begin
  insert into lessogro_private.account_migrations(version) values('v44-history-stat-contract') on conflict(version) do nothing;
  if found then
    update lessogro_private.account_state set legacy_progress_before=imported_at,legacy_quiz_before=imported_at
      where imported_at is not null;
  end if;
end $$;

-- Eski uzak makbuzlar güvenli kaynak; NULL test_id olan geçmiş derslere tahminle atanmaz.
-- v44 öncesinde ödülün yerelde verilmiş olabileceği kabul edilip yeniden Sikke verilmez.
create or replace function lessogro_private.account_backfill(p_uid uuid)
returns void language plpgsql security definer set search_path='' as $$
declare r public.leaderboard_rounds%rowtype;l lessogro_private.account_lessons%rowtype;
  s lessogro_private.account_state%rowtype;cutoff timestamptz;fresh boolean;changed boolean:=false;
begin
  select * into s from lessogro_private.account_state where owner_id=p_uid;
  select m.cutoff into cutoff from lessogro_private.account_migrations m where version='v44';
  -- Önceki v44 hızlı-test işlemleri sayaçlara zaten uygulanmıştır.
  insert into lessogro_private.account_applied_quick(owner_id,client_id)
    select owner_id,natural_key from lessogro_private.account_operations
      where owner_id=p_uid and kind='quick_history' and natural_key is not null
    on conflict do nothing;
  for r in select rounds.* from public.leaderboard_rounds rounds where rounds.owner_id=p_uid
    and (not exists(select 1 from lessogro_private.account_history h where h.owner_id=p_uid and h.client_id=rounds.client_id)
      or exists(select 1 from lessogro_private.account_history h where h.owner_id=p_uid and h.client_id=rounds.client_id and h.source='legacy')
      or (rounds.test_id like 'quick:%' and (rounds.attempt_points=10 or (rounds.attempt_points is null and rounds.points=10))
        and not exists(select 1 from lessogro_private.account_applied_quick q where q.owner_id=p_uid and q.client_id=rounds.client_id)))
    order by rounds.created_at,rounds.client_id loop
    select * into l from lessogro_private.account_lessons where test_id=r.test_id;
    insert into lessogro_private.account_history(owner_id,client_id,kind,test_id,lesson_id,attempt_points,delta,
      first_correct,retry_correct,total,at,details,source)
    values(p_uid,r.client_id,case when r.test_id like 'lesson:%' then 'lesson' when r.test_id like 'quick:%' then 'quick' else 'legacy' end,
      r.test_id,l.lesson_id,r.attempt_points,greatest(0,r.points),r."first",r."retry",r."total",r.created_at,
      jsonb_build_object('bestPoints',r.best_points,'previousBest',r.previous_best,'week',r.week),'v41')
    on conflict(owner_id,client_id) do update set kind=excluded.kind,test_id=excluded.test_id,lesson_id=excluded.lesson_id,
      attempt_points=excluded.attempt_points,delta=excluded.delta,first_correct=excluded.first_correct,
      retry_correct=excluded.retry_correct,total=excluded.total,at=excluded.at,
      details=lessogro_private.account_history.details||excluded.details,source='v41'
      where lessogro_private.account_history.source='legacy';
    fresh:=found;
    if fresh then perform lessogro_private.account_apply_test(p_uid,r.client_id);changed:=true;end if;
    -- Sadece doğrulanmış +10 deneme sonucu bir doğru cevabı kanıtlar.
    -- Sıfır lig katkısı yanlış cevap değildir; eski yanlış sayısı tahmin edilmez.
    if r.test_id like 'quick:%' and (r.attempt_points=10 or (r.attempt_points is null and r.points=10)) then
      insert into lessogro_private.account_applied_quick(owner_id,client_id) values(p_uid,r.client_id) on conflict do nothing;
      if found and (s.legacy_quiz_before is null or r.created_at>=s.legacy_quiz_before) then
        update lessogro_private.account_state set quiz_correct=quiz_correct+1 where owner_id=p_uid;
        changed:=true;
      end if;
    end if;
    if r.created_at<cutoff and r.test_id like 'lesson:%' then
      insert into lessogro_private.account_test_rewards(owner_id,client_id,coins,day,source)
      values(p_uid,r.client_id,0,(r.created_at at time zone (select timezone from lessogro_private.account_state where owner_id=p_uid))::date,'legacy')
      on conflict do nothing;
    end if;
  end loop;
  if changed then perform lessogro_private.account_touch(p_uid);end if;
end $$;

-- Gün bazlı gerçek 5 ayrı kart etkinliği. Tarihî yerel seri yalnız etiketli başlangıç tabanıdır.
create or replace function lessogro_private.account_streak(p_uid uuid)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare s lessogro_private.account_state%rowtype;today date;latest date;cursor_day date;amount integer:=0;viewed jsonb;
begin
  select * into s from lessogro_private.account_state where owner_id=p_uid;
  today:=(now() at time zone s.timezone)::date;
  select max(day) into latest from lessogro_private.account_activity_days where owner_id=p_uid and qualified and day<=today;
  if s.streak_baseline_day<=today and (latest is null or s.streak_baseline_day>latest) then latest:=s.streak_baseline_day;end if;
  cursor_day:=latest;
  if latest>=today-1 then
    loop
      if cursor_day=s.streak_baseline_day then amount:=amount+s.streak_baseline_count;exit;end if;
      exit when cursor_day is null or not exists(select 1 from lessogro_private.account_activity_days
        where owner_id=p_uid and day=cursor_day and qualified);
      amount:=amount+1;cursor_day:=cursor_day-1;
    end loop;
  end if;
  select coalesce(jsonb_agg(question_key order by observed_at),'[]') into viewed
    from lessogro_private.account_views where owner_id=p_uid and day=today;
  return jsonb_build_object('count',amount,'lastDate',coalesce(latest::text,''),'day',today,'viewed',viewed);
end $$;

create or replace function lessogro_private.account_history_page(p_uid uuid,p_before bigint default null,p_limit integer default 100)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare items jsonb;cursor_id bigint;cursor_at timestamptz;before_at timestamptz;more boolean;lim integer:=greatest(1,least(coalesce(p_limit,100),200));
begin
  if p_before is not null then
    select at into before_at from lessogro_private.account_history where owner_id=p_uid and id=p_before;
    if not found then raise exception 'INVALID_HISTORY_CURSOR';end if;
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('id',id,'clientId',client_id,'kind',kind,'testId',test_id,
    'lessonId',lesson_id,'points',attempt_points,'delta',delta,'first',first_correct,'retry',retry_correct,
    'total',total,'at',round(extract(epoch from at)*1000)::bigint,'source',source,'details',details) order by at desc,id desc),'[]')
    into items from (select * from lessogro_private.account_history where owner_id=p_uid
      and (p_before is null or (at,id)<(before_at,p_before)) order by at desc,id desc limit lim) page;
  cursor_id:=(items->-1->>'id')::bigint;
  select at into cursor_at from lessogro_private.account_history where owner_id=p_uid and id=cursor_id;
  more:=cursor_id is not null and exists(select 1 from lessogro_private.account_history where owner_id=p_uid and (at,id)<(cursor_at,cursor_id));
  return jsonb_build_object('history',items,'cursor',cursor_id,'hasMore',more);
end $$;

create or replace function lessogro_private.account_snapshot(p_uid uuid)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare s lessogro_private.account_state%rowtype;ink jsonb;daily jsonb;history_page jsonb;consumed jsonb;purchases jsonb;rewarded jsonb;
begin
  select * into s from lessogro_private.account_state where owner_id=p_uid;
  if not found then raise exception 'ACCOUNT_REQUIRED';end if;
  select coalesce(jsonb_agg(natural_key),'[]') into consumed from (select natural_key from lessogro_private.account_operations
    where owner_id=p_uid and kind='ink_consume' order by created_at desc limit 512) q;
  select coalesce(jsonb_agg(natural_key),'[]') into purchases from (select natural_key from lessogro_private.account_operations
    where owner_id=p_uid and kind='ink_purchase' order by created_at desc limit 512) q;
  select coalesce(jsonb_agg(client_id),'[]') into rewarded from (select client_id from lessogro_private.account_test_rewards
    where owner_id=p_uid order by day desc,client_id limit 64) q;
  ink:=jsonb_build_object('version',1,'level',s.ink_level,
    'nextAt',case when s.ink_next_at is null then 0 else round(extract(epoch from s.ink_next_at)*1000)::bigint end,
    'lastObservedAt',round(extract(epoch from now())*1000)::bigint,'consumed',consumed,'purchases',purchases);
  daily:=jsonb_build_object('economyVersion',1,'walletBalance',s.wallet_balance,'rewardDay',s.reward_day,
    'dailyTestCoinsEarned',s.daily_test_coins,'lastLoginDate',coalesce(s.last_login_day::text,''),
    'rewardedTestRounds',rewarded,'ink',ink);
  history_page:=lessogro_private.account_history_page(p_uid,null,100);
  return jsonb_build_object('ownerId',p_uid,'revision',s.revision,'serverTime',round(extract(epoch from now())*1000)::bigint,
    'timezone',s.timezone,'walletBalance',s.wallet_balance,'ink',ink,'daily',daily,'progress',s.progress,
    'streak',lessogro_private.account_streak(p_uid),'quiz',jsonb_build_object('correct',s.quiz_correct,'wrong',s.quiz_wrong,'answered',s.quiz_answered),
    'history',history_page->'history','historyCursor',history_page->'cursor','historyHasMore',history_page->'hasMore',
    'imported',s.imported_at is not null);
end $$;

create or replace function lessogro_private.account_date(p_value text)
returns date language plpgsql immutable security definer set search_path='' as $$ begin
  if p_value is null or p_value !~ '^\d{4}-\d{2}-\d{2}$' then return null;end if;
  return p_value::date;
exception when datetime_field_overflow or invalid_datetime_format then return null;
end $$;

create or replace function public.lessogro_account_bootstrap(p_legacy jsonb default null,p_timezone text default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid();s lessogro_private.account_state%rowtype;name text;tz text;
  today date;d jsonb;p jsonb;clean_p jsonb:='{}';item jsonb;v jsonb;l lessogro_private.account_lessons%rowtype;
  lesson_key text;course_key text;client text;when_at timestamptz;millis bigint;balance bigint:=50;
  ink_level integer:=5;ink_next timestamptz;earned integer:=0;login_day date;reward_day date;
  streak_day date;streak_count integer:=0;questions_seen integer:=0;quick_correct bigint:=0;quick_wrong bigint:=0;
  a jsonb;arr jsonb;rec jsonb;legacy_ink jsonb;legacy_stamp bigint;next_stamp bigint;
  progress_baseline_before timestamptz;quiz_baseline_before timestamptz;
begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501';end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  select * into s from lessogro_private.account_state where owner_id=uid for update;
  if found then
    -- İkinci cihaz / yinelenen bootstrap, eski bir önbellekle kurulmuş hesabı ezemez.
    perform lessogro_private.account_refresh(uid);perform lessogro_private.account_backfill(uid);
    return lessogro_private.account_snapshot(uid);
  end if;
  tz:=coalesce(nullif(p_timezone,''),'Europe/Istanbul');
  if length(tz)>100 or not exists(select 1 from pg_timezone_names zone_row where zone_row.name=tz) then raise exception 'INVALID_TIMEZONE';end if;
  today:=(now() at time zone tz)::date;
  if p_legacy is not null and p_legacy<>'null'::jsonb then
    if jsonb_typeof(p_legacy)<>'object' or octet_length(p_legacy::text)>1048576 then raise exception 'INVALID_LEGACY_DATA';end if;
    select lb.username into name from public.leaderboard lb where user_id=uid order by week desc,updated_at desc limit 1;
    if p_legacy->>'ownerId' is distinct from uid::text or name is null
      or lower(trim(p_legacy->>'username')) is distinct from name then raise exception 'LEGACY_ACCOUNT_MISMATCH';end if;
    if p_legacy ? 'walletBalance' and jsonb_typeof(p_legacy->'walletBalance') is distinct from 'null' then
      balance:=lessogro_private.account_int(p_legacy->'walletBalance',0,9007199254740991);
      if balance is null then raise exception 'INVALID_LEGACY_WALLET';end if;
    end if;
    d:=case when jsonb_typeof(p_legacy->'daily')='object' then p_legacy->'daily' else '{}' end;
    reward_day:=lessogro_private.account_date(d->>'rewardDay');
    earned:=case when reward_day=today then lessogro_private.account_int(d->'dailyTestCoinsEarned',0,10,10)::integer
      when reward_day>today then 10 else 0 end;
    login_day:=lessogro_private.account_date(d->>'lastLoginDate');
    if login_day>today then login_day:=today;end if;
    legacy_ink:=coalesce(p_legacy->'ink',d->'ink');
    if legacy_ink is not null and legacy_ink<>'null' then
      ink_level:=lessogro_private.account_int(legacy_ink->'level',0,5)::integer;
      legacy_stamp:=lessogro_private.account_int(legacy_ink->'lastObservedAt',1,9007199254740991);
      next_stamp:=lessogro_private.account_int(legacy_ink->'nextAt',0,9007199254740991);
      if legacy_ink->>'version' is distinct from '1' or ink_level is null or legacy_stamp is null or next_stamp is null
        or legacy_stamp>round(extract(epoch from now())*1000)::bigint+300000
        or (ink_level=5 and next_stamp<>0)
        or (ink_level<5 and (next_stamp<=legacy_stamp or next_stamp-legacy_stamp>1800000)) then
        ink_level:=0;ink_next:=now()+interval '30 minutes';
      else ink_next:=case when ink_level=5 then null else to_timestamp(next_stamp/1000.0) end;end if;
    end if;
    v:=p_legacy->'streak';streak_day:=lessogro_private.account_date(v->>'lastDate');
    streak_count:=lessogro_private.account_int(v->'count',0,100000,0)::integer;
    if streak_day is null or streak_day>today then streak_day:=null;streak_count:=0;end if;
    quick_correct:=lessogro_private.account_int(p_legacy->'quiz'->'correct',0,9007199254740991,0);
    quick_wrong:=lessogro_private.account_int(p_legacy->'quiz'->'wrong',0,9007199254740991,0);
    if lessogro_private.account_int(p_legacy->'quiz'->'correct',0,9007199254740991) is not null then quiz_baseline_before:=now();end if;
    p:=case when jsonb_typeof(p_legacy->'progress')='object' then p_legacy->'progress' else '{}' end;
    if lessogro_private.account_int(p->'played',0,10000000) is not null then progress_baseline_before:=now();end if;
    clean_p:=jsonb_build_object('best',lessogro_private.account_int(p->'best',0,5,0),
      'bestPts',lessogro_private.account_int(p->'bestPts',0,100,0),'played',lessogro_private.account_int(p->'played',0,10000000,0),
      'lessons','{}'::jsonb,'courses','{}'::jsonb,'roundReceipts','[]'::jsonb);
    if jsonb_typeof(p->'courses')='object' then
      for course_key,item in select key,value from jsonb_each(p->'courses') loop
        if exists(select 1 from lessogro_private.account_lessons where course=course_key) and jsonb_typeof(item)='object' then
          clean_p:=jsonb_set(clean_p,'{courses}',(clean_p->'courses')||jsonb_build_object(course_key,
            jsonb_build_object('played',lessogro_private.account_int(item->'played',0,10000000,0),
              'bestPts',lessogro_private.account_int(item->'bestPts',0,100,0),'answered',lessogro_private.account_int(item->'answered',0,50000000,0),
              'first',lessogro_private.account_int(item->'first',0,50000000,0),'retry',lessogro_private.account_int(item->'retry',0,50000000,0))));
        end if;
      end loop;
    end if;
    if jsonb_typeof(p->'lessons')='object' then
      for lesson_key,item in select key,value from jsonb_each(p->'lessons') loop
        select * into l from lessogro_private.account_lessons where lesson_id=lesson_key;
        if found and jsonb_typeof(item)='object' and item->>'completed'='true' and item->>'total'='5' and item->>'done'='5'
          and lessogro_private.account_int(item->'first',0,5) is not null and lessogro_private.account_int(item->'pts',0,100) is not null then
          arr:='[]';
          if jsonb_typeof(item->'receipts')='array' then
            for v in select value from jsonb_array_elements(item->'receipts') limit 256 loop
              client:=v#>>'{}';if jsonb_typeof(v)='string' and length(client) between 6 and 128 then
                insert into lessogro_private.account_applied_tests values(uid,client) on conflict do nothing;
                if not arr @> jsonb_build_array(client) then arr:=arr||jsonb_build_array(client);end if;
              end if;
            end loop;
          end if;
          client:=item->>'clientId';if length(client) between 6 and 128 then
            insert into lessogro_private.account_applied_tests values(uid,client) on conflict do nothing;
            if not arr @> jsonb_build_array(client) then arr:=arr||jsonb_build_array(client);end if;
          else client:=null;end if;
          rec:=jsonb_build_object('completed',true,'total',5,'done',5,'course',l.course,'unitId',l.unit_id,
            'first',lessogro_private.account_int(item->'first',0,5),'bestFirst',greatest(lessogro_private.account_int(item->'bestFirst',0,5,0),lessogro_private.account_int(item->'first',0,5)),
            'pts',lessogro_private.account_int(item->'pts',0,100),'bestPts',greatest(lessogro_private.account_int(item->'bestPts',0,100,0),lessogro_private.account_int(item->'pts',0,100)),
            'rounds',lessogro_private.account_int(item->'rounds',0,10000000,1),'clientId',client,'receipts',arr);
          -- Yalnız geçerli, geçmiş ISO zamanlarını kabul et; bozuk metin DB cast hatası yaratmaz.
          begin
            when_at:=(item->>'completedAt')::timestamptz;
            if when_at<=now()+interval '5 minutes' then rec:=rec||jsonb_build_object('completedAt',when_at);end if;
          exception when others then null;end;
          begin
            when_at:=(item->>'lastCompletedAt')::timestamptz;
            if when_at<=now()+interval '5 minutes' then rec:=rec||jsonb_build_object('lastCompletedAt',when_at);end if;
          exception when others then null;end;
          clean_p:=jsonb_set(clean_p,'{lessons}',(clean_p->'lessons')||jsonb_build_object(l.lesson_id,rec));
        end if;
      end loop;
    end if;
    if jsonb_typeof(p->'roundReceipts')='array' then
      arr:='[]';for v in select value from jsonb_array_elements(p->'roundReceipts') limit 256 loop
        client:=v#>>'{}';if jsonb_typeof(v)='string' and length(client) between 6 and 128 then
          insert into lessogro_private.account_applied_tests values(uid,client) on conflict do nothing;
          if not arr @> jsonb_build_array(client) then arr:=arr||jsonb_build_array(client);end if;
        end if;
      end loop;clean_p:=clean_p||jsonb_build_object('roundReceipts',arr);
    end if;
  end if;
  insert into lessogro_private.account_state(owner_id,wallet_balance,ink_level,ink_next_at,timezone,reward_day,
    daily_test_coins,last_login_day,progress,quiz_correct,quiz_wrong,streak_baseline_day,streak_baseline_count,
    imported_at,legacy_progress_before,legacy_quiz_before)
  values(uid,balance,ink_level,ink_next,tz,today,earned,login_day,clean_p,quick_correct,quick_wrong,streak_day,streak_count,
    case when p_legacy is not null and p_legacy<>'null'::jsonb then now() else null end,progress_baseline_before,quiz_baseline_before);

  if p_legacy is not null and p_legacy<>'null'::jsonb then
    -- Eski çevrimdışı skor kuyruğunun yerel toplamda zaten sayılmış kimlikleri.
    -- Liste yalnız tekilleştirme tabanıdır; skor veya geçmiş kaydı oluşturmaz.
    if p_legacy ? 'pendingScores' then
      if jsonb_typeof(p_legacy->'pendingScores') is distinct from 'array' then raise exception 'INVALID_LEGACY_IDS';end if;
      if jsonb_array_length(p_legacy->'pendingScores')>2048 then raise exception 'INVALID_LEGACY_IDS';end if;
      for item in select value from jsonb_array_elements(p_legacy->'pendingScores') loop
        client:=item->>'clientId';
        if jsonb_typeof(item) is distinct from 'object'
          or jsonb_typeof(item->'clientId') is distinct from 'string' or length(client) not between 6 and 128
          or jsonb_typeof(item->'testId') is distinct from 'string' or length(item->>'testId') not between 1 and 512 then
          raise exception 'INVALID_LEGACY_IDS';
        end if;
        if progress_baseline_before is not null
          and exists(select 1 from lessogro_private.account_lessons where test_id=item->>'testId') then
          insert into lessogro_private.account_applied_tests(owner_id,client_id) values(uid,client) on conflict do nothing;
        elsif quiz_baseline_before is not null and item->>'testId' like 'quick:%'
          and exists(select 1 from lessogro_private.account_questions where question_key=substring(item->>'testId' from 7)) then
          insert into lessogro_private.account_applied_quick(owner_id,client_id) values(uid,client) on conflict do nothing;
        end if;
      end loop;
    end if;
    if jsonb_typeof(d->'rewardedTestRounds')='array' then
      for v in select value from jsonb_array_elements(d->'rewardedTestRounds') limit 64 loop
        client:=v#>>'{}';if jsonb_typeof(v)='string' and length(client) between 6 and 128 then
          insert into lessogro_private.account_test_rewards values(uid,client,0,coalesce(reward_day,today),'legacy') on conflict do nothing;
        end if;
      end loop;
    end if;
    if jsonb_typeof(legacy_ink->'consumed')='array' then
      for v in select value from jsonb_array_elements(legacy_ink->'consumed') limit 512 loop
        client:=v#>>'{}';a:=null;
        begin a:=client::jsonb;exception when others then null;end;
        if jsonb_typeof(v)='string' and length(client)<=1100 and jsonb_typeof(a)='array' and jsonb_array_length(a)=2
          and length(a->>0) between 1 and 256 and length(a->>1) between 1 and 256 then
          insert into lessogro_private.account_operations(owner_id,operation_id,kind,natural_key,payload,outcome)
          values(uid,'legacy-ink:'||md5(client),'ink_consume',a::text,null,
            jsonb_build_object('ok',true,'delta',0,'result',jsonb_build_object('kind','ink','reason','duplicate','consumed',false))) on conflict do nothing;
        end if;
      end loop;
    end if;
    if jsonb_typeof(legacy_ink->'purchases')='array' then
      for v in select value from jsonb_array_elements(legacy_ink->'purchases') limit 512 loop
        client:=v#>>'{}';if jsonb_typeof(v)='string' and length(client) between 1 and 256 then
          insert into lessogro_private.account_operations(owner_id,operation_id,kind,natural_key,payload,outcome)
          values(uid,'legacy-purchase:'||md5(client),'ink_purchase',client,null,
            jsonb_build_object('ok',true,'delta',0,'result',jsonb_build_object('kind','ink','reason','duplicate','purchased',false))) on conflict do nothing;
        end if;
      end loop;
    end if;
    -- Sadece yerelde gerçekten mevcut son deneme ayrıntısı aktarılır. Eski toplam puan yazılmaz.
    if jsonb_typeof(p_legacy->'history')='array' then
      for item in select value from jsonb_array_elements(p_legacy->'history') limit 2048 loop
        select * into l from lessogro_private.account_lessons where test_id=item->>'testId';
        client:=item->>'clientId';millis:=lessogro_private.account_int(item->'at',1,round(extract(epoch from now())*1000)::bigint+300000);
        if found and length(client) between 6 and 128 and millis is not null and item->>'total'='5'
          and lessogro_private.account_int(item->'points',0,100) is not null and lessogro_private.account_int(item->'first',0,5) is not null then
          insert into lessogro_private.account_history(owner_id,client_id,kind,test_id,lesson_id,attempt_points,first_correct,total,at,details,source)
          values(uid,client,'lesson',l.test_id,l.lesson_id,(item->>'points')::integer,(item->>'first')::integer,5,to_timestamp(millis/1000.0),
            jsonb_build_object('legacy',true,'course',l.course,'unitId',l.unit_id),'legacy') on conflict(owner_id,client_id) do nothing;
          insert into lessogro_private.account_test_rewards values(uid,client,0,today,'legacy') on conflict do nothing;
        end if;
      end loop;
    end if;
    v:=p_legacy->'streak';
    if lessogro_private.account_date(v->>'day')=today and jsonb_typeof(v->'viewed')='array' then
      for a in select value from jsonb_array_elements(v->'viewed') limit 2000 loop
        select to_jsonb(q) into item from lessogro_private.account_questions q where question_key=a#>>'{}' or note_id::text=a#>>'{}' limit 1;
        if found then insert into lessogro_private.account_views values(uid,today,item->>'question_key',now()) on conflict do nothing;end if;
      end loop;
      select count(*) into questions_seen from lessogro_private.account_views where owner_id=uid and day=today;
      if questions_seen>=5 then insert into lessogro_private.account_activity_days values(uid,today,true) on conflict(owner_id,day) do update set qualified=true;end if;
    end if;
  end if;
  perform lessogro_private.account_refresh(uid);perform lessogro_private.account_backfill(uid);
  perform lessogro_private.account_touch(uid);
  return lessogro_private.account_snapshot(uid);
end $$;

create or replace function public.lessogro_account_sync()
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid();begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501';end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  if not exists(select 1 from lessogro_private.account_state where owner_id=uid) then raise exception 'ACCOUNT_REQUIRED';end if;
  perform lessogro_private.account_refresh(uid);perform lessogro_private.account_backfill(uid);
  return lessogro_private.account_snapshot(uid);
end $$;
create or replace function public.lessogro_account_history(p_before bigint default null,p_limit integer default 100)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare uid uuid:=auth.uid();begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501';end if;
  if not exists(select 1 from lessogro_private.account_state where owner_id=uid) then raise exception 'ACCOUNT_REQUIRED';end if;
  return lessogro_private.account_history_page(uid,p_before,p_limit);
end $$;


-- İstemci yalnız izinli olayları gönderir. delta, bakiye, seri veya progress overwrite kabul edilmez.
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

-- Private helper EXECUTE, tablo/kolon/sequence yazımı açık kalmaz.
do $$ declare f record;begin
  for f in select p.oid::regprocedure signature from pg_proc p join pg_namespace n on n.oid=p.pronamespace
    where n.nspname='lessogro_private' and p.proname like 'account_%' loop
    execute format('alter function %s owner to postgres',f.signature);
    execute format('revoke all on function %s from public,anon,authenticated',f.signature);
  end loop;
end $$;
alter function public.lessogro_account_bootstrap(jsonb,text) owner to postgres;
alter function public.lessogro_account_sync() owner to postgres;
alter function public.lessogro_account_history(bigint,integer) owner to postgres;
alter function public.lessogro_account_operation(text,text,jsonb) owner to postgres;
revoke all on function public.lessogro_account_bootstrap(jsonb,text),public.lessogro_account_sync(),
  public.lessogro_account_history(bigint,integer),public.lessogro_account_operation(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.lessogro_account_bootstrap(jsonb,text),public.lessogro_account_sync(),
  public.lessogro_account_history(bigint,integer),public.lessogro_account_operation(text,text,jsonb) to authenticated;
do $$ begin
  if exists(select 1 from pg_publication where pubname='supabase_realtime') and not exists(
    select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='lessogro_account_versions') then
    alter publication supabase_realtime add table public.lessogro_account_versions;
  end if;
end $$;
notify pgrst,'reload schema';
commit;
```
