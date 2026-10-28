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
    let root=null, detail=null, returnFocus=null, scopeMode='selected', activeOwner='', history=new Map(), historyComplete=false, loading=false, historyError='', epoch=0, loadedRevision=-1;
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
        if(detail){profileView='overview';selectedBadge='';detailOrigin=null;detail.hidden=true;detail.replaceChildren();}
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
    const originalDefinitions=[
        {id:'first-success',name:'İlk Başarı',icon:'star',goal:1,condition:'Bir 5 soruluk dersi en az 3 doğruyla geç.',unit:'farklı test'},
        {id:'test-master',name:'Test Ustası',icon:'trophy',goal:10,condition:'10 farklı 5 soruluk testi en az 3 doğruyla geç.',unit:'farklı test'},
        {id:'b2-explorer',name:'B2 Kaşifi',icon:'target',goal:5,condition:'İngilizce B2 etiketli 5 farklı 5 soruluk testi en az 3 doğruyla geç.',unit:'B2 testi'},
        {id:'seven-days',name:'7 Gün Serisi',icon:'flame',goal:7,condition:`Mevcut günlük öğrenme hedefini art arda 7 yerel günde tamamla (günde ${STREAK_GOAL} farklı kart).`,unit:'gün'}
    ];
    const definitions=[...originalDefinitions,...(window.StudyLearningMilestones?.definitions || [])];
    function badges(all,b2) {
        const stored=read(BADGES+all.id,{}), values=[all.passed,all.passed,b2.passed,all.verifiedStreak,
            ...(window.StudyLearningMilestones?.definitions || []).map(def=>StudyLearningMilestones.value(def,all.passedIds,byId))];let changed=false;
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
    function el(tag,className,text) {
        const node=document.createElement(tag);
        if(className)node.className=className;
        if(text!==undefined)node.textContent=text;
        return node;
    }
    const dateLabel=value=>new Intl.DateTimeFormat('tr-TR',{dateStyle:'medium',timeZone:StudyAccount.snapshot()?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone}).format(new Date(value));
    let profileView='overview',selectedBadge='',detailOrigin=null;
    const stateLabel=badge=>badge.state==='earned'?'✓ Kazanıldı':badge.state==='progress'?'◐ İlerliyor':'○ Kilitli';
    function showDetails(view,button,badgeId='') {
        detailOrigin=button;profileView=view;selectedBadge=badgeId;render();
        detail?.focus({preventScroll:true});
        detail?.scrollIntoView({block:'nearest',behavior:'instant'});
    }
    function closeDetails() {
        profileView='overview';selectedBadge='';render();
        const target=detailOrigin?.isConnected?detailOrigin:detailOrigin?.dataset.badgeId?root.querySelector('[data-badge-id="'+detailOrigin.dataset.badgeId+'"]'):root.querySelector('.learning-open-progress');
        target?.focus({preventScroll:true});
    }
    function mount() {
        if(root)return;
        const tabs=document.querySelector('#profile-page .profile-tabs');if(!tabs)return;
        root=el('div','learning-profile');root.id='profile-learning';
        root.innerHTML=`<section class="learning-progress-card learning-overview" aria-labelledby="learning-progress-title"><header><h3 id="learning-progress-title">Öğrenme ilerlemesi</h3><button type="button" class="learning-open-progress" aria-expanded="false" aria-controls="learning-profile-details">Tümünü gör <span aria-hidden="true">›</span></button></header><div class="learning-summary-body"><span class="learning-summary-art" aria-hidden="true"><svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 9C12 6 7 6 3 7v19c5-1 9-1 13 2 4-3 8-3 13-2V7c-4-1-9-1-13 2Z"/><path d="M16 9v19M7 12l5 1m-5 4 5 1m8-5 5-1m-5 6 5-1"/></svg></span><div class="learning-summary-copy"><p class="learning-summary-scope"></p><p class="learning-summary-count"></p></div><div class="learning-summary-meter"><span class="learning-summary-percent"></span><progress class="learning-summary-progress" aria-label="Başarıyla tamamlanan dersler"></progress></div></div></section><section class="learning-badge-section learning-overview" aria-labelledby="learning-badges-title"><header><h3 id="learning-badges-title">Rozetlerim</h3><span class="learning-earned-count"></span><button type="button" class="learning-badges-all" aria-expanded="false" aria-controls="learning-profile-details">Tüm rozetler <span aria-hidden="true">›</span></button></header><div class="learning-badge-strip" role="list" aria-label="Rozetler"></div></section><section id="learning-profile-details" class="learning-details-panel" role="region" aria-labelledby="learning-details-title" tabindex="-1" hidden></section>`;
        tabs.before(root);detail=root.querySelector('.learning-details-panel');
        root.querySelector('.learning-open-progress').onclick=event=>showDetails('progress',event.currentTarget);
        root.querySelector('.learning-badges-all').onclick=event=>showDetails('badges',event.currentTarget);
        root.addEventListener('keydown',event=>{if(event.key==='Escape'&&profileView!=='overview'){event.preventDefault();event.stopPropagation();closeDetails();}});
    }
    function badgeCard(badge) {
        const item=el('article','learning-badge-full is-'+badge.state);
        const icon=el('span','learning-badge-icon');icon.setAttribute('aria-hidden','true');icon.innerHTML=window.ProfileBadgeArt?.render(badge.icon,'detail-'+badge.id)||Ico.html(badge.icon,28);
        const copy=el('div','learning-badge-copy');copy.append(el('h4','',badge.name),el('p','learning-badge-state',stateLabel(badge)),el('p','',badge.condition));
        copy.append(el('p','learning-badge-value',`${badge.state==='earned'?badge.goal:badge.value}/${badge.goal} ${badge.unit} · Kalan: ${badge.state==='earned'?0:Math.max(0,badge.goal-badge.value)}`));
        const progress=el('progress');progress.max=badge.goal;progress.value=badge.state==='earned'?badge.goal:badge.value;progress.setAttribute('aria-label',badge.name+' ilerlemesi');copy.append(progress);
        if(badge.earnedAt)copy.append(el('p','learning-badge-date','Kazanılma kaydı: '+dateLabel(badge.earnedAt)));
        item.append(icon,copy);return item;
    }
    function dataNote(data) {
        let text=!data.ready?'Hesap kayıtları bekleniyor; değerler henüz bilinmiyor.':loading?'Eski test kayıtları okunuyor; bilinen kayıtlar gösteriliyor.':historyError||
            (data.cloud&&!historyComplete?'Son eşitlenen kayıtlar gösteriliyor; eski geçmiş henüz tam okunmadı.':'Kaydı bulunan oturumlar gösterilir; kaydı olmayan eski denemeler tahmin edilmez.');
        if(data.uncertain)text+=' '+data.uncertain+' eski ders kaydında başarı kanıtı eksik; geçilen test/rozet sayısına katılmadı.';
        return text;
    }
    function renderDetails(data,all,rows) {
        if(profileView==='overview'){detail.hidden=true;return;}
        const focused=detail.contains(document.activeElement)?document.activeElement?.dataset.focusKey:null;
        detail.hidden=false;detail.replaceChildren();
        const head=el('header'),title=el('h3','',profileView==='progress'?'Öğrenme ayrıntıları':profileView==='badge'?'Rozet ayrıntısı':'Tüm rozetler');title.id='learning-details-title';
        const back=el('button','learning-detail-close','‹ Profile dön');back.type='button';back.dataset.focusKey='back';back.onclick=closeDetails;head.append(title,back);detail.append(head);
        if(profileView==='progress') {
            const field=el('label','learning-scope-field','İlerleme kapsamı '),select=el('select');select.setAttribute('aria-label','Profil ilerleme kapsamı');select.dataset.focusKey='scope';
            for(const [value,text]of [['all','Toplam'],['selected','Seçili filtre']]){const option=el('option','',text);option.value=value;select.append(option);}select.value=scopeMode;
            select.onchange=event=>{scopeMode=event.target.value;render();};field.append(select);detail.append(field,el('p','learning-scope-label',scopeMode==='selected'?'Seçili kapsam: '+StudyScope.label(StudyScope.get()):'Toplam · Tüm dersler ve seviyeler'));
            const stats=el('dl','learning-stat-grid');
            for(const [label,value,note] of [['Çözülen test',data.solved,'5 soruluk biten oturumlar; tekrarlar dahil'],['Başarıyla geçilen test',data.passed,'Farklı testler · en az 3/5 doğru'],['Tamamlanan ders',data.completed,'Başarıyla geçilen 5 soruluk dersler'],['Mevcut seri',data.currentStreak,'Genel seri · seviyeye özel değildir']]) {
                const cell=el('div','learning-stat');cell.append(el('dt','',label),el('dd','',data.ready?String(value):'—'),el('small','',note));stats.append(cell);
            }
            detail.append(stats);
            const answerStat=document.getElementById('stat-quiz');
            if(answerStat && /^\d+$/.test(answerStat.textContent))detail.append(el('p','learning-answer-summary',answerStat.textContent+' '+answerStat.nextElementSibling.textContent.toLocaleLowerCase('tr')));
            if(data.ready&&!data.solved)detail.append(el('p','learning-empty','Henüz bu kapsamda test çözmedin.'));
            const start=el('button','learning-start','Testlere git');start.type='button';start.onclick=()=>{if(scopeMode==='all')StudyScope.clear();closeDetails();window.switchTab?.('cloze');};detail.append(start);
            const note=el('p','learning-data-note',dataNote(data));note.setAttribute('role','status');detail.append(note);
            const tools=el('div','learning-detail-tools'),historyButton=el('button','learning-history-link','Test geçmişi · Tümü'),sync=el('button','learning-sync','Geçmişi yeniden oku');
            historyButton.type=sync.type='button';historyButton.onclick=()=>document.getElementById('stat-quiz')?.closest('.stat')?.click();sync.onclick=()=>loadHistory(true);sync.disabled=loading;tools.append(historyButton,sync);detail.append(tools);
        } else {
            const list=el('div','learning-badge-catalog');
            const visible=profileView==='badge'?rows.filter(row=>row.id===selectedBadge):rows;
            visible.forEach(badge=>list.append(badgeCard(badge)));detail.append(list);
            if(profileView==='badge') {const allButton=el('button','learning-badges-all','Tüm rozetleri gör ›');allButton.type='button';allButton.onclick=()=>{profileView='badges';render();detail.focus({preventScroll:true});};detail.append(allButton);}
            const persistent=[LEDGER,BADGES,HISTORY].every(prefix=>StudyStorage.isPersistent(prefix+all.id)!==false);
            detail.append(el('p','learning-badge-storage',persistent?'Rozet tarihleri bu cihazda, hesabına ayrı saklanır; tarih koşulun bu cihazda ilk doğrulandığı andır. Buluta yeni rozet verisi yazılmaz.':'Kalıcı depolama kullanılamıyor; yeni yerel kayıtlar yalnız bu oturumda tutuluyor.'));
            detail.append(el('p','learning-badge-storage','Rozetler toplam başarılarını izler; Sikke, enerji veya lig puanı vermez.'));
        }
        if(focused)detail.querySelector('[data-focus-key="'+focused+'"]')?.focus({preventScroll:true});
    }
    function render() {
        mount();if(!root)return;
        const all=model(),selected=StudyScope.get(),scope=scopeMode==='selected'?selected:{course:'all',level:''},data=scopeMode==='selected'?model(selected):all,b2=model({course:'İngilizce',level:'B2'}),rows=badges(all,b2);
        root.dataset.view=profileView;
        root.querySelector('.learning-summary-scope').textContent=scopeMode==='selected'?(selected.course==='all'?'Tüm dersler':StudyScope.label(selected)):'Toplam · Tüm dersler';
        const total=[...byId.values()].filter(lesson=>StudyScope.matchesLesson(lesson,scope)).length;
        root.querySelector('.learning-summary-count').textContent=data.ready?`${data.completed} / ${total} ders tamamlandı`:'Hesap kayıtları yükleniyor…';
        const bar=root.querySelector('.learning-summary-progress');bar.max=Math.max(1,total);bar.value=data.ready?data.completed:0;
        root.querySelector('.learning-summary-percent').textContent=data.ready&&total>0?new Intl.NumberFormat('tr-TR',{maximumFractionDigits:1}).format(100*data.completed/total)+'%':'—';
        bar.setAttribute('aria-valuetext',data.ready?`${data.completed} / ${total} ders başarıyla tamamlandı`:'Kayıtlar bekleniyor');
        root.querySelector('.learning-open-progress').setAttribute('aria-expanded',String(profileView==='progress'));
        root.querySelector('.learning-badges-all').setAttribute('aria-expanded',String(['badges','badge'].includes(profileView)));
        root.querySelector('.learning-earned-count').textContent=rows.filter(row=>row.state==='earned').length+'/'+rows.length+' kazanıldı';
        const list=root.querySelector('.learning-badge-strip'),focused=document.activeElement?.dataset.badgeId;list.replaceChildren();
        for(const badge of rows) {
            const item=el('div','learning-badge-item');item.setAttribute('role','listitem');
            const button=el('button','learning-badge-mini is-'+badge.state);button.type='button';button.dataset.badgeId=badge.id;button.dataset.badgeIcon=badge.icon;
            button.setAttribute('aria-label',`${badge.name} · ${stateLabel(badge)} · ${badge.state==='earned'?badge.goal:badge.value}/${badge.goal}`);button.title=badge.name+' · '+stateLabel(badge);
            button.setAttribute('aria-expanded',String(profileView==='badge'&&selectedBadge===badge.id));button.setAttribute('aria-controls','learning-profile-details');
            const icon=el('span','learning-badge-icon');icon.setAttribute('aria-hidden','true');icon.innerHTML=window.ProfileBadgeArt?.render(badge.icon,'mini-'+badge.id)||Ico.html(badge.icon,25);
            const mark=el('span','learning-badge-mark');mark.innerHTML=badge.state==='earned'?Ico.html('check',12):badge.state==='progress'?'<span>◐</span>':Ico.html('lock',12);mark.setAttribute('aria-hidden','true');
            button.append(icon,mark);button.onclick=()=>showDetails('badge',button,badge.id);item.append(button);list.append(item);
        }
        if(focused&&profileView==='overview')list.querySelector('[data-badge-id="'+focused+'"]')?.focus({preventScroll:true});
        const oldStreak=document.querySelector('#stat-streak span:last-child');if(oldStreak)oldStreak.textContent=String(all.currentStreak);
        renderDetails(data,all,rows);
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
