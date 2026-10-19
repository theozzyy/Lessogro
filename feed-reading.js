/* Beş satır önizleme; tam metin aynı kartta ve tek akış kaydırıcısında. */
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
    function watchQuiz(node){const feed=node?.closest('#reels-container');if(!feed)return;quizRoots.add(node);quizSize?.observe(node);quizSize?.observe(feed);syncQuizSnap();}
    function surface(state,open){
        state.open=open;state.root.classList.toggle('is-copy-expanded',open);state.preview.hidden=open;state.full.hidden=!open;
        state.button.setAttribute('aria-expanded',String(open));state.label.textContent=open?'Daha az göster':'Daha fazla göster';
        if(open)expanded=state;else if(expanded===state)expanded=null;
    }
    function syncFeeds(){document.querySelectorAll('.reels-container').forEach(feed=>feed.classList.toggle('has-expanded-copy',!!expanded?.root.isConnected&&feed.contains(expanded.root)));}

    function fit(state){
        if(!state.root.isConnected || !state.target.getBoundingClientRect().width)return;
        const area=state.root.querySelector('.content-area');
        if(state.open){
            state.preview.hidden=true;state.full.hidden=false;
        }else{
            state.preview.hidden=false;state.full.hidden=true;
            state.button.hidden=state.preview.scrollHeight<=state.preview.clientHeight+2;
        }
        if(state.root.classList.contains('video-lesson-reel'))state.root.style.setProperty('--lesson-footer',Math.ceil(area.getBoundingClientRect().height)+48+'px');
    }
    function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{
        scheduled=false;for(const [root,state] of mounted){
            if(!root.isConnected){observer?.unobserve(state.target);mounted.delete(root);if(expanded===state)expanded=null;}else fit(state);
        }
        syncFeeds();
    });}
    const widths=new WeakMap();
    const observer=window.ResizeObserver?new ResizeObserver(entries=>{
        if(entries.some(entry=>{const width=entry.contentRect.width,old=widths.get(entry.target);widths.set(entry.target,width);return old!==width;}))schedule();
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
        const state={root,target,note,original,preview,full,button,label,open:false};
        button.addEventListener('click',event=>{
            event.stopPropagation();
            const feed=root.closest('.reels-container,#single-note-container'),open=!state.open;
            const anchor=!open&&feed&&root.getBoundingClientRect().top<feed.getBoundingClientRect().top?button:root;
            const before=anchor.getBoundingClientRect().top;
            if(open&&expanded&&expanded!==state)surface(expanded,false);
            if(open)root.querySelector('video')?.pause();
            surface(state,open);fit(state);syncFeeds();
            if(feed){const delta=anchor.getBoundingClientRect().top-before;if(Math.abs(delta)>.5)feed.scrollTop+=delta;}
            window.dispatchEvent(new Event('lessogro:feed-layout'));
        });
        row.append(button);target.append(preview,full,row);mounted.set(root,state);observer?.observe(target);schedule();document.fonts?.ready.then(schedule);
    }
    window.addEventListener('lessogro:feed-reset',()=>{if(expanded)surface(expanded,false);syncFeeds();schedule();});
    window.addEventListener('resize',()=>{schedule();syncQuizSnap();},{passive:true});
    window.LessogroFeedReading=Object.freeze({mount,paragraphs,refresh:schedule,watchQuiz});
})();
