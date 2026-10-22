/* V69 tek panel okuma sözleşmesi: FEED-READING-CONTRACT.md. */
(() => {
    'use strict';
    const mounted=new Map(),quizRoots=new Set();let expanded=null,id=0,scheduled=false,quizFrame=0;
    const paragraphs=value=>String(value||'').trim().split(/\n\s*\n/).filter(Boolean);
    function syncQuizSnap(){
        if(quizFrame)return;quizFrame=requestAnimationFrame(()=>{
            quizFrame=0;const feed=document.getElementById('reels-container');if(!feed)return;
            let tall=false;for(const node of quizRoots){if(!node.isConnected){quizSize?.unobserve(node);quizRoots.delete(node);}else if(node.getBoundingClientRect().height>feed.clientHeight+2)tall=true;}
            feed.classList.toggle('has-tall-quiz',tall);
        });
    }
    const quizSize=window.ResizeObserver?new ResizeObserver(syncQuizSnap):null;
    const visibility=window.IntersectionObserver?new IntersectionObserver(entries=>{
        if(expanded&&entries.some(entry=>entry.target===expanded.root&&entry.intersectionRatio<.01)){
            const old=expanded;surface(old,false);syncFeeds();fit(old);
        }
    },{threshold:[0,.01]}):null;
    function watchQuiz(node){const feed=node?.closest('#reels-container');if(!feed)return;quizRoots.add(node);quizSize?.observe(node);quizSize?.observe(feed);syncQuizSnap();}
    function surface(state,open){
        state.open=open;state.root.classList.toggle('is-copy-expanded',open);state.preview.hidden=open;state.full.hidden=!open;
        state.button.setAttribute('aria-expanded',String(open));state.label.textContent=open?'Daha az göster':'Daha fazla göster';
        if(open)expanded=state;else if(expanded===state)expanded=null;
    }
    function syncFeeds(){
        document.querySelectorAll('.reels-container').forEach(feed=>feed.classList.toggle('has-expanded-copy',!!expanded?.root.isConnected&&feed.contains(expanded.root)));
        document.documentElement.toggleAttribute('data-feed-copy-open',!!expanded?.root.isConnected&&!!expanded.root.closest('#reels-page.active'));
    }
    function pixels(value){
        const number=parseFloat(value)||0;
        return value.trim().endsWith('rem')?number*(parseFloat(getComputedStyle(document.documentElement).fontSize)||16):number;
    }
    function headerHeight(root){return root.closest('#reels-page')?document.getElementById('top-controls')?.getBoundingClientRect().height||0:44;}
    function fitExpanded(state,area){
        const {root,target}=state,css=getComputedStyle(root),top=headerHeight(root),bottom=parseFloat(css.paddingBottom)||48;
        const mediaMin=pixels(css.getPropertyValue('--feed-copy-media-min'))||48;
        const preferredMedia=Math.max(mediaMin,Math.min(220,root.clientHeight*.26));
        let available=root.clientHeight-top-preferredMedia-bottom-8;
        const minimum=pixels(css.getPropertyValue('--feed-copy-min-size'))||10;
        const step=parseFloat(css.getPropertyValue('--feed-copy-step'))||.25;
        const maximum=Math.max(minimum,state.previewSize-.25);
        const fits=()=>area.getBoundingClientRect().height<=available+.25 && target.scrollWidth<=target.clientWidth+1;
        root.style.setProperty('--feed-copy-header',top+'px');
        const setSize=size=>root.style.setProperty('--feed-copy-size',size+'px');
        // Önce rahat punto ile görsele ayrılan alanı koru; dar/kısa ekranda
        // görseli asgari alana kadar azalt, sonra en büyük sığan puntoyu bul.
        setSize(Math.min(maximum,Math.max(minimum,12)));
        if(!fits())available=root.clientHeight-top-mediaMin-bottom-8;
        let low=Math.floor(minimum/step),high=Math.floor(maximum/step),best=low;
        while(low<=high){const mid=Math.floor((low+high)/2);setSize(mid*step);if(fits()){best=mid;low=mid+1;}else high=mid-1;}
        setSize(best*step);
        const mediaHeight=root.clientHeight-bottom-area.getBoundingClientRect().height-top-8;
        root.style.setProperty('--feed-copy-media-height',Math.max(0,mediaHeight)+'px');
        root.style.setProperty('--feed-copy-caption-top',(root.clientHeight-bottom-area.getBoundingClientRect().height)+'px');
        root.dataset.readingFit=fits()?'fit':'overflow';
    }

    function fit(state){
        if(!state.root.isConnected || !state.target.getBoundingClientRect().width)return;
        const area=state.root.querySelector('.content-area');
        if(state.open){
            state.preview.hidden=true;state.full.hidden=false;
            fitExpanded(state,area);
        }else{
            state.preview.hidden=false;state.full.hidden=true;
            state.root.style.removeProperty('--feed-copy-size');
            state.previewSize=parseFloat(getComputedStyle(state.target).fontSize);
            let lines=state.root.classList.contains('video-lesson-reel')?2:5;
            state.root.style.setProperty('--feed-copy-preview-lines',lines);
            state.button.hidden=false;
            const available=state.root.clientHeight-headerHeight(state.root)-48;
            while(area.getBoundingClientRect().height>available&&lines>1)state.root.style.setProperty('--feed-copy-preview-lines',--lines);
            state.button.hidden=state.preview.scrollHeight<=state.preview.clientHeight+2;
        }
        if(state.root.classList.contains('video-lesson-reel'))state.root.style.setProperty('--lesson-footer',Math.ceil(area.getBoundingClientRect().height)+48+'px');
        // A diagram gets the actual free space above this same card's copy.
        // This changes neither the card height nor the action rail position.
        if(state.root.dataset.feedVisual==='diagram') {
            const top=headerHeight(state.root)+8;
            const end=area.getBoundingClientRect().top-state.root.getBoundingClientRect().top-12;
            const rail=state.root.querySelector(':scope > .actions');
            const railTop=rail?rail.getBoundingClientRect().top-state.root.getBoundingClientRect().top:Infinity;
            state.root.style.setProperty('--feed-visual-top',top+'px');
            state.root.style.setProperty('--feed-visual-height',Math.max(0,end-top)+'px');
            state.root.style.setProperty('--feed-visual-right',end>railTop?'68px':'12px');
        }
    }
    function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{
        scheduled=false;for(const [root,state] of mounted){
            if(!root.isConnected){observer?.unobserve(state.target);observer?.unobserve(root);visibility?.unobserve(root);mounted.delete(root);if(expanded===state)expanded=null;}else fit(state);
        }
        syncFeeds();
    });}
    const dimensions=new WeakMap();
    const observer=window.ResizeObserver?new ResizeObserver(entries=>{
        let changed=false;for(const entry of entries){const size=entry.contentRect.width+':'+(mounted.has(entry.target)?entry.contentRect.height:0);if(dimensions.get(entry.target)!==size)changed=true;dimensions.set(entry.target,size);}if(changed)schedule();
    }):null;
    function mount(target,note,root){
        if(!target||!root)return;target.replaceChildren();target.classList.add('feed-copy');
        const intro=String(note.intro||'').trim(),text=String(note.text||'').trim();
        const original=[intro&&!text.startsWith(intro)?intro:'',text].filter(Boolean).join('\n\n');
        const preview=document.createElement('p');preview.className='feed-copy-preview';preview.textContent=original;
        const full=document.createElement('div');full.className='feed-copy-full';full.id='feed-copy-'+(++id);full.hidden=true;
        for(const block of paragraphs(original)){const p=document.createElement('p');p.textContent=block;full.append(p);}
        const row=document.createElement('div');row.className='feed-copy-controls';
        const button=document.createElement('button');button.type='button';button.className='feed-read-more';button.hidden=true;button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',full.id);
        const label=document.createElement('span');label.textContent='Daha fazla göster';button.append(label);
        const footer=document.createElement('div');footer.className='feed-reading-footer';
        const meta=document.createElement('div');meta.className='feed-copy-meta';
        const area=target.closest('.content-area');
        for(const node of area.querySelectorAll('.music-info,.img-credit'))meta.append(node);
        footer.append(row,meta);
        const state={root,target,note,original,preview,full,button,label,open:false,previewSize:16,footer,meta};
        button.addEventListener('click',event=>{
            event.stopPropagation();
            const feed=root.closest('.reels-container,#single-note-container'),open=!state.open;
            const before=feed?.scrollTop;
            if(open&&expanded&&expanded!==state)surface(expanded,false);
            if(open)root.querySelector('video')?.pause();
            surface(state,open);syncFeeds();fit(state);
            if(feed&&Math.abs(feed.scrollTop-before)>.5)feed.scrollTop=before;
            window.dispatchEvent(new Event('lessogro:feed-layout'));
        });
        row.append(button);target.append(preview,full);target.after(footer);mounted.set(root,state);observer?.observe(target);observer?.observe(root);visibility?.observe(root);schedule();document.fonts?.ready.then(schedule);
    }
    window.addEventListener('lessogro:feed-reset',()=>{if(expanded)surface(expanded,false);syncFeeds();schedule();});
    window.addEventListener('resize',()=>{schedule();syncQuizSnap();},{passive:true});
    document.fonts?.addEventListener('loadingdone',schedule);
    window.addEventListener('lessogro:page-changed',event=>{if(event.detail?.page!=='reels'&&expanded){const old=expanded;surface(old,false);syncFeeds();fit(old);}});
    const header=document.getElementById('top-controls');if(header&&window.ResizeObserver)new ResizeObserver(schedule).observe(header);
    window.LessogroFeedReading=Object.freeze({mount,paragraphs,refresh:schedule,watchQuiz});
})();
