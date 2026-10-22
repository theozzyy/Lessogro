/* Read model for existing lesson records. Badges have no economic reward or authority. */
(() => {
    'use strict';
    const LEDGER='DersKaydir_LearningLedger_v1::', BADGES='DersKaydir_Badges_v1::', HISTORY='DersKaydir_LearningHistory_v1::';
    const byId=new Map(StudyLessons.courses.flatMap(c=>StudyLessons.unitsFor(c).flatMap(u=>u.lessons)).map(l=>[l.id,l]));
    const read=(key,fallback)=>{try{return JSON.parse(StudyStorage.getItem(key)||'null')||fallback;}catch{return fallback;}};
    const owner=()=>StudyAccount.owner() || window.backendLeague?.getUsername?.() || (typeof currentUser==='string'&&currentUser) || '_guest';
    const write=(key,value)=>{try{return StudyStorage.setItem(key,JSON.stringify(value))===true;}catch{return false;}};
    const now=()=>StudyAccount.now();
    const validDate=value=>Number.isFinite(Date.parse(value)) ? value : null;
    const dayOffset=(day,offset)=>{const date=new Date(day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+offset);return date.toISOString().slice(0,10);};
    let root=null, detail=null, returnFocus=null, scopeMode='all', activeOwner='', history=new Map(), historyComplete=false, loading=false, historyError='', epoch=0, loadedRevision=-1;
    function source() {
        const id=owner(), cloud=StudyAccount.isCloud(), snapshot=StudyAccount.snapshot();
        const ready=!cloud || snapshot?.ownerId===id;
        return {id,cloud,ready,snapshot,progress:cloud ? snapshot?.ownerId===id ? snapshot.progress || {} : {} : read('Lessogro_ClozeProg_v1::'+id,{}),
            streak:cloud ? snapshot?.ownerId===id ? snapshot.streak || {} : {} : read('Lessogro_Streak_v3::'+id,{})};
    }
    function resetOwner(id) {
        if(activeOwner===id)return;
        activeOwner=id;history=new Map();historyComplete=false;loading=false;historyError='';loadedRevision=-1;++epoch;
        const cached=read(HISTORY+id,{});
        if(cached.ownerId===id && Array.isArray(cached.records)) {
            addHistory(cached.records);historyComplete=cached.complete===true;
            if(historyComplete)loadedRevision=cached.revision;
        }
        if(detail){detail.hidden=true;detail.replaceChildren();}
    }
    const isFive=r=>Number(r?.total)===5 && Number(r?.done ?? r?.total)===5;
    const correct=r=>Number.isFinite(Number(r?.correct)) ? Number(r.correct) : Number(r?.first||0)+Number(r?.retry ?? r?.retryOk ?? 0);
    function success(r,proof=r) {
        const hasScore=(r?.correct!=null && Number.isFinite(Number(r.correct))) || Number.isInteger(r?.first) || Number.isInteger(r?.retry ?? r?.retryOk);
        if(hasScore){const score=correct(r);return Number.isInteger(score)&&score>=3&&score<=5;}
        return proof?.passed===true && proof.progressionPolicyVersion==='v53';
    }
    function passedRecord(r) {
        return r?.completed===true && isFive(r)
            && success(r);
    }
    function addHistory(items) {
        for(const item of Array.isArray(items)?items:[]) {
            if(item?.kind!=='lesson' || !byId.has(item.lessonId) || Number(item.total)!==5)continue;
            const id=item.clientId || item.id;if(!id)continue;
            history.set(String(id),item);
        }
    }
    function model(scope={course:'all',level:''}) {
        const src=source();resetOwner(src.id);addHistory(src.snapshot?.history);
        const records=new Map(), passed=new Set();
        const get=id=>{if(!records.has(id))records.set(id,{receipts:new Set(),minimum:0});return records.get(id);};
        const accepts=id=>byId.has(id)&&StudyScope.matchesLesson(byId.get(id),scope);
        let uncertain=0;
        for(const [id,r] of Object.entries(src.progress.lessons||{})) {
            if(!accepts(id) || r?.course!==byId.get(id).course)continue;
            if(r.completed===true && isFive(r)) {
                const row=get(id);row.minimum=Math.max(1,Number.isSafeInteger(r.rounds)?r.rounds:0);
                for(const receipt of [...(Array.isArray(r.receipts)?r.receipts:[]),r.clientId].filter(v=>typeof v==='string'&&v))row.receipts.add(receipt);
                if(passedRecord(r))passed.add(id);else uncertain++;
            }
        }
        for(const item of history.values()) {
            if(!accepts(item.lessonId))continue;
            get(item.lessonId).receipts.add(String(item.clientId||item.id));
            if(success(item,item.details))passed.add(item.lessonId);
        }
        const ledger=read(LEDGER+src.id,{});
        // Local-only attempts are never treated as cloud acknowledgement.
        if(!src.cloud)for(const item of Object.values(ledger)) {
            if(!accepts(item?.lessonId)||!isFive(item)||!item.clientId)continue;
            get(item.lessonId).receipts.add(item.clientId);if(success(item))passed.add(item.lessonId);
        }
        const failure=src.progress.pendingFailure;
        if(failure?.policyVersion==='v53' && accepts(failure.lessonId) && failure.clientId
            && Array.isArray(failure.questions) && failure.questions.length===5)get(failure.lessonId).receipts.add(failure.clientId);
        const today=StudyAccount.day(),last=src.streak.lastDate;
        const count=Number.isSafeInteger(src.streak.count)&&src.streak.count>0&&/^\d{4}-\d{2}-\d{2}$/.test(last||'')&&last<=today&&validDate(last+'T12:00:00Z') ? src.streak.count : 0;
        const current=count && [today,dayOffset(today,-1)].includes(last) ? count : 0;
        return {...src,solved:[...records.values()].reduce((sum,r)=>sum+Math.max(r.minimum,r.receipts.size),0),passed:passed.size,
            completed:passed.size,passedIds:passed,currentStreak:current,verifiedStreak:count,uncertain};
    }
    const definitions=[
        {id:'first-success',name:'İlk Başarı',icon:'star',goal:1,condition:'Bir 5 soruluk dersi en az 3 doğruyla geç.',unit:'farklı test'},
        {id:'test-master',name:'Test Ustası',icon:'trophy',goal:10,condition:'10 farklı 5 soruluk testi en az 3 doğruyla geç.',unit:'farklı test'},
        {id:'b2-explorer',name:'B2 Kaşifi',icon:'target',goal:5,condition:'İngilizce B2 etiketli 5 farklı 5 soruluk testi en az 3 doğruyla geç.',unit:'B2 testi'},
        {id:'seven-days',name:'7 Gün Serisi',icon:'flame',goal:7,condition:`Mevcut günlük öğrenme hedefini art arda 7 yerel günde tamamla (günde ${STREAK_GOAL} farklı kart).`,unit:'gün'}
    ];
    function badges(all,b2) {
        const stored=read(BADGES+all.id,{}), values=[all.passed,all.passed,b2.passed,all.verifiedStreak];let changed=false;
        const rows=definitions.map((definition,i)=>{
            if(all.ready && values[i]>=definition.goal && !validDate(stored[definition.id]?.earnedAt)) {
                stored[definition.id]={earnedAt:new Date(now()).toISOString(),basis:'Condition verified from existing account/local records; badge first recorded on this device.'};changed=true;
            }
            const earnedAt=validDate(stored[definition.id]?.earnedAt);
            return {...definition,value:Math.min(definition.goal,values[i]),earnedAt,state:earnedAt?'earned':values[i]>0?'progress':'locked'};
        });
        if(changed)write(BADGES+all.id,stored);
        return rows;
    }
    function el(tag,className,text) {const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;}
    const dateLabel=value=>new Intl.DateTimeFormat('tr-TR',{dateStyle:'medium',timeZone:StudyAccount.snapshot()?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone}).format(new Date(value));
    function openBadge(badge,button,focus=true) {
        returnFocus=button;detail.dataset.badgeId=badge.id;detail.replaceChildren();detail.hidden=false;
        const title=el('h4','',badge.name);title.id='learning-badge-detail-title';
        const close=el('button','learning-detail-close','Kapat');close.type='button';close.onclick=closeBadge;
        const earned=badge.state==='earned',state=earned?'✓ Kazanıldı':badge.state==='progress'?'◐ İlerliyor':'○ Kilitli';
        detail.append(title,close,el('p','',state),el('p','',badge.condition),
            el('p','',`İlerleme: ${earned?badge.goal:badge.value}/${badge.goal} ${badge.unit} · Kalan: ${earned?0:Math.max(0,badge.goal-badge.value)}`));
        if(earned)detail.append(el('p','',`Kazanılma kaydı: ${dateLabel(badge.earnedAt)}`),el('small','','Koşul bu cihazda ilk doğrulandığında kaydedilen tarihtir; eski bir kazanılma tarihi tahmin edilmez.'));
        detail.append(el('small','','Bu rozet Sikke, enerji veya lig puanı vermez.'));if(focus)detail.focus({preventScroll:true});
    }
    function closeBadge() {detail.hidden=true;root.querySelectorAll('.learning-badge').forEach(b=>b.setAttribute('aria-expanded','false'));const target=returnFocus?.isConnected?returnFocus:root.querySelector('.learning-badge');target?.focus({preventScroll:true});}
    function mount() {
        if(root)return;
        const tabs=document.querySelector('#profile-page .profile-tabs');if(!tabs)return;
        root=el('div','learning-profile');root.id='profile-learning';
        root.innerHTML=`<section class="learning-progress-card" aria-labelledby="learning-progress-title"><header><h3 id="learning-progress-title">Öğrenme ilerlemesi</h3><button type="button" class="learning-history-link">Test geçmişi · Tümü</button></header><label class="learning-scope-field">İlerleme kapsamı<select aria-label="Profil ilerleme kapsamı"><option value="all">Toplam</option><option value="selected">Seçili filtre</option></select></label><p class="learning-scope-label"></p><dl class="learning-stat-grid"></dl><p class="learning-empty" hidden></p><button type="button" class="learning-start">Seçili dersin testlerine git</button><p class="learning-data-note" role="status" aria-live="polite"></p><button type="button" class="learning-sync">Geçmişi yeniden oku</button></section><section class="learning-badge-section" aria-labelledby="learning-badges-title"><header><h3 id="learning-badges-title">Rozetlerim</h3><span class="learning-earned-count"></span><button type="button" class="learning-badges-all" aria-expanded="false">Tüm rozetler</button></header><div class="learning-badge-list" role="list" aria-label="Rozetler"></div><section class="learning-badge-detail" role="region" aria-labelledby="learning-badge-detail-title" tabindex="-1" hidden></section><p class="learning-badge-storage">Rozet kayıtları bu cihazda, hesabına ayrı saklanır; buluta yeni rozet verisi yazılmaz. Rozetler toplam başarılarını izler.</p></section>`;
        tabs.before(root);detail=root.querySelector('.learning-badge-detail');
        root.querySelector('select').onchange=event=>{scopeMode=event.target.value;render();};
        root.querySelector('.learning-start').onclick=()=>{if(scopeMode==='all')StudyScope.clear();window.switchTab?.('cloze');};
        root.querySelector('.learning-history-link').onclick=()=>document.getElementById('stat-quiz')?.closest('.stat')?.click();
        root.querySelector('.learning-sync').onclick=()=>loadHistory(true);
        root.querySelector('.learning-badges-all').onclick=event=>{const expanded=root.querySelector('.learning-badge-list').classList.toggle('is-all');event.currentTarget.setAttribute('aria-expanded',String(expanded));event.currentTarget.textContent=expanded?'Yatay liste':'Tüm rozetler';};
        detail.addEventListener('keydown',event=>{if(event.key==='Escape'){event.stopPropagation();closeBadge();}});
    }
    function render() {
        mount();if(!root)return;
        const all=model(),selected=StudyScope.get(),data=scopeMode==='selected'?model(selected):all,b2=model({course:'İngilizce',level:'B2'});
        root.querySelector('.learning-scope-label').textContent=scopeMode==='selected'?'Seçili kapsam: '+StudyScope.label(selected):'Toplam · Tüm dersler ve seviyeler';
        root.querySelector('.learning-start').textContent=scopeMode==='all'?'Tüm derslerin testlerine git':'Seçili dersin testlerine git';
        const stats=root.querySelector('dl');stats.replaceChildren();
        for(const [label,value,note] of [['Çözülen test',data.solved,'5 soruluk biten oturumlar; tekrarlar dahil'],['Başarıyla geçilen test',data.passed,'Farklı testler · en az 3/5 doğru'],['Tamamlanan ders',data.completed,'Başarıyla geçilen 5 soruluk dersler'],['Mevcut seri',data.currentStreak,'Genel seri · seviyeye özel değildir']]) {
            const cell=el('div','learning-stat');cell.append(el('dt','',label),el('dd','',data.ready?String(value):'—'),el('small','',note));stats.append(cell);
        }
        const empty=root.querySelector('.learning-empty');empty.hidden=!data.ready||data.solved>0;
        empty.textContent='Bu kapsamda kayıtlı tamamlanmış test yok. İlk testine Öğren ekranından başlayabilirsin.';
        const oldStreak=document.querySelector('#stat-streak span:last-child');if(oldStreak)oldStreak.textContent=String(all.currentStreak);
        const note=root.querySelector('.learning-data-note');
        note.textContent=!data.ready?'Hesap kayıtları bekleniyor; değerler henüz bilinmiyor.':loading?'Eski test kayıtları okunuyor; bilinen kayıtlar gösteriliyor.':historyError||
            (data.cloud && !historyComplete?'Son eşitlenen kayıtlar gösteriliyor; eski geçmiş henüz tam okunmadı.':'Kaydı bulunan oturumlar gösterilir; kaydı olmayan eski denemeler tahmin edilmez.');
        if(data.uncertain)note.textContent+=' '+data.uncertain+' eski ders kaydında başarı kanıtı eksik; geçilen test/rozet sayısına katılmadı.';
        const list=root.querySelector('.learning-badge-list');list.replaceChildren();const rows=badges(all,b2);
        root.querySelector('.learning-earned-count').textContent=rows.filter(r=>r.state==='earned').length+'/'+rows.length+' kazanıldı';
        for(const badge of rows) {
            const item=el('div','learning-badge-item');item.setAttribute('role','listitem');
            const button=el('button','learning-badge is-'+badge.state);button.type='button';button.dataset.badgeId=badge.id;button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','learning-badge-detail');
            const icon=el('span','learning-badge-icon');icon.setAttribute('aria-hidden','true');icon.innerHTML=Ico.html(badge.icon,30);
            const state=badge.state==='earned'?'✓ Kazanıldı':badge.state==='progress'?'◐ İlerliyor':'○ Kilitli';
            button.setAttribute('aria-label',badge.name+' · '+state+' · '+badge.condition);
            button.append(icon,el('strong','',badge.name),el('span','',state),el('small','',`${badge.state==='earned'?badge.goal:badge.value}/${badge.goal} ${badge.unit}`));
            button.append(el('small','',badge.id==='seven-days'?`Günlük ${STREAK_GOAL} kart hedefi`:badge.goal+' farklı test · en az 3/5'));
            if(badge.earnedAt)button.append(el('small','',dateLabel(badge.earnedAt)));
            const progress=el('progress');progress.max=badge.goal;progress.value=badge.state==='earned'?badge.goal:badge.value;progress.setAttribute('aria-label',badge.name+' ilerlemesi');button.append(progress);
            button.onclick=()=>{root.querySelectorAll('.learning-badge').forEach(b=>b.setAttribute('aria-expanded','false'));button.setAttribute('aria-expanded','true');openBadge(badge,button);};item.append(button);list.append(item);
        }
        detail.id='learning-badge-detail';
        if(!detail.hidden && detail.dataset.badgeId) {
            const badge=rows.find(b=>b.id===detail.dataset.badgeId),button=root.querySelector(`.learning-badge[data-badge-id="${detail.dataset.badgeId}"]`);
            if(badge && button){button.setAttribute('aria-expanded','true');openBadge(badge,button,false);}
        }
        root.querySelector('.learning-badge-storage').textContent=[LEDGER,BADGES,HISTORY].some(prefix=>StudyStorage.isPersistent(prefix+all.id)===false)
            ?'Tarayıcı kalıcı kayda izin vermedi. Yeni yerel kayıtlar yalnız bu oturumda tutuluyor; eşitlenmiş hesap kayıtları korunur.'
            :'Rozet kayıtları bu cihazda, hesabına ayrı saklanır; buluta yeni rozet verisi yazılmaz. Rozetler toplam başarılarını izler.';
    }
    async function loadHistory(force=false) {
        const src=source();resetOwner(src.id);
        if(!src.cloud||!src.ready||loading||(!force&&loadedRevision===src.snapshot.revision))return;
        const token=epoch,id=src.id;loading=true;historyError='';addHistory(src.snapshot.history);render();
        let firstPage=!(Array.isArray(src.snapshot.history) && typeof src.snapshot.historyHasMore==='boolean');
        let cursor=firstPage?null:src.snapshot.historyCursor,more=firstPage||!!src.snapshot.historyHasMore;const seen=new Set();let pages=0;
        try {
            while(more && pages++<100) {
                if(!firstPage && (!cursor||seen.has(cursor)))throw Error('History cursor did not advance');seen.add(cursor);
                const result=await StudyAccount.historyPage(cursor,100);
                if(token!==epoch||id!==owner())return;
                if(!result.ok)throw Error('History unavailable');
                addHistory(result.history);firstPage=false;cursor=result.cursor ?? result.historyCursor;more=!!(result.hasMore ?? result.historyHasMore);
            }
            historyComplete=!more;loadedRevision=src.snapshot.revision;
            if(more)historyError='Çok uzun geçmişin bir bölümü okunamadı; yalnız bilinen kayıtlar sayılıyor.';
        } catch {if(token===epoch){historyComplete=false;loadedRevision=src.snapshot.revision;historyError='Eski geçmiş tamamen okunamadı. Bilinen kayıtlar korunuyor; yeniden deneyebilirsin.';}}
        finally {if(token===epoch){
            const records=[...history.values()].map(item=>({kind:'lesson',id:item.id,clientId:item.clientId,lessonId:item.lessonId,total:5,first:item.first,retry:item.retry,at:item.at,
                details:{passed:item.details?.passed,progressionPolicyVersion:item.details?.progressionPolicyVersion}}));
            write(HISTORY+id,{ownerId:id,revision:src.snapshot.revision,complete:historyComplete,records});
            loading=false;render();
        }}
    }
    function recordRound(round) {
        if(StudyAccount.isCloud() || round?.practice || !round?.ended || round.total!==5 || round.done!==5 || round.economyOwner!==owner() || !byId.has(round.lessonId))return;
        const ledger=read(LEDGER+owner(),{});
        if(!ledger[round.clientId]){ledger[round.clientId]={clientId:round.clientId,lessonId:round.lessonId,total:5,done:5,correct:round.first+round.retryOk,at:round.completedAt||now()};write(LEDGER+owner(),ledger);}
        render();
    }
    function refresh() {render();if(document.getElementById('profile-page')?.classList.contains('active'))loadHistory();}
    window.StudyLearningProgress=Object.freeze({refresh,recordRound,summary:scope=>model(scope),badgeStates:()=>badges(model(),model({course:'İngilizce',level:'B2'}))});
    for(const event of ['lessogro:account-data','lessogro:account-ready','lessogro:account-status','lessogro:profile-updated','lessogro:scope-changed','lessogro:score-saved','lessogro:page-changed'])window.addEventListener(event,refresh);
    window.addEventListener('storage',refresh);
    window.addEventListener('lessogro:account-deleted',event=>{for(const prefix of [LEDGER,BADGES,HISTORY])for(const id of [event.detail?.ownerId,event.detail?.username].filter(Boolean))StudyStorage.removeItem(prefix+id);resetOwner('');refresh();});
    refresh();
})();
