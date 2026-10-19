/* v55 — AdSense için tek ekran/içerik kapısı. Hesap ve içerik verisini değiştirmez.
 * Yalnız mevcut yayıncı ders kaydıyla eşleşen, okunabilir ana akış uygundur. */
(() => {
    'use strict';
    if(window.LessogroAdScreen)return;
    const registered=new WeakMap(),manualAds=new WeakMap();
    let bank=null,facts=new Map(),lastState='',frame=0;
    const overlaySelectors=[
        'dialog[open]','.safety-options','#toast.active',
        '#single-note-modal.active','#comments-modal.active','#settings-modal.active',
        '.course-search-overlay:not([hidden])','#owl-guide:not([hidden])',
        '.ask-overlay','.media-attribution.is-open',
        '#cz-resource-overlay:not([hidden])','#cz-ad-modal:not([hidden])'
    ].join(',');
    // Açık pencereler ilk animasyon karesinde viewport dışında/şeffaf olabilir.
    // Bu sırada da istek kapısı kapalıdır; animasyonlar değiştirilmez.
    function openOverlay(node) {
        return !!node && node.isConnected && !node.closest('[hidden],[aria-hidden="true"]');
    }
    function displayed(node) {
        return !!node && node.isConnected && !node.closest('[hidden],[aria-hidden="true"]')
            && getComputedStyle(node).display!=='none';
    }
    function visible(node) {
        if(!node || !node.isConnected || node.closest('[hidden],[inert],[aria-hidden="true"]'))return false;
        const style=getComputedStyle(node),rect=node.getBoundingClientRect();
        return style.display!=='none' && style.visibility!=='hidden' && Number(style.opacity)!==0
            && rect.width>0 && rect.height>0 && rect.bottom>0 && rect.right>0
            && rect.top<window.innerHeight && rect.left<window.innerWidth;
    }
    function publisherFact(note) {
        const source=window.StudyBank?.facts;
        if(!Array.isArray(source))return null;
        if(source!==bank){bank=source;facts=new Map(source.map(fact=>[fact.key,fact]));}
        if(!note || note.isQuiz || note.isEmpty)return null;
        const fact=facts.get(note.contentKey);
        return fact && fact.feedHidden!==true && fact.id===note.id && fact.course===note.course
            && typeof note.text==='string' && note.text.trim()
            && note.text===(fact.feedCard?.text || fact.text) ? fact : null;
    }
    const normalizeCopy=value=>String(value || '').replace(/^[-•]\s+/gm,'').replace(/\s+/g,' ').trim();
    function visibleCopy(node,expected){
        return expected.reading ? node.querySelector('.feed-copy-preview:not([hidden]),.feed-copy-full:not([hidden])') : node.querySelector(expected.copySelector);
    }
    function copyText(copy){
        return copy?.classList.contains('feed-copy-full') ? [...copy.querySelectorAll('p,li')].map(n=>n.textContent).join(' ') : copy?.textContent;
    }
    function register(node,note) {
        const fact=publisherFact(note);
        if(!fact || !node?.matches('.reel-item:not(.quiz-reel):not(.empty-reel)'))return false;
        const reading=!!node.querySelector('.feed-copy-preview');
        const intro=String(fact.feedCard?.intro || '').trim();
        const separateIntro=intro && !note.text.trimStart().startsWith(intro)?intro:'';
        const expectedText=reading ? [separateIntro,note.text].filter(Boolean).join(' ') : note.text;
        const copy=node.querySelector(reading ? '.feed-copy-preview' : fact.feedCard ? '.note-lesson-copy' : '.note-content');
        if(!copy || normalizeCopy(copy.textContent)!==normalizeCopy(expectedText))return false;
        registered.set(node,Object.freeze({key:fact.key,id:String(fact.id),course:fact.course,text:expectedText,reading,
            title:fact.feedCard?.title || '',copySelector:reading ? '.feed-copy-preview' : fact.feedCard ? '.note-lesson-copy' : '.note-content'}));
        node.dataset.publisherLesson=fact.key;node.dataset.publisherCourse=fact.course;
        // Aynı karede eklenen sonraki kart, eski false CSS kapısıyla sıfır
        // genişlikte reklam alanı oluşturmadan önce ekran durumunu eşitle.
        refresh();schedule();return true;
    }
    function isPublisherElement(node) {
        const expected=node && registered.get(node);
        if(!expected || !node.isConnected || !node.matches('.reel-item:not(.quiz-reel):not(.empty-reel)')
            || node.dataset.dbId!==expected.id || node.dataset.publisherLesson!==expected.key
            || node.dataset.publisherCourse!==expected.course
            || node.querySelector('.course-tag')?.textContent!==expected.course)return false;
        const copy=visibleCopy(node,expected);
        if(!copy || normalizeCopy(copyText(copy))!==normalizeCopy(expected.text)
            || expected.title && node.querySelector('.note-lesson-title')?.textContent!==expected.title
            || copy.closest('[hidden],[inert],[aria-hidden="true"]'))return false;
        // Komşu kartlar ekran dışında olabilir; fakat gerçek metin kutusu
        // CSS ile silinmiş/gizlenmiş veya yalnız boş bir yüzey olmamalıdır.
        const rect=copy.getBoundingClientRect();
        if(rect.width<=0 || rect.height<=0)return false;
        for(let current=copy;current && current!==node.parentElement;current=current.parentElement){
            const style=getComputedStyle(current);
            if(style.display==='none' || style.visibility==='hidden' || Number(style.opacity)===0)return false;
        }
        return true;
    }
    function registerAd(node,before,after) {
        if(!node?.matches('.feed-ad') || !isPublisherElement(before) || !isPublisherElement(after))return false;
        manualAds.set(node,{before,after});return true;
    }
    function isManualAd(node,feed) {
        const anchors=manualAds.get(node);
        return !!anchors && node.parentElement===feed && node.previousElementSibling===anchors.before
            && node.nextElementSibling===anchors.after && isPublisherElement(anchors.before) && isPublisherElement(anchors.after);
    }
    function readableInFeed(node,feed) {
        if(!isPublisherElement(node))return false;
        const copy=visibleCopy(node,registered.get(node)),rect=copy.getBoundingClientRect(),bounds=feed.getBoundingClientRect();
        const width=Math.min(rect.right,bounds.right,window.innerWidth)-Math.max(rect.left,bounds.left,0);
        const height=Math.min(rect.bottom,bounds.bottom,window.innerHeight)-Math.max(rect.top,bounds.top,0);
        return width>0 && height>0;
    }
    function reason() {
        if(!['/','/index.html'].includes(location.pathname) || location.search || location.hash)return 'not-main-document';
        if(document.hidden)return 'document-hidden';
        const root=document.documentElement,feed=document.getElementById('reels-container'),page=document.getElementById('reels-page');
        if(root.dataset.boot==='loading' || displayed(document.getElementById('study-boot')))return 'startup';
        if(root.dataset.accountPending==='true' || displayed(document.getElementById('account-sync-status')))return 'account-loading-or-error';
        if(displayed(document.getElementById('setup-page')))return 'authentication';
        if(!page?.classList.contains('active') || !visible(page) || !visible(feed))return 'not-home-feed';
        if(document.querySelector('.app-container[inert]') || feed.closest('[inert]'))return 'interaction-blocked';
        if(feed.classList.contains('refreshing') || feed.classList.contains('refresh-in')
            || feed.getAttribute('aria-busy')==='true')return 'feed-loading';
        if([...document.querySelectorAll(overlaySelectors)].some(openOverlay)
            || [...document.querySelectorAll('[role="dialog"],[role="alert"]')].some(displayed)
            || [...document.querySelectorAll('.media-tooltip')].some(visible)
            || matchMedia('(hover:hover) and (pointer:fine)').matches && document.querySelector('.media-attribution:hover'))return 'overlay';
        const lessons=[...feed.children].filter(isPublisherElement);
        if(!lessons.length)return 'no-publisher-lessons';
        // Hızlı soru/boş kart/kullanıcı gönderisi görünürken de reklam isteği yok.
        const bounds=feed.getBoundingClientRect();let winner=null,largest=0;
        for(const node of feed.children) {
            const rect=node.getBoundingClientRect();
            const pixels=Math.max(0,Math.min(bounds.bottom,rect.bottom,window.innerHeight)-Math.max(bounds.top,rect.top,0));
            if(pixels>largest){winner=node;largest=pixels;}
        }
        if(!winner || largest<=0)return 'no-visible-content';
        if(!readableInFeed(winner,feed) && !isManualAd(winner,feed))return 'not-lesson-content';
        return '';
    }
    function refresh() {
        const blocked=reason(),eligible=!blocked,signature=String(eligible)+':'+blocked;
        if(signature===lastState)return;
        lastState=signature;document.documentElement.dataset.feedAdsEligible=String(eligible);
        window.dispatchEvent(new CustomEvent('lessogro:ad-screen',{detail:{eligible,reason:blocked}}));
    }
    function schedule() {
        if(frame)return;frame=requestAnimationFrame(()=>{frame=0;refresh();});
    }
    const watched='#setup-page,#study-boot,#account-sync-status,#reels-container,.page,.app-container,'+
        '.reel-item,.feed-ad,.note-content,.note-lesson-copy,.note-lesson-title,.content-area,.course-tag,'+
        'dialog,.safety-options,[role="dialog"],[role="alert"],#toast,.course-search-overlay,#owl-guide,.ask-overlay,.media-attribution,.media-tooltip,'+
        '#cz-resource-overlay,#cz-ad-modal,#single-note-modal,#comments-modal,#settings-modal';
    const observer=new MutationObserver(changes=>{
        if(changes.some(change=>change.type==='childList'
            || change.type==='characterData' && change.target.parentElement?.closest('.note-content,.course-tag')
            || change.target.matches?.(watched)))schedule();
    });
    if(document.body)observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,
        attributeFilter:['class','style','hidden','inert','aria-hidden','aria-busy','open','data-db-id','data-publisher-lesson','data-publisher-course']});
    new MutationObserver(schedule).observe(document.documentElement,{attributes:true,
        attributeFilter:['data-boot','data-account-pending']});
    for(const event of ['lessogro:page-changed','lessogro:boot-finished','lessogro:account-ready',
        'lessogro:account-status','lessogro:auth-dialog','lessogro:feed-reset','lessogro:feed-category',
        'lessogro:feed-layout','pageshow','popstate','hashchange','online','offline','resize'])window.addEventListener(event,refresh);
    document.addEventListener('visibilitychange',refresh);
    for(const event of ['pointerover','pointerout','focusin','focusout','transitionend'])document.addEventListener(event,e=>{
        if(e.target.closest?.('.media-attribution')){refresh();schedule();}
    },{passive:true});
    document.getElementById('reels-container')?.addEventListener('scroll',schedule,{passive:true});
    window.LessogroAdScreen=Object.freeze({register,registerAd,isPublisherElement,isPublisherNote:note=>!!publisherFact(note),
        eligible:()=>!reason(),getState:()=>{const blocked=reason();return Object.freeze({eligible:!blocked,reason:blocked});},refresh});
    refresh();
})();
