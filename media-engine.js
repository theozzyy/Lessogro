/* DersKaydır Medya Motoru
   Keşfet: yalnız V60 tek sahipli, dosya bazında onaylı görseller.
   Diğer mevcut ekranlar: eski katalog/fotoğraf/test gösterim akışı korunur. */
(() => {
    'use strict';
    const catalog=window.StudyMediaCatalog || {}, states=new WeakMap(), targets=new WeakMap();
    const tracked=new Set(), owners=new Map();
    const byId=new Map(StudyBank.facts.map(f=>[f.id,f.key]));
    const TIMEOUT=5000;
    let queue=null,queueJob=null,queueRetryAt=0,queueRetryTimer=null;
    // StudyMedia senkron hazırdır; ES module arkada açılırken konu şemaları görünür.
    function getQueue() {
        if(Date.now()<queueRetryAt)return Promise.resolve(null);
        if(!queueJob)queueJob=import('./image-loader.js').then(module=>{
            queue=module.imageQueue;window.StudyImageQueue=queue;schedule();return queue;
        }).catch(()=>{
            queueJob=null;queueRetryAt=Date.now()+5000;
            clearTimeout(queueRetryTimer);queueRetryTimer=setTimeout(schedule,5000);return null;
        });
        return queueJob;
    }
    let badgeId=0, scheduled=0;
    const keyOf=n=>String(n.contentKey || n.key || byId.get(n.id) || 'user-'+n.id);
    const alive=s=>!s.disposed && states.get(s.img)===s;
    const safeUrl=value=>{
        try {
            if(!value)return '';
            const u=new URL(value,document.baseURI);
            return ['https:','http:','blob:'].includes(u.protocol) || /^data:image\//.test(value) ? u.href : '';
        } catch {return '';}
    };
    const external=value=>/^https?:/.test(value) && new URL(value).origin!==location.origin;
    const licensed=(value,meta)=>{
        if(window.StudyMediaSources?.allow)return StudyMediaSources.allow(value,meta);
        // Kaynak doğrulayıcısı yüklenmediyse Wikimedia URL'sini hazır URL yolundan da açma.
        try{return !/wikimedia|wikipedia/i.test(String(meta?.provider || '')) &&
            !/(^|\.)(wikimedia|wikipedia)\.org$/i.test(new URL(value,document.baseURI).hostname);}catch{return false;}
    };
    function identity(value) {
        try {
            const u=new URL(value,document.baseURI), p=u.pathname.split('/').filter(Boolean);
            const special=p.findIndex(x=>/^Special:(FilePath|Redirect)$/i.test(x));
            const commons=p.indexOf('commons');
            const file=special>=0?p.slice(special+1).filter(x=>x!=='file').join('/'):
                commons>=0?p[commons+(p[commons+1]==='thumb'?4:3)]:'';
            return file?'commons:'+decodeURIComponent(file).normalize('NFC').replace(/_/g,' ').toLowerCase():
                u.origin+decodeURIComponent(u.pathname);
        } catch {return value;}
    }
    // Aynı medya iki ayrı içerik kimliğine verilirse ikinci içerik kendi ders temasını kullanır.
    for(const [key,entry] of Object.entries(catalog)) {
        for(const url of [entry.originalUrl,entry.bg,entry.videoUrl].filter(Boolean)) {
            const id=identity(url);if(!owners.has(id))owners.set(id,key);
        }
    }
    function own(url,key) {
        if(!url)return false;
        const id=identity(url), owner=owners.get(id);
        if(owner && owner!==key)return false;
        owners.set(id,key);return true;
    }
    function plain(value,max=120) {
        const doc=new DOMParser().parseFromString(String(value || ''),'text/html');
        doc.querySelectorAll('style,script,template').forEach(el=>el.remove());
        return (doc.body.textContent || '').replace(/[\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim().slice(0,max);
    }
    function cleanArtist(value) {
        const text=plain(value,Number.MAX_SAFE_INTEGER);
        if(/\.mw-parser|font-size|box-sizing/i.test(text))return '';
        // Hak sahibinin sağladığı yazar/attribution metnini kısaltma veya isim parçalarını silme.
        return text;
    }
    function cleanLicense(value) {
        const raw=plain(value,90);
        if(/^CC[ -]?BY[ -]?SA/i.test(raw))return raw.replace(/^CC[ -]?BY[ -]?SA/i,'CC BY-SA');
        if(/^CC[ -]?BY/i.test(raw))return raw.replace(/^CC[ -]?BY/i,'CC BY');
        if(/public domain|CC0/i.test(raw))return /CC0/i.test(raw)?'CC0':'Kamu malı';
        if(/no (known )?copyright restrictions|no restrictions/i.test(raw))return 'Bilinen telif kısıtlaması yok';
        return raw || 'Lisans bilgisi';
    }
    function closeBadges(except=null) {
        for(const s of tracked)if(s.badge && s.badge!==except) {
            s.badge.classList.remove('is-open');s.button.setAttribute('aria-expanded','false');
        }
    }
    function makeBadge(s) {
        const badge=document.createElement('div');badge.className='media-attribution';
        const button=document.createElement('button');button.type='button';button.className='media-info';
        button.setAttribute('aria-label','Görselin kaynağı ve lisansı');button.setAttribute('aria-expanded','false');
        // Testte kaynak URL'si, sanatçı ve açıklama da cevabı ele verebilir.
        badge.hidden=s.assessment && !s.answerRevealed;button.disabled=badge.hidden;
        const mark=document.createElement('span');mark.className='media-info-mark';mark.textContent='ⓘ';mark.setAttribute('aria-hidden','true');
        button.append(mark);
        const panel=document.createElement('div');panel.className='media-tooltip';panel.id='media-credit-'+(++badgeId);
        button.setAttribute('aria-controls',panel.id);panel.setAttribute('aria-label','Görsel bilgisi');
        button.addEventListener('click',e=>{
            if(s.assessment && !s.answerRevealed)return;
            e.stopPropagation();const open=!badge.classList.contains('is-open');closeBadges(badge);
            badge.classList.toggle('is-open',open);button.setAttribute('aria-expanded',String(open));
        });
        badge.addEventListener('pointerup',e=>e.stopPropagation());
        // Atıf paneli görsel katmanının içinde kalırsa ders metni panelin üstüne çizilir.
        badge.append(button,panel);s.root.append(badge);
        if(s.credit){s.credit.textContent='';s.credit.hidden=true;}
        Object.assign(s,{badge,button,panel});
    }
    function credit(s,meta,context='') {
        meta=window.KonuPikBrand?.ownCredit(meta)||meta;
        if(!alive(s))return;
        // Keşfet'te görsel yoksa lisanslı bir varlık varmış gibi bilgi düğmesi üretme.
        if(s.discover && !meta?.source) {
            s.badge.hidden=true;s.button.disabled=true;s.panel.replaceChildren();return;
        }
        s.meta=meta;s.creditContext=context;
        const withheld=s.assessment && !s.answerRevealed;
        s.badge.hidden=withheld;s.button.disabled=withheld;
        if(withheld) {
            s.badge.classList.remove('is-open');s.button.setAttribute('aria-expanded','false');
            s.panel.replaceChildren();return;
        }
        const author=cleanArtist(meta?.author), provider=plain(meta?.provider || 'DersKaydır',45);
        const license=cleanLicense(meta?.license), line=document.createElement('div');line.className='media-credit-line';
        const label=author && author!==provider?author+' · '+provider:provider;
        line.textContent='Görsel: '+label+' ('+license+')';
        const children=[line];
        if(s.discover && s.root.dataset.feedVisual==='diagram') {
            const presentation=document.createElement('small');
            presentation.textContent='Gösterimde özgün SVG’nin renk/kontrast sunumu güçlendirilir, boş dış payları azaltılır ve uygulamaya ait marka DersKaydır olarak gösterilir. Konu etiketleri, şekil oranları ve kaynak dosyası korunur.';
            children.push(presentation);
        }
        if(provider==='Wikimedia Commons') {
            const title=plain(meta?.title || window.StudyMediaSources?.commonsFile?.(meta?.source,true,true),Number.MAX_SAFE_INTEGER);
            if(title){const name=document.createElement('small');name.textContent='Dosya: '+title;children.push(name);}
            for(const value of [meta?.credit,meta?.copyright,meta?.usageTerms]) {
                const text=plain(value,Number.MAX_SAFE_INTEGER);
                if(text){const notice=document.createElement('small');notice.textContent=text;children.push(notice);}
            }
        }
        if(context){const note=document.createElement('small');note.textContent=plain(context,130);children.push(note);}
        const links=document.createElement('div');links.className='media-credit-links';
        for(const [label,url] of [['Kaynak',meta?.source],['Lisans',meta?.licenseUrl]]) {
            const href=safeUrl(url);if(!/^https?:/.test(href))continue;
            const a=document.createElement('a');a.textContent=label;a.href=href;a.target='_blank';a.rel='noopener noreferrer';links.append(a);
        }
        if(links.children.length)children.push(links);
        if(s.discover && meta?.inventoryUrl) {
            const a=document.createElement('a');a.href=meta.inventoryUrl;a.textContent='Görsel lisans envanteri';
            a.className='media-inventory-link';children.push(a);
        }
        if(provider==='Wikimedia Commons' || provider==='Unsplash') {
            const fit=s.video?.classList.contains('media-ready')?'cover':s.photo?.style.objectFit || s.entry?.fit || 'cover';
            const changes=document.createElement('small');changes.textContent=s.discover?
                'Görsel orantısı korunur; mevcut kart hareketi sırasında çerçeve kenarı sınırlanabilir.':fit==='contain'?
                'Ekrana uyması için ölçeklendi; bu görünümde kırpma uygulanmaz.':
                'Ekrana uyması için ölçeklendi; kapak görünümünde kenarlar ekran oranına göre kırpılabilir.';
            children.push(changes);
            if(window.StudyMediaSources?.licenseFor?.(meta)?.shareAlike) {
                const shareAlike=document.createElement('small');
                shareAlike.textContent='ShareAlike: Bu görselin DersKaydır tarafından yapılan uyarlamaları aynı lisansla paylaşılır; lisans bağlantısı yukarıdadır.';
                children.push(shareAlike);
            }
            const previous=plain(meta?.changes,Number.MAX_SAFE_INTEGER);
            if(previous){const notice=document.createElement('small');notice.textContent=(s.discover?'Kullanılan dosya ve gösterim: ':'Kaynakta belirtilen önceki değişiklikler: ')+previous;children.push(notice);}
        }
        s.panel.replaceChildren(...children);
    }
    const localCredit={provider:'DersKaydır',license:'Konu şeması'};
    function local(s) {
        if(!alive(s))return;
        s.img.hidden=true;s.img.removeAttribute('src');s.img.onload=null;s.img.onerror=null;
        s.img.classList.add('media-fallback');s.root.dataset.mediaState='theme';
        // Bu kapsam yalnız Keşfet kartlarıdır. Eski ders/test verisi ve diğer
        // ekranların medya akışı korunur. Belirsiz görsel yerine metin kartı kalır.
        if(s.discover) {
            s.root.dataset.mediaState=s.entry?'licensed-pending':'text';
            if(s.schematic){s.schematic.remove();s.schematic=null;}
            if(s.entry)credit(s,s.entry.attribution,s.entry.context);
            else {s.badge.hidden=true;s.button.disabled=true;s.panel.replaceChildren();}
            return;
        }
        if(!s.schematic && !s.quiz && (!s.assessment || s.answerRevealed) && window.StudyFallback &&
            (s.root.matches('.reel-item') || s.started || s.landscape)) {
            s.schematic=document.createElement('div');s.schematic.className='media-schematic';
            StudyFallback.mount(s.schematic,s.note,{landscape:s.landscape});
            s.root.insertBefore(s.schematic,s.img);
        }
        if(s.schematic)s.schematic.hidden=s.quiz || s.assessment && !s.answerRevealed;
        if(!s.video?.classList.contains('media-ready') && !s.photo?.classList.contains('media-ready'))
            credit(s,s.schematic?localCredit:{provider:'DersKaydır',license:'CSS ders teması'},
                s.schematic?(s.entry?.topic || s.note.topic || s.note.course)+' için konu çizimi':s.note.course+' için renk teması');
    }
    async function photoFor(s,task={}) {
        // Dinamik Commons araması, eski uzak URL/önbellek, kullanıcı yüklemesi
        // veya SVG fallback Keşfet için bu sınırdan geçemez.
        if(s.discover)return window.LessogroLicensedMedia?.version===60?window.LessogroLicensedMedia.photo(s.note):null;
        const avoid=task.avoidUrls || new Set();
        const candidate=(value,meta,fit)=>{
            const url=safeUrl(value);
            if(!url || avoid.has(url) || /\/assets\/media\//i.test(url) || !licensed(url,meta) || !own(url,s.key))return null;
            return {url,originalUrl:url,meta,fit:fit || 'cover'};
        };
        const meta=s.note.mediaAttribution || s.entry?.attribution || {provider:'Paylaşan kullanıcı',license:'Paylaşım görseli'};
        // Kartta açıkça verilen yüksek kaliteli URL API çözümünü beklemez.
        for(const value of [s.note.originalUrl,s.entry?.originalUrl]) {
            const photo=candidate(value,meta,s.entry?.fit);if(photo)return photo;
        }
        if(s.entry) {
            const resolved=await StudyMediaSources.resolve(s.entry,s.key,task.priority || (()=>queue?.priority(s.key) || 0));
            if(resolved) {
                for(const value of [resolved.originalUrl,resolved.url]) {
                    const photo=candidate(value,resolved.attribution,resolved.fit);
                    if(photo){s.note.bg=photo.url;return photo;}
                }
                // Yalnız gerçek onerror sonrası adresi tekrar çöz; yavaş indirme başarısız sayılmaz.
                if(avoid.has(resolved.originalUrl || resolved.url))StudyMediaSources.invalidate(s.key);
            }
        }
        return candidate(s.note.bg || s.note.img,meta,s.entry?.fit);
    }
    function releasePhoto(s) {
        window.KonuPikFeedDiagrams?.clear(s.root);
        s.version++;
        if(s.photo){s.photo.onload=null;s.photo.onerror=null;s.photo.removeAttribute('src');s.photo.remove();s.photo=null;}
        s.primaryMeta=null;s.phase='theme';
        if(alive(s))local(s);
    }
    function renderPhoto(s,snapshot) {
        if(!alive(s) || s.quiz || !s.started || !visible(s) || snapshot?.status!=='ready')return;
        const photo=snapshot.photo,url=safeUrl(photo?.originalUrl || photo?.url);if(!url)return;
        if(s.discover) {
            // Eski Commons doğrulayıcısı uzak dosya adı bekler. Yerel kopyalar
            // yalnız kendi manifest URL'si VE donmuş atıf kaydıyla eşleşebilir;
            // profil/test için eski doğrulama gevşetilmez.
            const approved=window.LessogroLicensedMedia?.version===60?window.LessogroLicensedMedia.photo(s.note):null;
            if(!approved || url!==approved.url || photo.meta!==approved.meta)return;
        } else if(!licensed(url,photo?.meta))return;
        if(s.photo?.getAttribute('src')===url)return;
        releasePhoto(s);const generation=++s.version;
        const image=new Image();s.photo=image;s.phase='loading';s.root.dataset.mediaState='loading';
        image.className='media-photo opacity-0';image.alt=s.discover?s.entry.topic:'';
        if(!s.discover)image.setAttribute('aria-hidden','true');
        image.loading='eager';image.decoding='async';
        image.setAttribute('fetchpriority',s.root.classList.contains('active-reel')?'high':'low');
        image.style.objectFit=photo.fit || 'cover';image.style.filter='none';
        image.classList.toggle('media-fit-contain',photo.fit==='contain');
        const valid=()=>alive(s) && generation===s.version && s.photo===image;
        const ready=()=>{
            if(!valid() || !image.complete || !image.naturalWidth || !image.naturalHeight)return;
            image.onload=null;image.onerror=null;
            // DOM kopyası yalnız paylaşılan bitmap tamamlandıktan sonra açılır.
            // Offscreen bitmap browser HTTP cache üzerinden tekrar kullanılabilir.
            s.phase='ready';image.classList.remove('opacity-0');image.classList.add('media-ready','opacity-100');
            s.root.dataset.mediaState='ready';s.primaryMeta=photo.meta || localCredit;
            if(s.discover)window.KonuPikFeedDiagrams?.mount(s.root,image,s.entry,url);
            if(!s.video?.classList.contains('media-ready'))credit(s,s.primaryMeta,s.discover?s.entry?.context || '':'');
        };
        image.onload=ready;image.onerror=()=>{
            if(!valid())return;releasePhoto(s);queue?.rejectReady(s.key,url);
        };
        s.img.insertAdjacentElement('afterend',image);image.src=url;
        queueMicrotask(()=>{if(valid() && image.complete){if(image.naturalWidth)ready();else {releasePhoto(s);queue?.rejectReady(s.key,url);}}});
    }
    function unsubscribePhoto(s) {
        s.subscribeVersion=(s.subscribeVersion || 0)+1;
        s.subscription?.();s.subscription=null;s.subscriptionJob=null;s.snapshot=null;
    }
    async function subscribePhoto(s) {
        if(s.discover && !s.entry)return;
        if(s.entry?.localOnly)return;
        if(!alive(s) || s.subscription || s.subscriptionJob)return s.subscriptionJob;
        const token=s.subscribeVersion=(s.subscribeVersion || 0)+1;
        const job=getQueue().then(loader=>{
            if(!loader || !alive(s) || token!==s.subscribeVersion || s.subscription)return;
            s.subscription=loader.subscribe(s.key,task=>photoFor(s,task),snapshot=>{
                if(!alive(s))return;
                s.snapshot=snapshot;
                if(snapshot.status==='ready')renderPhoto(s,snapshot);
                else if(snapshot.status==='error' || snapshot.status==='idle') {
                    if(!s.photo?.classList.contains('media-ready')){s.phase='theme';local(s);}
                }
            },()=>{
                if(!alive(s) || !s.started || !visible(s))return 0;
                if(s.root.matches('.reel-item'))return s.root.classList.contains('active-reel')?3:0;
                // Profil thumbnail'ları birer birer; açık test görseli önceliklidir.
                return s.landscape?2:1;
            });
        });
        s.subscriptionJob=job;
        return job.finally(()=>{if(s.subscriptionJob===job)s.subscriptionJob=null;});
    }
    function prefetch(s) {if(alive(s))subscribePhoto(s).then(()=>queue?.refresh());}
    function showPhoto(s) {
        if(!alive(s) || !s.started)return;
        subscribePhoto(s).then(()=>{if(alive(s)){renderPhoto(s,queue?.peek(s.key));queue?.refresh();}});
    }
    // Sponsor kartları organik beşli pencereyi daraltmaz; diğer UI kardeşleri de sayılmaz.
    function nextContentRoots(container) {
        const roots=[];
        for(let next=container.nextElementSibling;next && roots.length<5;next=next.nextElementSibling) {
            if(next.matches('.feed-ad,[data-feed-ad]'))continue;
            if(next.matches('.reel-item') || targets.has(next))roots.push(next);
        }
        return roots;
    }
    function prefetchNext(container) {
        if(!container || document.hidden)return;
        const active=targets.get(container);if(!active || !alive(active))return;
        const next=[];
        // Beş içerik sayılır; görseli olmayan boş kart gereksiz iş oluşturmaz.
        for(const sibling of nextContentRoots(container)) {
            const state=targets.get(sibling);if(state && alive(state)){next.push(state);subscribePhoto(state);}
        }
        subscribePhoto(active);
        getQueue().then(loader=>{
            if(loader && alive(active) && active.root.classList.contains('active-reel') && visible(active))
                loader.setWindow(active.key,next.map(state=>state.key));
        });
    }
    function visible(s) {
        if(!s.img.isConnected || document.hidden)return false;
        const rect=s.root.getBoundingClientRect();
        return rect.width>0 && rect.height>0 && rect.bottom>0 && rect.right>0 && rect.top<innerHeight && rect.left<innerWidth;
    }
    function wantsVideo(s) {
        // Gerçek, izinli anlatım dosyaları ayrıca eklenmeden eski katalogdaki
        // sessiz klip veya uzak video alanları Keşfet'te kendiliğinden oynatılmaz.
        if(s.discover)return false;
        return alive(s) && !s.quiz && !s.landscape && s.root.matches('.reel-item') &&
            !!(s.entry?.videoUrl || s.note.videoUrl || s.note.video) &&
            !document.hidden && visible(s) &&
            s.root.classList.contains('active-reel') && !s.root.classList.contains('paused');
    }
    function stopVideo(s,release=false) {
        clearTimeout(s.videoTimer);clearTimeout(s.stallTimer);
        s.videoTimer=null;s.stallTimer=null;
        if(!s.video)return;
        s.video.pause();s.video.classList.remove('media-ready');
        if(release){s.video.removeAttribute('src');s.video.load();s.videoStarted=false;}
        if(alive(s))credit(s,s.primaryMeta || localCredit,s.entry?.context);
    }
    function videoFailure(s) {
        if(!alive(s))return;
        s.videoFailed=true;stopVideo(s,true); // Aynı kartta sürekli hata/yeniden oynatma döngüsü yok.
    }
    function playVideo(s) {
        const video=s.video;if(!video || !wantsVideo(s))return;
        if(!video.paused && video.readyState>=3)return;
        if(!s.videoTimer)s.videoTimer=setTimeout(()=>videoFailure(s),TIMEOUT);
        const token=++s.playVersion;
        let attempt;try{attempt=video.play();}catch{videoFailure(s);return;}
        if(attempt?.then)attempt.then(()=>{
            if(!alive(s) || token!==s.playVersion)return;
            if(!wantsVideo(s)){stopVideo(s);return;}
        }).catch(()=>{if(alive(s) && token===s.playVersion)videoFailure(s);});
    }
    function startVideo(s) {
        if(s.videoFailed || !wantsVideo(s))return;
        const url=safeUrl(s.entry?.videoUrl || s.note.videoUrl || s.note.video);
        const meta=s.entry?.videoAttribution || s.note.videoAttribution;
        if(!url || !licensed(url,meta) || !own(url,s.key))return;
        if(!s.video) {
            const video=document.createElement('video');video.className='media-video';
            video.muted=true;video.defaultMuted=true;video.loop=true;video.playsInline=true;video.preload='none';
            video.setAttribute('muted','');video.setAttribute('playsinline','');video.setAttribute('aria-hidden','true');
            video.setAttribute('disablepictureinpicture','');
            video.addEventListener('error',()=>videoFailure(s));
            video.addEventListener('playing',()=>{
                if(!alive(s))return;
                if(!wantsVideo(s)){stopVideo(s);return;}
                clearTimeout(s.videoTimer);clearTimeout(s.stallTimer);s.videoTimer=null;s.stallTimer=null;video.classList.add('media-ready');
                credit(s,s.entry?.videoAttribution || s.note.videoAttribution || {provider:'DersKaydır',license:'Video kaynağı'});
            });
            const stall=()=>{
                if(!wantsVideo(s))return;
                video.classList.remove('media-ready');credit(s,s.primaryMeta || localCredit);
                clearTimeout(s.stallTimer);s.stallTimer=setTimeout(()=>videoFailure(s),TIMEOUT);
            };
            video.addEventListener('waiting',stall);video.addEventListener('stalled',stall);
            s.img.insertAdjacentElement('afterend',video);s.video=video;
        }
        if(!s.videoStarted) {
            s.videoStarted=true;s.video.src=url;s.video.preload='metadata';
            s.videoTimer=setTimeout(()=>videoFailure(s),TIMEOUT);
        }
        playVideo(s);
    }
    function activity() {
        scheduled=0;let winner=null,photoWinner=null;
        // Tek görünür reel video oynatır. Modal reel varsa o önceliklidir.
        for(const s of tracked) {
            if(!s.img.isConnected){s.dispose();continue;}
            if(s.root.matches('.reel-item') && s.root.classList.contains('active-reel') && visible(s)) {
                if(!photoWinner || s.root.dataset.id?.startsWith('modal_'))photoWinner=s;
            }
            if(wantsVideo(s)) {
                if(!winner || s.root.dataset.id?.startsWith('modal_'))winner=s;
            }
        }
        const upcoming=new Set();
        if(photoWinner) {
            for(const next of nextContentRoots(photoWinner.root)) {
                const state=targets.get(next);if(state)upcoming.add(state);
            }
        }
        for(const s of tracked) {
            const moving=s.root.matches('.reel-item') && visible(s) && !document.hidden &&
                s.root.classList.contains('active-reel') && !s.root.classList.contains('paused');
            s.root.classList.toggle('media-moving',moving);
            const active=s.root.classList.contains('active-reel') && visible(s);
            if(active && !s.wasActive){if(!s.started)start(s);else showPhoto(s);}
            if(s.started && visible(s) && !s.subscription && !s.subscriptionJob)showPhoto(s);
            if(s.started && visible(s))renderPhoto(s,queue?.peek(s.key) || s.snapshot);
            else if(s.photo)releasePhoto(s); // Gizli profil/modal/önceki kartın DOM bitmap'ini bırak.
            if(!visible(s) && !upcoming.has(s) && (s.subscription || s.subscriptionJob))unsubscribePhoto(s);
            s.wasActive=active;
            if(s===winner)startVideo(s);else if(s.video && (!s.video.paused || s.video.classList.contains('media-ready')))stopVideo(s);
        }
        if(photoWinner)prefetchNext(photoWinner.root);
        else {queue?.setWindow(null);queue?.refresh();}
    }
    function schedule(){if(!scheduled)scheduled=requestAnimationFrame(activity);}
    function start(s) {
        if(!alive(s) || !s.img.isConnected || s.started)return;
        s.started=true;lazyObserver?.unobserve(s.root);local(s);
        if(s.quiz)prefetch(s);else showPhoto(s);
        schedule();
    }
    const lazyObserver=window.IntersectionObserver?new IntersectionObserver(entries=>{
        for(const e of entries)if(e.isIntersecting){const s=targets.get(e.target);if(s)start(s);}
    },{rootMargin:navigator.connection?.saveData?'0px':'180px 0px'}):null;
    const playbackObserver=window.IntersectionObserver?new IntersectionObserver(()=>schedule(),{threshold:[0,.6,1]}):null;
    function mount(img,note,options={}) {
        if(!img || !note)return;
        states.get(img)?.dispose();
        const root=img.closest('.reel-item,.grid-note,figure') || img.parentElement;
        const contentKey=keyOf(note), discover=root.matches('.reel-item') && options.assessment!==true;
        // Profil/test aynı içerik anahtarını kullansa bile Keşfet'e eski medya
        // kuyruğundan doğrulanmamış bir bitmap taşınamaz.
        const key=discover?'licensed-feed:'+contentKey:contentKey;
        const approved=window.LessogroLicensedMedia?.version===60?window.LessogroLicensedMedia:null;
        const entry=discover?approved?.get(note) || null:catalog[contentKey];
        const s={img,note,key,entry,root,discover,credit:options.credit,quiz:!!options.quiz,landscape:root.matches('figure'),
            assessment:options.assessment===true,answerRevealed:options.answerRevealed===true,
            started:false,disposed:false,phase:'theme',wasActive:false,version:0,playVersion:0,videoStarted:false,videoFailed:false};
        states.set(img,s);targets.set(root,s);tracked.add(s);
        root.classList.add('media-surface');root.classList.toggle('licensed-discover',discover);
        if(discover)root.dataset.feedVisual=window.KonuPikFeedDiagrams?.eligible(entry,entry?.url)?'diagram':'photo';
        root.style.background=discover?'linear-gradient(160deg,#121a1b,#0b0e0f)':entry?.gradient || note.gradient ||
            'radial-gradient(ellipse at 35% 20%,#30506e,transparent 70%),linear-gradient(140deg,#243848,#142332)';
        img.loading=options.lazy===false?'eager':'lazy';img.decoding='async';
        img.alt=s.assessment && !s.answerRevealed?'Soruya ait görsel':
            s.quiz?note.course+' için ders teması':(entry?.topic || note.topic || note.course)+' ile ilgili görsel';
        if(s.assessment) {img.removeAttribute('title');img.removeAttribute('aria-label');}
        makeBadge(s);
        if(discover && !entry){
            s.missing=document.createElement('p');s.missing.className='lesson-visual-missing';
            s.missing.textContent='Bu dersin görseli hazırlanıyor.';
            (root.querySelector('.reel-media-frame') || root).append(s.missing);
        }
        local(s);
        s.dispose=()=>{
            if(s.disposed)return;s.disposed=true;s.version++;s.playVersion++;
            window.KonuPikFeedDiagrams?.clear(root);
            unsubscribePhoto(s);stopVideo(s,true);s.video?.remove();s.photo?.removeAttribute('src');s.photo?.remove();s.badge?.remove();s.schematic?.remove();s.missing?.remove();
            img.onload=null;img.onerror=null;lazyObserver?.unobserve(root);playbackObserver?.unobserve(root);
            tracked.delete(s);states.delete(img);if(targets.get(root)===s)targets.delete(root);
        };
        playbackObserver?.observe(root);
        if(options.lazy!==false && lazyObserver)lazyObserver.observe(root);
        else requestAnimationFrame(()=>start(s));
    }
    function warm(container){
        if(navigator.connection?.saveData || document.hidden)return;
        const s=container && targets.get(container);
        if(s)prefetch(s); // Eski API korunur; asıl beşli pencere activity/prefetchNext ile seçilir.
    }
    function reveal(img) {
        const s=states.get(img);if(!s)return;
        s.quiz=false;releasePhoto(s);if(s.started)showPhoto(s);schedule();
    }
    // Görseli yeniden indirmeden, yalnız bu test sorusunun metadata kilidini açar.
    function setAssessmentRevealed(img,revealed) {
        const s=states.get(img);if(!s || !alive(s) || !s.assessment)return;
        s.answerRevealed=revealed===true;
        img.alt=s.answerRevealed?(s.entry?.topic || s.note.topic || s.note.course)+' ile ilgili görsel':'Soruya ait görsel';
        s.badge.classList.remove('is-open');s.button.setAttribute('aria-expanded','false');
        if(!s.photo?.classList.contains('media-ready'))local(s);
        credit(s,s.meta || localCredit,s.creditContext || '');
    }
    document.addEventListener('pointerdown',e=>{if(!e.target.closest('.media-attribution'))closeBadges();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBadges();});
    document.addEventListener('visibilitychange',schedule);
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('scroll',schedule,{passive:true,capture:true});
    navigator.connection?.addEventListener?.('change',schedule);
    // Sayfa/modal kapanınca gizli akışın kuyruğunu ve DOM bitmap'lerini serbest bırak.
    if(window.MutationObserver)new MutationObserver(records=>{
        if(records.some(r=>r.type==='childList' || r.target.matches?.('.reel-item,.page,.full-screen-modal,.profile-content') &&
            (!r.oldValue || ['active-reel','paused','active'].some(c=>r.oldValue.split(/\s+/).includes(c)!==r.target.classList.contains(c)))))schedule();
    }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
    window.addEventListener('online',()=>{
        for(const s of tracked)if(visible(s) && s.started){
            if(s.phase!=='ready')showPhoto(s);s.videoFailed=false;
            if(s.quiz)prefetch(s);
        }
        schedule();
    });
    window.StudyMedia={mount,warm,reveal,setAssessmentRevealed,prefetchNext,preview:n=>{
        const entry=catalog[keyOf(n)],meta=n.mediaAttribution || entry?.attribution;
        return [n.originalUrl,entry?.originalUrl,entry?.bg,n.bg,n.img].find(value=>value && licensed(value,meta)) || '';
    },
        get:n=>catalog[keyOf(n)] || null};
})();
