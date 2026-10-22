/* DersKaydır v47 · Küçük baykuş rehberi, mevcut sayfaları ve kontrolleri kullanır.
 * Otomatik gösterim UID + sunucu tercihiyle; misafir tercihi StudyStorage ile izlenir.
 * Manuel tur tamamlanma tercihini sıfırlamaz. Ekonomi / test verisi yazılmaz. */
(() => {
    'use strict';
    const PREFIX='Lessogro_OwlGuide_v1::', UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const STEPS=Object.freeze([
        {page:'reels',title:'Ana sayfa',target:['#selected-course-chip','#course-search-btn','#nav-reels'],
            text:'Ders seçerek akışta ilgilendiğin içerikleri görebilirsin. Beğen, yorum yap, kaydet veya paylaş; müzik ve arama kontrolleri üstte.'},
        {page:'add',title:'Ekle · İçerik Stüdyosu',target:['#add-page .page-title','#nav-add'],
            text:'İçerik Stüdyosu’nda ders notları hazırlayabilirsin. Paylaşım onaylı üretici hesabı gerektirir; erişim ve başvuru durumun bu ekranda görünür.'},
        {page:'cloze',tab:'quiz',view:'path',title:'Öğren · Ders yolu',target:['#cz-selection > summary','#cz-tab-quiz','#nav-cloze'],
            text:'Ders ve konu seçerek öğrenme yolunu takip et. Ders testleri beş sorudur; sikke, mürekkep, ipucu ve ücretsiz alıştırma seçeneklerine kaynak alanından erişebilirsin.'},
        {page:'cloze',tab:'board',title:'Lig',target:['#cz-board .lg-scopes','#cz-tab-board','#nav-cloze'],
            text:'Ligim ve Genel sıralamalarını burada takip edebilir, dönem ve ödül bilgilerini görebilirsin. Gösterilen sonuçlar hesabının kayıtlı puanlarına bağlıdır.'},
        {page:'profile',title:'Profil',target:['#display-username','#profile-page .profile-stats','#nav-profile'],
            text:'Gönderilerini, beğenilerini, kaydettiklerini ve öğrenme istatistiklerini burada gör. Ayarlardan tercihlerini yönetebilir, Baykuş Rehberi’ni istediğin zaman yeniden açabilirsin.'}
    ]);
    let panel=null,app=null,phase='closed',step=-1,manual=false,sessionOwner=null,returnFocus=null;
    let selfNavigation=0,epoch=0,scheduled=0,target=null,observer=null,frame=0,stepUnavailable=false;
    const seen=new Set(),memory=new Map(),completionJobs=new Map();
    const make=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!=null)el.textContent=text;return el;};
    function identity() {
        const account=window.StudyAccount;
        if(account?.isCloud?.()) {
            const id=account.owner?.();
            return typeof id==='string' && UUID.test(id)?{key:id,cloud:true}:null;
        }
        return {key:'guest',cloud:false};
    }
    const sameOwner=owner=>!!owner && identity()?.key===owner.key && identity()?.cloud===owner.cloud;
    function record(owner) {
        if(!owner)return null;
        if(memory.has(owner.key))return memory.get(owner.key);
        try {const value=JSON.parse(StudyStorage.getItem(PREFIX+owner.key));return value?.version===1 && value.completed===true?value:null;}
        catch{return null;}
    }
    function write(owner,value) {
        memory.set(owner.key,value);
        try {return StudyStorage.setItem(PREFIX+owner.key,JSON.stringify(value))!==false;}
        catch{return false;}
    }
    const visible=element=>!!element && !element.hidden && element.getClientRects().length>0 && getComputedStyle(element).visibility!=='hidden';
    function usable({allowCached=false}={}) {
        if(document.hidden || window.StudyBoot?.visible || document.documentElement.dataset.boot==='loading')return false;
        if(visible(document.getElementById('setup-page')))return false;
        if(window.SupabaseLeague?.passwordRecoveryState?.()?.pending)return false;
        const owner=identity();
        if(!owner || owner.cloud && !StudyAccount.isReady?.() && !(allowCached && StudyAccount.hasCache?.()))return false;
        return !!document.querySelector('.app-container .page.active');
    }
    function blocked() {
        return [...document.querySelectorAll('[aria-modal="true"],dialog[open],.ask-overlay,.settings-modal.active,.course-search-overlay:not([hidden]),.comments-modal.active,.full-screen-modal.active')]
            .some(visible);
    }
    function preference(owner) {
        if(!owner?.cloud)return {known:true,completed:!!record(owner)};
        const snapshot=StudyAccount.snapshot?.(),guide=snapshot?.preferences?.guide;
        if(snapshot?.ownerId!==owner.key || !guide || guide.version!==1
            || !(guide.completedAt===null || typeof guide.completedAt==='string' && Number.isFinite(Date.parse(guide.completedAt))))
            return {known:false,completed:false};
        return {known:true,completed:guide.completedAt!==null};
    }
    async function syncCompletion(owner,notify=false) {
        const local=record(owner);
        if(!owner?.cloud || !local?.pending || !sameOwner(owner) || !navigator.onLine || !StudyAccount.isReady?.())return null;
        if(completionJobs.has(owner.key))return completionJobs.get(owner.key);
        const job=Promise.resolve().then(async()=>{
            try {
                const client=await SupabaseLeague.getClient();
                const session=await client.auth.getSession();
                if(session.error)throw session.error;
                if(!sameOwner(owner) || session.data?.session?.user?.id!==owner.key)return null;
                // SDK isteği gönderirken oturum değişse bile sunucu beklenen UID'yi doğrular.
                const response=await client.rpc('lessogro_complete_guide',{p_expected_owner:owner.key});
                if(response.error)throw response.error;
                const data=response.data;
                if(!data || data.schemaVersion!==47 || data.ownerId!==owner.key
                    || typeof data.completedAt!=='string' || !Number.isFinite(Date.parse(data.completedAt)))throw new Error('INVALID_GUIDE_RESPONSE');
                // Geç gelen cevap yalnız kendi UID işaretini günceller; başka hesabın turunu etkilemez.
                write(owner,{version:1,completed:true,pending:false,completedAt:data.completedAt});
                if(sameOwner(owner))await StudyAccount.sync?.();
                return data;
            } catch {
                if(notify && sameOwner(owner) && StudyStorage.isPersistent?.(PREFIX+owner.key)===false)
                    window.showToast?.('Rehber tercihi henüz kaydedilemedi. Bağlantı gelince yeniden eşitlenecek.');
                return null;
            } finally {if(completionJobs.get(owner.key)===job)completionJobs.delete(owner.key);}
        });
        completionJobs.set(owner.key,job);return job;
    }
    function complete(owner) {
        if(!owner)return;
        seen.add(owner.key);
        const previous=record(owner);
        if(previous?.completed && !previous.pending)return;
        const stored=write(owner,{version:1,completed:true,pending:owner.cloud,
            completedAt:previous?.completedAt || new Date().toISOString()});
        if(owner.cloud)syncCompletion(owner,true);
        else if(!stored)window.showToast?.('Rehber bu oturumda kapatıldı; tarayıcı kalıcı tercihi saklayamadı.');
    }
    function clearTarget() {if(target)target.classList.remove('owl-guide-target');target=null;}
    function findTarget() {
        clearTarget();
        if(phase!=='steps')return;
        const config=STEPS[step];
        const selectors=stepUnavailable?config.target.filter(selector=>selector.startsWith('#nav-')):config.target;
        target=selectors.map(selector=>document.querySelector(selector)).find(visible) || null;
        if(target)target.classList.add('owl-guide-target');
    }
    function focusAction() {
        const button=panel?.querySelector('[data-guide-action="next"], [data-guide-action="start"]');
        if(visible(button))button.focus({preventScroll:true});
    }
    function followTarget() {
        findTarget();
        if(target && !target.closest('.bottom-nav') && !target.closest('#top-controls'))
            target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});
    }
    function ensurePanel() {
        if(panel)return true;
        app=document.querySelector('.app-container');
        const nav=app?.querySelector(':scope > .bottom-nav');
        if(!app || !nav)return false;
        panel=make('section','owl-guide');panel.id='owl-guide';panel.hidden=true;
        panel.setAttribute('role','region');panel.setAttribute('aria-labelledby','owl-guide-title');
        panel.setAttribute('aria-describedby','owl-guide-text');
        panel.innerHTML='<div class="owl-guide-mascot" aria-hidden="true"><img src="mascot-owl.png" alt="" width="64" height="76" decoding="async"></div><div class="owl-guide-balloon"><div class="owl-guide-heading"><h2 id="owl-guide-title"></h2><span class="owl-guide-counter"></span><button type="button" class="owl-guide-close" data-guide-action="close" aria-label="Baykuş Rehberi’ni kapat">×</button></div><p id="owl-guide-text" role="status" aria-live="polite" aria-atomic="true"></p><div class="owl-guide-actions"></div></div>';
        nav.before(panel);
        panel.addEventListener('click',event=>{
            const button=event.target.closest('[data-guide-action]');
            if(!button || !panel.contains(button) || button.disabled)return;
            const action=button.dataset.guideAction;
            if(action==='close' || action==='skip')return close();
            if(action==='start')return go(0);
            if(action==='back')return go(step-1);
            if(action==='next')return step===STEPS.length-1?close():go(step+1);
        });
        return true;
    }
    function render() {
        const intro=phase==='greeting',config=STEPS[step];
        panel.dataset.phase=phase;panel.dataset.step=intro?'0':String(step+1);
        panel.querySelector('#owl-guide-title').textContent=intro?'Baykuş Rehberi':config.title;
        panel.querySelector('#owl-guide-text').textContent=intro?'Merhaba! DersKaydır’ı birlikte keşfedelim mi?':config.text
            +(stepUnavailable?' Bu bölüm şu anda açılamıyor. Rehberde devam edebilir, daha sonra alt gezinmeden yeniden deneyebilirsin.':'');
        const counter=panel.querySelector('.owl-guide-counter');counter.hidden=intro;counter.textContent=intro?'':(step+1)+' / '+STEPS.length;
        counter.setAttribute('aria-label',intro?'':'Adım '+(step+1)+' / '+STEPS.length);
        const actions=panel.querySelector('.owl-guide-actions');actions.replaceChildren();
        const add=(action,text,primary=false,disabled=false)=>{
            const button=make('button',primary?'owl-guide-primary':'owl-guide-secondary',text);button.type='button';
            button.dataset.guideAction=action;button.disabled=disabled;actions.append(button);
        };
        if(intro) {add('skip','Şimdi değil');add('start','Başlayalım',true);}
        else {add('back','Geri',false,step===0);add('next',step===STEPS.length-1?'Bitir':'Devam',true);}
        panel.classList.remove('owl-guide-enter');void panel.offsetWidth;panel.classList.add('owl-guide-enter');
        followTarget();focusAction();
    }
    function go(index) {
        if(phase==='closed' || index<0 || index>=STEPS.length || !sameOwner(sessionOwner))return;
        const config=STEPS[index];
        const page=document.getElementById(config.page+'-page');
        const token=++epoch;
        selfNavigation++;
        try {
            phase='steps';step=index;stepUnavailable=!page || typeof window.switchTab!=='function';
            if(!stepUnavailable) {
                window.switchTab(config.page);
                const tabButton=config.tab?document.getElementById(config.tab==='board'?'cz-tab-board':'cz-tab-quiz'):null;
                if(config.tab && !tabButton)stepUnavailable=true;
                else tabButton?.click();
            }
        } catch {
            // Bir bölüm yüklenemese de açıklama ve ileri/geri kontrolleri erişilebilir kalır.
            stepUnavailable=true;
        } finally {selfNavigation--;}
        if(phase!=='steps' || token!==epoch)return;
        render();
        // Mevcut bileşenin asenkron çizimi bittiğinde gerçek hedef yeniden bulunur.
        cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{frame=0;if(token===epoch && phase==='steps')followTarget();});
    }
    function restoreFocus() {
        const control=visible(returnFocus)?returnFocus:document.querySelector('.bottom-nav .nav-btn.active');
        if(visible(control))control.focus({preventScroll:true});returnFocus=null;
    }
    function close({persist=true,restore=true}={}) {
        if(phase==='closed')return;
        const owner=sessionOwner;
        phase='closed';step=-1;sessionOwner=null;stepUnavailable=false;epoch++;
        clearTarget();cancelAnimationFrame(frame);frame=0;observer?.disconnect();observer=null;
        if(panel) {panel.hidden=true;panel.classList.remove('owl-guide-enter');}
        app?.classList.remove('owl-guide-active');
        if(persist)complete(owner);
        if(restore)restoreFocus();else returnFocus=null;
    }
    function start({manual:requestedManual=false}={}) {
        if(!usable({allowCached:requestedManual===true}) || blocked())return false;
        const owner=identity();
        if(!owner || !ensurePanel())return false;
        if(phase!=='closed')close({persist:false,restore:false});
        manual=requestedManual===true;sessionOwner=owner;returnFocus=document.activeElement;
        phase='greeting';step=-1;stepUnavailable=false;epoch++;panel.hidden=false;app.classList.add('owl-guide-active');render();
        observer=new MutationObserver(()=>{
            if(frame || phase==='closed')return;
            frame=requestAnimationFrame(()=>{frame=0;if(phase!=='closed')findTarget();});
        });
        observer.observe(app,{childList:true,subtree:true});
        return true;
    }
    function check() {
        scheduled=0;
        const owner=identity();
        if(phase!=='closed' && (!sameOwner(sessionOwner) || !usable({allowCached:true})))close({persist:false,restore:false});
        if(!owner || !usable())return;
        const local=record(owner),remote=preference(owner);
        if(remote.known && remote.completed && local?.pending)write(owner,{...local,pending:false});
        else if(local?.pending)syncCompletion(owner);
        if(phase!=='closed' || seen.has(owner.key) || local?.completed || !remote.known || remote.completed || blocked())return;
        // Bulut tercihi çevrimdışı/önbellekten ilk kez tahmin edilmez.
        if(owner.cloud && !navigator.onLine)return;
        if(start({manual:false}))seen.add(owner.key);
    }
    function schedule() {clearTimeout(scheduled);scheduled=setTimeout(check,0);}
    function externalNavigation() {
        if(selfNavigation || phase==='closed')return;
        // Kullanıcının seçtiği ekranı geri çevirmeden turu temizle.
        close({persist:true,restore:false});
    }
    window.addEventListener('lessogro:page-changed',externalNavigation);
    window.addEventListener('lessogro:learning-view',event=>{
        if(selfNavigation || phase==='closed' || !document.getElementById('cloze-page')?.classList.contains('active'))return;
        if(phase==='greeting')return externalNavigation();
        const config=STEPS[step],detail=event.detail || {};
        if(config.page!=='cloze' || detail.tab!==config.tab || config.view && detail.view!==config.view)externalNavigation();
    });
    document.addEventListener('keydown',event=>{if(event.key==='Escape' && phase!=='closed' && !blocked()) {event.preventDefault();close();}});
    window.addEventListener('lessogro:cloud-auth',()=>{
        if(phase!=='closed' && (!sameOwner(sessionOwner) || window.SupabaseLeague?.passwordRecoveryState?.()?.pending))close({persist:false,restore:false});
        schedule();
    });
    for(const name of ['lessogro:boot-finished','lessogro:account-ready','lessogro:account-data','lessogro:account-status','online'])window.addEventListener(name,schedule);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
    window.addEventListener('storage',event=>{if(event.key===null || event.key?.startsWith(PREFIX)) {memory.delete(identity()?.key);schedule();}});
    window.OwlGuide=Object.freeze({start,close,
        status:()=>Object.freeze({active:phase!=='closed',phase,step:phase==='steps'?step+1:0,total:STEPS.length,manual})});
    schedule();
})();
