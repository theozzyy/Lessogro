/* V64: beş satır önizleme; tam metin aynı kartta, yalnız akış kayar. */
(() => {
    'use strict';
    const mounted=new Map(),quizRoots=new Set();let expanded=null,id=0,scheduled=false,quizFrame=0,detail=null,opener=null;
    const paragraphs=value=>String(value||'').trim().split(/\n\s*\n/).filter(Boolean);
    const sentences=(value,language='tr')=>{
        const text=String(value||'').replace(/\s+/g,' ').trim();
        if(window.Intl?.Segmenter)return [...new Intl.Segmenter(language,{granularity:'sentence'}).segment(text)].map(x=>x.segment.trim());
        return text.match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g)||[text];
    };
    function concise(text,limit,language){
        const result=[];for(const sentence of sentences(text,language)){
            if(result.length && [...result,sentence].join(' ').length>limit)break;
            result.push(sentence);if(result.join(' ').length>=limit || result.length===3)break;
        }
        return result.join(' ');
    }
    function syncQuizSnap(){
        if(quizFrame)return;quizFrame=requestAnimationFrame(()=>{
            quizFrame=0;const feed=document.getElementById('reels-container');if(!feed)return;
            let tall=false;for(const node of quizRoots){if(!node.isConnected){quizSize?.unobserve(node);quizRoots.delete(node);}else if(node.getBoundingClientRect().height>feed.clientHeight+2)tall=true;}
            feed.classList.toggle('has-tall-quiz',tall);
        });
    }
    const quizSize=window.ResizeObserver?new ResizeObserver(syncQuizSnap):null;
    function watchQuiz(node){const feed=node?.closest('#reels-container');if(!feed)return;quizRoots.add(node);quizSize?.observe(node);quizSize?.observe(feed);syncQuizSnap();}
    function makeDetail(){
        if(detail)return detail;
        detail=document.createElement('dialog');detail.className='feed-lesson-detail';detail.setAttribute('aria-labelledby','feed-detail-title');
        const close=document.createElement('button');close.type='button';close.className='feed-detail-close';close.textContent='Derse dön';close.addEventListener('click',()=>detail.close());
        const article=document.createElement('article');detail.append(close,article);document.body.append(detail);
        detail.addEventListener('close',()=>{opener?.focus({preventScroll:true});window.dispatchEvent(new Event('lessogro:feed-layout'));});
        return detail;
    }
    function showDetail(state){
        const dialog=makeDetail(),article=dialog.querySelector('article');article.replaceChildren();opener=state.detailButton;
        const h=document.createElement('h2');h.id='feed-detail-title';h.textContent=state.note.cardTitle||state.note.topic||state.note.course;article.append(h);
        const meta=document.createElement('p');meta.className='feed-detail-meta';meta.textContent=[state.note.course,state.note.level,...(state.note.exams||[])].filter(Boolean).join(' · ');article.append(meta);
        for(const block of paragraphs(state.original)){const p=document.createElement('p');p.textContent=block;article.append(p);}
        if(state.note.source){const a=document.createElement('a');a.href=state.note.source;a.textContent='Bilginin kaynağını aç';a.target='_blank';a.rel='noopener noreferrer';article.append(a);}
        window.LessogroFeedVideos?.activate(null);dialog.showModal();dialog.scrollTop=0;
    }
    function surface(state,open){
        state.open=open;state.root.classList.toggle('is-copy-expanded',open);state.preview.hidden=open;state.full.hidden=!open;
        state.button.setAttribute('aria-expanded',String(open));state.label.textContent=open?'Daha az göster':'Daha fazla göster';
        state.detailButton.hidden=true;
        if(open)expanded=state;else if(expanded===state)expanded=null;
        document.querySelectorAll('.reels-container').forEach(feed=>feed.classList.toggle('has-expanded-copy',!!expanded?.root.isConnected&&feed.contains(expanded.root)));
    }
    function fit(state){
        if(!state.root.isConnected || !state.target.getBoundingClientRect().width)return;
        const area=state.root.querySelector('.content-area'),root=state.root.getBoundingClientRect();
        const feed=state.root.closest('.reels-container,#single-note-container');
        const top=Math.max(Math.min(140,root.height*.25),root.height*(state.root.classList.contains('video-lesson-reel')?.48:.28));
        const budget=Math.max(130,(feed?.clientHeight||root.height)-top-32);
        if(state.open){
            state.summary.hidden=true;state.detailButton.hidden=true;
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
        document.querySelectorAll('.reels-container').forEach(feed=>feed.classList.toggle('has-expanded-copy',!!expanded?.root.isConnected&&feed.contains(expanded.root)));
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
        const summary=document.createElement('p');summary.hidden=true;full.append(summary);
        for(const block of paragraphs(original)){const p=document.createElement('p');p.textContent=block;full.append(p);}
        const row=document.createElement('div');row.className='feed-copy-controls';
        const button=document.createElement('button');button.type='button';button.className='feed-read-more';button.hidden=true;button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',full.id);
        const label=document.createElement('span');label.textContent='Daha fazla göster';button.append(label);
        const detailButton=document.createElement('button');detailButton.type='button';detailButton.className='feed-full-lesson';detailButton.textContent='Tam dersi oku';detailButton.hidden=true;detailButton.setAttribute('aria-haspopup','dialog');
        const state={root,target,note,original,preview,full,summary,button,label,detailButton,open:false};
        button.addEventListener('click',event=>{event.stopPropagation();const feed=root.closest('.reels-container'),before=root.getBoundingClientRect().top,open=!state.open;if(open&&expanded&&expanded!==state)surface(expanded,false);surface(state,open);fit(state);if(feed){const delta=root.getBoundingClientRect().top-before;if(Math.abs(delta)>1)feed.scrollTop+=delta;}window.dispatchEvent(new Event('lessogro:feed-layout'));});
        detailButton.addEventListener('click',event=>{event.stopPropagation();showDetail(state);});
        row.append(button,detailButton);target.append(preview,full,row);mounted.set(root,state);observer?.observe(target);schedule();document.fonts?.ready.then(schedule);
    }
    window.addEventListener('resize',()=>{schedule();syncQuizSnap();},{passive:true});
    window.LessogroFeedReading=Object.freeze({mount,paragraphs,refresh:schedule,watchQuiz});
})();
