/* Yalnız Keşfet sunumu: kayıtlı ders metnini değiştirmeden beş satırlık önizleme. */
(() => {
    'use strict';
    const mounted=new Map();let expanded=null,id=0,scheduled=false;
    const paragraphs=value=>{
        const raw=String(value || '').trim();
        if(/\n\s*\n/.test(raw))return raw.split(/\n\s*\n/).filter(Boolean);
        const sentences=raw.match(/[\s\S]+?(?:[.!?]+(?=\s|$)|$)/g) || [raw],blocks=[];
        let current='';
        for(const sentence of sentences){
            if(current && (current+' '+sentence).length>260){blocks.push(current.trim());current='';}
            current+=(current?' ':'')+sentence.trim();
        }
        if(current)blocks.push(current.trim());return blocks;
    };
    function setOpen(state,open){
        if(open && expanded && expanded!==state)setOpen(expanded,false);
        state.open=open;state.root.classList.toggle('is-copy-expanded',open);
        state.preview.hidden=open;state.full.hidden=!open;
        state.button.setAttribute('aria-expanded',String(open));
        state.label.textContent=open?'Daha az göster':'Daha fazla göster';
        if(open)expanded=state;else if(expanded===state)expanded=null;
    }
    function measure(state){
        if(!state.root.isConnected || state.open)return;
        // Kısa metinde gizlenen önizlemeyi de yeni ekran genişliğinde ölç.
        state.preview.hidden=false;
        if(!state.preview.getBoundingClientRect().width)return;
        const needed=state.preview.scrollHeight>state.preview.clientHeight+2;
        state.button.hidden=!needed;state.preview.hidden=!needed;state.full.hidden=needed;
    }
    function schedule(){
        if(scheduled)return;scheduled=true;
        requestAnimationFrame(()=>{scheduled=false;for(const [root,state] of mounted){
            if(!root.isConnected){observer?.unobserve(state.target);mounted.delete(root);if(expanded===state)expanded=null;}
            else measure(state);
        }});
    }
    const observer=window.ResizeObserver?new ResizeObserver(schedule):null;
    function mount(target,note,root){
        if(!target || !root)return;
        target.replaceChildren();target.classList.add('feed-copy');
        if(note.cardTitle){const title=document.createElement('h3');title.className='note-lesson-title';title.textContent=note.cardTitle;target.append(title);}
        const tags=[note.level,...(note.exams || [])].filter(Boolean);
        if(tags.length){const meta=document.createElement('p');meta.className='note-lesson-level';meta.textContent=tags.join(' · ');target.append(meta);}
        const preview=document.createElement('p');preview.className='feed-copy-preview';
        const full=document.createElement('div');full.className='feed-copy-full';full.id='feed-copy-'+(++id);full.hidden=true;
        const intro=String(note.intro || '').trim(),text=String(note.text || '');
        const separateIntro=intro && !text.trimStart().startsWith(intro)?intro:'';
        preview.textContent=[separateIntro,text].filter(Boolean).join(' ');
        if(separateIntro){const p=document.createElement('p');p.className='feed-copy-intro';p.textContent=separateIntro;full.append(p);}
        for(const block of paragraphs(text)){
            const lines=block.split('\n').map(s=>s.trim()).filter(Boolean);
            if(lines.length>1 && lines.every(s=>/^[-•]\s+/.test(s))){
                const list=document.createElement('ul');for(const line of lines){const item=document.createElement('li');item.textContent=line.replace(/^[-•]\s+/,'');list.append(item);}full.append(list);
            }else{const p=document.createElement('p');p.textContent=block;full.append(p);}
        }
        const button=document.createElement('button');button.type='button';button.className='feed-read-more';button.hidden=true;
        button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',full.id);
        const label=document.createElement('span');label.textContent='Daha fazla göster';
        const chevron=document.createElement('span');chevron.className='feed-read-chevron';chevron.textContent='⌄';chevron.setAttribute('aria-hidden','true');button.append(label,chevron);
        const state={root,target,preview,full,button,label,open:false};
        button.addEventListener('click',event=>{
            event.stopPropagation();const wasOpen=state.open;setOpen(state,!wasOpen);
            if(wasOpen && root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start',behavior:'auto'});
        });
        target.append(preview,full,button);mounted.set(root,state);observer?.observe(target);schedule();
        document.fonts?.ready.then(schedule);
    }
    window.addEventListener('resize',schedule,{passive:true});
    new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
    window.LessogroFeedReading=Object.freeze({mount,paragraphs,refresh:schedule});
})();
