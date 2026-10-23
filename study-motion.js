/* V80: decorative presentation only. No scores, content, network or storage writes. */
(() => {
    'use strict';
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
    const targets=new Map(), transitions=new Map(), observedContainers=new WeakSet();
    const connection=navigator.connection;
    // These are decorative backdrops, never scientific geometry or animated evidence.
    const themes=Object.freeze({Astronomi:'stars',Matematik:'lattice',Geometri:'lattice',
        Fizik:'light',Teknoloji:'light',Biyoloji:'canopy',Ekoloji:'canopy',Kimya:'spectrum'});
    const allowed=()=>!reduce.matches&&!connection?.saveData&&!document.hidden;
    function onPage(root) {
        const page=root.closest('.page');
        return root.isConnected&&(!page||page.classList.contains('active'))&&!root.closest('[hidden]');
    }
    function stopTransitions(root) {
        const list=transitions.get(root);if(!list)return;
        for(const a of list)a.cancel();transitions.delete(root);
    }
    function reconcile() {
        for(const [root,state] of targets) {
            if(!root.isConnected){observer?.unobserve(root);targets.delete(root);stopTransitions(root);continue;}
            const live=allowed()&&state.visible&&onPage(root);
            root.toggleAttribute('data-motion-active',live);
            if(!live)stopTransitions(root.closest('#cz-board')||root);
        }
    }
    const observer=window.IntersectionObserver?new IntersectionObserver(entries=>{
        for(const entry of entries){const state=targets.get(entry.target);if(state)state.visible=entry.isIntersecting&&entry.intersectionRatio>=state.threshold;}
        reconcile();
    },{threshold:[0,.15,.55,1]}):null;
    const cleanup=new MutationObserver(reconcile);
    function watch(root,threshold) {
        if(!observer)return; // Unsupported browsers retain the complete static design.
        const r=root.getBoundingClientRect();
        const clip=root.closest('#cz-stage,#reels-container')?.getBoundingClientRect()||{left:0,top:0,right:innerWidth,bottom:innerHeight};
        const area=Math.max(0,Math.min(r.right,clip.right,innerWidth)-Math.max(r.left,clip.left,0))*
            Math.max(0,Math.min(r.bottom,clip.bottom,innerHeight)-Math.max(r.top,clip.top,0));
        targets.set(root,{visible:r.width*r.height>0&&area/(r.width*r.height)>=threshold,threshold});observer.observe(root);
        const container=root.closest('#reels-container,#single-note-container,#cz-board');
        if(container&&!observedContainers.has(container)) {
            cleanup.observe(container,{childList:true});observedContainers.add(container);
        }
    }
    function mountFeed(root,note) {
        const theme=themes[note?.course],frame=root?.querySelector('.reel-media-frame');
        if(!theme||!frame||note.isQuiz||note.isEmpty||root.querySelector('video')||targets.has(root))return;
        const asset=window.LessogroLicensedMedia?.get(note);
        if(!asset||!window.KonuPikFeedDiagrams?.eligible(asset,asset.url))return;
        const layer=document.createElement('div');layer.className='feed-ambient feed-ambient-'+theme;
        layer.setAttribute('aria-hidden','true');layer.setAttribute('inert','');
        layer.append(document.createElement('i'),document.createElement('i'));
        frame.prepend(layer);root.dataset.motionTheme=theme;watch(root,.55);
    }
    const rows=box=>[...box.querySelectorAll('[data-lg-owner]')];
    function captureLeague(box,key) {
        if(!allowed()||!onPage(box)||box.dataset.motionBoardKey!==key)return null;
        const positions=new Map();
        for(const row of rows(box)) {
            const r=row.getBoundingClientRect();
            if(r.bottom>0&&r.top<innerHeight)positions.set(row.dataset.lgOwner,{x:r.x,y:r.y,rank:row.dataset.lgRank});
        }
        return positions;
    }
    function refreshLeague(box,key,before) {
        stopTransitions(box);box.dataset.motionBoardKey=key;
        const stage=box.querySelector('.lg-podium-stage');
        if(stage){if(before?.size)stage.dataset.rankUpdate='';watch(stage,.15);}
        if(!allowed()||!onPage(box))return;
        const animations=[];
        for(const row of rows(box)) {
            const previous=before?.get(row.dataset.lgOwner),r=row.getBoundingClientRect();
            if(!previous||previous.rank===row.dataset.lgRank||r.bottom<=0||r.top>=innerHeight)continue;
            const dx=Math.max(-64,Math.min(64,previous.x-r.x)),dy=Math.max(-64,Math.min(64,previous.y-r.y));
            if(Math.abs(dx)+Math.abs(dy)<1||typeof row.animate!=='function')continue;
            animations.push(row.animate([{transform:`translate(${dx}px,${dy}px)`,opacity:.75},
                {transform:'translate(0,0)',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.7,.2,1)'}));
        }
        if(animations.length) {
            transitions.set(box,animations);
            Promise.all(animations.map(a=>a.finished.catch(()=>{}))).then(()=>{
                if(transitions.get(box)===animations)transitions.delete(box);
            });
        }
        // Initial visibility is measured before the first observer delivery.
        reconcile();
    }
    function suspendLeague(box) {
        stopTransitions(box);
        for(const [root] of targets)if(box.contains(root))root.removeAttribute('data-motion-active');
    }
    // Page visibility and actual intersections govern playback, independently of audio.
    function pauseAll() {reconcile();if(!allowed())for(const root of transitions.keys())stopTransitions(root);}
    document.addEventListener('visibilitychange',pauseAll);
    window.addEventListener('pagehide',()=>{
        for(const root of targets.keys())root.removeAttribute('data-motion-active');
        for(const root of transitions.keys())stopTransitions(root);
    });
    window.addEventListener('pageshow',pauseAll);
    if(reduce.addEventListener)reduce.addEventListener('change',pauseAll);else reduce.addListener(pauseAll);
    connection?.addEventListener?.('change',pauseAll);
    window.StudyMotion=Object.freeze({mountFeed,captureLeague,refreshLeague,suspendLeague});
})();
