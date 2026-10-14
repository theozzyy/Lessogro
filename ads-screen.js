/* v54 — AdSense için tek ekran/içerik kapısı. Hesap ve içerik verisini değiştirmez.
 * Yalnız mevcut yayıncı ders kaydıyla eşleşen, okunabilir ana akış uygundur. */
(() => {
    'use strict';
    if(window.LessogroAdScreen)return;
    const registered=new WeakMap();
    let bank=null,facts=new Map(),lastState='',frame=0;
    const overlaySelectors=[
        'dialog[open]','[role="dialog"][aria-modal="true"]',
        '#single-note-modal.active','#comments-modal.active','#settings-modal.active',
        '.course-search-overlay:not([hidden])','#owl-guide:not([hidden])',
        '.ask-overlay','.media-attribution.is-open',
        '#cz-resource-overlay:not([hidden])','#cz-ad-modal:not([hidden])'
    ].join(',');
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
    function register(node,note) {
        const fact=publisherFact(note);
        if(!fact || !node?.matches('.reel-item:not(.quiz-reel):not(.empty-reel)'))return false;
        registered.set(node,fact.key);node.dataset.publisherLesson=fact.key;schedule();return true;
    }
    function isPublisherElement(node) {
        return !!node && registered.has(node) && node.isConnected
            && node.matches('.reel-item:not(.quiz-reel):not(.empty-reel)')
            && !!node.querySelector('.note-content')?.textContent?.trim();
    }
    function reason() {
        if(!['/','/index.html'].includes(location.pathname) || location.search || location.hash)return 'not-main-document';
        if(document.hidden)return 'document-hidden';
        const root=document.documentElement,feed=document.getElementById('reels-container'),page=document.getElementById('reels-page');
        if(root.dataset.boot==='loading' || visible(document.getElementById('study-boot')))return 'startup';
        if(root.dataset.accountPending==='true' || visible(document.getElementById('account-sync-status')))return 'account-loading-or-error';
        if(visible(document.getElementById('setup-page')))return 'authentication';
        if(!page?.classList.contains('active') || !visible(page) || !visible(feed))return 'not-home-feed';
        if(document.querySelector('.app-container[inert]') || feed.closest('[inert]'))return 'interaction-blocked';
        if(feed.classList.contains('refreshing') || feed.classList.contains('refresh-in')
            || feed.getAttribute('aria-busy')==='true')return 'feed-loading';
        if([...document.querySelectorAll(overlaySelectors)].some(visible))return 'overlay';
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
        if(winner.dataset.feedAd!=='true' && !isPublisherElement(winner))return 'not-lesson-content';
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
        '.reel-item,.feed-ad,dialog,[role="dialog"],.course-search-overlay,#owl-guide,.ask-overlay,.media-attribution,'+
        '#cz-resource-overlay,#cz-ad-modal,#single-note-modal,#comments-modal,#settings-modal';
    const observer=new MutationObserver(changes=>{
        if(changes.some(change=>change.type==='childList' || change.target.matches?.(watched)))schedule();
    });
    if(document.body)observer.observe(document.body,{subtree:true,childList:true,attributes:true,
        attributeFilter:['class','style','hidden','inert','aria-hidden','aria-busy','open']});
    new MutationObserver(schedule).observe(document.documentElement,{attributes:true,
        attributeFilter:['data-boot','data-account-pending']});
    for(const event of ['lessogro:page-changed','lessogro:boot-finished','lessogro:account-ready',
        'lessogro:account-status','lessogro:auth-dialog','lessogro:feed-reset','lessogro:feed-category',
        'lessogro:feed-layout','pageshow','popstate','hashchange','online','offline','resize'])window.addEventListener(event,refresh);
    document.addEventListener('visibilitychange',refresh);
    document.getElementById('reels-container')?.addEventListener('scroll',schedule,{passive:true});
    window.LessogroAdScreen=Object.freeze({register,isPublisherElement,isPublisherNote:note=>!!publisherFact(note),
        eligible:()=>!reason(),getState:()=>{const blocked=reason();return Object.freeze({eligible:!blocked,reason:blocked});},refresh});
    refresh();
})();
