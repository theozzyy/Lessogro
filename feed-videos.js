/* Gerçek yerel ders videoları. Reklam/ödül veya otomatik ses başlatmaz. */
(() => {
    'use strict';
    const settings=Object.freeze({everyOrganic:12});
    const entries=[
        {id:'uygun-bolge',key:'v64-matematik-uygun-bolge-q1',title:'Önce uygun bölge',base:'assets/video-v64/uygun-bolge',inventoryUrl:'gorsel-lisanslari-v64.html#videolar'},
        {id:'sql-belirsizlik',key:'v64-teknoloji-sql-uc-deger-q1',title:'Bilinmeyen yanlış değildir',base:'assets/video-v64/sql-belirsizlik',inventoryUrl:'gorsel-lisanslari-v64.html#videolar'},
        {id:'kaldirma',key:'v56-fizik-t01-q4',title:'Kaldırma kuvveti: neden yüzeriz?',base:'assets/video-v59/kaldirma'},
        {id:'pisagor',key:'legacy-10137',title:'Pisagor: önce hipotenüsü bul'},
        {id:'ohm',key:'science-fizik-ohm',title:'Ohm yasası: ne sabit?'},
        {id:'transkripsiyon',key:'science-biyoloji-transkripsiyon',title:'DNA’dan RNA’ya bilgi aktarımı'}
    ];
    const byKey=new Map(entries.map(entry=>[entry.key,Object.freeze(entry)]));
    const mounted=new Map(),seen=new Set(),recent=[];let normal=0,active=null;
    function select(pool,pick){
        if(normal>=settings.everyOrganic){
            let candidates=pool.filter(note=>byKey.has(note.contentKey) && !recent.includes(note.contentKey));
            const fresh=candidates.filter(note=>!seen.has(note.contentKey));
            if(fresh.length)candidates=fresh;
            if(candidates.length){
                const note=pick(candidates);seen.add(note.contentKey);normal=0;
                recent.push(note.contentKey);while(recent.length>settings.everyOrganic)recent.shift();
                return {...note,lessonVideo:byKey.get(note.contentKey)};
            }
        }
        const note=pick(pool);if(!note)return null;
        normal++;recent.push(note.contentKey);while(recent.length>settings.everyOrganic)recent.shift();
        return note;
    }
    function stopOthers(keep){for(const [root,video] of mounted){
        if(!root.isConnected){video.pause();video.removeAttribute('src');video.load();mounted.delete(root);}
        else if(root!==keep)video.pause();
    }}
    function activate(root){active=root?.classList.contains('video-lesson-reel')?root:null;stopOthers(active);}
    function mount(root,note){
        const entry=byKey.get(note?.contentKey),frame=root?.querySelector('.reel-media-frame');
        const owned=window.LessogroLicensedMedia?.version===60?window.LessogroLicensedMedia.get(note):null;
        const base=entry?.base||'assets/video-v57/'+entry?.id;
        if(!entry || !note.lessonVideo || !frame || owned?.video!==base+'.mp4' || owned?.url!==base+'-poster.jpg')return false;
        root.classList.add('video-lesson-reel');root.dataset.mediaState='video';
        frame.querySelector('.bg-media')?.remove();frame.querySelector('.play-indicator')?.remove();
        const video=document.createElement('video');video.className='lesson-video';video.controls=true;
        video.playsInline=true;video.preload='none';video.muted=true;video.defaultMuted=true;
        video.poster=base+'-poster.jpg';video.src=base+'.mp4';video.setAttribute('aria-label',entry.title+' · Türkçe yapay sesli ders');
        const track=document.createElement('track');track.kind='captions';track.srclang='tr';track.label='Türkçe';track.src=base+'.tr.vtt';video.append(track);
        const notice=document.createElement('p');notice.className='video-lesson-notice';notice.textContent='Türkçe yapay ses · Özgün hareketli şema';
        const links=document.createElement('div');links.className='video-lesson-links';
        for(const [label,url] of [['Metin dökümü',base+'-transcript.txt'],['Ses ve görüntü kaynakları',entry.inventoryUrl||(entry.base?'gorsel-lisanslari-v59.html#video-kaldirma':'gorsel-lisanslari.html#videolar-v57')]]){
            const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';links.append(a);
        }
        frame.prepend(video);(root.querySelector('.feed-copy-meta')||root.querySelector('.content-area'))?.append(notice,links);mounted.set(root,video);
        window.LessogroFeedReading?.refresh();
        const music=root.querySelector('.music-info');if(music)music.textContent='Yapay sesli Türkçe anlatım · Müzik içermez · DersKaydır Stüdyo';
        video.addEventListener('play',()=>{
            if(document.hidden || !root.classList.contains('active-reel')){video.pause();return;}
            active=root;stopOthers(root);window.LessogroAudio?.setFlowActive(false);
            root.classList.add('is-video-playing');
        });
        video.addEventListener('pause',()=>root.classList.remove('is-video-playing'));
        video.addEventListener('ended',()=>root.classList.remove('is-video-playing'));
        video.addEventListener('error',()=>{
            root.classList.remove('is-video-playing');
            video.hidden=true;notice.textContent='Ders videosu yüklenemedi. Metni okuyabilir veya yeniden deneyebilirsin.';
            if(!links.querySelector('button')){const retry=document.createElement('button');retry.type='button';retry.textContent='Videoyu yeniden yükle';retry.onclick=()=>{video.hidden=false;video.load();};links.append(retry);}
            window.LessogroFeedReading?.refresh();
        });
        return true;
    }
    let pending=false;
    function reconcile(){
        if(pending)return;pending=true;requestAnimationFrame(()=>{
            pending=false;
            const blocked=document.hidden || !document.getElementById('reels-page')?.classList.contains('active')
                || document.documentElement.dataset.boot==='loading'
                // Gizli arama katmanının içindeki dialog kendi display:block
                // değerini korur. Gerçekte çizilmeyen pencere videoyu durdurmaz.
                || [...document.querySelectorAll('.modal.active,[role="dialog"]:not([hidden]),dialog[open],.ask-overlay')].some(node=>node.getClientRects().length>0 && getComputedStyle(node).visibility!=='hidden' && !node.closest('[hidden],[aria-hidden="true"]'));
            if(blocked || !active?.classList.contains('active-reel'))activate(null);else stopOthers(active);
        });
    }
    document.addEventListener('visibilitychange',reconcile);window.addEventListener('pagehide',()=>activate(null));
    new MutationObserver(reconcile).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-hidden']});
    window.LessogroFeedVideos=Object.freeze({settings,select,mount,activate,entries:Object.freeze(entries)});
})();
