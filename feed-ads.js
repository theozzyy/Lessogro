/* v55 — Web AdSense In-feed. Hazır yayıncı ders akışı dışında DOM/istek yok.
 * Google'ın sağladığı ins içeriği değiştirilmez; tıklamalar/ödüller yakalanmaz. */
(() => {
    'use strict';
    if(window.StudyFeedAds)return;
    const visited=new Set(),records=new Map(),candidates=new Map();
    let container=null,options={},observer=null,count=0,lastBoundary=0,reservations=0,requests=0;
    let layoutFrame=0,snapFrame=0,refreshFrame=0,oldSnap='',oldBehavior='',mutating=false;
    const config=()=>window.LessogroAds?.settings?.inFeed || window.LessogroAdConfig?.inFeed || {};
    const integer=(value,fallback,min,max)=>Number.isSafeInteger(value)?Math.max(min,Math.min(max,value)):fallback;
    const interval=()=>Math.max(integer(config().everyOrganic,6,3,100),integer(config().minOrganicGap,3,3,100));
    const limit=()=>integer(config().maxActiveUnits ?? config().maxUnitsPerPage,3,1,10);
    const configured=()=>config().enabled===true && /^\d{1,20}$/.test(String(config().slot || ''))
        && typeof config().layoutKey==='string' && !!config().layoutKey.trim();
    const home=()=>window.LessogroAdScreen?.eligible()===true;
    const lesson=node=>window.LessogroAdScreen?.isPublisherElement(node)===true;
    const styled=()=>!document.getElementById('lessogro-feed-ad-style') ||
        document.getElementById('lessogro-feed-ad-style').dataset.ready==='1';
    const allowed=()=>configured() && styled() && window.LessogroAds?.canRequest()===true;
    function notifyLayout() {
        if(layoutFrame)return;
        layoutFrame=requestAnimationFrame(()=>{layoutFrame=0;try{options.onLayoutChange?.();}catch{}});
    }
    function anchor() {
        if(!container)return null;
        const bounds=container.getBoundingClientRect();
        return [...container.children].find(node=>node.matches('.reel-item') &&
            node.getBoundingClientRect().bottom>bounds.top+1 && node.getBoundingClientRect().top<bounds.bottom-1) || null;
    }
    function changeLayout(change) {
        if(!container){change();return;}
        const node=anchor(),before=node?.getBoundingClientRect().top;
        if(!mutating){oldSnap=container.style.scrollSnapType;oldBehavior=container.style.scrollBehavior;mutating=true;}
        cancelAnimationFrame(snapFrame);container.style.scrollSnapType='none';container.style.scrollBehavior='auto';
        change();
        if(node?.isConnected && Number.isFinite(before))container.scrollTop+=node.getBoundingClientRect().top-before;
        snapFrame=requestAnimationFrame(()=>{
            snapFrame=0;if(!container)return;
            container.style.scrollSnapType=oldSnap;container.style.scrollBehavior=oldBehavior;mutating=false;notifyLayout();
        });
    }
    function dispose(element) {
        const record=records.get(element);if(!record)return;
        record.disposed=true;clearTimeout(record.timer);record.watcher?.disconnect();
        observer?.unobserve(element);records.delete(element);
        // Sanal pencereden çıkan reklamın yeri yeni içerik sınırlarına açılır.
        if(!refreshFrame)refreshFrame=requestAnimationFrame(()=>{refreshFrame=0;refresh();});
    }
    function remove(record) {
        if(record.disposed)return;
        dispose(record.card);changeLayout(()=>record.card.remove());
    }
    function status(record) {
        if(record.disposed || !record.ins)return;
        const state=record.ins.getAttribute('data-ad-status');
        if(state==='unfilled' || state==='unfill-optimized'){remove(record);return;}
        if(state==='filled') {
            clearTimeout(record.timer);record.state='filled';record.card.dataset.adState='filled';
            record.card.setAttribute('aria-busy','false');record.wait.remove();notifyLayout();
        }
    }
    function request(record) {
        if(record.disposed || record.state!=='reserved' || !record.card.isConnected || !home() || !allowed())return;
        if(!lesson(record.after) || record.after.parentElement!==container || !lesson(record.card.nextElementSibling)){
            remove(record);return;
        }
        // In-feed genişliği en az 250px olmalı. Dar/gizli karttan istek gönderme.
        if(record.slot.getBoundingClientRect().width<250){remove(record);return;}
        record.state='requested';requests++;observer?.unobserve(record.card);
        const ins=document.createElement('ins');record.ins=ins;ins.className='adsbygoogle';ins.style.display='block';
        ins.setAttribute('data-ad-format','fluid');ins.setAttribute('data-ad-layout-key',config().layoutKey.trim());
        ins.setAttribute('data-ad-client',window.LessogroAds.settings.client);
        ins.setAttribute('data-ad-slot',String(config().slot));record.slot.append(ins);
        record.watcher=new MutationObserver(()=>status(record));
        record.watcher.observe(ins,{attributes:true,attributeFilter:['data-ad-status','data-adsbygoogle-status']});
        // Tek çağrı; otomatik yenileme, retry, tıklama yakalama ve ödül yok.
        record.timer=setTimeout(()=>remove(record),integer(config().fillTimeoutMs,20000,5000,60000));
        try{(window.adsbygoogle=window.adsbygoogle || []).push({});status(record);}
        catch{remove(record);}
    }
    function near(card) {
        if(!container || !card.isConnected)return false;
        const bounds=container.getBoundingClientRect(),rect=card.getBoundingClientRect();
        return rect.bottom>bounds.top-200 && rect.top<bounds.bottom+200;
    }
    function create(after,key) {
        if(!home() || !allowed() || !lesson(after) || !lesson(after.nextElementSibling)
            || after.parentElement!==container || visited.has(key) || records.size>=limit())return;
        // DOM'da da en az üç yayıncı ders kartı bırak. Hızlı test ve kullanıcı
        // gönderisi reklam aralığının organik ders sayısına dahil edilmez.
        let normal=0;
        for(let node=after;node;node=node.previousElementSibling){
            if(node.dataset.feedAd==='true'){if(normal<3)return;break;}
            if(lesson(node))normal++;
        }
        // Aynı içerik sınırı filtre/sonsuz kaydırmada yeniden istek oluşturmaz.
        visited.add(key);reservations++;
        const card=document.createElement('section');card.className='feed-ad';card.dataset.feedAd='true';card.dataset.adKey=key;
        card.dataset.adState='reserved';card.setAttribute('role','region');card.setAttribute('aria-label','Sponsorlu içerik');card.setAttribute('aria-busy','true');
        const shell=document.createElement('div');shell.className='feed-ad-shell';
        const label=document.createElement('span');label.className='feed-ad-label';label.textContent='Sponsorlu';
        const slot=document.createElement('div');slot.className='feed-ad-slot';
        const wait=document.createElement('p');wait.className='feed-ad-wait';wait.textContent='Reklam yükleniyor';wait.setAttribute('role','status');
        shell.append(label,slot,wait);card.append(shell);
        const record={card,slot,wait,after,ins:null,state:'reserved',disposed:false,timer:0,watcher:null};records.set(card,record);
        if(!window.LessogroAdScreen?.registerAd(card,after,after.nextElementSibling)){
            dispose(card);return;
        }
        changeLayout(()=>after.insertAdjacentElement('afterend',card));
        // Yalnız yakındaki kart Google'a gönderilir; site kodu burada tekrar yüklenmez.
        if(!observer)observer=new IntersectionObserver(entries=>{
            for(const entry of entries)if(entry.isIntersecting){const item=records.get(entry.target);if(item)request(item);}
        },{root:container,rootMargin:'200px 0px',threshold:0});
        observer.observe(card);notifyLayout();
    }
    function refresh() {
        if(!container)return;
        // Sekme/popup/boş/yükleme/hata durumunda reklam DOM'u bırakılmaz.
        // visited korunur; dönüş aynı birimi tekrar push etmez.
        if(!home()) {
            for(const record of [...records.values()])remove(record);
            return;
        }
        for(const record of [...records.values()]) {
            if(!lesson(record.after) || record.after.parentElement!==container || !lesson(record.card.nextElementSibling))remove(record);
        }
        if(!allowed()) {
            for(const record of [...records.values()])remove(record);
            // SDK da gerçek CMP kararını bekler; izin hizmeti reklam SDK'sı
            // üzerinden veya varsayımsal bir onayla başlatılmaz.
            if(configured() && styled())window.LessogroAds?.load()?.catch(()=>{});
            return;
        }
        // Küçük bir içerik havuzunu reklamlarla doldurma.
        if((window.StudyFeed?.getPublisherPoolSize?.() || 0)<interval()+1)return;
        for(const [key,after] of candidates) {
            if(!after.isConnected || after.parentElement!==container){candidates.delete(key);continue;}
            if(visited.has(key)){candidates.delete(key);continue;}
            // Son organik kartın arkasında henüz içerik yoksa bekle. Hızlı
            // soru/boş/kullanıcı kartının hemen önüne reklam koyma.
            if(!after.nextElementSibling)continue;
            if(!lesson(after) || !lesson(after.nextElementSibling)){candidates.delete(key);continue;}
            if(records.size>=limit())break;
            create(after,key);candidates.delete(key);
        }
        for(const record of records.values())if(near(record.card))request(record);
    }
    function afterOrganic(element,note) {
        if(!container || element.parentElement!==container || !window.LessogroAdScreen?.register(element,note))return;
        if(!configured())return;
        count++;
        if(count-lastBoundary<interval()){if(candidates.size)refresh();return;}
        lastBoundary=count;
        const key=String(note.contentKey || note.key || note.id || '');
        if(!key || visited.has(key))return;
        candidates.set(key,element);refresh();
    }
    function reset(target) {
        if(target && target!==container)return;
        for(const record of [...records.values()]){dispose(record.card);record.card.remove();}
        observer?.disconnect();observer=null;candidates.clear();count=0;lastBoundary=0;
        cancelAnimationFrame(refreshFrame);refreshFrame=0;
        cancelAnimationFrame(snapFrame);snapFrame=0;
        if(mutating && container){container.style.scrollSnapType=oldSnap;container.style.scrollBehavior=oldBehavior;mutating=false;}
        // visited ve tekil istek sayıları korunur; sınır yalnız eşzamanlı kartlara uygulanır.
    }
    function attach(target,callbacks={}) {
        if(!target || target===container)return;
        if(container)reset(container);container=target;options=callbacks;
        target.addEventListener('scroll',()=>{
            if(!home()){refresh();return;}
            for(const record of records.values())if(near(record.card))request(record);
        },{passive:true});
    }
    for(const event of ['lessogro:ads-state','lessogro:ad-screen','lessogro:feed-ads-style','lessogro:boot-finished','lessogro:page-changed','lessogro:account-ready','online'])
        window.addEventListener(event,refresh);
    document.addEventListener('visibilitychange',refresh);
    window.StudyFeedAds=Object.freeze({attach,afterOrganic,reset,dispose,refresh,
        getState:()=>({configured:configured(),screenEligible:home(),organicCount:count,reserved:reservations,requests,active:records.size})});
})();
