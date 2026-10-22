/* Presentation only: existing, locally licensed original SVGs. No lesson data,
   new image, remote media or scientific geometry is generated here. */
(() => {
    'use strict';
    const NS='http://www.w3.org/2000/svg', jobs=new WeakMap();
    const elements=new Set(['svg','g','defs','marker','linearGradient','radialGradient','stop','path','rect','circle','ellipse','line','polyline','polygon','text','tspan','title','desc']);
    const attributes=new Set(('xmlns viewBox width height x y x1 x2 y1 y2 cx cy r rx ry d points transform fill stroke stroke-width stroke-linecap stroke-linejoin stroke-dasharray stroke-dashoffset stroke-miterlimit fill-rule clip-rule opacity fill-opacity stroke-opacity font-family font-size font-weight font-style font-variant text-anchor dominant-baseline alignment-baseline baseline-shift textLength lengthAdjust rotate letter-spacing word-spacing xml:space dy dx id marker-start marker-mid marker-end markerWidth markerHeight refX refY orient markerUnits gradientUnits gradientTransform offset stop-color stop-opacity preserveAspectRatio paint-order shape-rendering vector-effect pathLength role aria-labelledby').split(' '));
    const gold=new Set(['#d5b765','#eac56a','#e5bc61','#edc56d','#efc76d','#e9c36d','#f7d780','#efc55d','#f3c63d','#f6c64f','#aa6919','#b56c22','#b57b24']);
    const blue=new Set(['#81b9df','#8bbada','#91c9ed','#8dc8ed','#7bbbec','#8ebff2','#8abaf4','#127c9f','#147c9f','#3589a2']);
    const teal=new Set(['#76c4a4','#78c5a4','#83bea0','#79d8bd','#82d4c0','#14798b','#6aa88d','#536c60']);
    const coral=new Set(['#e99091','#ec9d9a','#bc443c']);
    const dark=new Set(['#101b19','#101614','#172623','#192c26','#0d171c','#13242b','#101c20','#19342d','#0d1c1b','#071115','#142a29','#18312d','#101b23','#13232d','#071217','#102d43','#152b37','#173241','#16323d','#163541','#263a45','#24343e']);
    const pale=new Set(['#fff','#ffffff','#faf8f1','#f7f5ef','#d3e5ee']);
    const muted=new Set(['#8eaa9b','#b5c5cb','#afbdc6','#aebbb5','#abbdb8','#c6d0ca','#a4b8b0','#abc0bd','#a6bac4','#aebcca','#c4ced0','#5b6c75','#526d70']);
    const edges=new Set(['#30443b','#3a5147','#385653']);
    const ink=new Set(['#f0f1ec','#edf0ec','#eef1ed','#eee8d8','#e9eeea','#f1f3eb','#e9f0f1','#eaf0f3']);
    const canvasRect=(n,svg,box)=>n.localName==='rect' && n.parentNode===svg && !n.hasAttribute('transform') &&
        (Number(n.getAttribute('x'))||0)===box[0] && (Number(n.getAttribute('y'))||0)===box[1] &&
        Number(n.getAttribute('width'))>=box[2]*.99 && Number(n.getAttribute('height'))>=box[3]*.99 &&
        (!n.hasAttribute('stroke')||n.getAttribute('stroke')==='none');
    function colour(value,tag,attribute) {
        const c=value.toLowerCase(),text=tag==='text'||tag==='tspan';
        if(gold.has(c))return '#ffd166';
        if(blue.has(c))return '#5bd2ff';
        if(teal.has(c))return '#49dec7';
        if(coral.has(c))return '#ff9386';
        if(ink.has(c)||muted.has(c))return text?'#e7f1fa':attribute==='stroke'?'#b9d4e9':'#c3d9e7';
        if(edges.has(c))return attribute==='stroke'?'#47758e':'#17344b';
        if(dark.has(c))return text?'#edf6ff':attribute==='stroke'?'#6cddf3':'#102237';
        if(pale.has(c))return text?'#f5f9ff':attribute==='stroke'?'#78c9e8':'#102237';
        return value;
    }
    function eligible(entry,url) {
        try {
            const u=new URL(url,document.baseURI);
            const source=new URL(entry?.attribution?.source,document.baseURI);
            const generator=source.origin===location.origin && ['/tools/build-unique-diagrams-v60.cjs','/tools/v61/render-diagrams.cjs'].includes(source.pathname) &&
                entry?.contentKeys?.includes(decodeURIComponent(source.hash.slice(1)));
            return entry?.kind==='original-diagram' && ['LicenseRef-Lessogro-Original','LicenseRef-KonuPik-Original'].includes(entry.attribution?.license) &&
                u.origin===location.origin && /^\/assets\/(?:diagrams-v\d+|lessons-v\d+)\/[^/]+\.svg$/.test(u.pathname) &&
                new URL(entry.url,document.baseURI).href===u.href && (source.href===u.href || generator);
        } catch {return false;}
    }
    function safeSvg(text) {
        const source=new DOMParser().parseFromString(text,'image/svg+xml');
        const svg=source.documentElement;
        if(svg.localName!=='svg'||svg.namespaceURI!==NS||source.querySelector('parsererror'))return null;
        // Fail closed: do not execute or partially reconstruct unknown SVG features.
        for(const node of svg.querySelectorAll('*'))if(!elements.has(node.localName))return null;
        for(const node of [svg,...svg.querySelectorAll('*')]) {
            for(const attribute of [...node.attributes]) {
                if(!attributes.has(attribute.name)||/url\((?!#[\w:.-]+\))/.test(attribute.value))node.removeAttributeNode(attribute);
            }
        }
        const box=svg.getAttribute('viewBox')?.trim().split(/[\s,]+/).map(Number);
        if(!box||box.length!==4||box.some(n=>!Number.isFinite(n))||box[2]<=0||box[3]<=0)return null;
        // The card owns its decorative canvas; retain every educational shape.
        for(const n of svg.children)if(canvasRect(n,svg,box)) {
            n.setAttribute('data-diagram-canvas','');
            n.setAttribute('fill','none');n.setAttribute('stroke','none');
        }
        const prefix='kp-diagram-'+crypto.randomUUID()+'-';
        const ids=new Map([...svg.querySelectorAll('[id]')].map(n=>[n.id,prefix+n.id]));
        for(const node of [svg,...svg.querySelectorAll('*')])for(const a of [...node.attributes]) {
            if(a.name==='id')node.setAttribute(a.name,ids.get(a.value));
            else if(a.name==='aria-labelledby')node.setAttribute(a.name,a.value.split(/\s+/).map(id=>ids.get(id)||id).join(' '));
            else if(a.value.startsWith('url(#'))node.setAttribute(a.name,a.value.replace(/url\(#([^)]*)\)/g,(_,id)=>'url(#'+ids.get(id)+')'));
            else if(['fill','stroke','stop-color'].includes(a.name))node.setAttribute(a.name,colour(a.value,node.localName,a.name));
        }
        window.DersKaydirBrand?.ownDiagram(svg);
        svg.setAttribute('preserveAspectRatio','xMidYMid meet');
        svg.setAttribute('aria-hidden','true');svg.removeAttribute('role');svg.removeAttribute('aria-labelledby');
        return {svg,box};
    }
    function trimWhitespace(svg,box) {
        // Uniformly scale the same drawing. Keep every label, legend and credit;
        // exclude only a full-canvas background and non-rendered definitions.
        let bounds=null;const inverse=svg.getCTM()?.inverse();if(!inverse)return;
        for(const n of svg.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon,text')) {
            if(n.closest('defs,marker'))continue;
            if(n.hasAttribute('data-diagram-canvas'))continue;
            let b,m;try{b=n.getBBox();m=inverse.multiply(n.getCTM());}catch{continue;}
            if(!b.width&&!b.height)continue;
            const points=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(m));
            for(const p of points)bounds=bounds?{x:Math.min(bounds.x,p.x),y:Math.min(bounds.y,p.y),right:Math.max(bounds.right,p.x),bottom:Math.max(bounds.bottom,p.y)}:{x:p.x,y:p.y,right:p.x,bottom:p.y};
        }
        if(!bounds)return;
        const pad=20,x=bounds.x-pad,y=bounds.y-pad;
        const right=bounds.right+pad,bottom=bounds.bottom+pad;
        if(right>x&&bottom>y)svg.setAttribute('viewBox',[x,y,right-x,bottom-y].join(' '));
    }
    function clear(root) {
        const job=jobs.get(root);if(!job)return;
        job.controller.abort();job.layer.remove();jobs.delete(root);root.classList.remove('has-diagram-surface');
    }
    function mount(root,image,entry,url) {
        clear(root);if(!eligible(entry,url)||!root.classList.contains('reading-reel'))return;
        const frame=root.querySelector('.reel-media-frame');if(!frame)return;
        const layer=document.createElement('div');layer.className='feed-diagram-surface';layer.setAttribute('aria-hidden','true');
        const job={layer,controller:new AbortController()};jobs.set(root,job);
        fetch(url,{credentials:'same-origin',signal:job.controller.signal}).then(r=>r.ok?r.text():Promise.reject()).then(text=>{
            if(jobs.get(root)!==job||!image.isConnected||!root.isConnected)return;
            const drawing=safeSvg(text);if(!drawing)return;
            layer.append(drawing.svg);frame.append(layer);
            trimWhitespace(drawing.svg,drawing.box);
            root.classList.add('has-diagram-surface');
        }).catch(()=>{}); // Original image remains visible on unsupported/error paths.
    }
    window.KonuPikFeedDiagrams=Object.freeze({mount,clear,eligible});
})();
