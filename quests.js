/* V82: XP is independent of scores and Sikke. Cloud rewards have no client delta API. */
(() => {
    'use strict';
    const CACHE='DersKaydir_Quests_v82::', LEDGER='DersKaydir_LearningLedger_v1::';
    const read=(key,fallback=null)=>{try{return JSON.parse(StudyStorage.getItem(key)||'null')??fallback;}catch{return fallback;}};
    const owner=()=>StudyAccount.owner() || window.backendLeague?.getUsername?.() || '_guest';
    const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const number=n=>new Intl.NumberFormat('tr-TR').format(n);
    const levels=xp=>{
        xp=Number.isSafeInteger(xp)&&xp>=0?xp:0;
        // Cumulative threshold for level n = 25*(n-1)*(n+2)/2.
        let level=Math.max(1,Math.floor((Math.sqrt(9+8*xp/25)-1)/2));
        const threshold=n=>25*(n-1)*(n+2)/2;
        while(threshold(level+1)<=xp)level++;
        while(threshold(level)>xp)level--;
        const need=50+25*(level-1),current=xp-threshold(level);
        return {level,total:xp,current,need,remaining:need-current};
    };
    let state=null,status='loading',period='daily',job=null,epoch=0,activeOwner='',refreshTimer=0,lastRead=0,knownCompleted=new Set();
    const localXP=()=>{
        const tests=new Set(),passed=new Set();
        for(const r of Object.values(read(LEDGER+owner(),{}))) {
            if(r?.total!==5 || r.done!==5 || !r.clientId || !StudyLessons.getLesson(r.lessonId))continue;
            tests.add(r.lessonId);if(Number.isInteger(r.correct)&&r.correct>=3&&r.correct<=5)passed.add(r.lessonId);
        }
        return tests.size*3+passed.size*2;
    };
    function reset() {
        ++epoch;activeOwner=owner();job=null;lastRead=0;
        const cached=read(CACHE+activeOwner);
        state=StudyAccount.isCloud()&&valid(cached,activeOwner)?cached:null;
        status=StudyAccount.isCloud()?(state?'cached':'loading'):'local';render();
    }
    function valid(s,id) {
        return s?.version===82 && s.ownerId===id && Number.isSafeInteger(s.totalXP)&&s.totalXP>=0
            && Array.isArray(s.periods) && s.periods.every(p=>['daily','weekly'].includes(p.kind)&&typeof p.id==='string'
                &&Array.isArray(p.tasks)&&p.tasks.length<=3&&p.tasks.every(t=>typeof t.id==='string'&&typeof t.title==='string'
                    &&Number.isInteger(t.progress)&&t.progress>=0&&Number.isInteger(t.goal)&&t.goal>0
                    &&Number.isInteger(t.xp)&&Number.isInteger(t.coins)));
    }
    async function sync(post=null) {
        if(owner()!==activeOwner)reset();
        if(document.documentElement.dataset.boot==='loading'||document.documentElement.dataset.accountPending==='true')return false;
        if(!StudyAccount.isCloud()){
            const id=owner(),token=epoch;
            try {
                const local=await StudyQuestLocal.sync(id,post?{kind:post.kind||'post',key:post.key}:null);
                if(token!==epoch||owner()!==id||StudyAccount.isCloud()||!local)return false;
                state=local;status='ready';lastRead=Date.now();
                if(window.StudyQuestWallet){const result=await StudyQuestWallet();if(!result?.ok)status='localerror';}
                if(token!==epoch||owner()!==id||StudyAccount.isCloud())return false;
                render();return true;
            }catch {if(token===epoch&&owner()===id){status='localerror';render();}return false;}
        }
        if(!StudyAccount.isReady()){status=state?'cached':'loading';render();return false;}
        if(job && !post)return job;
        const id=owner(),token=epoch;
        const run=async()=>{
            try {
                const client=await SupabaseLeague.getClient();
                if(token!==epoch||owner()!==id)return false;
                const {data,error}=await client.rpc('lessogro_quests_v82',{p_post_key:post?.key||null,p_post_at:post?.at||null});
                if(error)throw error;
                if(token!==epoch||owner()!==id)return false;
                if(!valid(data,id))throw Error('QUEST_SCHEMA');
                if(state?.totalXP>data.totalXP)return true;
                if(state?.serverTime>data.serverTime&&state.totalXP===data.totalXP)return true;
                const walletChanged=state?.walletRevision!==data.walletRevision;
                state=data;status='ready';lastRead=Date.now();
                StudyStorage.setItem(CACHE+id,JSON.stringify(data));render();
                // Fetch the canonical account snapshot; never set the wallet from a quest UI value.
                if(walletChanged)StudyAccount.sync().catch(()=>{});
                return true;
            } catch(error) {
                if(token!==epoch||owner()!==id)return false;
                status=['PGRST202','42883'].includes(error?.code)?'setup':state?'cached':'offline';render();
                return false;
            }
        };
        const current=run();if(!post){job=current;current.finally(()=>{if(job===current)job=null;});}return current;
    }
    function schedule() {clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>sync(),700);}
    // Reuse the feed's existing visible-card decision, with a durable UID queue.
    let draining=false;
    function queuePost(key) {
        if(document.documentElement.dataset.boot==='loading')return;
        if(!StudyAccount.isCloud()){if(typeof key==='string'&&key)sync({kind:'post',key});return;}
        if(!StudyAccount.isCloud()||typeof key!=='string'||!key||key.length>200)return;
        const id=owner(),queueKey=CACHE+'posts::'+id;
        const pending=read(queueKey,[]).filter(v=>typeof v?.key==='string');
        const day=StudyAccount.day(),seenKey=CACHE+'seen::'+id;
        const seen=read(seenKey,{});
        if(seen.day===day&&seen.keys?.includes(key))return;
        if(!pending.some(v=>v.key===key&&v.day===day))pending.push({key,day,at:Math.floor(StudyAccount.now())});
        if(!StudyStorage.setItem(queueKey,JSON.stringify(pending.slice(-128))))return;
        drainPosts();
    }
    async function drainPosts() {
        if(draining||!StudyAccount.isCloud()||!StudyAccount.isReady())return;
        draining=true;const id=owner(),token=epoch,queueKey=CACHE+'posts::'+id;
        try {
            for(const post of read(queueKey,[])) {
                if(owner()!==id||token!==epoch||!StudyAccount.isReady())break;
                if(!post||typeof post.key!=='string'||!Number.isFinite(post.at))continue;
                if(post.at<StudyAccount.now()-7*86400000){StudyStorage.setItem(queueKey,JSON.stringify(read(queueKey,[]).filter(v=>v.at!==post.at||v.key!==post.key)));continue;}
                const accepted=await sync(post);
                if(owner()!==id||token!==epoch||!accepted)break;
                // Read again so a view added while awaiting isn't overwritten.
                StudyStorage.setItem(queueKey,JSON.stringify(read(queueKey,[]).filter(v=>v.key!==post.key||v.day!==post.day)));
                const seenKey=CACHE+'seen::'+id,old=read(seenKey,{}),day=StudyAccount.day();
                if(post.day===day)StudyStorage.setItem(seenKey,JSON.stringify({day,keys:[...new Set([...(old.day===day?old.keys||[]:[]),post.key])]}));
            }
        } finally {draining=false;if(owner()!==id)setTimeout(drainPosts,0);}
    }
    function taskAction(task) {
        const enabled=status==='ready'&&!state?.periods.some(p=>p.kind===period&&Date.parse(p.endAt)<=StudyAccount.now());
        if(task.completed)return '<span class="quest-done">'+StudyUI.icon('check',14)+' Tamamlandı</span>';
        const label=task.progress>0?'Devam':'Başla';
        return '<button type="button" data-quest-start="'+esc(task.id)+'" '+(!enabled?'disabled':'')+'>'+label+'</button>';
    }
    function taskHTML(t) {
        const reward=t.xp?'+'+t.xp+' XP':'+'+t.coins+' Sikke';
        const statusIcon=t.completed?StudyUI.icon('check',15):'';
        const rewardIcon=t.coins?'<img class="quest-coin" src="lydia-coin.svg" alt="" aria-hidden="true" width="22" height="19">':StudyUI.icon('bolt',15);
        const justDone = t.completed && !knownCompleted.has(t.id);
        return '<article class="quest-card '+(t.completed?'is-complete':'')+(justDone?' is-just-completed':'')+'"><span class="quest-state-mark" aria-hidden="true">'+statusIcon+'</span><span class="quest-symbol" aria-hidden="true">'+StudyUI.icon(t.coins?'post':t.course?'book':'target',22)+'</span><div class="quest-copy">'+
            (t.course?'<small>Günün dersi · '+esc(t.course)+'</small>':'')+'<h3>'+esc(t.title)+'</h3><div class="quest-progress"><progress value="'+Math.min(t.progress,t.goal)+'" max="'+t.goal+'" aria-label="'+esc(t.title)+'"></progress><span>'+Math.min(t.progress,t.goal)+' / '+t.goal+'</span></div></div>'+
            '<div class="quest-reward"><strong class="'+(t.coins?'is-coins':'')+'">'+rewardIcon+reward+'</strong>'+taskAction(t)+'</div></article>';
    }
    function xpHTML(x,local=false) {
        return '<div class="xp-head"><span class="xp-level" aria-hidden="true">'+x.level+'</span><h3>Seviye '+x.level+'</h3><strong>'+number(x.total)+' XP</strong></div>'+
            '<progress value="'+x.current+'" max="'+x.need+'" aria-label="Seviye ilerlemesi"></progress><div class="xp-foot"><span>'+x.current+' / '+x.need+' XP</span><span>Seviye '+(x.level+1)+' için '+x.remaining+' XP</span></div>'+
            (local?'<small class="xp-source">Bu cihazdaki kayıtlar</small>':'');
    }
    const info='<details class="xp-info"><summary aria-label="XP nasıl kazanılır?" title="XP nasıl kazanılır?">'+StudyUI.icon('info',16)+'<span class="study-sr-only">XP nasıl kazanılır?</span></summary><p>Bir testi ilk kez tamamen bitir: +3 XP. Aynı testi ilk kez en az 3/5 doğruyla geç: +2 XP. Tekrarlar XP eklemez. Görev XP’si ve Sikke ödülleri ayrı gösterilir. XP, test ve lig puanını değiştirmez.</p><p>Sonraki seviye için 50 + 25 × (mevcut seviye − 1) XP gerekir.</p><p>Kesinleşen haftalık lig: 1. +50, 2. +30, 3. +20, 4–10. +10 XP; derece ödülü almayan ve 3 farklı test bitirenlere +5 XP. Takvim ayı ligi: +100 / +70 / +50 / +25 XP; derece ödülü almayan ve 10 farklı test bitirenlere +10 XP. Ödüller sunucu kesinleştirmesinden sonra eşitlemede bir kez işlenir.</p></details>';
    function render() {
        const page=document.getElementById('quests-page'),profile=document.getElementById('profile-page');if(!page||!profile)return;
        let xpBox=document.getElementById('profile-xp');
        if(!xpBox){xpBox=document.createElement('section');xpBox.id='profile-xp';xpBox.className='profile-xp';xpBox.setAttribute('aria-label','XP ve seviye');const anchor=profile.querySelector('.learning-profile')||profile.querySelector('.profile-tabs');anchor?.before(xpBox);}
        const local=!StudyAccount.isCloud(),known=local||!!state;
        const x=levels(local?(state?.local?state.totalXP:localXP()):state?.totalXP);
        const notice=status==='setup'?'Görev ve XP sunucu kurulumu bekleniyor. Ödül verilmedi.':status==='localerror'?'Yerel görev/cüzdan kaydı tamamlanamadı. Bekleyen ödüller için yeniden eşitle.':status==='cached'?'Çevrimdışı · son eşitlenen kayıtlar. Yeni ödüller bağlantı gelince doğrulanır.':status==='offline'?'Görevler yüklenemedi. Bağlantını kontrol edip yeniden dene.':status==='loading'?'Hesap kayıtları yükleniyor…':local?'Misafir ilerlemesi yalnız bu cihazda saklanır. Lig XP’si sunucuda doğrulanan hesap sonuçlarını gerektirir.':'';
        const infoOpen=xpBox.querySelector('details')?.open;
        xpBox.innerHTML=(known?xpHTML(x,local):'<h3>XP ve seviye</h3><p>'+esc(notice)+'</p>')+info;
        if(known&&!local&&status!=='ready')xpBox.insertAdjacentHTML('beforeend','<p class="xp-source">'+esc(notice)+'</p>');
        xpBox.querySelector('details').open=!!infoOpen;
        const p=state?.periods.find(v=>v.kind===period),tasks=p?.tasks||[],count=tasks.filter(t=>t.completed).length;
        const expired=p&&Date.parse(p.endAt)<=StudyAccount.now();
        const badge=known?'Seviye '+x.level+' · '+number(x.total)+' XP':'XP kaydı bekleniyor';
        const weekly=state?.periods.find(v=>v.kind==='weekly'),weeklyTasks=weekly?.tasks||[];
        const weeklyCount=weeklyTasks.filter(t=>t.completed).length,weeklyXP=weeklyTasks.reduce((sum,t)=>sum+(Number(t.xp)||0),0);
        page.innerHTML='<header class="quests-header study-masthead">'+StudyUI.brand()+StudyUI.resources('quests')+'</header>'+
            '<div class="quests-title"><h1>Görevler</h1><span class="quests-xp">'+badge+'</span></div><div class="quests-period" role="group" aria-label="Görev dönemi">'+['daily','weekly'].map(k=>'<button type="button" data-quest-period="'+k+'" aria-pressed="'+(period===k)+'">'+(k==='daily'?'Günlük':'Haftalık')+'</button>').join('')+'</div>'+
            (notice?'<p class="quests-status" role="status">'+esc(notice)+'</p>':'')+
            (expired?'<p role="status">Dönem bitti. Yeni görevler için eşitle.</p>':'')+
            '<section class="quests-list" aria-label="'+(period==='daily'?'Günlük görevler':'Haftalık görevler')+'"><div class="quests-overview"><div><h2>'+ (period==='daily'?'Günlük görevler':'Haftalık görevler')+'</h2><strong>'+count+' / '+tasks.length+' <small>tamamlandı</small></strong></div>'+StudyUI.art('quest-calendar')+
            (period==='daily'&&tasks.length===3?'<div class="quest-bonus"><span>Günlük tamamlama bonusu</span><strong>'+StudyUI.icon('star',19)+' +'+StudyQuestRulesV82.dailyBonusXP+' XP</strong><small>'+(p.bonusAwarded?'Bonus verildi':'3 günlük görevi tamamla')+'</small></div>':'')+'</div>'+
            tasks.map(taskHTML).join('')+(tasks.length===0?'<p class="quests-empty">'+(local?'Görevler hesap kayıtlarınla birlikte açılır.':status==='ready'?'Erişilebilir test bulunamadı. Görevler için Öğren ekranındaki derslerini kontrol et.':'Henüz doğrulanmış görev kaydı yok.')+'</p>':'')+'</section>'+
            (period==='daily'?'<button type="button" class="quests-weekly-summary" data-quest-period="weekly"><span class="weekly-symbol">'+StudyUI.icon('calendar',27)+'</span><span><strong>Haftalık görevler</strong><small>'+(weekly?weeklyCount+' / '+weeklyTasks.length+' tamamlandı':'Haftalık görevleri gör')+'</small></span><span class="weekly-reward">'+(weeklyXP?'Toplam '+weeklyXP+' XP':'')+StudyUI.icon('chevron',18)+'</span></button>':'')+
            (p?'<p class="quest-calendar">'+esc(p.label)+' · '+esc(p.timezone)+(expired?' · Süresi doldu':'')+'</p>':'')+
            '<button type="button" class="quests-sync">'+StudyUI.icon('refresh',16)+' Yeniden eşitle</button>';
        StudyUI.paint(page);StudyUI.sync();
        let celebrated=false;
        for(const pr of (state?.periods||[]))for(const t of (pr.tasks||[])){if(t.completed){if(!knownCompleted.has(t.id)&&knownCompleted.size>0)celebrated=true;knownCompleted.add(t.id);}}
        if(celebrated){window.StudySound?.play?.('questClaim');window.StudyHaptics?.notify?.('success');}
        page.querySelectorAll('[data-quest-period]').forEach(b=>b.onclick=()=>{window.StudySound?.play?.('tap');window.StudyHaptics?.selection?.();period=b.dataset.questPeriod;render();page.querySelector('[data-quest-period="'+period+'"]').focus();});
        page.querySelector('.quests-sync').onclick=()=>sync();
        page.querySelectorAll('[data-quest-start]').forEach(b=>b.onclick=()=>{
            const t=tasks.find(t=>t.id===b.dataset.questStart);if(!t||status!=='ready'||expired)return;
            if(['posts','postCourses','quick','quickCourses'].includes(t.metric)) {
                StudyScope.clear();switchTab('reels');return;
            }
            const lesson=(t.lessonIds||[]).map(id=>StudyLessons.getLesson(id)).find(Boolean);
            if(lesson){const level=StudyScope.factLevel(lesson.facts[0])||'';StudyScope.set({course:lesson.course,level:StudyScope.matchesLesson(lesson,{course:lesson.course,level})?level:''});switchTab('cloze');window.StudyQuestLesson?.(lesson.id);}
        });
    }
    window.StudyQuests=Object.freeze({level:levels,sync,postSeen:queuePost,refresh:schedule,
        quickAnswered:(key,correct)=>{if(correct&&!StudyAccount.isCloud())sync({kind:'quick',key});}});
    for(const event of ['lessogro:boot-finished','lessogro:account-ready','lessogro:account-data','lessogro:account-status','lessogro:account-operation','lessogro:score-saved'])window.addEventListener(event,()=>{
        if(owner()!==activeOwner)reset();schedule();drainPosts();
    });
    window.addEventListener('lessogro:page-changed',e=>{if(owner()!==activeOwner)reset();if(['profile','quests'].includes(e.detail?.page)){render();sync();}});
    window.addEventListener('lessogro:profile-updated',()=>{if(owner()!==activeOwner)reset();render();});
    window.addEventListener('online',()=>{sync();drainPosts();});
    window.addEventListener('storage',e=>{if(e.key===null||e.key?.startsWith(CACHE)||e.key==='DersKaydir_QuestLocal_v82::'+owner()||e.key===LEDGER+owner()){reset();schedule();}});
    window.addEventListener('lessogro:account-deleted',()=>{StudyStorage.removeItem(CACHE+activeOwner);StudyStorage.removeItem(CACHE+'posts::'+activeOwner);reset();});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden){sync();drainPosts();}});
    // Rollover uses the server-provided end, with no client reward or balance mutation.
    setInterval(()=>{if(!document.hidden&&document.getElementById('quests-page')?.classList.contains('active')&&(Date.now()-lastRead>60000))sync();},30000);
    reset();schedule();
})();
