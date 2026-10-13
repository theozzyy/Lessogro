# Lessogro v49 — Eksiksiz değişen web dosyaları

Bu reklam güncellemesi için yeni SQL veya Cron yoktur. Gerçek In-feed kodu henüz verilmedi: birim kapalı ve slot/layoutKey boştur. README.md kurulum ve izin açıklamasını oku. Aşağıdaki dosyaları bütünüyle değiştir; eski işlevlerin altına ikinci kopya ekleme.

## dersreels/ads-config.js

```javascript
/* AdSense site kodu ve In-feed birimi ayrı ayarlardır.
 * Gerçek In-feed kodu gelene kadar reklam kartı ve reklam isteği kapalıdır. */
(() => {
    'use strict';
    window.LessogroAdConfig = Object.freeze({
        client:'ca-pub-2289264236304057',
        productionOrigins:Object.freeze(['https://lessogro.vercel.app']),
        siteCodeEnabled:true,
        inFeed:Object.freeze({
            enabled:false,
            slot:'',
            layoutKey:'',
            everyOrganic:6,
            minOrganicGap:3,
            maxUnitsPerPage:3,
            fillTimeoutMs:20000
        })
    });
})();
```

## dersreels/ads-site.js

```javascript
/* Tek ortak <head> yükleyicisi. Reklam hatası uygulamanın açılışını durdurmaz.
 * İzin köprüsü gerçek CMP kararını iletir; yerel tercihler izin sayılmaz. */
(() => {
    'use strict';
    if(window.LessogroAds)return;
    const raw=window.LessogroAdConfig || {}, unit=raw.inFeed || {};
    const integer=(value,fallback,min,max)=>Number.isInteger(value)?Math.min(max,Math.max(min,value)):fallback;
    const origins=Array.isArray(raw.productionOrigins)?raw.productionOrigins.flatMap(value=>{
        try {
            const url=new URL(value);
            return url.protocol==='https:' && url.origin===value && !/^(localhost|127\.|\[::1\])/.test(url.hostname)?[value]:[];
        } catch {return [];}
    }):[];
    const settings=Object.freeze({
        client:typeof raw.client==='string' && /^ca-pub-\d{16}$/.test(raw.client)?raw.client:'',
        productionOrigins:Object.freeze([...new Set(origins)]),
        siteCodeEnabled:raw.siteCodeEnabled===true,
        inFeed:Object.freeze({
            enabled:unit.enabled===true,
            slot:typeof unit.slot==='string' && /^\d{1,20}$/.test(unit.slot)?unit.slot:'',
            layoutKey:typeof unit.layoutKey==='string'?unit.layoutKey.trim():'',
            everyOrganic:integer(unit.everyOrganic,6,3,100),
            minOrganicGap:integer(unit.minOrganicGap,3,3,100),
            maxUnitsPerPage:integer(unit.maxUnitsPerPage,3,1,10),
            fillTimeoutMs:integer(unit.fillTimeoutMs,20000,5000,60000)
        })
    });
    const SDK='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
    let loaded=false, problem='', loadJob=null, bridge=null, unsubscribe=null;
    let bridgeFailed=false, consent={adRequestsAllowed:false,personalizedAdsAllowed:false}, lastState='';
    function isProduction() {
        try {
            const native=!!window.cordova || !!window.Capacitor &&
                (typeof window.Capacitor.isNativePlatform==='function'?window.Capacitor.isNativePlatform():
                    typeof window.Capacitor.getPlatform==='function' && window.Capacitor.getPlatform()!=='web');
            return !native && location.protocol==='https:' && settings.productionOrigins.includes(location.origin);
        } catch {return false;}
    }
    function validUnit() {
        return settings.inFeed.enabled && !!settings.inFeed.slot && !!settings.inFeed.layoutKey;
    }
    function allowed() {
        return isProduction() && settings.siteCodeEnabled && !!settings.client && loaded && validUnit() && consent.adRequestsAllowed;
    }
    function setRequestGate() {
        // SDK yüklenmeden duraklatılır; gerçek birim ve izin yoksa bu kilit açılmaz.
        if(!isProduction() && !window.adsbygoogle)return true;
        try {
            const ads=window.adsbygoogle=window.adsbygoogle || [];
            ads.pauseAdRequests=allowed()?0:1;
            ads.requestNonPersonalizedAds=consent.personalizedAdsAllowed?0:1;
            return true;
        } catch {problem='request-gate-unavailable';loaded=false;return false;}
    }
    function snapshot() {
        return Object.freeze({
            production:isProduction(),loaded,problem,
            consent:Object.freeze({...consent}),canRequest:allowed(),
            unitReady:validUnit(),consentBridgeReady:!!bridge && !bridgeFailed
        });
    }
    function emit(force=false) {
        const state=snapshot(), signature=JSON.stringify(state);
        if(!force && signature===lastState)return;
        lastState=signature;
        window.dispatchEvent(new CustomEvent('lessogro:ads-state',{detail:state}));
    }
    function readConsent() {
        consent={adRequestsAllowed:false,personalizedAdsAllowed:false};
        if(!bridge || bridgeFailed)return;
        try {
            const state=bridge.getState();
            if(!state || typeof state.adRequestsAllowed!=='boolean' || typeof state.personalizedAdsAllowed!=='boolean')return;
            consent={adRequestsAllowed:state.adRequestsAllowed,personalizedAdsAllowed:state.personalizedAdsAllowed};
        } catch {consent={adRequestsAllowed:false,personalizedAdsAllowed:false};}
    }
    function attachBridge() {
        let next=null;
        try {
            const candidate=window.LessogroAdConsent;
            if(candidate && typeof candidate.getState==='function' && typeof candidate.subscribe==='function')next=candidate;
        } catch {next=null;}
        if(next===bridge)return;
        try {unsubscribe?.();}catch{}
        unsubscribe=null;bridge=next;bridgeFailed=false;
        if(!bridge)return;
        try {
            const off=bridge.subscribe(()=>refreshConsent());
            if(typeof off==='function')unsubscribe=off;
        } catch {bridgeFailed=true;}
    }
    function refreshConsent() {
        attachBridge();readConsent();setRequestGate();emit();
    }
    function canRequest() {
        // Abonelik olayı izin verisi değildir; her istekte son CMP kararını tekrar oku.
        refreshConsent();return allowed();
    }
    function getState() {refreshConsent();return snapshot();}
    function findScript() {
        const scripts=[];
        for(const script of document.querySelectorAll('script[src]')) {
            try {
                const url=new URL(script.src,document.baseURI);
                if(url.hostname==='pagead2.googlesyndication.com' && url.pathname==='/pagead/js/adsbygoogle.js')scripts.push({script,url});
            } catch {}
        }
        if(scripts.length>1)return {error:'multiple-site-scripts'};
        if(scripts.length && (scripts[0].url.protocol!=='https:' || scripts[0].url.searchParams.get('client')!==settings.client ||
            !document.head.contains(scripts[0].script)))return {error:'site-script-conflict'};
        return {script:scripts[0]?.script || null};
    }
    function load() {
        if(loadJob)return loadJob;
        refreshConsent();
        if(!isProduction() || !settings.siteCodeEnabled)return Promise.resolve(false);
        if(!settings.client){problem='client-not-configured';emit();return loadJob=Promise.resolve(false);}
        const existing=findScript();
        if(existing.error){problem=existing.error;emit();return loadJob=Promise.resolve(false);}
        // Site sahipliği kodu üretimde yüklenir; boş In-feed birimi reklam isteği açmaz.
        if(!setRequestGate()){emit();return loadJob=Promise.resolve(false);}
        loadJob=new Promise(resolve=>{
            const script=existing.script || document.createElement('script');
            script.id=script.id || 'lessogro-adsense-script';
            script.dataset.optional='true';
            let settled=false, timer=null;
            const finish=(ok,reason='')=>{
                loaded=ok;problem=reason;script.dataset.adsenseState=ok?'loaded':'failed';
                attachBridge();readConsent();setRequestGate();emit();
                if(!settled){settled=true;clearTimeout(timer);resolve(loaded);}
            };
            script.addEventListener('load',()=>finish(true),{once:true});
            script.addEventListener('error',()=>finish(false,'site-script-unavailable'),{once:true});
            if(script.dataset.adsenseState==='loaded'){finish(true);return;}
            if(script.dataset.adsenseState==='failed'){finish(false,'site-script-unavailable');return;}
            timer=setTimeout(()=>finish(false,'site-script-timeout'),15000);
            if(!existing.script) {
                script.async=true;
                script.src=SDK+'?client='+settings.client;
                script.crossOrigin='anonymous';
                script.dataset.adsenseState='loading';
                try {document.head.append(script);}catch {finish(false,'site-script-unavailable');}
            }
        });
        return loadJob;
    }
    window.LessogroAds=Object.freeze({load,isProduction,canRequest,getState,settings});
    window.addEventListener('lessogro:ad-consent-ready',refreshConsent);
    refreshConsent();
    // SDK yükleme hatası yakalanır; ders/test açılışına hata fırlatılmaz.
    load().catch(()=>{loaded=false;problem='site-script-unavailable';setRequestGate();emit();});
})();
```

## dersreels/feed-ads.js

```javascript
/* v49 — Web AdSense In-feed. Gerçek slot ve izin yoksa DOM/reklam isteği yok.
 * Google'ın sağladığı ins içeriği değiştirilmez; tıklamalar/ödüller yakalanmaz. */
(() => {
    'use strict';
    if(window.StudyFeedAds)return;
    const visited=new Set(),records=new Map(),candidates=new Map();
    let container=null,options={},observer=null,count=0,lastBoundary=0,reservations=0,requests=0;
    let layoutFrame=0,snapFrame=0,oldSnap='',oldBehavior='',mutating=false;
    const config=()=>window.LessogroAds?.settings?.inFeed || window.LessogroAdConfig?.inFeed || {};
    const integer=(value,fallback,min,max)=>Number.isSafeInteger(value)?Math.max(min,Math.min(max,value)):fallback;
    const interval=()=>Math.max(integer(config().everyOrganic,6,3,100),integer(config().minOrganicGap,3,3,100));
    const limit=()=>integer(config().maxUnitsPerPage,3,1,10);
    const configured=()=>config().enabled===true && /^\d{1,20}$/.test(String(config().slot || ''))
        && typeof config().layoutKey==='string' && !!config().layoutKey.trim();
    const home=()=>!document.hidden && document.documentElement.dataset.boot!=='loading'
        && document.documentElement.dataset.accountPending!=='true'
        && !!document.getElementById('reels-page')?.classList.contains('active')
        && (!document.getElementById('setup-page') || document.getElementById('setup-page').style.display==='none')
        && !document.querySelector('#single-note-modal.active,.course-search-overlay:not([hidden]),#owl-guide:not([hidden])');
    const styled=()=>!document.getElementById('lessogro-feed-ad-style') ||
        document.getElementById('lessogro-feed-ad-style').dataset.ready==='1';
    const allowed=()=>configured() && styled() && window.LessogroAds?.canRequest()===true;
    function notifyLayout() {
        if(layoutFrame)return;
        layoutFrame=requestAnimationFrame(()=>{layoutFrame=0;try{options.onLayoutChange?.();}catch{}});
    }
    function anchor() {
        if(!container)return null;
        const bounds=container.getBoundingClientRect();
        return [...container.children].find(node=>node.matches('.reel-item') &&
            node.getBoundingClientRect().bottom>bounds.top+1 && node.getBoundingClientRect().top<bounds.bottom-1) || null;
    }
    function changeLayout(change) {
        if(!container){change();return;}
        const node=anchor(),before=node?.getBoundingClientRect().top;
        if(!mutating){oldSnap=container.style.scrollSnapType;oldBehavior=container.style.scrollBehavior;mutating=true;}
        cancelAnimationFrame(snapFrame);container.style.scrollSnapType='none';container.style.scrollBehavior='auto';
        change();
        if(node?.isConnected && Number.isFinite(before))container.scrollTop+=node.getBoundingClientRect().top-before;
        snapFrame=requestAnimationFrame(()=>{
            snapFrame=0;if(!container)return;
            container.style.scrollSnapType=oldSnap;container.style.scrollBehavior=oldBehavior;mutating=false;notifyLayout();
        });
    }
    function dispose(element) {
        const record=records.get(element);if(!record)return;
        record.disposed=true;clearTimeout(record.timer);record.watcher?.disconnect();
        observer?.unobserve(element);records.delete(element);
    }
    function remove(record) {
        if(record.disposed)return;
        dispose(record.card);changeLayout(()=>record.card.remove());
    }
    function status(record) {
        if(record.disposed || !record.ins)return;
        const state=record.ins.getAttribute('data-ad-status');
        if(state==='unfilled' || state==='unfill-optimized'){remove(record);return;}
        if(state==='filled') {
            clearTimeout(record.timer);record.state='filled';record.card.dataset.adState='filled';
            record.card.setAttribute('aria-busy','false');record.wait.remove();notifyLayout();
        }
    }
    function request(record) {
        if(record.disposed || record.state!=='reserved' || !record.card.isConnected || !home() || !allowed())return;
        // In-feed genişliği en az 250px olmalı. Dar/gizli karttan istek gönderme.
        if(record.slot.getBoundingClientRect().width<250){remove(record);return;}
        record.state='requested';requests++;observer?.unobserve(record.card);
        const ins=document.createElement('ins');record.ins=ins;ins.className='adsbygoogle';ins.style.display='block';
        ins.setAttribute('data-ad-format','fluid');ins.setAttribute('data-ad-layout-key',config().layoutKey.trim());
        ins.setAttribute('data-ad-client',window.LessogroAds.settings.client);
        ins.setAttribute('data-ad-slot',String(config().slot));record.slot.append(ins);
        record.watcher=new MutationObserver(()=>status(record));
        record.watcher.observe(ins,{attributes:true,attributeFilter:['data-ad-status','data-adsbygoogle-status']});
        // Tek çağrı; otomatik yenileme, retry, tıklama yakalama ve ödül yok.
        record.timer=setTimeout(()=>remove(record),integer(config().fillTimeoutMs,20000,5000,60000));
        try{(window.adsbygoogle=window.adsbygoogle || []).push({});status(record);}
        catch{remove(record);}
    }
    function near(card) {
        if(!container || !card.isConnected)return false;
        const bounds=container.getBoundingClientRect(),rect=card.getBoundingClientRect();
        return rect.bottom>bounds.top-200 && rect.top<bounds.bottom+200;
    }
    function create(after,key) {
        if(!after.isConnected || after.parentElement!==container || visited.has(key) || reservations>=limit())return;
        // Aynı içerik sınırı filtre/sonsuz kaydırmada yeniden istek oluşturmaz.
        visited.add(key);reservations++;
        const card=document.createElement('section');card.className='feed-ad';card.dataset.feedAd='true';card.dataset.adKey=key;
        card.dataset.adState='reserved';card.setAttribute('role','region');card.setAttribute('aria-label','Sponsorlu içerik');card.setAttribute('aria-busy','true');
        const shell=document.createElement('div');shell.className='feed-ad-shell';
        const label=document.createElement('span');label.className='feed-ad-label';label.textContent='Sponsorlu';
        const slot=document.createElement('div');slot.className='feed-ad-slot';
        const wait=document.createElement('p');wait.className='feed-ad-wait';wait.textContent='Reklam yükleniyor';wait.setAttribute('role','status');
        shell.append(label,slot,wait);card.append(shell);
        const record={card,slot,wait,ins:null,state:'reserved',disposed:false,timer:0,watcher:null};records.set(card,record);
        changeLayout(()=>after.insertAdjacentElement('afterend',card));
        // Yalnız yakındaki kart Google'a gönderilir; site kodu burada tekrar yüklenmez.
        if(!observer)observer=new IntersectionObserver(entries=>{
            for(const entry of entries)if(entry.isIntersecting){const item=records.get(entry.target);if(item)request(item);}
        },{root:container,rootMargin:'200px 0px',threshold:0});
        observer.observe(card);notifyLayout();
    }
    function refresh() {
        if(!container)return;
        if(!allowed()) {
            for(const record of [...records.values()])remove(record);
            return;
        }
        if(!home())return;
        // Küçük bir içerik havuzunu reklamlarla doldurma.
        if((window.StudyFeed?.getPoolSize?.() || 0)<interval()+1)return;
        for(const [key,after] of candidates) {
            if(!after.isConnected || after.parentElement!==container){candidates.delete(key);continue;}
            create(after,key);candidates.delete(key);
        }
        for(const record of records.values())if(near(record.card))request(record);
    }
    function afterOrganic(element,note) {
        if(!container || element.parentElement!==container || note?.isQuiz || note?.isEmpty || !configured())return;
        count++;
        if(count-lastBoundary<interval())return;
        lastBoundary=count;
        const key=String(note.contentKey || note.key || note.id || '');
        if(!key || visited.has(key))return;
        candidates.set(key,element);refresh();
    }
    function reset(target) {
        if(target && target!==container)return;
        for(const record of [...records.values()])dispose(record.card);
        observer?.disconnect();observer=null;candidates.clear();count=0;lastBoundary=0;
        cancelAnimationFrame(snapFrame);snapFrame=0;
        if(mutating && container){container.style.scrollSnapType=oldSnap;container.style.scrollBehavior=oldBehavior;mutating=false;}
        // visited/reservations/requests bütün sayfa ömrü boyunca korunur.
    }
    function attach(target,callbacks={}) {
        if(!target || target===container)return;
        if(container)reset(container);container=target;options=callbacks;
        target.addEventListener('scroll',()=>{if(home())for(const record of records.values())if(near(record.card))request(record);},{passive:true});
    }
    for(const event of ['lessogro:ads-state','lessogro:feed-ads-style','lessogro:boot-finished','lessogro:page-changed','lessogro:account-ready','online'])
        window.addEventListener(event,refresh);
    document.addEventListener('visibilitychange',refresh);
    window.StudyFeedAds=Object.freeze({attach,afterOrganic,reset,dispose,refresh,
        getState:()=>({configured:configured(),organicCount:count,reserved:reservations,requests,active:records.size})});
})();
```

## dersreels/feed-ads.css

```css
/* Google yaratıcı öğeleri kendi oranlarında kalır. Üzerlerine özel kontrol konmaz. */
#reels-container > .feed-ad {
    flex:0 0 auto; width:100%; min-height:100%; height:auto; box-sizing:border-box;
    display:flex; align-items:center; justify-content:center; padding:28px 10px;
    scroll-snap-align:start; background:var(--ui-canvas,#090b0c); color:var(--app-text,#f4f4f4);
    overflow:visible; position:relative;
}
.feed-ad-shell {
    box-sizing:border-box; width:100%; min-width:0; padding:14px 12px;
    background:var(--ui-surface,#171a1e); border:1px solid var(--ui-edge,#2b3036); border-radius:16px;
}
.feed-ad-label {
    display:block; margin:0 0 14px; color:var(--ui-gold,#f5cf46);
    font-family:inherit; font-weight:600; font-size:13px; line-height:1.5; letter-spacing:.02em;
}
.feed-ad-slot {width:100%; min-width:0; height:auto;}
.feed-ad-slot > ins.adsbygoogle {display:block; width:100%;}
.feed-ad-wait {margin:12px 0 0;color:var(--ui-secondary,#b2b7c1);font-size:13px;line-height:1.5;}
.feed-ad[data-ad-state="filled"] .feed-ad-wait {display:none;}
```

## dersreels/index.html

```html
<!DOCTYPE html>
<html data-boot="loading" lang="tr" data-theme="dark" data-effects="off">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, interactive-widget=resizes-content">
    <title>Lessogro</title>
    <!-- Tek ortak head: sahiplik doğrulaması; reklam SDK'sı yalnız tam üretim adresinde yüklenir. -->
    <meta name="google-adsense-account" content="ca-pub-2289264236304057">
    <script defer src="ads-config.js" data-optional="true"></script>
    <script defer src="ads-site.js" data-optional="true"></script>
    <meta name="color-scheme" content="dark">
    <style id="boot-critical">html[data-boot="loading"],html[data-boot="loading"] body{background:#090c0e!important;color:#f5f3ec}html[data-boot="loading"] body>*:not(#study-boot):not(script):not(style){visibility:hidden}
/* v44 — Sadece başlangıç ekranı. Test/akış animasyonlarına veya ses ayarına dokunmaz. */
html[data-boot="loading"],
html[data-boot="loading"] body { background:#090c0e !important; color:#f5f3ec; color-scheme:dark !important; }
html[data-boot="loading"] body { overflow:hidden; overscroll-behavior:none; }
html[data-boot="loading"] body > :not(#study-boot):not(script):not(style) { visibility:hidden; }
#study-boot {
    position:fixed; inset:0; z-index:2147483000; display:grid; place-items:center;
    background:#090c0e; color:#f5f3ec; overflow:hidden;
    box-sizing:border-box; padding:max(18px, env(safe-area-inset-top)) 18px max(18px, env(safe-area-inset-bottom));
    opacity:1; transition:opacity .22s ease; isolation:isolate;
    font-family:inherit; color-scheme:dark; -webkit-tap-highlight-color:transparent;
}
#study-boot[hidden] { display:none; }
#study-boot:focus { outline:none; }
#study-boot::before {
    content:""; position:absolute; width:min(92vw, 430px); height:430px; z-index:-1;
    background:radial-gradient(ellipse, rgba(26,65,43,.3), rgba(9,12,14,0) 68%);
    top:50%; left:50%; transform:translate(-50%,-60%); pointer-events:none;
}
#study-boot[data-state="leaving"] { opacity:0; pointer-events:none; }
#study-boot .sb-content { width:min(100%, 380px); text-align:center; }
#study-boot .sb-scene { position:relative; width:min(86vw, 340px); height:300px; margin:0 auto; }
#study-boot .sb-book { position:absolute; width:92%; left:4%; bottom:16px; }
#study-boot .sb-book > svg { display:block; width:100%; height:auto; overflow:visible; }
#study-boot .sb-owl-flight {
    position:absolute; left:calc(50% - 70px); top:0; width:140px; height:167px; z-index:2;
    transform:translate3d(0,58px,0);
    animation:sbArrival 1.75s cubic-bezier(.23,.62,.35,1) both;
}
#study-boot .sb-owl { display:block; position:relative; z-index:2; width:100%; height:100%; object-fit:contain; }
#study-boot .sb-wing { position:absolute; z-index:1; top:44px; width:88px; height:92px; overflow:visible; }
#study-boot .sb-wing-left { left:-40px; transform-origin:96% 76%; animation:sbFlapLeft .32s ease-in-out 4 alternate, sbFoldLeft .38s 1.4s ease both; }
#study-boot .sb-wing-right { right:-42px; transform-origin:4% 76%; animation:sbFlapRight .32s ease-in-out 4 alternate, sbFoldRight .38s 1.4s ease both; }
#study-boot .sb-book-cover { transform-box:fill-box; transform-origin:47% 88%; animation:sbBookOpen .55s 1.35s ease-out both; }
#study-boot .sb-open-pages { opacity:0; transform-box:fill-box; transform-origin:46% 94%; animation:sbPagesOpen .6s 1.35s ease-out both; }
#study-boot .sb-page-glow { opacity:0; animation:sbPageGlow .65s 1.55s ease both; }
#study-boot .sb-brand {
    font-size:clamp(32px, 9vw, 42px); font-weight:800; letter-spacing:-1.4px; line-height:1.15;
    margin-top:-4px; opacity:0; animation:sbBrand .4s 1.7s ease-out both;
}
#study-boot .sb-status { margin:18px auto 0; width:min(100%, 300px); min-height:52px; }
#study-boot .sb-status p { color:#aeb9b3; font-size:14px; line-height:1.6; margin:9px 0 0; overflow-wrap:break-word; }
#study-boot .sb-wait-dots { display:flex; justify-content:center; gap:5px; opacity:0; }
#study-boot .sb-wait-dots i { display:block; width:4px; height:4px; border-radius:50%; background:#b99b5d; animation:sbWaiting 1.2s ease-in-out infinite; }
#study-boot .sb-wait-dots i:nth-child(2) { animation-delay:.16s; }
#study-boot .sb-wait-dots i:nth-child(3) { animation-delay:.32s; }
#study-boot[data-state="waiting"] .sb-wait-dots { opacity:1; }
#study-boot[data-state="error"] .sb-status p { color:#e5d1a6; }
#study-boot .sb-retry {
    appearance:none; min-height:44px; padding:10px 22px; border:1px solid #7e693d; border-radius:12px;
    background:#17231d; color:#eee1be; font:inherit; font-size:14px; font-weight:600; cursor:pointer;
}
#study-boot .sb-retry[hidden] { display:none; }
#study-boot .sb-retry:disabled { opacity:.6; cursor:wait; }
#study-boot .sb-retry:focus-visible { outline:2px solid #dfba62; outline-offset:4px; }
@keyframes sbArrival {
    0% { transform:translate3d(114px,-115px,0) rotate(-12deg) scale(.72); opacity:0; }
    10% { opacity:1; }
    44% { transform:translate3d(55px,-14px,0) rotate(-5deg) scale(.88); }
    78% { transform:translate3d(2px,54px,0) rotate(1deg) scale(1); }
    89% { transform:translate3d(0,62px,0) rotate(-1deg); }
    100% { transform:translate3d(0,58px,0) rotate(0); opacity:1; }
}
@keyframes sbFlapLeft { from { transform:rotate(10deg); } to { transform:rotate(-28deg); } }
@keyframes sbFlapRight { from { transform:rotate(-10deg); } to { transform:rotate(28deg); } }
@keyframes sbFoldLeft { from { opacity:1; transform:rotate(-10deg) scale(1); } to { opacity:0; transform:rotate(-55deg) scale(.65); } }
@keyframes sbFoldRight { from { opacity:1; transform:rotate(10deg) scale(1); } to { opacity:0; transform:rotate(55deg) scale(.65); } }
@keyframes sbBookOpen { 0% { transform:scaleY(1); opacity:1; } 85% { opacity:.25; } 100% { transform:scaleY(.1); opacity:0; } }
@keyframes sbPagesOpen { from { opacity:0; transform:scaleY(.25); } to { opacity:1; transform:scaleY(1); } }
@keyframes sbPageGlow { 0%,100% { opacity:0; } 45% { opacity:.65; } }
@keyframes sbBrand { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
@keyframes sbWaiting { 0%,100% { opacity:.35; } 50% { opacity:1; } }
@media (max-height:570px) {
    #study-boot .sb-scene { height:260px; transform:scale(.88); margin-top:-18px; margin-bottom:-22px; }
    #study-boot .sb-brand { font-size:32px; }
    #study-boot .sb-status { margin-top:12px; }
}
/* Kullanıcının yeni talebi uyarınca hareket azaltma yalnız başlangıçta uygulanır. */
@media (prefers-reduced-motion:reduce) {
    #study-boot { transition:none; }
    #study-boot .sb-owl-flight, #study-boot .sb-wing, #study-boot .sb-book-cover,
    #study-boot .sb-open-pages, #study-boot .sb-page-glow, #study-boot .sb-brand,
    #study-boot .sb-wait-dots i { animation:none; }
    #study-boot .sb-wing, #study-boot .sb-book-cover, #study-boot .sb-page-glow { opacity:0; }
    #study-boot .sb-open-pages, #study-boot .sb-brand { opacity:1; }
    #study-boot .sb-wait-dots i { opacity:.6; }
}

</style>
    <script>
    window.__lessogroBootFailure=false;
    window.addEventListener('error',function(event){
        // Reklam engelleyicisi/SDK arızası uygulamanın açılışını engellemez.
        if(event.target?.dataset?.optional==='true' || /\/(?:ads-config|ads-site|feed-ads)\.js(?:[?#]|$)/.test(event.filename || ''))return;
        const resource=event.target?.tagName==='SCRIPT' && event.target.src && !event.target.src.includes('supabase-js');
        const runtime=event.filename?.startsWith(location.origin) && document.documentElement.dataset.boot==='loading';
        if(!resource && !runtime)return;
        window.__lessogroBootFailure=true;
        function report(){
            if(window.StudyBoot){if(StudyBoot.visible)StudyBoot.error('Açılış dosyaları yüklenemedi. Yeniden dene.',()=>location.reload());return;}
            const screen=document.getElementById('study-boot');if(!screen)return;
            screen.dataset.state='error';screen.querySelector('#study-boot-message').textContent='Açılış dosyaları yüklenemedi. Yeniden dene.';
            const retry=screen.querySelector('#study-boot-retry');retry.hidden=false;retry.onclick=()=>location.reload();
        }
        if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',report,{once:true});else report();
    },true);
    </script>
    <script defer src="boot-screen.js"></script>
    <link rel="preload" as="image" href="mascot-owl.png" fetchpriority="high">

    <!-- PWA: ana ekrana ekle → adres çubuğu olmadan tam ekran uygulama -->
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#000000">
    <script defer src="storage.js"></script>
    <script defer src="preferences.js"></script>
    <meta name="application-name" content="Lessogro">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="Lessogro">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="format-detection" content="telephone=no">
    <link rel="icon" href="favicon.ico" sizes="16x16 32x32">
    <link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="favicon-16.png">
    <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
    <link rel="apple-touch-icon" href="apple-touch-icon.png">
    <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
    <link rel="stylesheet" href="style.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="cloze.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="league.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="responsive.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="media.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="password-reset.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="preferences.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="learning-path.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="ink.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="test-layout.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="course-search.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="path-screen.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="learning-screen-v42.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="mobile-ui-v42.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="quiz-screen-v43.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="account-sync.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="profile-frames.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="owl-guide.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link id="lessogro-feed-ad-style" rel="stylesheet" href="feed-ads.css" media="print" onload="this.media='all';this.dataset.ready='1';window.dispatchEvent(new Event('lessogro:feed-ads-style'))" onerror="this.dataset.failed='1'">
    <link rel="modulepreload" href="image-loader.js">
    <link rel="preconnect" href="https://upload.wikimedia.org">
    <link rel="preconnect" href="https://thumb.wikimedia.org">
    <link rel="preconnect" href="https://commons.wikimedia.org" crossorigin>
    <link rel="preconnect" href="https://images.unsplash.com">
</head>
<body>
    <div id="study-boot" data-state="loading" role="dialog" aria-modal="true" aria-label="Lessogro açılıyor" tabindex="-1"><div class="sb-content">
      <div class="sb-scene" aria-hidden="true">
        <div class="sb-book">
          <svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg" focusable="false">
            <defs>
              <linearGradient id="sb-cover" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#25482f"/><stop offset="1" stop-color="#0b201a"/></linearGradient>
              <linearGradient id="sb-pages" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fbf0d0"/><stop offset="1" stop-color="#ba9560"/></linearGradient>
              <radialGradient id="sb-gold"><stop stop-color="#eacd7e" stop-opacity=".7"/><stop offset="1" stop-color="#eacd7e" stop-opacity="0"/></radialGradient>
            </defs>
            <ellipse class="sb-book-shadow" cx="180" cy="157" rx="146" ry="13" fill="#000" opacity=".35"/>
            <path d="M19 107 166 145 339 109 341 124 167 164 22 127Z" fill="#173825" stroke="#b9924e" stroke-width="2"/>
            <path d="M27 99 166 128 331 96 330 120 166 156 28 122Z" fill="url(#sb-pages)"/>
            <path d="m33 113 133 31 157-32m-288-7 131 30 157-31m-155 34v13" fill="none" stroke="#967241" stroke-opacity=".5" stroke-width="1.2"/>
            <g class="sb-open-pages">
              <path d="M166 127Q109 79 26 85L27 106Q105 104 166 144Z" fill="url(#sb-pages)" stroke="#d0ac6e"/>
              <path d="M166 127Q244 78 330 82L331 104Q247 104 166 144Z" fill="url(#sb-pages)" stroke="#d0ac6e"/>
              <path d="M166 128Q104 88 37 91M167 135Q94 105 36 101M176 128Q248 87 318 89M176 135Q245 102 319 99" fill="none" stroke="#b78e51" stroke-opacity=".34" stroke-width="1.2"/>
              <ellipse class="sb-page-glow" cx="175" cy="117" rx="138" ry="46" fill="url(#sb-gold)"/>
            </g>
            <g class="sb-book-cover">
              <path d="M19 91 159 49 339 87 166 131Z" fill="url(#sb-cover)" stroke="#bc9956" stroke-width="2.5"/>
              <path d="M35 91 159 59 319 87 166 119Z" fill="none" stroke="#b99a5e" stroke-opacity=".7"/>
              <path d="m38 90 12 1-3-9m260 4-12 1 2-6m-130 29-12-2 2 7" fill="none" stroke="#d1b071" stroke-width="1.5"/>
              <ellipse cx="174" cy="86" rx="36" ry="17" fill="none" stroke="#d1b071" stroke-width="1.5"/>
              <path d="M174 93q-23-2-25-14 18-2 25 14m1 0q5-16 20-19-1 16-20 19m-2 0-3-13" fill="#c6a05a"/>
            </g>
            <path d="M147 151 164 154 164 175 155 167 147 171Z" fill="#204d32" stroke="#c6a05a" stroke-width="1.3"/>
          </svg>
        </div>
        <div class="sb-owl-flight">
          <svg class="sb-wing sb-wing-left" viewBox="0 0 112 116" xmlns="http://www.w3.org/2000/svg" focusable="false">
            <path d="M109 87Q72 40 11 14Q1 8 9 29L24 51Q7 39 9 53L30 76Q14 65 21 82L49 105Q74 123 109 87Z" fill="#b87c42" stroke="#724320" stroke-width="1.2"/>
            <path d="M96 91Q68 61 16 22M83 99Q51 74 19 48M70 105 32 75" fill="none" stroke="#edc18c" stroke-width="8" stroke-linecap="round"/>
          </svg>
          <svg class="sb-wing sb-wing-right" viewBox="0 0 112 116" xmlns="http://www.w3.org/2000/svg" focusable="false">
            <path d="M3 87Q40 40 101 14Q111 8 103 29L88 51Q105 39 103 53L82 76Q98 65 91 82L63 105Q38 123 3 87Z" fill="#b87c42" stroke="#724320" stroke-width="1.2"/>
            <path d="M16 91Q44 61 96 22M29 99Q61 74 93 48M42 105 80 75" fill="none" stroke="#edc18c" stroke-width="8" stroke-linecap="round"/>
          </svg>
          <img class="sb-owl" src="mascot-owl.png" width="140" height="167" alt="" fetchpriority="high" decoding="async">
        </div>
      </div>
      <div class="sb-brand" aria-hidden="true">Lessogro</div>
      <div class="sb-status" role="status" aria-live="polite" aria-atomic="true">
        <span class="sb-wait-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <p id="study-boot-message"></p>
      </div>
      <button id="study-boot-retry" class="sb-retry" type="button" hidden>Yeniden dene</button>
    </div></div>

    <div id="setup-page" class="setup-overlay">
        <div class="setup-box">
            <div class="setup-logo">Lessogro</div>
            <h2 id="auth-title">Kayıt Ol</h2>
            <p id="auth-desc">Öğrenme serüvenine katılmak için bir hesap oluştur.</p>
            
            <div class="input-wrapper" id="auth-username-field">
                <span class="at-symbol">@</span>
                <input type="text" id="setup-username" placeholder="kullanici_adi" autocomplete="off">
            </div>
            <div class="input-wrapper">
                <span class="at-symbol">✉</span>
                <input type="email" id="setup-email" placeholder="E-posta adresin" autocomplete="email" aria-label="E-posta adresin">
            </div>
            
            <div class="input-wrapper">
                <span class="at-symbol" data-ico="lock" data-size="16"></span>
                <input type="password" id="setup-password" placeholder="Şifreniz (en az 8 karakter)" autocomplete="new-password">
            </div>
            
            <button onclick="handleAuth()" class="setup-btn" id="auth-btn">Kayıt Ol</button>
            <button type="button" id="auth-forgot" class="pw-forgot text-sm text-amber-500 hover:text-amber-400" aria-haspopup="dialog" aria-controls="forgot-password-modal" hidden>Şifremi Unuttum?</button>
            <button type="button" id="auth-guest" class="auth-guest" onclick="continueAsGuest()">Misafir olarak devam et</button>
            <p class="auth-switch" onclick="toggleAuthMode()">Zaten hesabın var mı? <b>Giriş Yap</b></p>
        </div>
    </div>

    <!-- Toast Bildirimi (Paylaşım vb. için) -->
    <div id="toast" class="toast"></div>

    <!-- v29: Tailwind sınıfları + mevcut projeye özel password-reset.css. -->
    <dialog id="forgot-password-modal" class="pw-dialog rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl" aria-labelledby="forgot-password-title" aria-describedby="forgot-password-desc">
        <form id="forgot-password-form" class="pw-panel p-6 sm:p-8">
            <div class="pw-heading flex items-start justify-between gap-4">
                <div>
                    <span class="pw-eyebrow text-xs font-semibold uppercase tracking-widest text-amber-500">LESSOGRO</span>
                    <h2 id="forgot-password-title" class="pw-title mt-2 text-xl font-semibold">Şifremi Unuttum</h2>
                </div>
                <button type="button" class="pw-close rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="request" aria-label="Şifre sıfırlama penceresini kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
                </button>
            </div>
            <p id="forgot-password-desc" class="pw-description mt-3 text-sm leading-relaxed text-zinc-400">Hesabına bağlı e-posta adresini yaz. Yeni şifreni belirlemek için sana bir bağlantı gönderelim.</p>
            <label for="forgot-password-email" class="pw-label mt-6 block text-sm font-medium">E-posta adresi</label>
            <input id="forgot-password-email" name="email" type="email" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="ornek@eposta.com" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" required aria-describedby="forgot-password-status">
            <p id="forgot-password-status" class="pw-status mt-4 text-sm" role="status" aria-live="polite" aria-atomic="true"></p>
            <button id="forgot-password-submit" type="submit" class="pw-primary mt-5 w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-zinc-950 hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">Bağlantıyı Gönder</button>
            <button type="button" class="pw-secondary mt-3 w-full rounded-xl px-4 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="request">Girişe Dön</button>
        </form>
    </dialog>

    <dialog id="new-password-modal" class="pw-dialog rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl" aria-labelledby="new-password-title" aria-describedby="new-password-desc">
        <form id="new-password-form" class="pw-panel p-6 sm:p-8">
            <div class="pw-heading flex items-start justify-between gap-4">
                <div>
                    <span class="pw-eyebrow text-xs font-semibold uppercase tracking-widest text-amber-500">HESAP GÜVENLİĞİ</span>
                    <h2 id="new-password-title" class="pw-title mt-2 text-xl font-semibold">Yeni Şifre Belirle</h2>
                </div>
                <button type="button" class="pw-close rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="recovery" aria-label="Yeni şifre penceresini kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
                </button>
            </div>
            <p id="new-password-desc" class="pw-description mt-3 text-sm leading-relaxed text-zinc-400">Hesabın için yeni bir şifre seç. En az 6 karakter kullanmalısın.</p>
            <label for="new-password-input" class="pw-label mt-6 block text-sm font-medium">Yeni şifre</label>
            <input id="new-password-input" name="password" type="password" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="En az 6 karakter" autocomplete="new-password" minlength="6" required aria-describedby="new-password-status">
            <label for="new-password-confirm" class="pw-label mt-4 block text-sm font-medium">Yeni şifre (tekrar)</label>
            <input id="new-password-confirm" name="passwordConfirm" type="password" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="Yeni şifreni tekrar yaz" autocomplete="new-password" minlength="6" required aria-describedby="new-password-status">
            <p id="new-password-status" class="pw-status mt-4 text-sm" role="status" aria-live="polite" aria-atomic="true"></p>
            <button id="new-password-submit" type="submit" class="pw-primary mt-5 w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-zinc-950 hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">Şifreyi Güncelle</button>
            <button type="button" class="pw-secondary mt-3 w-full rounded-xl px-4 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="recovery">Şimdi değil</button>
        </form>
    </dialog>
    <div id="password-reset-toast" class="pw-toast rounded-2xl border border-amber-500/30 bg-zinc-900 text-zinc-100" role="status" aria-live="polite" aria-atomic="true" hidden></div>

    <div class="app-container">
        
        <div id="top-controls" class="top-controls">
            <div class="top-header-row">
                <div class="brand-group">
                    <div class="logo">Lessogro</div>
                    <!-- AŞAMA 2: Günlük Seri Rozeti -->
                    <div class="streak-badge" id="streak-badge" onclick="showStreakInfo()">
                        <span class="streak-ico" data-ico="flame" data-size="16"></span><span id="streak-count">1</span>
                    </div>
                </div>
            </div>

            <!-- v37: yalnız seçili ders; diğer dersler arama alanında. -->
            <div class="category-filter-bar" id="category-filter-bar">
                <button type="button" id="selected-course-chip" class="filter-chip active" data-course="all" aria-haspopup="dialog" aria-controls="course-search-dialog" aria-expanded="false">
                    <span id="selected-course-label">Tümü</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
            </div>
        </div>

        <!-- Ana sayfa yenileme göstergesi -->
        <div id="refresh-indicator" class="refresh-indicator" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="white" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.2-8.56"></path><polyline points="21 3 21 9 15 9"></polyline></svg>
        </div>

        <div id="reels-page" class="page active">
            <div class="reels-container" id="reels-container"></div>
        </div>

        <div id="add-page" class="page">
            <div class="page-title">İçerik Stüdyosu</div>
            <div class="locked-state">
                <div class="lock-icon-wrapper">
                    <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                </div>
                <h3>Onaylı İçerik Üreticisi Değilsiniz</h3>
                <p>Platformdaki eğitim ve içerik kalitesini korumak adına, şu an sadece onaylı hesaplar gönderi paylaşabilir.</p>
                <p id="studio-access-status" role="status" aria-live="polite" hidden></p>
                <button id="studio-retry" type="button" class="apply-btn" onclick="applyStudioAccess()" hidden>Yeniden dene</button>
                <button class="apply-btn" onclick="alert('İçerik üreticisi başvuru sistemi çok yakında aktif edilecektir. Anlayışınız için teşekkürler!')">Üretici Başvurusu Yap</button>
            </div>

            <form id="add-note-form" class="add-form" style="display: none;">
                <div class="input-group">
                    <label>Dersin Adı</label>
                    <input type="text" id="add-course" placeholder="Örn: Coğrafya" required autocomplete="off">
                </div>
                <div class="input-group">
                    <label>Not İçeriği</label>
                    <textarea id="add-text" placeholder="Bilinmesi gereken önemli detay..." required></textarea>
                </div>
                <div class="input-group">
                    <label>Arka Plan Görseli</label>
                    <button type="button" class="upload-btn" onclick="document.getElementById('upload-bg').click()">Galeriden Seç</button>
                    <input type="file" id="upload-bg" accept="image/*" style="display: none;">
                    <div id="bg-preview" class="file-preview"></div>
                </div>
                <div class="input-group">
                    <label>Müzik (İsteğe Bağlı)</label>
                    <button type="button" class="upload-btn" onclick="document.getElementById('upload-audio').click()">Ses Dosyası Yükle</button>
                    <input type="file" id="upload-audio" accept="audio/*" style="display: none;">
                    <div id="audio-preview" class="file-preview"></div>
                </div>
                <button type="submit" class="submit-btn">Paylaş</button>
            </form>
        </div>

        <div id="profile-page" class="page">
            <div class="profile-header">
                <button type="button" class="settings-btn" onclick="openSettings()" aria-label="Ayarları aç" aria-haspopup="dialog" aria-controls="settings-modal">
                    <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>

                <div class="profile-pic-wrapper" onclick="document.getElementById('pp-upload').click()">
                    <img id="profile-image" src="" alt="PP" style="display: none;">
                    <div id="profile-placeholder" class="profile-pic">
                        <svg viewBox="0 0 24 24" width="40" height="40" stroke="#666" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </div>
                    <div class="edit-badge">
                        <svg viewBox="0 0 24 24" width="14" height="14" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    </div>
                </div>
                <input type="file" id="pp-upload" accept="image/*" style="display: none;">
                
                <h2 id="display-username">@kullanici</h2>
                <div class="profile-stats">
                    <div class="stat"><strong id="stat-posts">0</strong><span>Gönderi</span></div>
                    <div class="stat"><strong id="stat-likes">0</strong><span>Beğeni</span></div>
                    <div class="stat"><strong id="stat-saves">0</strong><span>Kaydedilen</span></div>
                    <!-- AŞAMA 2: Profil Seri Göstergesi -->
                    <div class="stat"><strong id="stat-streak"><span data-ico="flame" data-size="20"></span><span>1</span></strong><span>Seri</span></div>
                    <div class="stat"><strong id="stat-quiz">—</strong><span>Test</span></div>
                </div>
            </div>
            
            <div class="profile-tabs" role="tablist" aria-label="Profil içerikleri">
                <button type="button" id="profile-my-posts-tab" class="tab-btn active" role="tab" aria-label="Gönderiler" aria-controls="my-posts-tab" aria-selected="true" onclick="switchProfileTab('my-posts-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg></button>
                <button type="button" id="profile-liked-tab" class="tab-btn" role="tab" aria-label="Beğenilenler" aria-controls="liked-tab" aria-selected="false" onclick="switchProfileTab('liked-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>
                <button type="button" id="profile-saved-tab" class="tab-btn" role="tab" aria-label="Kaydedilenler" aria-controls="saved-tab" aria-selected="false" onclick="switchProfileTab('saved-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg></button>
            </div>

            <div id="my-posts-tab" role="tabpanel" aria-labelledby="profile-my-posts-tab" class="profile-content active"></div>
            <div id="liked-tab" role="tabpanel" aria-labelledby="profile-liked-tab" class="profile-content"></div>
            <div id="saved-tab" role="tabpanel" aria-labelledby="profile-saved-tab" class="profile-content"></div>
        </div>

        <div id="single-note-modal" class="full-screen-modal">
            <div class="modal-header-controls">
                <button class="back-btn" onclick="closeSingleNote()"><svg viewBox="0 0 24 24" width="24" height="24" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg></button>
                <div id="modal-delete-container"></div>
            </div>
            <div id="single-note-container" class="reel-item" style="padding-bottom:0;"></div>
        </div>

        <div id="comments-modal" class="comments-modal">
            <div class="comments-header">
                <h3>Yorumlar</h3>
                <button onclick="closeComments()" aria-label="Kapat"><span data-ico="close" data-size="22"></span></button>
            </div>
            <div id="comments-list" class="comments-list"></div>
            <div class="comment-input-area">
                <input type="text" id="comment-input" placeholder="Bir yorum ekle..." autocomplete="off">
                <button onclick="postComment()">Paylaş</button>
            </div>
        </div>

        <div id="settings-modal" class="settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title" tabindex="-1">
            <div class="settings-header">
                <h3 id="settings-title">Ayarlar</h3>
                <button onclick="closeSettings()" aria-label="Kapat"><span data-ico="close" data-size="22"></span></button>
            </div>
            <div class="settings-content">
                <section class="preferences-panel rounded-2xl border border-zinc-800 bg-zinc-950 p-5" aria-labelledby="preferences-title">
                    <h4 id="preferences-title" class="preferences-heading text-base font-semibold">Görünüm ve performans</h4>
                    <p class="preferences-description mt-2 text-sm text-zinc-400">Lessogro’yu sana uygun şekilde kullan.</p>
                    <fieldset class="preference-group mt-5">
                        <legend class="preference-label text-sm font-medium">Tema</legend>
                        <div class="theme-options mt-2 grid grid-cols-2 gap-3">
                            <button type="button" id="pref-theme-dark" class="theme-option rounded-xl border px-4 py-3" aria-pressed="true">
                                <span class="theme-swatch theme-swatch-dark" aria-hidden="true"></span><span>Siyah</span>
                            </button>
                            <button type="button" id="pref-theme-light" class="theme-option rounded-xl border px-4 py-3" aria-pressed="false">
                                <span class="theme-swatch theme-swatch-light" aria-hidden="true"></span><span>Açık</span>
                            </button>
                        </div>
                    </fieldset>
                    <div class="preference-effects-row mt-5 flex items-center justify-between gap-4">
                        <div>
                            <span id="pref-effects-label" class="preference-label text-sm font-medium">Performans modu</span>
                            <p id="pref-effects-description" class="preferences-description mt-2 text-sm text-zinc-400">Ses efektleri kapalı. Müzik tercihin ayrı tutulur.</p>
                        </div>
                        <button type="button" id="pref-effects-toggle" class="preference-switch rounded-full" role="switch" aria-checked="true" aria-labelledby="pref-effects-label" aria-describedby="pref-effects-description">
                            <span class="preference-switch-thumb" aria-hidden="true"></span>
                        </button>
                    </div>
                    <p id="preferences-status" class="preference-status mt-4 text-xs text-zinc-400" role="status" aria-live="polite" aria-atomic="true"></p>
                </section>
                <button type="button" class="settings-option" id="start-owl-guide" onclick="startOwlGuide()" aria-controls="owl-guide">
                    <span data-ico="book" data-size="20" aria-hidden="true"></span>
                    Rehberi Başlat
                </button>
                <button class="settings-option" id="install-option" onclick="installApp()" style="display:none;">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"></path><polyline points="7 10 12 15 17 10"></polyline><path d="M5 21h14"></path></svg>
                    Ana Ekrana Ekle (Uygulamayı Yükle)
                </button>
                <button class="settings-option text-danger" onclick="logout()">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                    Hesaptan Çıkış Yap
                </button>
            </div>
        </div>

        <div id="install-banner" class="install-banner" role="region" aria-label="Uygulamayı yükle">
            <img src="icon-192.png" alt="" width="40" height="40">
            <span id="install-banner-text">Ana ekrana ekle, tam ekran kullan</span>
            <button id="install-banner-btn" onclick="installApp()">Yükle</button>
            <button class="install-x" aria-label="Kapat" onclick="dismissInstallBanner()"><span data-ico="close" data-size="16"></span></button>
        </div>

        <nav class="bottom-nav" aria-label="Ana gezinme">
            <button type="button" class="nav-btn active" id="nav-reels" aria-current="page" aria-label="Ana sayfa (yenile)" onclick="onHomeTap()"><span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></span><span class="nav-label">Ana sayfa</span></button>
            <button type="button" class="nav-btn" id="nav-add" aria-label="İçerik ekle" onclick="switchTab('add')"><span class="nav-icon" aria-hidden="true"><div class="add-icon-wrapper"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></div></span><span class="nav-label">Ekle</span></button>
            <button type="button" class="nav-btn" id="nav-profile" aria-label="Profil" onclick="switchTab('profile')"><span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></span><span class="nav-label">Profil</span></button>
        </nav>

    </div>

    <script defer src="viewport.js"></script>
    <script defer src="icons.js"></script>
    <script defer src="config.js"></script>
    <script id="supabase-sdk" async src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script defer src="leaderboard-reader.js"></script>
    <script defer src="supabase.js"></script>
    <script defer src="studio-service.js"></script>
    <script defer src="backend-league.js"></script>
    <script defer src="account-sync.js"></script>
    <script defer src="profile-frames.js"></script>
    <script defer src="facts.js"></script>
    <script defer src="extra-facts-science.js"></script>
    <script defer src="extra-facts-social.js"></script>
    <script defer src="extra-facts-humanities.js"></script>
    <script defer src="extra-facts-english.js"></script>
    <script defer src="extra-facts-v45.js"></script>
    <script defer src="answer-metadata-v45.js"></script>
    <script defer src="answer-policy.js"></script>
    <script defer src="test-image-policy.js"></script>
    <script defer src="content-engine.js"></script>
    <script defer src="practice-engine.js"></script>
    <script defer src="learning-path.js"></script>
    <script defer src="test-scores.js"></script>
    <script defer src="ink-engine.js"></script>
    <script defer src="media-catalog.js"></script>
    <script defer src="media-sources.js"></script>
    <script defer src="fallback-scenes.js"></script>
    <script defer src="fallback-visuals.js"></script>
    <script defer src="media-engine.js"></script>
    <script defer src="photos.js"></script>
    <script defer src="audio-dna.js"></script>
    <script defer src="feed-ads.js" data-optional="true"></script>
    <script defer src="app.js"></script>
    <script defer src="league.js"></script>
    <script defer src="cloze.js"></script>
    <script defer src="account-history.js"></script>
    <script defer src="course-search.js"></script>
    <script defer src="owl-guide.js"></script>
    <script type="module" src="password-reset.js"></script>
</body>
</html>
```

## dersreels/app.js

```javascript
/* Lessogro v40 — Supabase onaylı İçerik Stüdyosu; mevcut akış ve testler korunur.
   HTML'deki mevcut onclick isimleri korunmuştur. */

// ---------- Yardımcılar ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, fb) => { try { const v = JSON.parse(StudyStorage.getItem(k)); return v == null ? fb : v; } catch { return fb; } };
// Açılış, seri ve arka plan kayıtları kullanıcıya depolama hatası yağdırmaz.
const store = (k, v) => StudyStorage.setItem(k, JSON.stringify(v));
const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

function showToast(msg, icon) {
    const t = $('toast');
    if (!t) return;
    t.textContent = '';
    if (icon && window.Ico) { const w = document.createElement('span'); w.className = 'toast-ico'; w.innerHTML = Ico.html(icon, 16); t.appendChild(w); }
    t.appendChild(document.createTextNode(msg));
    t.setAttribute('aria-live', 'polite');
    t.classList.add('active');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove('active'), 2600);
}

// Basit onay penceresi (alert/confirm yerine)
function askConfirm(title, msg, onYes) {
    const wrap = document.createElement('div');
    wrap.className = 'ask-overlay';
    wrap.innerHTML = `<div class="ask-box" role="dialog" aria-modal="true">
        <h4>${esc(title)}</h4><p>${esc(msg)}</p>
        <div class="ask-actions">
            <button class="ask-no">Vazgeç</button>
            <button class="ask-yes">Evet</button>
        </div></div>`;
    document.body.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('active'));
    const close = () => { wrap.classList.remove('active'); setTimeout(() => wrap.remove(), 200); };
    wrap.querySelector('.ask-no').onclick = close;
    wrap.querySelector('.ask-yes').onclick = () => { close(); onYes(); };
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
}

// ---------- GÖRSEL MOTORU ----------
// Konuya özel Wikimedia/Unsplash kaynakları; kullanıcı fotoğrafları da korunur.
const POOL_ALIAS = { "Uzay": "Astronomi" };
const GRADIENTS = {
    "Tarih":      "linear-gradient(135deg, #2a1b14 0%, #0a0503 100%)",
    "Coğrafya":   "linear-gradient(135deg, #10252b 0%, #030a0d 100%)",
    "Astronomi":  "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Uzay":       "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Biyoloji":   "linear-gradient(135deg, #082415 0%, #010d06 100%)",
    "Sanat":      "linear-gradient(135deg, #2b1124 0%, #0c0209 100%)",
    "Edebiyat":   "linear-gradient(135deg, #241c14 0%, #0a0704 100%)",
    "İngilizce":  "linear-gradient(135deg, #183c4d 0%, #061420 100%)",
    "Psikoloji":  "linear-gradient(135deg, #181928 0%, #05060d 100%)",
    "Felsefe":    "linear-gradient(135deg, #1a1420 0%, #060309 100%)",
    "Fizik":      "linear-gradient(135deg, #0a1a2b 0%, #02060d 100%)",
    "Kimya":      "linear-gradient(135deg, #0a2420 0%, #020d0b 100%)",
    "Matematik":  "linear-gradient(135deg, #141a2b 0%, #04060d 100%)",
    "Tıp":        "linear-gradient(135deg, #0d2233 0%, #02080d 100%)",
    "Müzik":      "linear-gradient(135deg, #22132b 0%, #08030c 100%)",
    "Vatandaşlık":"linear-gradient(135deg, #1d1410 0%, #070403 100%)",
    "Müzecilik":  "linear-gradient(135deg, #1f1a10 0%, #080603 100%)",
    "Teknoloji":  "linear-gradient(135deg, #101c26 0%, #03070a 100%)",
    "Mimari":     "linear-gradient(135deg, #1b1b1b 0%, #060606 100%)",
    "Genel":      "linear-gradient(135deg, #161616 0%, #080808 100%)"
};
const gradientFor = course => GRADIENTS[course] || GRADIENTS[POOL_ALIAS[course]] || GRADIENTS["Genel"];
function attachImageFallback(imgEl, note) {
    StudyPhotos.mount(imgEl,note,{
        lazy:imgEl.loading!=='eager',quiz:!!note.isQuiz,
        credit:imgEl.closest('.reel-item').querySelector('.photo-credit')
    });
}

// ---------- MÜZİK ----------
// Parçalar tarayıcıda (Web Audio) üretilir: internet adresi yok, telif sorunu yok, çevrimdışı çalışır.
// İlk 15 parça eski sürümle AYNI SIRADA kalır (kullanıcı gönderilerindeki musicIndex bozulmasın);
// yeni parçalar sona eklenir. Toplam 55 parça.
const SCALES = {
    major:  [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11], mixo:  [0, 2, 4, 5, 7, 9, 10], phryg:  [0, 1, 3, 5, 7, 8, 10]
};
const SYNTH_ARTIST = 'Lessogro Stüdyo', SYNTH_LICENSE = 'Özgün (üretken)';
const MUSIC_LIBRARY = [
    { mood: 'calm',    style: 'pad',   title: 'Sabah Işığı',      root: 48, scale: 'major',  bpm: 68, prog: [0, 4, 5, 3], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Eski Kütüphane',   root: 50, scale: 'dorian', bpm: 62, prog: [0, 3, 0, 4], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Yağmurlu Pencere', root: 45, scale: 'minor',  bpm: 58, prog: [0, 5, 3, 4], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Müze Salonu',      root: 53, scale: 'lydian', bpm: 66, prog: [0, 1, 0, 4], crackle: true },
    { mood: 'ambient', style: 'drone', title: 'Yıldız Tozu',      root: 43, scale: 'lydian', bpm: 50, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Derin Uzay',       root: 38, scale: 'minor',  bpm: 46, prog: [0, 5, 2, 6] },
    { mood: 'ambient', style: 'drone', title: 'Kutup Işıkları',   root: 40, scale: 'dorian', bpm: 54, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Kristal Mağara',   root: 47, scale: 'mixo',   bpm: 52, prog: [0, 6, 3, 4] },
    { mood: 'lofi',    style: 'lofi',  title: 'Gece Çalışması',   root: 48, scale: 'minor',  bpm: 78, prog: [0, 5, 2, 6], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Kahve Molası',     root: 50, scale: 'dorian', bpm: 84, prog: [0, 3, 6, 3], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Ders Arası',       root: 53, scale: 'major',  bpm: 88, prog: [0, 5, 3, 4], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Son Tekrar',       root: 46, scale: 'minor',  bpm: 72, prog: [0, 3, 5, 4], crackle: true },
    { mood: 'chill',   style: 'arp',   title: 'Odak Akışı',       root: 52, scale: 'major',  bpm: 96, prog: [0, 4, 5, 3] },
    { mood: 'chill',   style: 'arp',   title: 'Sınav Öncesi',     root: 55, scale: 'mixo',   bpm: 100, prog: [0, 3, 4, 0] },
    { mood: 'chill',   style: 'arp',   title: 'Mola Zamanı',      root: 48, scale: 'lydian', bpm: 92, prog: [0, 1, 4, 3] },
    // ---- yeni parçalar ----
    { mood: 'calm', style: 'pad', title: 'Gün Batımı Pianosu', root: 53, scale: 'lydian', bpm: 70, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Çay Saati', root: 48, scale: 'mixo', bpm: 62, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Kitap Kokusu', root: 45, scale: 'mixo', bpm: 61, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Sessiz Sokak', root: 45, scale: 'lydian', bpm: 60, prog: [0, 5, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Pencere Kenarı', root: 55, scale: 'mixo', bpm: 57, prog: [0, 5, 1, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Eski Plak', root: 55, scale: 'lydian', bpm: 61, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Bahçe Sabahı', root: 45, scale: 'major', bpm: 58, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Mum Işığı', root: 55, scale: 'major', bpm: 63, prog: [0, 3, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Kar Yağarken', root: 53, scale: 'major', bpm: 66, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Akşam Çayı', root: 48, scale: 'mixo', bpm: 72, prog: [0, 3, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'ambient', style: 'drone', title: 'Gece Gökyüzü', root: 38, scale: 'dorian', bpm: 44, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Nebula', root: 47, scale: 'mixo', bpm: 50, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Sonsuzluk', root: 40, scale: 'lydian', bpm: 49, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Okyanus Dibi', root: 38, scale: 'phryg', bpm: 44, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Uzay İstasyonu', root: 38, scale: 'phryg', bpm: 50, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Aurora', root: 38, scale: 'dorian', bpm: 45, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Zaman Akışı', root: 38, scale: 'lydian', bpm: 47, prog: [0, 5, 2, 6] },
    { mood: 'ambient', style: 'drone', title: 'Işık Yılı', root: 45, scale: 'mixo', bpm: 55, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Kozmik Rüzgâr', root: 40, scale: 'mixo', bpm: 53, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Derin Mavi', root: 43, scale: 'dorian', bpm: 45, prog: [0, 4, 3, 5] },
    { mood: 'lofi', style: 'lofi', title: 'Sabaha Karşı', root: 46, scale: 'major', bpm: 85, prog: [0, 5, 2, 6], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Tramvay Sesi', root: 46, scale: 'dorian', bpm: 75, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Yağmur ve Kahve', root: 48, scale: 'minor', bpm: 87, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Kütüphane Köşesi', root: 48, scale: 'dorian', bpm: 88, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Gece Otobüsü', root: 46, scale: 'dorian', bpm: 84, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Neon Sokak', root: 46, scale: 'mixo', bpm: 78, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Pazar Tembelliği', root: 46, scale: 'major', bpm: 81, prog: [1, 4, 0, 0], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Rafta Kalan', root: 46, scale: 'dorian', bpm: 84, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Soğuk Çay', root: 53, scale: 'minor', bpm: 78, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Metro Hattı', root: 50, scale: 'major', bpm: 82, prog: [0, 5, 2, 6], wave: 'triangle', crackle: true },
    { mood: 'chill', style: 'arp', title: 'Yeni Sayfa', root: 48, scale: 'dorian', bpm: 92, prog: [0, 4, 5, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Odak Modu', root: 48, scale: 'mixo', bpm: 97, prog: [0, 2, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Güne Başla', root: 52, scale: 'lydian', bpm: 104, prog: [0, 1, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Hafif Rüzgâr', root: 57, scale: 'dorian', bpm: 94, prog: [0, 2, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Mavi Saat', root: 52, scale: 'mixo', bpm: 99, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Parlak Fikir', root: 52, scale: 'mixo', bpm: 95, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Son Düzlük', root: 57, scale: 'dorian', bpm: 92, prog: [0, 5, 3, 4], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Akış Hali', root: 48, scale: 'major', bpm: 93, prog: [0, 4, 5, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Temiz Zihin', root: 55, scale: 'lydian', bpm: 102, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Berrak Gün', root: 55, scale: 'dorian', bpm: 105, prog: [0, 2, 4, 3], wave: 'triangle' }
].map((m, i) => Object.assign(m, { synth: true, key: 'syn' + i, seed: 7001 + i * 131, artist: SYNTH_ARTIST, license: SYNTH_LICENSE }));

// Dersin ruh hali: ana mood + yan moodlar (çeşitlilik için karışık çalınır)
const COURSE_MOOD = {
    'Tarih': ['calm', 'ambient'], 'Edebiyat': ['calm', 'lofi'], 'Felsefe': ['calm', 'ambient'], 'Sanat': ['calm', 'chill'], 'Müzecilik': ['calm', 'ambient'],
    'Astronomi': ['ambient', 'chill'], 'Uzay': ['ambient', 'chill'], 'Fizik': ['ambient', 'chill'], 'Matematik': ['chill', 'ambient'],
    'Coğrafya': ['chill', 'ambient'], 'Teknoloji': ['chill', 'lofi'], 'Mimari': ['calm', 'chill'], 'Müzik': ['calm', 'chill'],
    'Biyoloji': ['lofi', 'chill'], 'Kimya': ['lofi', 'chill'], 'Tıp': ['lofi', 'calm'], 'Psikoloji': ['lofi', 'calm'], 'Vatandaşlık': ['lofi', 'chill'],
    'İngilizce': ['chill', 'lofi']
};

// Son çalınan parçalar: aynı parça (veya son 6 parçadan biri) tekrar gelmesin.
const recentTracks = [];
const RECENT_MAX = 6;
let trackCounter = 0;
function rememberTrack(t) {
    recentTracks.push(t.key);
    while (recentTracks.length > RECENT_MAX) recentTracks.shift();
}
// Her KART için bir kez seçilir ve karta yazılır (note.trackKey). Böylece kart geri gelince aynı parça çalar,
// ama yeni bir karta geçince HER ZAMAN farklı parça seçilir.
function pickTrack(course, seed) {
    const moods = COURSE_MOOD[course] || ['chill', 'lofi'];
    // %70 ana mood, %30 yan mood
    const n = Math.abs(Number(seed) || 0) + (++trackCounter) * 7919;
    let h = Math.imul(n ^ (n >>> 5), 2654435761) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    const mood = ((h & 0xff) / 255 < 0.7) ? moods[0] : (moods[1] || moods[0]);
    let list = MUSIC_LIBRARY.filter(m => m.mood === mood && !recentTracks.includes(m.key));
    if (!list.length) list = MUSIC_LIBRARY.filter(m => !recentTracks.includes(m.key));
    if (!list.length) list = MUSIC_LIBRARY;
    const t = list[(h >>> 8) % list.length];
    rememberTrack(t);
    return t;
}

// ---------- Veri & Durum ----------
const DB_KEY = 'Lessogro_DB_v3', LIKES_KEY = 'Lessogro_Likes_v3', SAVES_KEY = 'Lessogro_Saves_v3';
const USERS_KEY = 'Lessogro_Users_v3', STREAK_KEY = 'Lessogro_Streak_v3', SESSION_KEY = 'lessogroSession';
const QUIZ_KEY = 'Lessogro_Quiz_v3';
const DATA_VERSION = (typeof FACTS_VERSION !== 'undefined' ? FACTS_VERSION : 3);
const MAX_REELS = 12;
const STREAK_GOAL = 5;

let registeredUsers = load(USERS_KEY, []);
let currentUser = StudyStorage.getItem(SESSION_KEY);
// Her hesabın beğeni / kayıt / seri / test verisi KENDİ anahtarında tutulur (anahtar::kullanici)
// Seri/test önbelleği doğrulanmış sabit hesap kimliğinde; sosyal cihaz kayıtları aynı kalır.
const userKey = k => k + '::' + ([STREAK_KEY,QUIZ_KEY].includes(k) && window.StudyAccount?.owner() || currentUser);
const loadUser = (k, fb) => currentUser ? load(userKey(k), fb) : fb;
const saveUser = (k, v) => currentUser ? store(userKey(k), v) : true;
let likedNoteIds = [];
let savedNoteIds = [];
let isLoginMode = false;
let cloudNeedsUsername = false;
let currentCommentNoteId = null;
let currentCategory = window.StudyPreferences?.get().feedCourse || 'all';
let renderedNotes = {};
let uidCounter = 0;
let modalUid = null;
let cardCounter = 0;
let activeUid = null;

// ---------- Veritabanı: sürümleme + kalıcı kimlikler ----------
let defaultComments = new Map();
function buildDatabase() {
    const source = StudyBank.facts;
    const compliments = [
        "Sınavda kesin çıkar, kaydettim.", "Gerçekten harika bir bilgi.", "Bunu bilmiyordum, aydınlandım!",
        "Daha fazla içerik gelsin lütfen.", "Kpss için çok iyi not.", "Efsane bir detaymış.",
        "Hemen favorilere ekledim.", "Bugün de yeni bir şey öğrendik."
    ];
    return source.map((base, i) => ({
        id: base.id,                       // KALICI kimlik: beğeni/kayıt verisi güncellemede kaybolmaz
        contentKey: base.key, topic: base.topic, visual: base.visual, source: base.source || null,
        ...(base.language === 'en' ? { language:base.language, level:base.level, unit:base.unit,
            unitTitle:base.unitTitle, example:base.example, translation:base.translation,
            explanation:base.explanation } : {}),
        bg: base.bg, originalUrl: base.originalUrl || null, videoUrl: base.videoUrl || null,
        course: base.course,
        text: base.text,
        author: base.author,
        img: base.img || null,
        gradient: gradientFor(base.course),
        audioSeed: base.id,
        fakeLikes: ((10000 + i) * 2654435761) % 9500 + 50,   // sabit (her açılışta değişmez)
        comments: (i % 5 === 3) ? [{ user: 'user_' + ((i * 7919) % 9999), text: compliments[i % compliments.length] }] : []
    }));
}

// Hazır ders metinleri, URL'ler ve şemalar JS dosyalarında durur; localStorage'a kopyalanmaz.
// Aynı anahtardaki eski büyük kayıt küçük kayıtla değiştirilir: çift kopya/quota gerektirmez.
function compactDatabase(items) {
    const posts=items.filter(n=>n && n.id>1e11 && !n.cloudBacked);
    const comments={};
    for(const note of items) {
        // Bulut medyasını cihaz kaydında çoğaltma; cihazdaki mevcut yorumları koru.
        if(note.cloudBacked && Array.isArray(note.comments) && note.comments.length) {
            comments[note.id]=note.comments;continue;
        }
        if(!defaultComments.has(note.id) || !Array.isArray(note.comments))continue;
        if(JSON.stringify(note.comments)!==defaultComments.get(note.id))comments[note.id]=note.comments;
    }
    return {format:'user-data-v1',v:DATA_VERSION,posts,comments};
}
function loadDatabase() {
    const raw=load(DB_KEY,null),fresh=buildDatabase();
    defaultComments=new Map(fresh.map(n=>[n.id,JSON.stringify(n.comments)]));
    const old=Array.isArray(raw?.items)?raw.items:Array.isArray(raw)?raw:[];
    const compact=raw?.format==='user-data-v1';
    const posts=(compact && Array.isArray(raw.posts)?raw.posts:old.filter(n=>n && n.id>1e11));
    const comments=compact && raw.comments && typeof raw.comments==='object'?raw.comments:{};
    if(!compact)for(const note of old)if(note && Array.isArray(note.comments))comments[note.id]=note.comments;
    for(const note of fresh)if(Array.isArray(comments[note.id]))note.comments=comments[note.id];
    const merged=fresh.concat(posts);
    if(raw && !compact)store(DB_KEY,compactDatabase(merged));
    return merged;
}
let notesDatabase = loadDatabase();
const saveDB = (notify=true) => {
    const saved=store(DB_KEY,compactDatabase(notesDatabase));
    if(!saved && notify)showToast(StudyStorage.issue==='quota'
        ? 'Tarayıcının site kayıt sınırına ulaşıldı. Bu değişiklik yalnız bu oturumda tutuluyor.'
        : 'Tarayıcı kalıcı kayda izin vermiyor. Bu değişiklik yalnız bu oturumda tutuluyor.');
    return saved;
};

// ---------- Günlük seri (yerel saat dilimine göre) ----------
const dateStr = (d = new Date()) => {
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;   // UTC değil, YEREL gün
};
const newStreak = () => ({ count: 1, lastDate: '', viewed: [], day: dateStr() });
function normStreak(x) {
    const st = (x && typeof x === 'object') ? x : {};
    if (typeof st.count !== 'number') st.count = 1;
    if (typeof st.lastDate !== 'string') st.lastDate = '';
    if (!Array.isArray(st.viewed)) st.viewed = [];
    st.day = st.day || dateStr();
    return st;
}
let streak = newStreak();
const cloudViewRequests = new Map();

function refreshStreakUI() {
    if ($('streak-count')) $('streak-count').textContent = streak.count;
    if ($('stat-streak')) $('stat-streak').innerHTML = Ico.html('flame', 20, 'ico-flame') + '<span>' + streak.count + '</span>';
}

// Sadece GERÇEKTEN görüntülenen kart sayılır (sekme/filtre değişimi saymaz)
function markCardViewed(noteId) {
    if (window.StudyAccount?.isCloud()) {
        if (!StudyAccount.isReady() || document.documentElement.dataset.boot === 'loading') return;
        const note = notesDatabase.find(item => item.id === noteId);
        const cardKey = String(note?.contentKey || noteId);
        const day = StudyAccount.day();
        if(streak.day===day && streak.viewed.includes(cardKey))return;
        const id='view:' + day + ':' + cardKey,owner=StudyAccount.owner(),key=owner+':'+id;
        if(cloudViewRequests.has(key))return;
        let payload={key:cardKey,at:StudyAccount.now()};
        try{const pending=JSON.parse(StudyStorage.getItem('Lessogro_AccountPending_v1::'+owner)||'[]');const old=pending.find(item=>item.id===id && item.kind==='activity');if(old)payload=old.payload;}catch{}
        cloudViewRequests.set(key,true);
        if(cloudViewRequests.size>2048)cloudViewRequests.delete(cloudViewRequests.keys().next().value);
        StudyAccount.operation('activity',id,payload).then(outcome=>{if(!outcome.ok && !outcome.pending)cloudViewRequests.delete(key);}).catch(()=>cloudViewRequests.delete(key));
        return;
    }
    const today = dateStr();
    const yesterday = dateStr(new Date(Date.now() - 86400000));
    if (streak.day !== today) {
        streak.day = today;
        streak.viewed = [];
        if (streak.lastDate && streak.lastDate !== yesterday) streak.count = 0;  // araya gün girdi
    }
    if (streak.viewed.includes(noteId)) return;
    streak.viewed.push(noteId);

    if (streak.viewed.length >= STREAK_GOAL && streak.lastDate !== today) {
        streak.count = (streak.lastDate === yesterday) ? streak.count + 1 : 1;
        streak.lastDate = today;
        showToast(`Günlük serin arttı: ${streak.count} gün!`, 'flame');
    }
    saveUser(STREAK_KEY, streak);
    refreshStreakUI();
}

// ---------- Filtreleme / akış ----------
// Konu geçmişi StudyBank tarafından hesap bazında, yenilemeler arasında tutulur.

const matchesFeedCourse = course => currentCategory === 'all'
    || StudyBank.normalize(course) === StudyBank.normalize(currentCategory);
function getFilteredPool() {
    if (currentCategory === 'all') return notesDatabase;
    // Yalnız gerçek ders etiketi; başlık/metin üzerinden tahmin yapılmaz.
    return notesDatabase.filter(n => matchesFeedCourse(n.course || ''));
}

function nextOrderedNote(pool) {
    return StudyBank.take('feed', pool, 1, currentUser)[0];
}

function getNextNote() {
    cardCounter++;
    if (cardCounter % 6 === 0) {
        const q = nextQuizNote();
        if (q) return q;                       // seçili derse ait test yoksa normal karta devam
    }
    const pool = getFilteredPool();
    if (!pool.length) return { id: -1, isEmpty: true, course: currentCategory, gradient: gradientFor(currentCategory) };
    const note = nextOrderedNote(pool);
    note.gradient = note.gradient || gradientFor(note.course);
    return note;
}

// ---------- Quiz ----------
// Bilgi havuzundaki her konu, hızlı testte aynı kimliği taşır.
const quizPool = StudyBank.facts.filter(StudyBank.valid);
let quizQueue = [];
const newQuizStats = () => ({ correct:0, wrong:0, answered:[] });
let quizStats = newQuizStats();
let lastQuizAns = null, lastQuizCourse = null, quizTruthRun = 0;
function nextQuizNote() {
    const eligible = quizPool.filter(f => matchesFeedCourse(f.course));
    const f = StudyBank.take('feed', eligible, 1, currentUser)[0];
    if (!f) return null;
    let correct = Math.random() < .5;
    if (quizTruthRun >= 3 && correct === lastQuizAns) correct = !correct;
    const at = StudyBank.locate(f.text, f.blank, f.language);
    // Eşdeğer yazımlar ve kabul edilen alternatifler yanlış cümle üretemez.
    const distractors = f.wrong.slice(0,3).filter(answer =>
        StudyAnswers.candidate(answer,f,{allowReview:false}).status !== 'correct');
    if (!distractors.length) correct = true;
    const wrong = distractors[Math.floor(Math.random() * distractors.length)];
    const question = correct ? f.text : f.text.slice(0,at) + wrong + f.text.slice(at + f.blank.length);
    quizTruthRun = correct === lastQuizAns ? quizTruthRun + 1 : 1;
    lastQuizAns = correct; lastQuizCourse = f.course;
    return {
        id:99000 + (++uidCounter), isQuiz:true, contentKey:f.key, visual:f.visual,
        originalUrl:f.originalUrl || null, source:f.source || null,
        course:f.course, question, correct, explanation:f.text,scoreCandidate:correct?f.blank:wrong,
        gradient:gradientFor(f.course), img:null
    };
}

// ---------- Ses motoru ----------
// Üretken müzik motoru (Web Audio): FM elektrik piyano, detune'lu pad, sentetik reverb (konvolüsyon),
// kaset doygunluğu, gerçekçi lo-fi davul ve motif tabanlı melodi. Her parça 8 ölçülük bir "form" döngüsüdür.
const Synth = (function () {
    let ctx = null, master = null, fxIn = null, revSend = null, noiseBuf = null;
    let timer = null, cur = null, tb = null, step = 0, nextT = 0, rnd = null, motif = null;
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const mulberry = a => () => {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };

    // Tanh tabanlı yumuşak doygunluk (kaset sıcaklığı)
    function satCurve(amount) {
        const n = 1024, c = new Float32Array(n);
        for (let i = 0; i < n; i++) { const x = i * 2 / n - 1; c[i] = Math.tanh(x * amount) / Math.tanh(amount); }
        return c;
    }
    // Üretilmiş oda yankısı: üstel sönümlü, yüksek frekansı zamanla kararan stereo gürültü
    function makeImpulse(seconds, decay) {
        const len = Math.floor(ctx.sampleRate * seconds);
        const buf = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let ch = 0; ch < 2; ch++) {
            const d = buf.getChannelData(ch);
            let lp = 0;
            for (let i = 0; i < len; i++) {
                const t = i / len;
                const env = Math.pow(1 - t, decay);
                const k = 0.15 + 0.8 * (1 - t);            // zamanla kararan ton
                lp += (Math.random() * 2 - 1 - lp) * k;
                d[i] = lp * env;
            }
        }
        return buf;
    }

    function ensure() {
        if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => { }); return true; }
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        try { ctx = new AC(); } catch (e) { return false; }

        master = ctx.createGain(); master.gain.value = 0.72;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -18; comp.knee.value = 24; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.25;
        const sat = ctx.createWaveShaper(); sat.curve = satCurve(1.6); sat.oversample = '2x';
        const tone = ctx.createBiquadFilter(); tone.type = 'highshelf'; tone.frequency.value = 6500; tone.gain.value = -5;   // kaset: tizliği yumuşat
        const lowcut = ctx.createBiquadFilter(); lowcut.type = 'highpass'; lowcut.frequency.value = 28;

        fxIn = ctx.createGain();                                   // kuru sinyal girişi
        revSend = ctx.createGain(); revSend.gain.value = 0.34;    // yankı gönderimi
        const conv = ctx.createConvolver(); conv.buffer = makeImpulse(2.6, 2.4);
        const revRet = ctx.createGain(); revRet.gain.value = 0.9;
        const dly = ctx.createDelay(1.0); dly.delayTime.value = 0.375;
        const dfb = ctx.createGain(); dfb.gain.value = 0.28;
        const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2200;
        const dwet = ctx.createGain(); dwet.gain.value = 0.18;

        fxIn.connect(master);
        fxIn.connect(revSend); revSend.connect(conv); conv.connect(revRet); revRet.connect(master);
        fxIn.connect(dly); dly.connect(dlp); dlp.connect(dfb); dfb.connect(dly); dlp.connect(dwet); dwet.connect(master);
        master.connect(sat); sat.connect(tone); tone.connect(lowcut); lowcut.connect(comp); comp.connect(ctx.destination);

        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        if (ctx.state === 'suspended') ctx.resume().catch(() => { });
        return true;
    }

    // --- enstrümanlar ---
    function env(g, t, a, peak, dur, floor) {
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + a);
        g.gain.exponentialRampToValueAtTime(floor || 0.0001, t + dur);
    }
    // FM elektrik piyano (Rhodes benzeri): taşıyıcı + 14x modülatör çan sesi + hafif tremolo
    function epiano(f, t, dur, vol, bright) {
        const car = ctx.createOscillator(), mod = ctx.createOscillator();
        const mg = ctx.createGain(), g = ctx.createGain(), bell = ctx.createOscillator(), bg = ctx.createGain();
        car.type = 'sine'; car.frequency.value = f;
        mod.type = 'sine'; mod.frequency.value = f * (bright > 0.5 ? 14 : 1);
        const idx = f * (bright > 0.5 ? 0.55 : 1.4);
        mg.gain.setValueAtTime(idx, t); mg.gain.exponentialRampToValueAtTime(Math.max(1, idx * 0.04), t + dur * 0.5);
        mod.connect(mg); mg.connect(car.frequency);
        bell.type = 'sine'; bell.frequency.value = f * 4;     // tını: ince "tine"
        bg.gain.setValueAtTime(vol * 0.18, t); bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        bell.connect(bg); bg.connect(g);
        env(g, t, 0.006, vol, dur);
        car.connect(g); g.connect(tb);
        car.start(t); mod.start(t); bell.start(t);
        car.stop(t + dur + 0.05); mod.stop(t + dur + 0.05); bell.stop(t + 0.4);
    }
    // Yumuşak "koro" pad: 3 detune'lu testere → LFO'lu alçak geçiren filtre
    function lushPad(f, t, dur, vol, cutoff) {
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.6;
        lp.frequency.setValueAtTime(cutoff * 0.5, t);
        lp.frequency.linearRampToValueAtTime(cutoff, t + dur * 0.5);
        lp.frequency.linearRampToValueAtTime(cutoff * 0.6, t + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + Math.min(2.2, dur * 0.45));
        g.gain.linearRampToValueAtTime(0.0001, t + dur);
        lp.connect(g); g.connect(tb);
        [-9, 0, 9].forEach((dt, i) => {
            const o = ctx.createOscillator();
            o.type = i === 1 ? 'triangle' : 'sawtooth'; o.frequency.value = f; o.detune.value = dt;
            o.connect(lp); o.start(t); o.stop(t + dur + 0.05);
        });
    }
    // Yuvarlak bas (sinüs + hafif ikinci harmonik)
    function bass(f, t, dur, vol) {
        const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = 'sine'; o.frequency.value = f; o2.type = 'triangle'; o2.frequency.value = f * 2;
        lp.type = 'lowpass'; lp.frequency.value = 420;
        env(g, t, 0.012, vol, dur);
        o.connect(g); o2.connect(lp); lp.connect(g); g.connect(tb);
        o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
    }
    // Yumuşak çalgı (flüt/celesta benzeri) melodi sesi
    function lead(f, t, dur, vol, type) {
        const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = type || 'triangle'; o.frequency.value = f;
        const vib = ctx.createOscillator(), vg = ctx.createGain();
        vib.frequency.value = 5.2; vg.gain.value = f * 0.004; vib.connect(vg); vg.connect(o.frequency);
        lp.type = 'lowpass'; lp.frequency.value = 3200;
        env(g, t, 0.03, vol, dur);
        o.connect(lp); lp.connect(g); g.connect(tb);
        o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
    }
    function kick(t, vol) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
        o.connect(g); g.connect(tb); o.start(t); o.stop(t + 0.4);
    }
    function snare(t, vol) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.8;
        const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        src.connect(bp); bp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.2); src.stop(t + 0.22);
        const o = ctx.createOscillator(), og = ctx.createGain();       // gövde
        o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.08);
        og.gain.setValueAtTime(vol * 0.5, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
        o.connect(og); og.connect(tb); o.start(t); o.stop(t + 0.14);
    }
    function hat(t, vol, open) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7200;
        const g = ctx.createGain(); const d = open ? 0.22 : 0.045;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        src.connect(hp); hp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.5); src.stop(t + d + 0.02);
    }
    // Kaset/vinil çıtırtısı (çok kısık, sürekli değil → doğal his)
    function crackle(t) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3500;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.012 + rnd() * 0.012, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
        src.connect(hp); hp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.8); src.stop(t + 0.02);
    }

    // --- müzik teorisi ---
    function noteOf(tr, deg) {
        const sc = SCALES[tr.scale], n = sc.length;
        return tr.root + sc[((deg % n) + n) % n] + 12 * Math.floor(deg / n);
    }
    // Çekici (tekrar eden) melodi motifi: parça başına bir kez üretilir, 4 ölçüde varyasyonla döner
    function makeMotif() {
        const len = 8, m = [];
        let d = [0, 2, 4, 1][Math.floor(rnd() * 4)];
        for (let i = 0; i < len; i++) {
            if (rnd() < 0.45) { m.push(null); continue; }       // nefes payı
            d += [-2, -1, -1, 0, 1, 1, 2][Math.floor(rnd() * 7)];
            d = Math.max(-2, Math.min(7, d));
            m.push(d);
        }
        return m;
    }

    const STEPS_PER_BAR = 16;                                   // 16'lık nota ızgarası (daha doğal ritim)
    function playStep(tr, s, t) {
        const sd = 60 / tr.bpm / 4;                              // 16'lık nota süresi
        const barDur = sd * STEPS_PER_BAR;
        const bar = Math.floor(s / STEPS_PER_BAR), bs = s % STEPS_PER_BAR;
        const ci = bar % tr.prog.length, deg = tr.prog[ci];
        const section = Math.floor(bar / tr.prog.length) % 2;    // 0: ana bölüm, 1: açılım (daha dolgun)
        const chord = [0, 2, 4, 6].map(k => noteOf(tr, deg + k));
        const r = rnd();

        // Kaset çıtırtısı + rastgele hafif zamanlama sapması (insan hissi)
        if (tr.crackle && r < 0.07) crackle(t + rnd() * sd);
        const human = (rnd() - 0.5) * sd * 0.18;

        if (tr.style === 'pad') {
            if (bs === 0) {
                chord.slice(0, 4).forEach((m, i) => lushPad(hz(m), t + i * 0.04, barDur * 1.15, 0.05, 1500));
                bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.95, 0.20);
            }
            // sakin piyano arpeji
            const pat = [0, 2, 1, 3, 2, 1, 3, 2];
            if (bs % 2 === 0 && (bs % 4 === 0 || r < 0.55)) {
                epiano(hz(chord[pat[(bs / 2) % 8]] + 12), t + human, sd * 6, 0.075, 0);
            }
            if (section === 1 && bs % 8 === 4 && motif[(bs >> 1) % 8] != null) lead(hz(noteOf(tr, deg + motif[(bs >> 1) % 8] + 7)), t, sd * 5, 0.045, 'sine');
        } else if (tr.style === 'drone') {
            if (bs === 0) {
                [noteOf(tr, deg), noteOf(tr, deg + 4), noteOf(tr, deg + 7)].forEach((m, i) => lushPad(hz(m - (i === 0 ? 12 : 0)), t + i * 0.1, barDur * 1.5, 0.045, 900 + i * 400));
                lushPad(hz(noteOf(tr, deg + 2) + 12), t + 0.3, barDur * 1.5, 0.018, 2200);
            }
            // seyrek, uzun yankılı "çan" notaları
            if (bs % 4 === 2 && r < 0.3) epiano(hz(noteOf(tr, deg + [0, 2, 4, 6, 7, 9][Math.floor(rnd() * 6)] + 14)), t, 3.4, 0.06, 1);
            if (bs === 8 && section === 1) bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.5, 0.12);
        } else if (tr.style === 'lofi') {
            const sw = (bs % 2 === 1) ? sd * 0.28 : 0;           // swing
            const tt = t + sw + human;
            // akor vuruşları: sinkoplu "Rhodes" komp
            if (bs === 0 || bs === 6 || (bs === 10 && r < 0.7) || (bs === 14 && r < 0.25)) {
                chord.forEach((m, i) => epiano(hz(m), tt + i * 0.014, sd * (bs === 0 ? 7 : 3.4), 0.062, 0));
            }
            // bas hattı
            if (bs === 0 || bs === 10 || (bs === 7 && r < 0.4)) bass(hz(noteOf(tr, deg) - 12 + (bs === 7 ? 7 : 0)), tt, sd * 4, 0.24);
            // davul: kick - snare - hat
            if (bs === 0 || bs === 10 || (bs === 7 && r < 0.3) || (bs === 14 && r < 0.2)) kick(tt, 0.3);
            if (bs === 4 || bs === 12) snare(tt, 0.15);
            if (bs % 2 === 0) hat(tt, bs % 4 === 0 ? 0.05 : 0.028, false);
            if (bs === 14 && r < 0.4) hat(tt, 0.04, true);
            // melodi motifi (2. bölümde)
            const mv = motif[(bs >> 1) % 8];
            if (bs % 2 === 0 && mv != null && (section === 1 || bar % 4 >= 2)) lead(hz(noteOf(tr, deg + mv + 7)), tt, sd * 3.2, 0.05, 'triangle');
        } else {   // arp — canlı, parlak
            const pat = [0, 1, 2, 3, 2, 1, 2, 3];
            const m = chord[pat[(bs >> 1) % 8]] + ((bs >> 1) % 8 === 4 ? 12 : 0);
            if (bs % 2 === 0) epiano(hz(m + 12), t + human, sd * 4, 0.07, 1);
            if (bs === 0) { bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.45, 0.22); lushPad(hz(chord[1]), t, barDur * 1.1, 0.03, 1800); }
            if (bs === 8) bass(hz(noteOf(tr, deg + 4) - 12), t, barDur * 0.4, 0.16);
            if (bs % 8 === 0) kick(t, 0.2);
            if (bs % 4 === 2) hat(t, 0.026, false);
            if (bs === 12 && section === 1) snare(t, 0.12);
            const mv = motif[(bs >> 1) % 8];
            if (bs % 2 === 0 && mv != null && section === 1) lead(hz(noteOf(tr, deg + mv + 14)), t, sd * 3, 0.04, 'sine');
        }
    }

    function schedule() {
        if (!cur || !ctx) return;
        if (nextT < ctx.currentTime - 0.3) nextT = ctx.currentTime + 0.05;
        while (nextT < ctx.currentTime + 0.4) {
            playStep(cur, step, nextT);
            nextT += 60 / cur.bpm / 4;
            step++;
        }
    }

    function killBus(bus, fade) {
        if (!bus) return;
        const f = fade || 0.35;
        try { bus.gain.cancelScheduledValues(ctx.currentTime); bus.gain.setValueAtTime(bus.gain.value, ctx.currentTime); bus.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + f); } catch (e) { }
        setTimeout(() => { try { bus.disconnect(); } catch (e) { } }, f * 1000 + 900);
    }

    return {
        // Yeni parça: eskisi yumuşakça kaybolur (crossfade), yenisi hemen girer → her kartta müzik yenilenir.
        play(track) {
            if (!ensure()) return false;
            if (timer) { clearInterval(timer); timer = null; }
            if (tb) killBus(tb, 0.45);
            cur = track; step = 0;
            rnd = mulberry((track.seed || 1) + (track.variant || 0));
            motif = makeMotif();
            tb = ctx.createGain(); tb.gain.setValueAtTime(0.0001, ctx.currentTime);
            tb.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.9);
            tb.connect(fxIn);
            nextT = ctx.currentTime + 0.08;
            schedule();
            timer = setInterval(schedule, 40);
            return true;
        },
        stop() {
            if (timer) { clearInterval(timer); timer = null; }
            if (tb && ctx) killBus(tb, 0.25);
            tb = null; cur = null;
        },
        playing() { return !!timer; },
        _tick() { schedule(); }      // test/ön-izleme için
    };
})();

const player = new Audio();      // sadece kullanıcının yüklediği kendi ses dosyaları için
player.loop = true;
player.volume = 0.5;
player.preload = 'none';
let isMuted = !(window.StudyPreferences?.get().effects ?? false);
let currentAudioKey = '';
// Efekt tercihi yalnız ses efektlerine aittir; animasyonlar ve müzik ayrı çalışır.
window.addEventListener('lessogro:preferences-changed', event => {
    const effects = event.detail?.effects;
    if (typeof effects !== 'boolean' || isMuted === !effects) return;
    isMuted = !effects;
    window.dispatchEvent(new Event('lessogro:effects-changed'));
});

const audioIsPlaying = () => Synth.playing() || !player.paused;
function pauseAudio() { player.pause(); Synth.stop(); }
const legacyMusicEnabled = () => load('Lessogro_AudioPrefs_v1', { music:true }).music !== false;
function mainFlowAudioAllowed() {
    return document.documentElement.dataset.boot !== 'loading' && document.documentElement.dataset.accountPending !== 'true'
        && !!$('reels-page')?.classList.contains('active') && !$('single-note-modal')?.classList.contains('active')
        && !window.LessogroPasswordReset?.isOpen() && !window.SupabaseLeague?.passwordRecoveryState?.()?.pending
        && (!$('setup-page') || $('setup-page').style.display === 'none');
}
function startAudio(track) {
    if (!mainFlowAudioAllowed() || !legacyMusicEnabled()) { pauseAudio(); return; }
    // v24: müzik tercihi efektlerden bağımsızdır; iki müzik motoru üst üste çalmaz.
    if (window.LessogroAudio?.managesMusic) { pauseAudio(); return; }
    if (track.synth) {
        player.pause();
        Synth.play(track);
    } else {
        Synth.stop();
        if (player.dataset.k !== track.key) { player.src = track.url; player.dataset.k = track.key; player.load(); }
        player.play().catch(() => { });
    }
}
function setAudio(track) {
    if (!track) return;
    if (track.key !== currentAudioKey) {
        currentAudioKey = track.key;
        startAudio(track);
    } else if (!audioIsPlaying()) {
        startAudio(track);
    }
}
// Kullanıcının kendi dosyası çalmazsa kartın ders parçasına dön (hata olursa hepsi aynı parçaya düşmez)
player.addEventListener('error', () => {
    if (!mainFlowAudioAllowed()) { pauseAudio(); return; }
    if (!player.dataset.k) return;
    const n = activeUid ? renderedNotes[activeUid] : null;
    if (n && !n.isQuiz) { n.customAudio = null; const t = currentTrack(n); player.dataset.k = ''; currentAudioKey = t.key; startAudio(t); }
    if (legacyMusicEnabled()) showToast('Ses dosyası çalınamadı, ders müziği açıldı.');
});

function currentTrack(note) {
    if (!note || note.isQuiz || note.isEmpty) return null;
    if (note.customAudio) return { key: 'custom:' + note.id, title: 'Kendi parçan', artist: 'Yüklenen dosya', license: 'Sana ait', url: note.customAudio };
    if (typeof note.musicIndex === 'number' && MUSIC_LIBRARY[note.musicIndex]) return MUSIC_LIBRARY[note.musicIndex];
    // Her kartın parçası ilk görüntülenişte seçilir ve o kartta saklanır (geri dönünce aynı parça);
    // yeni karta geçince daima farklı bir parça seçilir.
    if (!note._track || !MUSIC_LIBRARY.find(m => m.key === note._track.key)) note._track = pickTrack(note.course, note.audioSeed);
    return note._track;
}

function playActive() {
    if (!mainFlowAudioAllowed()) { pauseAudio(); return; }
    const note = activeUid ? renderedNotes[activeUid] : null;
    if (!note || note.isQuiz) return;
    const el = reelsContainer.querySelector('[data-id="' + activeUid + '"]');
    if (el && el.classList.contains('paused')) return;      // kullanıcı duraklattıysa çalma
    const t = currentTrack(note);
    if (t) setAudio(t);
}

function toggleMute() {
    // Eski çağıranlar korunur; efekt tercihi yalnız ayarlardan gösterilir.
    if (window.StudyPreferences) return window.StudyPreferences.setEffects(isMuted);
    isMuted = !isMuted;
    window.dispatchEvent(new Event('lessogro:effects-changed'));
}

// Ana akıştaki kartın orijinal fact kimliği ve ziyaret varyasyonu birlikte seslenir.
const soundFactsByKey = new Map(StudyBank.facts.map(fact => [fact.key, fact]));
let lastSelectedReelUid = null;
function stopFlowAudio() {
    window.LessogroAudio?.setFlowActive(false);
    pauseAudio(); currentAudioKey = ''; lastSelectedReelUid = null;
}
function selectNoteAudio(note, element, restart = false) {
    if (!mainFlowAudioAllowed()) { stopFlowAudio(); return; }
    if (!window.LessogroAudio) return;
    const fact = note?.isEmpty ? null : soundFactsByKey.get(note?.contentKey) || note;
    window.LessogroAudio.setFact(fact, { restart });
    window.LessogroAudio.setMediaPaused(!!element?.classList.contains('paused'));
    window.LessogroAudio.setFlowActive(true);
}
function selectVisibleReel() {
    if (!mainFlowAudioAllowed()) { stopFlowAudio(); return; }
    if (document.hidden) return;
    const bounds = reelsContainer.getBoundingClientRect();
    const top = Math.max(0, bounds.top), bottom = Math.min(window.innerHeight, bounds.bottom);
    if (bottom <= top) { stopFlowAudio(); return; }
    let winner = null, largest = 0, nearest = Infinity;
    const centre = (top + bottom) / 2;
    for (const element of reelsContainer.children) {
        const rect = element.getBoundingClientRect();
        const pixels = Math.max(0, Math.min(bottom, rect.bottom) - Math.max(top, rect.top));
        const distance = Math.abs((rect.top + rect.bottom) / 2 - centre);
        if (!pixels) element.classList.remove('paused');
        const tied = Math.abs(pixels - largest) < .5;
        if (pixels > largest + .5 || (pixels > 0 && tied && (distance < nearest - .5 || element.dataset.id === activeUid))) {
            winner = element; largest = pixels; nearest = distance;
        }
    }
    if (!winner) { stopFlowAudio(); return; }
    for (const element of reelsContainer.children) {
        element.classList.toggle('active-reel', element === winner && element.classList.contains('reel-item'));
        element.classList.toggle('active-feed-ad', element === winner && element.dataset.feedAd === 'true');
    }
    // Sponsorlu kart içerik/test kimliği taşımaz; sesi ve sosyal sayacı devralmaz.
    if (winner.dataset.feedAd === 'true') {
        activeUid = null;
        stopFlowAudio();
        ensureUpcomingReels(winner);
        return;
    }
    const uid = winner.dataset.id, changed = uid !== lastSelectedReelUid;
    lastSelectedReelUid = uid;
    activeUid = uid;
    const note = renderedNotes[uid]; if (!note) { stopFlowAudio(); return; }
    selectNoteAudio(note, winner, changed); // Aynı kartın IO tekrarları yeni parça başlatmaz.
    if (!note.isQuiz && !note.isEmpty) markCardViewed(note.id);
    if (changed) {
        if (note.isQuiz || note.isEmpty) { pauseAudio(); currentAudioKey = ''; } else playActive();
        ensureUpcomingReels(winner);
        preloadNextImage(winner);
    }
}
function syncVisibleAudio() {
    if (mainFlowAudioAllowed()) selectVisibleReel();
    else stopFlowAudio();
}
// IO çıktısı sırasına göre birden fazla kart seçmek yerine tek görünür kazanan kullanılır.
const reelObserver = new IntersectionObserver(() => selectVisibleReel(), { threshold:[0, .25, .5, .6, .75, 1] });

// ---------- Reels ----------
const reelsContainer = $('reels-container');
reelsContainer.style.overflowAnchor = 'none';
let removedFeedReels = 0; // Sanal pencere daraltmaları yukarı kaydırma sayılmaz.
let removedFeedDistance = 0; // Reklamın gerçek yüksekliği de kaydırma yönü hesabına katılır.
window.StudyFeedAds?.attach(reelsContainer, {onLayoutChange:() => {
    selectVisibleReel();
    window.dispatchEvent(new Event('lessogro:feed-layout'));
}});

const svgHeart = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? '#E1306C' : 'none'}" stroke="${filled ? '#E1306C' : 'white'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
const svgBookmark = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? 'white' : 'none'}" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`;
const svgComment = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`;
const svgShare = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`;

function preloadNextImage(el) {
    if(!el || document.hidden || navigator.connection?.saveData)return;
    if(window.StudyMedia?.prefetchNext) { window.StudyMedia.prefetchNext(el); return; }
    // Gelecek beş kartın hem kaynak adresi hem gerçek resmi önceden hazırlanır.
    let next=el.nextElementSibling, count=0;
    for(;next && count<5;next=next.nextElementSibling) {
        if (!next.classList.contains('reel-item')) continue;
        StudyPhotos.warm(next); count++;
    }
}

function createReelElement(note, targetContainer = reelsContainer, isModal = false) {
    if (!note) return;
    const uid = (isModal ? 'modal_' : 'id_') + (++uidCounter);
    renderedNotes[uid] = note;
    if (isModal) modalUid = uid;

    const reel = document.createElement('div');
    reel.className = 'reel-item' + (note.isQuiz ? ' quiz-reel' : '') + (note.isEmpty ? ' empty-reel' : '');
    reel.dataset.id = uid;
    reel.dataset.dbId = note.id;
    reel.style.background = note.gradient || gradientFor(note.course);
    if (isModal) reel.classList.add('active-reel');

    // --- BOŞ DERS KARTI (filtrede içerik yoksa: alakasız içerik göstermek yerine bilgilendir) ---
    if (note.isEmpty) {
        reel.innerHTML = `
            <div class="reel-overlay"></div>
            <div class="quiz-card">
                <span class="quiz-badge">${esc(note.course)}</span>
                <div class="quiz-question">Bu derste henüz içerik yok.</div>
                <p class="empty-note">Seçtiğin dersle ilişkili içerik bulunamadı. Başka bir ders veya Tümü seçeneğini seçebilirsin.</p>
                <button type="button" class="feed-empty-change">Ders Seçimini Değiştir</button>
            </div>`;
        reel.querySelector('.feed-empty-change').onclick = () => window.StudyCourseSearch?.open();
        targetContainer.appendChild(reel);
        if (!isModal) reelObserver.observe(reel);
        return;
    }

    // --- QUIZ KARTI ---
    if (note.isQuiz) {
        reel.innerHTML = `
            <img class="bg-media" alt="" loading="lazy" decoding="async" hidden>
            <div class="reel-overlay"></div>
            <div class="quiz-card">
                <span class="quiz-badge">${Ico.html('bolt', 13, 'ico-inline')} Hızlı Test · ${esc(note.course)}</span>
                <div class="quiz-question">${esc(note.question)}</div>
                <div class="quiz-options">
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', true)">${Ico.html('checkc', 20)} Doğru</button>
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', false)">${Ico.html('xc', 20)} Yanlış</button>
                </div>
                <div class="quiz-feedback" id="feedback_${uid}" style="display:none;"></div>
                <div class="photo-credit quiz-photo-credit"></div>
            </div>`;
        attachImageFallback(reel.querySelector('.bg-media'), note);
        targetContainer.appendChild(reel);
        if (!isModal) reelObserver.observe(reel);
        return;
    }

    // --- NORMAL BİLGİ KARTI ---
    const isLiked = likedNoteIds.includes(note.id);
    const isSaved = savedNoteIds.includes(note.id);
    const commentCount = note.comments ? note.comments.length : 0;
    const likeFn = isModal ? 'toggleModalLike' : 'toggleLike';
    const saveFn = isModal ? 'toggleModalSave' : 'toggleSave';
    const track = currentTrack(note);
    const isFirst = targetContainer === reelsContainer && targetContainer.children.length < 2;

    // Dokunma: tek dokunuş = duraklat/devam et, çift dokunuş = beğen (Instagram gibi)
    let lastTap = 0, tapTimer = null, downX = 0, downY = 0;
    reel.addEventListener('pointerdown', e => { downX = e.clientX; downY = e.clientY; });
    reel.addEventListener('pointerup', e => {
        if (e.target.closest('.actions, button, a, .media-attribution')) return;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 12) return;   // sürükleme dokunuş sayılmaz
        const now = Date.now();
        if (now - lastTap < 300) {
            clearTimeout(tapTimer); tapTimer = null; lastTap = 0;
            if (!likedNoteIds.includes(note.id)) (isModal ? toggleModalLike : toggleLike)(null, uid);
            showBigHeart(reel);
        } else {
            lastTap = now;
            clearTimeout(tapTimer);
            tapTimer = setTimeout(() => { tapTimer = null; lastTap = 0; togglePlayback(reel, uid, isModal); }, 280);
        }
    });

    reel.innerHTML = `
        <img class="bg-media" alt="" ${isFirst || isModal ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" hidden>
        <div class="reel-overlay"></div>
        <div class="content-area">
            <div class="course-tag">${esc(note.course)}</div>
            <div class="note-content">${esc(note.text)}</div>
            <div class="music-info">${window.LessogroAudio?.managesMusic ? `${Ico.html('music', 13, 'ico-inline')} Lessogro Stüdyo – Piyano &amp; Yaylılar <span class="lic">ÖZGÜN</span>` : track ? `${Ico.html('music', 13, 'ico-inline')} ${esc(track.artist)} – ${esc(track.title)} <span class="lic">${esc(track.license)}</span>` : 'Orijinal İçerik'} · @${esc(note.author || 'lessogro')}</div>
            <div class="img-credit"><span class="photo-credit"></span>${note.source ? ` · <a href="${esc(note.source)}" target="_blank" rel="noopener noreferrer">Bilginin kaynağı</a>` : ''}</div>
        </div>
        <svg class="big-heart-animation" viewBox="0 0 24 24" width="100" height="100"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        <div class="play-indicator" aria-hidden="true">
            <svg class="ico-play" viewBox="0 0 24 24" width="40" height="40" fill="white"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14z"></path></svg>
            <svg class="ico-pause" viewBox="0 0 24 24" width="40" height="40" fill="white"><rect x="6" y="4" width="4.5" height="16" rx="1.2"></rect><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"></rect></svg>
        </div>
        <div class="actions">
            <div class="action-group">
                <button class="action-btn like-btn" aria-label="Beğen" onclick="${likeFn}(this, '${uid}')">${svgHeart(isLiked)}</button>
                <span class="action-label like-count-label">${(note.fakeLikes || 0) + (isLiked ? 1 : 0)}</span>
            </div>
            <div class="action-group">
                <button class="action-btn" aria-label="Yorumlar" onclick="openComments(${note.id})">${svgComment}</button>
                <span class="action-label comment-count-label">${commentCount}</span>
            </div>
            <div class="action-group">
                <button class="action-btn save-btn" aria-label="Kaydet" onclick="${saveFn}(this, '${uid}')">${svgBookmark(isSaved)}</button>
                <span class="action-label">Kaydet</span>
            </div>
            <div class="action-group">
                <button class="action-btn" aria-label="Paylaş" onclick="shareNote(${note.id})">${svgShare}</button>
                <span class="action-label">Paylaş</span>
            </div>
        </div>`;

    const imgEl = reel.querySelector('.bg-media');
    if (imgEl) attachImageFallback(imgEl, note);

    targetContainer.appendChild(reel);
    if (!isModal) reelObserver.observe(reel);
    if (!isModal && targetContainer === reelsContainer) window.StudyFeedAds?.afterOrganic(reel, note);
}

// Videoya dokununca duraklat / devam et (müzik + hareket animasyonu)
function togglePlayback(reel, uid, isModal) {
    const ind = reel.querySelector('.play-indicator');
    if (!ind) return;
    const pausing = !reel.classList.contains('paused');
    reel.classList.toggle('paused', pausing);
    if (!isModal && mainFlowAudioAllowed() && uid === activeUid) window.LessogroAudio?.setMediaPaused(pausing);
    ind.classList.remove('flash');
    if (!pausing) {                              // devam: kısa süre "duraklat" simgesi parlar
        void ind.offsetWidth;
        ind.classList.add('flash');
        setTimeout(() => ind.classList.remove('flash'), 650);
    }
    if (!isModal && uid === activeUid) {
        if (pausing) pauseAudio(); else playActive();
    }
}

let quizCombo = 0;
function quizFx(reel, ok) {
    if (!reel) return;
    const fx = document.createElement('div');
    fx.className = 'quiz-fx ' + (ok ? 'fx-ok' : 'fx-bad');
    reel.appendChild(fx);
    setTimeout(() => fx.remove(), 1100);
    reel.classList.remove('quiz-shake-ok', 'quiz-shake-bad');
    void reel.offsetWidth;
    reel.classList.add(ok ? 'quiz-shake-ok' : 'quiz-shake-bad');
    setTimeout(() => reel.classList.remove('quiz-shake-ok', 'quiz-shake-bad'), 600);
    if (ok) {                                   // konfeti
        const colors = ['#34d399', '#fbbf24', '#60a5fa', '#f472b6', '#a78bfa'];
        for (let i = 0; i < 18; i++) {
            const c = document.createElement('i');
            c.className = 'confetti';
            c.style.background = colors[i % colors.length];
            c.style.left = (50 + (Math.random() - 0.5) * 20) + '%';
            c.style.setProperty('--dx', ((Math.random() - 0.5) * 260) + 'px');
            c.style.setProperty('--dy', (-80 - Math.random() * 200) + 'px');
            c.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
            fx.appendChild(c);
        }
    }
    try { if (navigator.vibrate) navigator.vibrate(ok ? [30, 40, 30] : 120); } catch (e) { }
}

const quickScoreViews = new Map();
function renderQuickScore(result) {
    quickScoreViews.forEach((view,id)=>{if(!view.line.isConnected)quickScoreViews.delete(id);});
    const view=quickScoreViews.get(result?.clientId);
    if(!view || (result.testId && result.testId!==view.testId) || view.username!==backendLeague.getUsername())return;
    const owner=SupabaseLeague.identity()?.ownerId;
    if(result.ownerId && ((owner && owner!==result.ownerId) || (view.ownerId && view.ownerId!==result.ownerId)))return;
    if(result.saved && !result.legacy)view.line.textContent='Lig katkısı: +' + (Number(result.delta ?? result.points) || 0)
        + ' · Bu sorunun en iyi puanı: ' + Number(result.bestPoints) + '/10';
    else if(result.saved)view.line.textContent='Bu gönderim önceden kaydedilmiş; tekrar puan eklenmedi.';
    else view.line.textContent='Lig katkısı bekliyor; aynı sorudan yalnız en iyi puanındaki artış eklenir.';
}
window.addEventListener('lessogro:score-saved',event=>renderQuickScore(event.detail));
function answerQuiz(btn, uid, userChoice) {
    if(StudyAccount.isCloud() && !StudyAccount.isReady())return showToast('Hesap verileri eşitleniyor. Ücretsiz alıştırma kullanabilirsin.');
    const note = renderedNotes[uid];
    if (!note || note.answered) return;
    note.answered = true;

    const card = btn.closest('.quiz-card');
    const reel = btn.closest('.reel-item');
    StudyPhotos.reveal(reel.querySelector('.bg-media'));
    const buttons = card.querySelectorAll('.quiz-opt-btn');
    const feedback = card.querySelector('#feedback_' + uid);
    buttons.forEach(b => { b.style.pointerEvents = 'none'; b.disabled = true; });

    const isCorrect = (userChoice === note.correct);
    if (isCorrect) {
        quizCombo++;
        btn.classList.add('correct');
        feedback.className = 'quiz-feedback success';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('checkc', 18)} Tebrikler, doğru!${quizCombo >= 3 ? ' <span class="fb-combo">' + Ico.html('flame', 15) + quizCombo + ' seri</span>' : ''}</b><br>${esc(note.explanation)}`;
        quizStats.correct++;
    } else {
        quizCombo = 0;
        btn.classList.add('wrong');
        // Doğru şıkkı da göster
        buttons.forEach(b => { if (b !== btn) b.classList.add('correct-hint'); });
        feedback.className = 'quiz-feedback error';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('xc', 18)} Maalesef yanlış!</b><br>${esc(note.explanation)}`;
        quizStats.wrong++;
    }
    quizFx(reel, isCorrect);
    if (typeof note.quizIndex === 'number' && !quizStats.answered.includes(note.quizIndex)) {
        quizStats.answered.push(note.quizIndex);
    }
    if (window.StudyAccount?.isCloud()) {
        const quizId = note.scoreClientId || (note.scoreClientId = crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2));
        StudyAccount.operation('quick_history','quick:' + quizId,{clientId:quizId,key:note.contentKey,correct:isCorrect,answer:String(userChoice),testId:StudyTestScores.forQuick(note.contentKey),
            validation:{kind:'quick',key:note.contentKey,candidate:note.scoreCandidate,choice:userChoice}}).catch(() => {});
    } else saveUser(QUIZ_KEY, quizStats);    // Yerel misafir; bulut hesabında kalıcı sonuç işlemi.
    feedback.style.display = 'block';
    updateQuizStatUI();
    // Aynı bilgi kartı yeniden oluşturulsa da test kimliği değişmez. Ham +10
    // formülü korunur; yalnız önceki en iyi puanı aşan katkıyı sunucu ekler.
    if(isCorrect) {
        const username=backendLeague.getUsername(), testId=StudyTestScores.forQuick(note.contentKey);
        const clientId=note.scoreClientId || (note.scoreClientId=crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2));
        const scoreLine=document.createElement('small'); scoreLine.style.display='block';
        scoreLine.textContent='Lig katkısı: sunucu onayı bekleniyor.'; feedback.append(scoreLine);
        quickScoreViews.set(clientId,{line:scoreLine,username,testId,ownerId:SupabaseLeague.identity()?.ownerId || null});
        backendLeague.saveScore(10,{username,clientId,testId,
            validation:{kind:'quick',key:note.contentKey,candidate:note.scoreCandidate,choice:userChoice}}).then(renderQuickScore)
            .catch(()=>{if(scoreLine.isConnected)scoreLine.textContent='Lig katkısı bağlantı gelince hesaplanacak.';});
    }
}

async function shareNote(id) {
    const note = notesDatabase.find(n => n.id === id);
    if (!note) return;
    const text = `Bunu biliyor muydun?\n\n"${note.text}"\n\nLessogro ile keşfet:`;
    const url = (location.protocol.startsWith('http')) ? location.origin + location.pathname : '';
    const full = url ? `${text} ${url}` : text;

    if (navigator.share) {
        try { await navigator.share({ title: 'Lessogro - ' + note.course, text, url }); return; }
        catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(full);
        else throw new Error('no clipboard');
        showToast('Özet ve bağlantı panoya kopyalandı!', 'share');
    } catch (e) {
        // pano izni olmayan ortamlarda da çalışan yedek yol
        const ta = document.createElement('textarea');
        ta.value = full; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { }
        ta.remove();
        showToast(ok ? 'Özet panoya kopyalandı!' : 'Paylaşım bu tarayıcıda desteklenmiyor.', ok ? 'share' : 'info');
    }
}

// Bellek penceresi
function ensureUpcomingReels(element) {
    if (!element || element.parentNode !== reelsContainer || renderedNotes[element.dataset.id]?.isEmpty) return;
    let upcoming = 0;
    for (let next = element.nextElementSibling; next; next = next.nextElementSibling) {
        if (next.classList.contains('reel-item')) upcoming++;
    }
    while (upcoming < 5) { addNextReel(); upcoming++; }
}
function addNextReel() {
    createReelElement(getNextNote());
    const organicCount = () => Array.from(reelsContainer.children).filter(el => el.classList.contains('reel-item')).length;
    while (organicCount() > MAX_REELS || reelsContainer.children.length > MAX_REELS + 3) {
        const first = reelsContainer.firstElementChild;
        const h = first.nextElementSibling
            ? first.nextElementSibling.getBoundingClientRect().top - first.getBoundingClientRect().top
            : first.getBoundingClientRect().height;
        reelObserver.unobserve(first);
        window.StudyFeedAds?.dispose(first);
        delete renderedNotes[first.dataset.id];
        first.remove();
        if (first.classList.contains('reel-item')) removedFeedReels++;
        removedFeedDistance += h;
        reelsContainer.style.scrollBehavior = 'auto';
        reelsContainer.scrollTop -= h;
        reelsContainer.style.scrollBehavior = '';
    }
}

function loadInitialReels(reshuffle = false) {
    stopFlowAudio();
    window.StudyFeedAds?.reset(reelsContainer);
    Array.from(reelsContainer.children).forEach(el => reelObserver.unobserve(el));
    Object.keys(renderedNotes).forEach(k => { if (k.startsWith('id_')) delete renderedNotes[k]; });
    reelsContainer.innerHTML = '';
    reelsContainer.style.scrollBehavior = 'auto';
    reelsContainer.scrollTop = 0;
    reelsContainer.style.scrollBehavior = '';
    removedFeedReels = 0;
    removedFeedDistance = 0;
    window.dispatchEvent(new Event('lessogro:feed-reset'));
    cardCounter = 0;
    quizQueue = []; lastQuizAns = null; lastQuizCourse = null; quizTruthRun = 0;
    activeUid = null;
    const initialCount = getFilteredPool().length ? 6 : 1;
    for (let i = 0; i < initialCount; i++) createReelElement(getNextNote());
    if (reelsContainer.firstElementChild) activeUid = reelsContainer.firstElementChild.dataset.id;
    playActive();
    selectVisibleReel();
}

let scrollTicking = false;
reelsContainer.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        scrollTicking = false;
        selectVisibleReel();
    });
});

// Klavye ile gezinme (masaüstü)
document.addEventListener('keydown', e => {
    if (!document.getElementById('reels-page').classList.contains('active')) return;
    if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const h = reelsContainer.clientHeight;
    // Değişken yüksekliğe sahip reklamda bir sonraki gerçek karta geç; reklamı kırpma.
    if (reelsContainer.querySelector('.feed-ad') && ['ArrowDown','PageDown','ArrowUp','PageUp'].includes(e.key)) {
        const items = Array.from(reelsContainer.children).filter(el => el.getBoundingClientRect().height > 0);
        const index = items.findIndex(el => el.classList.contains('active-reel') || el.classList.contains('active-feed-ad'));
        const step = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1 : -1;
        const target = items[index + step];
        if (index >= 0 && target) reelsContainer.scrollTo({
            top:reelsContainer.scrollTop + target.getBoundingClientRect().top - reelsContainer.getBoundingClientRect().top,
            behavior:'smooth'
        });
        e.preventDefault(); return;
    }
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { reelsContainer.scrollBy({ top: h, behavior: 'smooth' }); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { reelsContainer.scrollBy({ top: -h, behavior: 'smooth' }); e.preventDefault(); }
});

// ---------- Sekmeler ----------
function switchTab(tabName) {
    if (tabName !== 'reels') stopFlowAudio(); // Sayfa değişiminin aynı çağrısında sesi/yankıyı kes.
    const targetPage = $(tabName + '-page');
    $('top-controls').style.display = (tabName === 'reels') ? 'flex' : 'none';
    $('install-banner').classList.toggle('off-page',tabName !== 'reels');
    document.querySelectorAll('.nav-btn').forEach(btn => { btn.classList.remove('active'); btn.removeAttribute('aria-current'); });
    $('nav-' + tabName).classList.add('active');
    $('nav-' + tabName).setAttribute('aria-current', 'page');

    if (tabName !== 'reels') pauseAudio();

    // DÜZELTME: zaten reels'teyse akışı baştan yükleme
    if (tabName === 'reels' && targetPage.classList.contains('active')) { window.StudyFeedAds?.refresh(); syncVisibleAudio(); return; }

    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    targetPage.classList.add('active');
    window.dispatchEvent(new CustomEvent('lessogro:page-changed', {detail:{page:tabName}}));

    if (tabName === 'profile') updateProfileUI();
    if (tabName === 'add') applyStudioAccess();
    if (tabName === 'profile') syncStudioPosts();
    syncVisibleAudio();
    if (tabName === 'reels') { window.StudyFeedAds?.refresh(); playActive(); }
}

// Ana sayfa simgesi: başka sekmedeysen akışa döner, zaten akıştaysan animasyonlu YENİLER
let refreshing = false;
function onHomeTap() {
    if ($('reels-page').classList.contains('active')) refreshFeed();
    else switchTab('reels');
}

function refreshFeed() {
    if (refreshing) return;
    refreshing = true;
    const ind = $('refresh-indicator'), home = $('nav-reels');
    home.classList.remove('spin'); void home.offsetWidth; home.classList.add('spin');
    if (ind) ind.classList.add('active');
    reelsContainer.classList.remove('refresh-in');
    reelsContainer.classList.add('refreshing');
    setTimeout(() => {
        loadInitialReels(true);                  // yeni karışık sıra + en üste dön
        reelsContainer.classList.remove('refreshing');
        void reelsContainer.offsetWidth;
        reelsContainer.classList.add('refresh-in');
        setTimeout(() => {
            if (ind) ind.classList.remove('active');
            reelsContainer.classList.remove('refresh-in');
            home.classList.remove('spin');
            refreshing = false;
        }, 600);
    }, 650);
}

function showStreakInfo() {
    showToast('Her gün en az ' + STREAK_GOAL + ' kart inceleyerek serini koru!', 'flame');
}

function switchProfileTab(tabId, btnElement) {
    document.querySelectorAll('.profile-tabs .tab-btn').forEach(btn => { btn.classList.remove('active'); btn.setAttribute('aria-selected','false'); });
    document.querySelectorAll('.profile-content').forEach(content => content.classList.remove('active'));
    btnElement.classList.add('active');
    btnElement.setAttribute('aria-selected','true');
    $(tabId).classList.add('active');
}

function setCategory(course, chipElement) {
    if (typeof course !== 'string' || !course.trim() || course.trim().length > 80) return;
    course = course.trim();
    if (currentCategory === course) return;
    currentCategory = course;
    if (window.StudyPreferences?.get().feedCourse !== course) StudyPreferences.setFeedCourse(course);
    window.dispatchEvent(new CustomEvent('lessogro:feed-category', {detail:{course}}));
    cardCounter = 0;
    loadInitialReels(true);
}

// Küçük arayüz köprüsü: yeni seçim alanı mevcut akış motorunu kullanır.
window.StudyFeed = Object.freeze({
    getSelected:() => currentCategory,
    select:setCategory,
    getRemovedCount:() => removedFeedReels,
    getRemovedDistance:() => removedFeedDistance,
    getPoolSize:() => getFilteredPool().length,
    getCourses:() => {
        const names = new Map();
        [...StudyBank.facts, ...notesDatabase].forEach(note => {
            const name = String(note.course || '').trim(), key = StudyBank.normalize(name);
            if (name && key !== 'all' && !names.has(key)) names.set(key,name);
        });
        return [...names.values()];
    }
});

// ---------- Hesap verisi (hesap değişince tamamen yeniden yüklenir) ----------
// Eski sürümde tüm hesaplar aynı anahtarları paylaşıyordu: bu eski veri bir kez, mevcut/ilk hesaba taşınır
// ve paylaşılan anahtarlar silinir; böylece yeni açılan hesaplar sıfırdan başlar.
function migrateLegacyData() {
    const legacy=[LIKES_KEY,SAVES_KEY,STREAK_KEY,QUIZ_KEY];
    const owner=(registeredUsers[0] && registeredUsers[0].username) || currentUser;
    if(!owner)return;
    for(const key of legacy) {
        const value=StudyStorage.getItem(key),target=key+'::'+owner;
        if(value===null)continue;
        // Kaynak ancak aynı veri hedefte kalıcı olarak kaydedilebilirse silinir.
        const targetValue=StudyStorage.getItem(target);
        if(targetValue===value && StudyStorage.isPersistent(target) || targetValue===null && StudyStorage.setItem(target,value))StudyStorage.removeItem(key);
    }
}

function loadUserState() {
    likedNoteIds = loadUser(LIKES_KEY, []);
    savedNoteIds = loadUser(SAVES_KEY, []);
    streak = currentUser ? normStreak(loadUser(STREAK_KEY, null)) : newStreak();
    quizStats = currentUser ? Object.assign(newQuizStats(), loadUser(QUIZ_KEY, null) || {}) : newQuizStats();
    if (!Array.isArray(likedNoteIds)) likedNoteIds = [];
    if (!Array.isArray(savedNoteIds)) savedNoteIds = [];
    if (!Array.isArray(quizStats.answered)) quizStats.answered = [];
    quizQueue = [];
}

// ---------- Giriş / Kayıt ----------
function checkUserSetup() {
    if (!currentUser || window.SupabaseLeague?.passwordRecoveryState?.()?.pending) $('setup-page').style.display = 'flex';
    else { $('setup-page').style.display = 'none'; $('display-username').textContent = '@' + currentUser; }
    syncVisibleAudio();
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    $('auth-title').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    $('auth-desc').textContent = isLoginMode ? "Kaldığın yerden devam et." : "Öğrenme serüvenine katılmak için hesap oluştur.";
    $('auth-btn').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    document.querySelector('.auth-switch').innerHTML = isLoginMode ? "Hesabın yok mu? <b>Kayıt Ol</b>" : "Zaten hesabın var mı? <b>Giriş Yap</b>";
    $('auth-username-field').hidden = isLoginMode && !cloudNeedsUsername;
    $('setup-password').autocomplete = isLoginMode ? 'current-password' : 'new-password';
    if ($('auth-forgot')) $('auth-forgot').hidden = !isLoginMode;
}

async function handleAuth() {
    const userVal = $('setup-username').value.trim().toLowerCase();
    const emailVal = $('setup-email').value.trim();
    const passVal = $('setup-password').value;
    if ($('auth-btn').disabled) return;
    if ((!isLoginMode || cloudNeedsUsername) && !/^[a-z0-9_]{3,20}$/.test(userVal)) { showToast("Kullanıcı adı 3-20 karakter; sadece a-z, 0-9 ve _ olabilir."); return; }
    if (!$('setup-email').checkValidity() || !emailVal) { showToast('Geçerli bir e-posta adresi yaz.'); return; }
    if (passVal.length < (isLoginMode ? 1 : 8)) { showToast('Şifre en az 8 karakter olmalıdır.'); return; }
    const button = $('auth-btn'); button.disabled = true; button.textContent = 'Bağlanıyor…';
    $('auth-desc').textContent = isLoginMode ? 'Kaldığın yerden devam et.' : 'Öğrenme serüvenine katılmak için hesap oluştur.';
    $('auth-desc').setAttribute('aria-live', 'polite');
    try {
        const result = isLoginMode ? await SupabaseLeague.signIn(emailVal,passVal,cloudNeedsUsername?userVal:null) : await SupabaseLeague.signUp(userVal,emailVal,passVal);
        if (result.confirmationRequired) {
            $('setup-password').value = '';
            if (!isLoginMode) toggleAuthMode();
            $('auth-desc').textContent = 'E-postandaki doğrulama bağlantısını aç, ardından giriş yap.';
            showToast('Doğrulama bağlantısı için e-postanı kontrol et.');
        } else await loginSuccess(result.profile.username);
    } catch (e) {
        if (/USERNAME_TAKEN|INVALID_USERNAME|duplicate key|PROFILE_REQUIRED/.test(String(e.message))) {
            cloudNeedsUsername=true;
            if(!isLoginMode)toggleAuthMode();
            $('auth-username-field').hidden=false;
            $('auth-desc').textContent='Bu e-posta hesabı için kullanılmayan bir kullanıcı adı seçip yeniden giriş yap.';
        }
        const feedback = SupabaseLeague.authMessage(e);
        if (!/USERNAME_TAKEN|INVALID_USERNAME|duplicate key|PROFILE_REQUIRED/.test(String(e.message))) $('auth-desc').textContent = feedback;
        showToast(feedback);
    }
    finally { button.disabled = false; button.textContent = isLoginMode ? 'Giriş Yap' : 'Kayıt Ol'; }
}

async function loginSuccess(username, { notify = true } = {}) {
    const profile = SupabaseLeague.identity();
    if (profile?.ownerId) {
        currentUser=username;StudyStorage.setItem(SESSION_KEY,username);
        const account=await StudyAccount.load({...profile,username});
        if(!account.ok && !account.hasCache) throw Object.assign(new Error(account.reason || 'ACCOUNT_NOT_READY'),{code:account.reason});
    }
    else StudyAccount.reset();
    if (profile?.ownerId && SupabaseLeague.identity()?.ownerId !== profile.ownerId) return;
    cloudNeedsUsername=false;
    currentUser = username;
    StudyStorage.setItem(SESSION_KEY, currentUser);
    $('setup-page').style.display = 'none';
    $('display-username').textContent = '@' + currentUser;
    $('setup-password').value = ''; $('setup-username').value = ''; $('setup-email').value = '';
    loadUserState();                 // bu hesabın kendi beğeni/kayıt/seri/test verisi
    loadProfilePic();
    updateProfileUI();
    syncFeedButtons();
    if (notify) showToast('Hoş geldin @' + username);
    window.dispatchEvent(new Event('lessogro:account-ready'));
    syncVisibleAudio();
    setTimeout(maybeShowInstallBanner, 4000);
}

function logout() {
    askConfirm('Çıkış yap', 'Hesabınızdan çıkış yapmak istediğinize emin misiniz?', async () => {
        ++cloudAccountVersion;
        try {await SupabaseLeague.signOut();} catch (_) {showToast('Çıkış tamamlanamadı. Yeniden dene.');return;}
        StudyAccount.reset();
        StudyStorage.removeItem(SESSION_KEY);
        currentUser = null;
        window.LessogroStudio?.clear();
        resetStudioDraft();
        // Sunucu hesabı/verileri korunur; yalnız bu cihazın Auth oturumu kapanır.
        window.dispatchEvent(new Event('lessogro:account-ready'));
        loadUserState();             // önceki hesabın verisi bellekte kalmasın
        stopFlowAudio();
        closeSettings();
        checkUserSetup();
        loadProfilePic();
        updateProfileUI();
        syncFeedButtons();
    });
}

let settingsReturnFocus = null;
function openSettings() {
    refreshInstallUI();
    window.StudyPreferences?.sync();
    settingsReturnFocus = document.activeElement;
    const modal = $('settings-modal');
    modal.classList.add('active');
    modal.focus({ preventScroll:true });
}
function closeSettings() {
    const modal = $('settings-modal'), wasOpen = modal.classList.contains('active');
    modal.classList.remove('active');
    if (wasOpen && settingsReturnFocus?.isConnected) settingsReturnFocus.focus({ preventScroll:true });
    settingsReturnFocus = null;
}
function startOwlGuide() {
    closeSettings();
    if (window.OwlGuide?.start) return window.OwlGuide.start({manual:true});
    showToast('Rehber yüklenemedi. Uygulamayı yenileyip yeniden deneyebilirsin.');
}
document.addEventListener('keydown', event => {
    const modal = $('settings-modal');
    if (!modal.classList.contains('active')) return;
    // Üstteki çıkış onayı/şifre dialogu kendi klavye akışını kullanır.
    if (event.defaultPrevented || document.querySelector('.ask-overlay') || document.querySelector('dialog[open]')) return;
    if (event.key === 'Escape') { event.preventDefault(); closeSettings(); return; }
    if (event.key !== 'Tab') return;
    const controls = [...modal.querySelectorAll('button:not(:disabled), [tabindex="0"]')].filter(element => element.getClientRects().length);
    const first = controls[0], last = controls[controls.length - 1];
    if (!first) { event.preventDefault(); return; }
    if (event.shiftKey && (document.activeElement === first || document.activeElement === modal)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || document.activeElement === modal)) { event.preventDefault(); first.focus(); }
});

// ---------- Beğeni / Kaydet ----------
function showBigHeart(reelElement) {
    const heart = reelElement.querySelector('.big-heart-animation');
    if (!heart) return;
    heart.classList.remove('animate-big-heart');
    void heart.offsetWidth;
    heart.classList.add('animate-big-heart');
}

function syncFeedButtons() {
    document.querySelectorAll('#reels-container .reel-item, #single-note-container .reel-item').forEach(reel => {
        const noteId = Number(reel.dataset.dbId);
        const note = notesDatabase.find(n => n.id === noteId);
        if (!note) return;
        const liked = likedNoteIds.includes(noteId);
        const likeBtn = reel.querySelector('.like-btn');
        const saveBtn = reel.querySelector('.save-btn');
        const likeLabel = reel.querySelector('.like-count-label');
        const commentLabel = reel.querySelector('.comment-count-label');
        if (likeBtn) likeBtn.innerHTML = svgHeart(liked);
        if (likeLabel) likeLabel.textContent = (note.fakeLikes || 0) + (liked ? 1 : 0);
        if (saveBtn) saveBtn.innerHTML = svgBookmark(savedNoteIds.includes(noteId));
        if (commentLabel) commentLabel.textContent = note.comments ? note.comments.length : 0;
    });
}

function toggleLike(btn, uid) {
    const note = renderedNotes[uid];
    if (!note || note.isQuiz) return;
    likedNoteIds = likedNoteIds.includes(note.id) ? likedNoteIds.filter(id => id !== note.id) : [...likedNoteIds, note.id];
    saveUser(LIKES_KEY, likedNoteIds);
    syncFeedButtons();
}
function toggleSave(btn, uid) {
    const note = renderedNotes[uid];
    if (!note || note.isQuiz) return;
    savedNoteIds = savedNoteIds.includes(note.id) ? savedNoteIds.filter(id => id !== note.id) : [...savedNoteIds, note.id];
    saveUser(SAVES_KEY, savedNoteIds);
    syncFeedButtons();
}
function toggleModalLike(btn, uid) { toggleLike(btn, uid); updateProfileUI(); }
function toggleModalSave(btn, uid) { toggleSave(btn, uid); updateProfileUI(); }

// ---------- Yorumlar ----------
function openComments(noteId) {
    currentCommentNoteId = noteId;
    const note = notesDatabase.find(n => n.id === noteId);
    if (!note) return;
    const list = $('comments-list');
    if (!note.comments || note.comments.length === 0) {
        list.innerHTML = '<div class="comments-empty">Henüz yorum yok. İlk yorumu sen yap!</div>';
    } else {
        list.innerHTML = note.comments.map(c => `<div class="comment-item"><strong>@${esc(c.user)}</strong><p>${esc(c.text)}</p></div>`).join('');
    }
    $('comments-modal').classList.add('active');
}
function closeComments() { $('comments-modal').classList.remove('active'); $('comment-input').value = ''; }
function postComment() {
    const input = $('comment-input');
    const text = input.value.trim().slice(0, 300);
    if (!text) return;
    if (!currentUser) { showToast('Yorum yapmak için giriş yapmalısın.'); return; }
    const note = notesDatabase.find(n => n.id === currentCommentNoteId);
    if (!note) return;
    (note.comments = note.comments || []).push({ user: currentUser, text });
    saveDB();
    input.value = '';
    openComments(currentCommentNoteId);
    syncFeedButtons();
}
$('comment-input').addEventListener('keydown', e => { if (e.key === 'Enter') postComment(); });

// ---------- Profil ----------
const likeIcon = `<svg viewBox="0 0 24 24" width="12" height="12" fill="white" stroke="white"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
const emptyIcon = `<svg viewBox="0 0 24 24" width="40" height="40" stroke="currentColor" stroke-width="1.5" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`;
const gridItem = (type, note, showLikes) =>
    `<div class="grid-note" data-note-id="${note.id}" onclick="if(!event.target.closest('a,button,.media-attribution')) openSingleNote('${type}', ${note.id})"><img class="grid-photo" alt="" loading="lazy" decoding="async" hidden><div class="grid-photo-credit photo-credit"></div>` +
    (showLikes ? `<div class="like-count">${likeIcon} ${(note.fakeLikes || 0) + (likedNoteIds.includes(note.id) ? 1 : 0)}</div>` : '') + `</div>`;

function fillGrid(containerId, type, notes, emptyMsg, showLikes) {
    $(containerId).innerHTML = notes.length
        ? notes.map(n => gridItem(type, n, showLikes)).join('')
        : `<div class="empty-state">${emptyIcon}<p>${emptyMsg}</p></div>`;
    const byId=new Map(notes.map(n=>[String(n.id),n]));
    $(containerId).querySelectorAll('.grid-note').forEach(item=>{
        const note=byId.get(item.dataset.noteId);
        StudyPhotos.mount(item.querySelector('.grid-photo'),note,{credit:item.querySelector('.photo-credit')});
    });
}

function updateQuizStatUI() {
    let el = $('stat-quiz');
    if (!el) {
        const stats = document.querySelector('.profile-stats');
        if (!stats) return;
        const wrap = document.createElement('div');
        wrap.className = 'stat';
        wrap.innerHTML = `<strong id="stat-quiz">0/0</strong><span>Test</span>`;
        stats.appendChild(wrap);
        el = $('stat-quiz');
    }
    const t = quizStats.correct + quizStats.wrong;
    el.textContent = t ? `${quizStats.correct}/${t}` : '0/0';
    el.title = 'Doğru cevap / toplam test';
}

function updateProfileUI() {
    const myPosts = notesDatabase.filter(n => n.author === currentUser);
    const byIds = ids => ids.map(id => notesDatabase.find(n => n.id === id)).filter(Boolean);
    if ($('stat-posts')) $('stat-posts').textContent = myPosts.length;
    if ($('stat-likes')) $('stat-likes').textContent = likedNoteIds.length;
    if ($('stat-saves')) $('stat-saves').textContent = savedNoteIds.length;
    refreshStreakUI();
    updateQuizStatUI();
    fillGrid('my-posts-tab', 'mine', myPosts, 'Henüz bir not paylaşmadın.', true);
    fillGrid('liked-tab', 'liked', byIds(likedNoteIds), 'Beğendiğin notlar burada görünür.', false);
    fillGrid('saved-tab', 'saved', byIds(savedNoteIds), 'Kaydettiğin notlar burada görünür.', false);
    window.ProfileFrames?.mount?.();
}

function openSingleNote(type, noteId) {
    const note = notesDatabase.find(n => n.id === noteId);
    if (!note) return;
    stopFlowAudio();
    $('single-note-modal').classList.add('active');
    if (modalUid) delete renderedNotes[modalUid];
    const container = $('single-note-container');
    container.innerHTML = '';
    const canDelete = note.cloudBacked ? window.LessogroStudio?.canOwn(note)
        : note.id > 1e11 && note.author === currentUser;
    $('modal-delete-container').innerHTML = canDelete
        ? `<button class="delete-btn" aria-label="Sil" onclick="deleteMyNote(${note.id})"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>`
        : '';
    createReelElement(note, container, true);
    selectNoteAudio(note, container.querySelector('.reel-item'));
}

function closeSingleNote() {
    $('single-note-modal').classList.remove('active');
    pauseAudio();
    syncVisibleAudio();
}

const deletingStudioPosts = new Set();
function deleteMyNote(id) {
    const note = notesDatabase.find(n => n.id === id), owner = currentUser;
    if (!note || deletingStudioPosts.has(id)) return;
    const owns = () => currentUser === owner && (note.cloudBacked
        ? window.LessogroStudio?.canOwn(note) : note.id > 1e11 && note.author === owner);
    if (!owns()) { showToast('Yalnız kendi gönderini silebilirsin.'); return; }
    askConfirm('Gönderiyi sil', 'Bu gönderi kalıcı olarak silinecek. Emin misiniz?', async () => {
        if (deletingStudioPosts.has(id) || !owns()) return;
        deletingStudioPosts.add(id);
        try {
            // Sahiplik ve güncel üretici izni sunucuda tekrar denetlenir.
            if (note.cloudBacked) await LessogroStudio.remove(id);
            if (note.cloudBacked) ++studioPostsMutation;
            notesDatabase = notesDatabase.filter(n => n.id !== id);
            saveDB();
            if (currentUser === owner) {
                likedNoteIds = likedNoteIds.filter(x => x !== id);
                savedNoteIds = savedNoteIds.filter(x => x !== id);
                saveUser(LIKES_KEY, likedNoteIds);
                saveUser(SAVES_KEY, savedNoteIds);
            }
            closeSingleNote(); updateProfileUI(); loadInitialReels();
        } catch (error) { showToast(error.message || 'Gönderi silinemedi. Yeniden deneyebilirsin.'); }
        finally { deletingStudioPosts.delete(id); }
    });
}

// ---------- Profil resmi ----------
const profileImage = $('profile-image');
const profilePlaceholder = $('profile-placeholder');

function showProfilePic(src) {
    profileImage.src = src;
    profileImage.style.display = 'block';
    profilePlaceholder.style.display = 'none';
}
function loadProfilePic() {
    const saved = currentUser ? StudyStorage.getItem('LessogroPP_' + currentUser) : null;
    if (saved) showProfilePic(saved);
    else if (profileImage) { profileImage.style.display = 'none'; profilePlaceholder.style.display = 'flex'; }
}

$('pp-upload').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file || !currentUser) return;
    const reader = new FileReader();
    reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
            const size = 256, s = Math.min(img.width, img.height);
            const canvas = document.createElement('canvas');
            canvas.width = canvas.height = size;
            canvas.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
            const data = canvas.toDataURL('image/jpeg', 0.8);
            // DİKKAT: burada store() kullanılmaz — JSON sarmalaması data URL'yi bozar
            const saved=StudyStorage.setItem('LessogroPP_' + currentUser,data);
            if(!saved){showProfilePic(data);showToast('Fotoğraf bu oturumda gösteriliyor; tarayıcı kalıcı kayda izin vermedi.');return;}
            showProfilePic(data);
            showToast('Profil fotoğrafı güncellendi.');
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
});

// ---------- İÇERİK STÜDYOSU — mevcut Supabase Auth onayı ----------
const COURSES = ["Tarih", "Coğrafya", "Vatandaşlık", "Müzecilik", "Edebiyat", "Psikoloji", "Astronomi", "Biyoloji",
    "Sanat", "Felsefe", "Fizik", "Kimya", "Matematik", "Müzik", "Tıp", "Teknoloji", "Mimari", "İngilizce"];

let studioImage = null, studioAudio = null;
let studioAccessVersion = 0, studioDraftVersion = 0, studioOwner = null, studioAuthId = null;
let studioBusy = false, studioSubmission = null, studioImageLoading = false, studioAudioLoading = false;
try { StudyStorage.removeItem('Lessogro_CreatorMode'); } catch (e) { }   // eski ayarı temizle

function showStudioAccess(approved, message = '') {
    const form = $('add-note-form');
    const locked = document.querySelector('#add-page .locked-state');
    if (!form || !locked) return;
    form.style.display = approved ? 'flex' : 'none';
    locked.style.display = approved ? 'none' : 'flex';
    if ($('studio-access-status')) {
        $('studio-access-status').textContent = message;
        $('studio-access-status').hidden = !message;
    }
    if ($('studio-retry')) $('studio-retry').hidden = approved || !message
        || !currentUser || message === 'Üretici erişimi doğrulanıyor…';
    if (approved) buildStudioForm();
}
function resetStudioDraft() {
    ++studioDraftVersion;
    studioOwner = currentUser; studioImage = null; studioAudio = null; studioSubmission = null;
    studioImageLoading = false; studioAudioLoading = false;
    $('add-note-form')?.reset();
    if ($('bg-preview')) $('bg-preview').textContent = '';
    if ($('audio-preview')) $('audio-preview').textContent = '';
}
async function applyStudioAccess() {
    const version = ++studioAccessVersion, owner = currentUser;
    if (studioOwner !== owner) resetStudioDraft();
    // Ekran kilidi izin sonucu gelmeden kaldırılmaz. Bu sonuç paylaşım yetkisi değildir.
    showStudioAccess(false, owner ? 'Üretici erişimi doğrulanıyor…' : 'Paylaşmak için hesabına giriş yap.');
    if (!owner || !window.LessogroStudio) return;
    try {
        const access = await LessogroStudio.access({force:true});
        if (version !== studioAccessVersion || owner !== currentUser) return;
        showStudioAccess(access.approved && access.username === owner);
    } catch (error) {
        if (version === studioAccessVersion && owner === currentUser)
            showStudioAccess(false, error.message || 'Üretici erişimi doğrulanamadı. Yeniden deneyebilirsin.');
    }
}
let studioPostsJob = null, studioPostsMutation = 0;
async function syncStudioPosts() {
    if (studioPostsJob || !window.LessogroStudio || !navigator.onLine) return studioPostsJob;
    const version = studioPostsMutation;
    studioPostsJob = (async () => {
        try {
            const posts = await LessogroStudio.list();
            // Eski bir liste yanıtı yeni yayınlanan/silinen gönderiyi geri alamaz.
            if (version !== studioPostsMutation) return;
            const previous = new Map(notesDatabase.map(n => [n.id,n]));
            const savedComments = load(DB_KEY,null)?.comments || {};
            const incoming = new Map(posts.map(n => {
                n.gradient = gradientFor(n.course);
                n.comments = previous.get(n.id)?.comments || savedComments[n.id] || [];
                return [n.id,n];
            }));
            const merged = notesDatabase.filter(n => !n.cloudBacked || incoming.has(n.id))
                .map(n => incoming.get(n.id) || n);
            const newPosts = posts.filter(n => !previous.has(n.id));
            notesDatabase = newPosts.concat(merged);
            updateProfileUI(); // Mevcut akışı/sesleri yeniden başlatma veya kaydırma konumunu sıfırlama.
        } catch { /* Ağ/kurulum hatası içerikleri ve diğer ekranları kilitlemez. */ }
        finally {
            studioPostsJob = null;
            if (version !== studioPostsMutation) setTimeout(syncStudioPosts,0);
        }
    })();
    return studioPostsJob;
}

function buildStudioForm() {
    const form = $('add-note-form');
    if (!form || form.dataset.ready) return;
    form.dataset.ready = '1';

    // Ders adını serbest metin yerine listeden seçtir (alakasız filtre sorununu önler)
    const courseInput = $('add-course');
    if (courseInput && courseInput.tagName === 'INPUT') {
        const sel = document.createElement('select');
        sel.id = 'add-course';
        sel.className = 'studio-select';
        sel.innerHTML = COURSES.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
        courseInput.replaceWith(sel);
    }
    // Müzik seçimi (telifsiz kütüphane) — kullanıcı cihazından da yükleyebilir
    const audioGroup = $('upload-audio') ? $('upload-audio').closest('.input-group') : null;
    if (audioGroup && !$('add-music')) {
        const box = document.createElement('div');
        box.className = 'input-group';
        box.innerHTML = `<label>Müzik (telifsiz kütüphane)</label>
            <select id="add-music" class="studio-select">
                <option value="auto">Otomatik (derse göre)</option>
                ${MUSIC_LIBRARY.map((m, i) => `<option value="${i}">${esc(m.artist)} – ${esc(m.title)} (${esc(m.license)})</option>`).join('')}
            </select>`;
        audioGroup.parentNode.insertBefore(box, audioGroup);
    }
    const label = audioGroup ? audioGroup.querySelector('label') : null;
    if (label) label.textContent = 'Müzik — kendi dosyan (isteğe bağlı, en fazla 1.5 MB)';

    $('upload-bg').addEventListener('change', onStudioImage);
    $('upload-audio').addEventListener('change', onStudioAudio);
    form.addEventListener('submit', onStudioSubmit);
}

function compressImage(file, maxW, quality) {
    return new Promise(resolve => {
        const fr = new FileReader();
        fr.onload = () => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, maxW / img.width);
                const cv = document.createElement('canvas');
                cv.width = Math.round(img.width * scale);
                cv.height = Math.round(img.height * scale);
                cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
                resolve(cv.toDataURL('image/jpeg', quality));
            };
            img.onerror = () => resolve(null);
            img.src = fr.result;
        };
        fr.onerror = () => resolve(null);
        fr.readAsDataURL(file);
    });
}

async function onStudioImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    const version = studioDraftVersion;
    studioImageLoading = true;
    try {
        let data = await compressImage(file, 1080, 0.78);
        if (data && data.length > 900000) data = await compressImage(file, 800, 0.6);
        if (version !== studioDraftVersion) return;
        if (data?.length > 900000) { showToast('Görsel çok büyük. Daha küçük bir görsel seçebilirsin.'); data = null; }
        studioImage = data;
        $('bg-preview').innerHTML = data
            ? `<img src="${data}" alt="" class="thumb-preview"> Görsel hazır`
            : 'Görsel okunamadı.';
    } finally {
        if (version === studioDraftVersion) studioImageLoading = false;
        e.target.value = '';
    }
}

function onStudioAudio(e) {
    const file = e.target.files[0];
    if (!file) return;
    const version = studioDraftVersion;
    if (file.size > 1.5 * 1024 * 1024) {
        studioAudio = null;
        $('audio-preview').textContent = 'Dosya çok büyük (en fazla 1.5 MB). Kütüphaneden bir parça seçebilirsin.';
        e.target.value = '';
        return;
    }
    const extension = file.name.split('.').pop().toLowerCase();
    const fallbackMime = {mp3:'audio/mpeg',m4a:'audio/mp4',mp4:'audio/mp4',ogg:'audio/ogg',
        wav:'audio/wav',webm:'audio/webm',aac:'audio/aac',flac:'audio/flac'};
    const mime = /^audio\/(mpeg|mp3|mp4|ogg|wav|x-wav|webm|aac|x-m4a|m4a|flac)$/.test(file.type)
        ? file.type : fallbackMime[extension];
    if (!mime) {
        studioAudio = null;
        $('audio-preview').textContent = 'Ses biçimi desteklenmiyor. MP3, M4A, WAV, OGG veya WebM seçebilirsin.';
        e.target.value = ''; return;
    }
    studioAudioLoading = true;
    const fr = new FileReader();
    fr.onload = () => {
        if (version !== studioDraftVersion) return;
        studioAudioLoading = false;
        studioAudio = String(fr.result).replace(/^data:[^,]*,/,`data:${mime};base64,`);
        $('audio-preview').textContent = 'Ses dosyası hazır';
    };
    fr.onerror = () => {
        if (version !== studioDraftVersion) return;
        studioAudioLoading = false; $('audio-preview').textContent = 'Ses dosyası okunamadı.';
    };
    fr.readAsDataURL(file);
    e.target.value = '';
}

async function onStudioSubmit(e) {
    e.preventDefault();
    if (studioBusy) return;
    if (!currentUser) { showToast('Paylaşmak için önce giriş yapmalısın.'); return; }
    if (studioImageLoading || studioAudioLoading) { showToast('Dosyanın hazırlanması bitince paylaşabilirsin.'); return; }
    const courseEl = $('add-course');
    const course = (courseEl.value || '').trim();
    const text = ($('add-text').value || '').trim().slice(0, 400);
    if (!course || text.length < 10) { showToast('Ders seçin ve en az 10 karakterlik bir not yazın.'); return; }

    const musicIdx = $('add-music') ? $('add-music').value : 'auto';
    const owner = currentUser, version = studioDraftVersion;
    const payload = {course,text,img:studioImage || null,customAudio:studioAudio || null,
        musicIndex:musicIdx === 'auto' ? null : Number(musicIdx)};
    const signature = JSON.stringify(payload);
    const button = e.target.querySelector('[type="submit"]');
    const controls = [...e.target.querySelectorAll('input,select,textarea,button')]
        .map(el => ({el,disabled:el.disabled}));
    controls.forEach(({el}) => { el.disabled = true; });
    studioBusy = true; button.disabled = true; button.textContent = 'Paylaşılıyor…';
    try {
        if (!studioSubmission || studioSubmission.owner !== owner || studioSubmission.signature !== signature)
            studioSubmission = {owner,signature,clientId:LessogroStudio.newClientId()};
        // Yazma izni ve author/owner sunucudan gelir; yerel kayıtla izin atlanamaz.
        const note = await LessogroStudio.publish({...payload,clientId:studioSubmission.clientId});
        ++studioPostsMutation;
        if (version !== studioDraftVersion || owner !== currentUser) return;
        if (!notesDatabase.some(n => n.id === note.id)) {
            note.gradient = gradientFor(note.course); notesDatabase.unshift(note);
        }
        resetStudioDraft(); updateProfileUI();
        showToast('Gönderiniz yayınlandı!', 'party'); switchTab('profile');
    } catch (error) {
        if (version === studioDraftVersion && owner === currentUser) {
            showToast(error.message || 'Gönderi kaydedilemedi. Formdaki içeriğin korunuyor.');
            applyStudioAccess();
        }
    } finally {
        studioBusy = false; button.disabled = false; button.textContent = 'Paylaş';
        controls.forEach(({el,disabled}) => { el.disabled = disabled; });
    }
}

window.addEventListener('lessogro:studio-access', e => {
    if (!e.detail?.approved) {
        if (e.detail?.reason === 'clear') ++studioAccessVersion;
        showStudioAccess(false);
    }
});
window.addEventListener('lessogro:account-ready', () => { applyStudioAccess(); });
window.addEventListener('lessogro:cloud-auth', e => {
    if (studioAuthId !== (e.detail?.userId || null)) {
        studioAuthId = e.detail?.userId || null; resetStudioDraft();
    }
    if (e.detail?.event === 'SIGNED_OUT' || e.detail?.recovering) {
        ++studioAccessVersion; showStudioAccess(false); resetStudioDraft(); return;
    }
    // Auth callback tamamlandıktan sonra; içinde tekrar Auth çağrısı yapılmaz.
    if (currentUser) applyStudioAccess();
});
window.addEventListener('online', () => { applyStudioAccess(); syncStudioPosts(); });

// ---------- PWA: ana ekrana ekleme ----------
// Meta etiketler, manifest ve ikonlar index.html içinde sabit durur (iOS Safari bunları baştan görmek zorunda).
const isStandalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) ||
    (window.matchMedia && matchMedia('(display-mode: fullscreen)').matches) || window.navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const INSTALL_DISMISS_KEY = 'Lessogro_InstallDismissed';
let deferredInstall = null;

window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();               // tarayıcının kendi küçük çubuğunu bastır, kendi butonumuzu göster
    deferredInstall = e;
    refreshInstallUI();
    maybeShowInstallBanner();
});
window.addEventListener('appinstalled', () => {
    deferredInstall = null;
    hideInstallBanner();
    refreshInstallUI();
    showToast('Lessogro ana ekrana eklendi', 'party');
});

function refreshInstallUI() {
    const btn = $('install-option');
    if (btn) btn.style.display = isStandalone() ? 'none' : 'flex';
}

function showIosInstallHelp() {
    askConfirm('Ana Ekrana Ekle', 'Safari\'de alttaki Paylaş (yukarı oklu kare) simgesine dokun, ardından "Ana Ekrana Ekle"yi seç. Lessogro adres çubuğu olmadan tam ekran açılır.', () => { });
}

async function installApp() {
    hideInstallBanner();
    if (deferredInstall) {
        const ev = deferredInstall;
        deferredInstall = null;
        try {
            ev.prompt();
            const choice = await ev.userChoice;
            if (choice && choice.outcome === 'accepted') showToast('Yükleniyor…');
        } catch (e) { }
        return;
    }
    if (isIOS()) { showIosInstallHelp(); return; }
    askConfirm('Ana Ekrana Ekle', 'Tarayıcı menüsünü (⋮) aç ve "Uygulamayı yükle" veya "Ana ekrana ekle" seçeneğine dokun.', () => { });
}

function hideInstallBanner() {
    const b = $('install-banner');
    if (b) b.classList.remove('active');
}
function dismissInstallBanner() {
    hideInstallBanner();
    try { StudyStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now())); } catch (e) { }
}
function maybeShowInstallBanner() {
    const b = $('install-banner');
    if (!b || isStandalone()) return;
    let last = 0;
    try { last = Number(StudyStorage.getItem(INSTALL_DISMISS_KEY)) || 0; } catch (e) { }
    if (Date.now() - last < 7 * 86400000) return;              // kapatılınca 7 gün sorma
    if (!deferredInstall && !isIOS()) return;                  // Android/PC: tarayıcı hazır olunca; iOS: her zaman
    if ($('setup-page').style.display === 'flex') return;      // giriş ekranındayken rahatsız etme
    $('install-banner-text').textContent = isIOS() ? 'Ana ekrana ekle, tam ekran kullan' : 'Uygulamayı yükle, tam ekran kullan';
    $('install-banner-btn').textContent = isIOS() ? 'Nasıl?' : 'Yükle';
    b.classList.add('active');
}

// Uygulama arka plana gidince müzik dursun, dönünce kaldığı kartın müziği devam etsin
document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseAudio();
    else {
        syncVisibleAudio();
        if ($('reels-page').classList.contains('active')) playActive();
    }
});

function setupPWA() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        navigator.serviceWorker.register('sw.js').catch(() => { });
    }
    refreshInstallUI();
    setTimeout(maybeShowInstallBanner, 6000);
}

// ---------- Başlat: ilk arayüz hazır oturum ve hesap verisinden sonra açılır ----------
let cloudAccountVersion = 0, cloudAccountJob = null, initialFeedReady = false;
let authAccountOwner=SupabaseLeague.identity()?.ownerId || null;
function stylesReady() {
    return Promise.all([...document.querySelectorAll('link[data-app-style]')].map(link => {
        if (link.dataset.ready === '1') return Promise.resolve();
        if (link.dataset.failed === '1') return Promise.reject(new Error('STYLE_LOAD_FAILED'));
        return new Promise((resolve,reject) => {
            const timer = setTimeout(() => {clean();reject(new Error('STYLE_LOAD_TIMEOUT'));},15000);
            const clean = () => {clearTimeout(timer);link.removeEventListener('load',done);link.removeEventListener('error',fail);};
            const done = () => {clean();link.media='all';link.dataset.ready='1';resolve();};
            const fail = () => {clean();reject(new Error('STYLE_LOAD_FAILED'));};
            link.addEventListener('load',done);link.addEventListener('error',fail);
        });
    }));
}
async function syncCloudAccount({notify=false}={}) {
    if (cloudAccountJob) return cloudAccountJob;
    cloudAccountJob = (async () => {
        for(;;) {
            const version=cloudAccountVersion;
            try {
                if (SupabaseLeague.passwordRecoveryState?.()?.pending) {checkUserSetup();return;}
                const account = await SupabaseLeague.restore();
                if(version!==cloudAccountVersion)continue;
                if(SupabaseLeague.passwordRecoveryState?.()?.pending)return;
                if(account)await loginSuccess(account.username,{notify});
                else {
                    StudyAccount.reset();currentUser=null;StudyStorage.removeItem(SESSION_KEY);
                    loadUserState();checkUserSetup();updateProfileUI();syncFeedButtons();
                    window.dispatchEvent(new Event('lessogro:account-ready'));
                }
                if(version!==cloudAccountVersion)continue;
                SupabaseLeague.flushScores();return;
            } catch(error){if(version!==cloudAccountVersion)continue;throw error;}
        }
    })().finally(() => {cloudAccountJob=null;});
    return cloudAccountJob;
}
async function startApplication() {
    StudyBoot.waiting();
    try {
        await stylesReady();
        if (window.__lessogroBootFailure) throw new Error('APP_LOAD_FAILED');
        await syncCloudAccount();
        migrateLegacyData();loadUserState();checkUserSetup();
        loadProfilePic();updateProfileUI();refreshStreakUI();
        if (!initialFeedReady) {loadInitialReels();initialFeedReady=true;}
        setupPWA();applyStudioAccess();syncStudioPosts();
        StudyBoot.ready();
        syncVisibleAudio();
    } catch (error) {
        const setup = /PGRST|SETUP_REQUIRED|ACCOUNT_SETUP_REQUIRED|function.*does not exist/i.test(String(error?.code||'')+' '+String(error?.message||''));
        StudyBoot.error(setup ? 'Hesap eşitlemesi henüz hazır değil. Kurulumdaki SQL adımını tamamlayıp yeniden dene.' : 'Açılış tamamlanamadı. İnternet bağlantını kontrol edip yeniden dene.', () => {
            if (/STYLE_|APP_LOAD_/.test(String(error?.message||''))) location.reload();else return startApplication();
        });
    }
}
document.addEventListener('DOMContentLoaded',startApplication,{once:true});
window.addEventListener('lessogro:boot-finished',syncVisibleAudio);
window.addEventListener('lessogro:account-data',event => {
    if (event.detail?.ownerId !== StudyAccount.owner() || !currentUser) return;
    $('display-username').textContent='@'+currentUser;loadUserState();updateProfileUI();refreshStreakUI();
});
window.addEventListener('lessogro:account-status',() => {
    const status = StudyAccount.status();
    let line=$('account-sync-status');
    if (!line) {
        line=document.createElement('div');line.id='account-sync-status';line.className='account-sync-status';line.setAttribute('role','status');
        line.innerHTML='<span></span><button type="button">Yeniden dene</button>';
        line.querySelector('button').onclick=()=>syncCloudAccount().catch(()=>{});
        document.querySelector('.app-container').append(line);
    }
    const cloud=StudyAccount.isCloud(), ready=StudyAccount.isReady();
    const block=cloud && !ready && !StudyAccount.hasCache();
    document.documentElement.dataset.accountPending=String(block);
    if(block)stopFlowAudio();
    document.querySelectorAll('.app-container .page,.bottom-nav').forEach(node=>{
        if(block && !node.inert){node.dataset.accountInert='1';node.inert=true;}
        else if(!block && node.dataset.accountInert==='1'){delete node.dataset.accountInert;node.inert=false;}
    });
    line.hidden=!cloud || ready;
    line.querySelector('span').textContent=status.state==='loading' ? 'Hesap verilerin yükleniyor…' : StudyAccount.hasCache() ? 'Son eşitlenen kayıtlar gösteriliyor. Bağlantı gelene kadar ücretsiz alıştırma yapabilirsin.' : 'Hesap verileri yüklenemedi; bakiye ve geçmiş sıfırlanmadı.';
    line.querySelector('button').disabled=status?.state==='loading';
    if(ready)syncVisibleAudio();
});

window.addEventListener('lessogro:cloud-auth', e => {
    const id=e.detail.userId || null;
    if(id!==authAccountOwner){authAccountOwner=id;++cloudAccountVersion;}
    if(e.detail.event==='SIGNED_OUT'){currentUser=null;StudyStorage.removeItem(SESSION_KEY);checkUserSetup();window.dispatchEvent(new Event('lessogro:account-ready'));}
    if (e.detail.event === 'PASSWORD_RECOVERY') { ++cloudAccountVersion; stopFlowAudio(); checkUserSetup(); return; }
    if (e.detail.recovering || SupabaseLeague.passwordRecoveryState?.()?.pending) return;
    if (['INITIAL_SESSION','SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(e.detail.event)) syncCloudAccount().catch(() => {if(document.documentElement.dataset.boot !== 'loading') showToast('Hesap verileri eşitlenemedi. Yeniden dene.');});
});
window.addEventListener('lessogro:auth-dialog', syncVisibleAudio);
window.addEventListener('lessogro:recovery-finished', () => {
    syncCloudAccount({ notify: false }).catch(() => {});
    syncVisibleAudio();
});





// Lig kurulumu/ağ hatası ders akışının girişini engellemez.
async function continueAsGuest() {
    const b=$('auth-guest');b.disabled=true;
    try {
        const p=await SupabaseLeague.enterGuest();await loginSuccess(p.username);
        if(p.localGuest && p.reason==='anonymous_provider_disabled')showToast('Misafir ilerlemen bu cihazda saklanır. Bulut ligi için hesabına giriş yap.');
    } finally {b.disabled=false;}
}
window.addEventListener('lessogro:guest-ready',e=>{if(currentUser===e.detail.username)window.dispatchEvent(new Event('lessogro:account-ready'));});
```

## dersreels/course-search.js

```javascript
/* Lessogro v37 — ana akış ders araması ve seçili ders baloncuğu.
 * cloze.js sonrasında yüklenir; içerik sırası ve medya için StudyFeed kullanılır.
 * Ses, test ve ekonomi motorlarına müdahale etmez. */
(() => {
    'use strict';
    const feed = window.StudyFeed;
    const page = document.getElementById('reels-page');
    const scroller = document.getElementById('reels-container');
    const row = document.getElementById('category-filter-bar');
    const chip = document.getElementById('selected-course-chip');
    const label = document.getElementById('selected-course-label');
    const music = document.getElementById('focus-music-btn');
    const app = document.querySelector('.app-container');
    if (!feed || !page || !scroller || !row || !chip || !label || !music || !app) return;

    const magnifier = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>';
    const search = document.createElement('button');
    search.type = 'button';
    search.id = 'course-search-btn';
    search.className = 'course-search-btn';
    search.innerHTML = magnifier;
    search.setAttribute('aria-label', 'Ders ara ve akışı filtrele');
    search.setAttribute('aria-haspopup', 'dialog');
    search.setAttribute('aria-controls', 'course-search-dialog');
    search.setAttribute('aria-expanded', 'false');
    search.title = 'Ders ara';
    music.after(search);

    const overlay = document.createElement('div');
    overlay.className = 'course-search-overlay';
    overlay.hidden = true;
    overlay.innerHTML = `
        <section id="course-search-dialog" class="course-search-panel" role="dialog" aria-modal="true" aria-labelledby="course-search-title" aria-describedby="course-search-description" tabindex="-1">
            <header class="course-search-heading">
                <h2 id="course-search-title">Hangi derse çalışmak istiyorsun?</h2>
                <button type="button" class="course-search-close" aria-label="Ders aramasını kapat"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
            </header>
            <p id="course-search-description">Bir ders seç; akışta yalnızca o dersin içeriklerini gör.</p>
            <label class="course-search-field" for="course-search-input">
                ${magnifier}
                <span class="course-search-sr-only">Ders adına göre ara</span>
                <input id="course-search-input" type="search" placeholder="Ders ara" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" aria-controls="course-search-options" aria-describedby="course-search-status">
            </label>
            <p id="course-search-status" class="course-search-status" role="status" aria-live="polite" aria-atomic="true"></p>
            <div id="course-search-options" class="course-search-options" role="group" aria-label="Ders seçimi"></div>
            <p class="course-search-empty" hidden>Bu adla eşleşen ders bulunamadı. Aramanı değiştir veya arama kutusunu temizle.</p>
        </section>`;
    document.body.append(overlay);
    const panel = overlay.querySelector('.course-search-panel');
    const input = overlay.querySelector('input');
    const options = overlay.querySelector('.course-search-options');
    const status = overlay.querySelector('.course-search-status');
    const empty = overlay.querySelector('.course-search-empty');
    const closeButton = overlay.querySelector('.course-search-close');
    const key = value => window.StudyBank.normalize(value);
    // Arama Türkçe harfleri ve aksansız klavye girişini de kabul eder.
    const searchKey = value => key(value).normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i');
    const homeActive = () => page.classList.contains('active');
    let opened = false, opener = null, previousInert = false;

    function syncSelection() {
        const selected = feed.getSelected();
        const name = selected === 'all' ? 'Tümü'
            : feed.getCourses().find(course => key(course) === key(selected)) || selected;
        label.textContent = name;
        chip.dataset.course = selected;
        chip.setAttribute('aria-label', name + ' seçili. Ders seçimini değiştir');
        chip.title = 'Seçili ders: ' + name;
        measureChip();
    }

    function renderOptions() {
        const selected = feed.getSelected();
        const query = searchKey(input.value);
        const courses = [{id:'all', name:'Tümü'}, ...feed.getCourses().map(name => ({id:name, name}))];
        const matches = courses.filter(course => searchKey(course.name).includes(query));
        const fragment = document.createDocumentFragment();
        for (const course of matches) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'course-search-option';
            button.dataset.course = course.id;
            button.textContent = course.name;
            button.setAttribute('aria-pressed', String(key(selected) === key(course.id)));
            fragment.append(button);
        }
        options.replaceChildren(fragment);
        empty.hidden = matches.length > 0;
        status.textContent = matches.length ? matches.length + ' seçenek' : 'Eşleşen ders yok';
    }

    function open() {
        if (opened || !homeActive()) return;
        opener = document.activeElement;
        previousInert = app.inert;
        input.value = '';
        renderOptions();
        setBubbleHidden(false);
        opened = true;
        overlay.hidden = false;
        app.inert = true;
        search.setAttribute('aria-expanded', 'true');
        chip.setAttribute('aria-expanded', 'true');
        input.focus({preventScroll:true});
    }

    function close({restoreFocus = true} = {}) {
        if (!opened) return;
        opened = false;
        overlay.hidden = true;
        app.inert = previousInert;
        search.setAttribute('aria-expanded', 'false');
        chip.setAttribute('aria-expanded', 'false');
        if (restoreFocus && homeActive()) {
            const target = opener?.isConnected && opener !== document.body && !opener.closest('[inert]') ? opener : search;
            target.focus({preventScroll:true});
        }
        resetScrollBaseline();
    }

    search.addEventListener('click', open);
    chip.addEventListener('click', open);
    input.addEventListener('input', renderOptions);
    closeButton.addEventListener('click', () => close());
    overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
    options.addEventListener('click', event => {
        const button = event.target.closest('button[data-course]');
        if (!button || !options.contains(button)) return;
        const course = button.dataset.course;
        close({restoreFocus:false});
        feed.select(course); // Mevcut sıralama / kullanıcı etkileşim kayıtları korunur.
        syncSelection();
        setBubbleHidden(false);
        chip.focus({preventScroll:true});
    });
    overlay.addEventListener('keydown', event => {
        // Arama açıkken ana akışın ok/PageUp/PageDown dinleyicisine ulaşmasın.
        event.stopPropagation();
        if (event.key === 'Escape') { event.preventDefault(); close(); return; }
        if (event.key !== 'Tab') return;
        const focusable = [...panel.querySelectorAll('button:not(:disabled), input:not(:disabled)')];
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
            event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault(); first.focus();
        }
    });

    // Yalnız seçili ders satırı kapanır; başlık, müzik ve arama görünür kalır.
    let bubbleHidden = false, lastPosition = 0, direction = 0, distance = 0, scrollFrame = 0;
    function setBubbleHidden(hidden) {
        if (hidden === bubbleHidden) return;
        bubbleHidden = hidden;
        if (hidden && row.contains(document.activeElement)) document.activeElement.blur();
        row.classList.toggle('course-bubble-hidden', hidden);
        row.setAttribute('aria-hidden', String(hidden));
        row.inert = hidden;
        chip.tabIndex = hidden ? -1 : 0;
    }
    function measureChip() {
        // Uzun adlar ve büyük yazı ayarlarında satır yüksekliği içerikten hesaplanır.
        const height = chip.getBoundingClientRect().height;
        if (height > 0) row.style.setProperty('--course-row-height', Math.ceil(height * 1.04 + 12) + 'px');
    }
    function position() {
        const height = scroller.clientHeight;
        const max = Math.max(0, scroller.scrollHeight - height);
        const offset = Math.max(0, Math.min(scroller.scrollTop, max));
        // Eski kartların bellekten kaldırılması sahte bir yukarı hareket yaratmasın.
        const removed = typeof feed.getRemovedDistance === 'function'
            ? feed.getRemovedDistance() : feed.getRemovedCount() * height;
        return offset + removed;
    }
    function resetScrollBaseline() {
        lastPosition = position();
        direction = 0;
        distance = 0;
        if (feed.getRemovedCount() === 0 && scroller.scrollTop <= 4) setBubbleHidden(false);
    }
    function observeScroll() {
        scrollFrame = 0;
        if (!homeActive() || opened) { resetScrollBaseline(); return; }
        const next = position(), delta = next - lastPosition;
        // Çok küçük hareketler birikir; ters yöndeki küçük titreşim görünümü değiştirmez.
        if (Math.abs(delta) < 2) return;
        lastPosition = next;
        if (feed.getRemovedCount() === 0 && scroller.scrollTop <= 4) {
            setBubbleHidden(false); direction = 0; distance = 0; return;
        }
        const nextDirection = Math.sign(delta);
        if (nextDirection !== direction) { direction = nextDirection; distance = 0; }
        distance += Math.abs(delta);
        if (direction > 0 && distance >= 32) setBubbleHidden(true);
        else if (direction < 0 && distance >= 20) setBubbleHidden(false);
    }
    // app.js'in görünür kart/bellek penceresi işlemi önce çalışır.
    scroller.addEventListener('scroll', () => {
        if (!scrollFrame) scrollFrame = requestAnimationFrame(observeScroll);
    }, {passive:true});
    window.addEventListener('lessogro:feed-category', () => { syncSelection(); setBubbleHidden(false); });
    window.addEventListener('lessogro:feed-reset', () => { setBubbleHidden(false); resetScrollBaseline(); });
    // Dolu/boş reklamın kaldırılması kullanıcı tarafından yukarı kaydırma sayılmaz.
    window.addEventListener('lessogro:feed-layout', resetScrollBaseline);
    window.addEventListener('lessogro:page-changed', event => {
        if (event.detail?.page !== 'reels') close({restoreFocus:false});
        else { syncSelection(); setBubbleHidden(false); measureChip(); resetScrollBaseline(); }
    });
    window.addEventListener('lessogro:preferences-changed', () => {
        const selected = window.StudyPreferences.get().feedCourse;
        if (selected !== feed.getSelected()) feed.select(selected);
        syncSelection();
        if (opened) renderOptions();
    });
    function viewportChanged() {
        measureChip();
        // viewport.js'in adres çubuğu/klavye uyarlamasından sonra başlangıcı yenile.
        requestAnimationFrame(() => requestAnimationFrame(resetScrollBaseline));
    }
    window.addEventListener('resize', viewportChanged, {passive:true});
    window.addEventListener('orientationchange', viewportChanged, {passive:true});
    window.addEventListener('pageshow', viewportChanged, {passive:true});
    window.visualViewport?.addEventListener('resize', viewportChanged, {passive:true});
    if (window.ResizeObserver) {
        new ResizeObserver(measureChip).observe(chip);
        new ResizeObserver(resetScrollBaseline).observe(scroller);
    }
    window.StudyCourseSearch = Object.freeze({open, close});
    syncSelection();
    resetScrollBaseline();
})();
```

## dersreels/media-engine.js

```javascript
/* Lessogro Medya Motoru
   Katalog -> konuya ait CDN fotoğrafı -> sessiz video. Yerel medya dosyası yok.
   CSS ders teması + konu şeması harici isteği beklemez; fotoğraf hazır olunca öne geçer. */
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
        const text=plain(value,220);
        if(/\.mw-parser|font-size|box-sizing/i.test(text))return '';
        return text.replace(/\bUser:/gi,'').split(/no machine-readable|author provided|assumed|see below/i)[0]
            .replace(/\b(own work|unknown|not provided|anonymous)\b/gi,'').replace(/[\s,;:.]+$/,'').trim();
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
        badge.append(button,panel);s.root.append(badge);
        if(s.credit){s.credit.textContent='';s.credit.hidden=true;}
        Object.assign(s,{badge,button,panel});
    }
    function credit(s,meta,context='') {
        if(!alive(s))return;
        s.meta=meta;s.creditContext=context;
        const withheld=s.assessment && !s.answerRevealed;
        s.badge.hidden=withheld;s.button.disabled=withheld;
        if(withheld) {
            s.badge.classList.remove('is-open');s.button.setAttribute('aria-expanded','false');
            s.panel.replaceChildren();return;
        }
        const author=cleanArtist(meta?.author), provider=plain(meta?.provider || 'Lessogro',45);
        const license=cleanLicense(meta?.license), line=document.createElement('div');line.className='media-credit-line';
        const label=author && author!==provider?author+' · '+provider:provider;
        line.textContent='Görsel: '+label+' ('+license+')';
        const children=[line];
        if(context){const note=document.createElement('small');note.textContent=plain(context,130);children.push(note);}
        const links=document.createElement('div');links.className='media-credit-links';
        for(const [label,url] of [['Kaynak',meta?.source],['Lisans',meta?.licenseUrl]]) {
            const href=safeUrl(url);if(!/^https?:/.test(href))continue;
            const a=document.createElement('a');a.textContent=label;a.href=href;a.target='_blank';a.rel='noopener noreferrer';links.append(a);
        }
        if(links.children.length)children.push(links);
        if(provider==='Wikimedia Commons' || provider==='Unsplash') {
            const changes=document.createElement('small');changes.textContent='Ekrana göre ölçeklendi; kapak modunda kırpılabilir.';children.push(changes);
        }
        s.panel.replaceChildren(...children);
    }
    const localCredit={provider:'Lessogro',license:'Konu şeması'};
    function local(s) {
        if(!alive(s))return;
        s.img.hidden=true;s.img.removeAttribute('src');s.img.onload=null;s.img.onerror=null;
        s.img.classList.add('media-fallback');s.root.dataset.mediaState='theme';
        if(!s.schematic && !s.quiz && (!s.assessment || s.answerRevealed) && window.StudyFallback &&
            (s.root.matches('.reel-item') || s.started || s.landscape)) {
            s.schematic=document.createElement('div');s.schematic.className='media-schematic';
            StudyFallback.mount(s.schematic,s.note,{landscape:s.landscape});
            s.root.insertBefore(s.schematic,s.img);
        }
        if(s.schematic)s.schematic.hidden=s.quiz || s.assessment && !s.answerRevealed;
        if(!s.video?.classList.contains('media-ready') && !s.photo?.classList.contains('media-ready'))
            credit(s,s.schematic?localCredit:{provider:'Lessogro',license:'CSS ders teması'},
                s.schematic?(s.entry?.topic || s.note.topic || s.note.course)+' için konu çizimi':s.note.course+' için renk teması');
    }
    async function photoFor(s,task={}) {
        const avoid=task.avoidUrls || new Set();
        const candidate=(value,meta,fit)=>{
            const url=safeUrl(value);
            if(!url || avoid.has(url) || /\/assets\/media\//i.test(url) || !own(url,s.key))return null;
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
        s.version++;
        if(s.photo){s.photo.onload=null;s.photo.onerror=null;s.photo.removeAttribute('src');s.photo.remove();s.photo=null;}
        s.primaryMeta=null;s.phase='theme';
        if(alive(s))local(s);
    }
    function renderPhoto(s,snapshot) {
        if(!alive(s) || s.quiz || !s.started || !visible(s) || snapshot?.status!=='ready')return;
        const photo=snapshot.photo,url=safeUrl(photo?.originalUrl || photo?.url);if(!url)return;
        if(s.photo?.getAttribute('src')===url)return;
        releasePhoto(s);const generation=++s.version;
        const image=new Image();s.photo=image;s.phase='loading';s.root.dataset.mediaState='loading';
        image.className='media-photo opacity-0';image.alt='';image.setAttribute('aria-hidden','true');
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
            if(!s.video?.classList.contains('media-ready'))credit(s,s.primaryMeta);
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
        if(!url || !own(url,s.key))return;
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
                credit(s,s.entry?.videoAttribution || s.note.videoAttribution || {provider:'Lessogro',license:'Video kaynağı'});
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
        const key=keyOf(note), entry=catalog[key];
        const s={img,note,key,entry,root,credit:options.credit,quiz:!!options.quiz,landscape:root.matches('figure'),
            assessment:options.assessment===true,answerRevealed:options.answerRevealed===true,
            started:false,disposed:false,phase:'theme',wasActive:false,version:0,playVersion:0,videoStarted:false,videoFailed:false};
        states.set(img,s);targets.set(root,s);tracked.add(s);
        root.classList.add('media-surface');root.style.background=entry?.gradient || note.gradient ||
            'radial-gradient(ellipse at 35% 20%,#30506e,transparent 70%),linear-gradient(140deg,#243848,#142332)';
        img.loading=options.lazy===false?'eager':'lazy';img.decoding='async';
        img.alt=s.assessment && !s.answerRevealed?'Soruya ait görsel':
            s.quiz?note.course+' için ders teması':(entry?.topic || note.topic || note.course)+' ile ilgili görsel';
        if(s.assessment) {img.removeAttribute('title');img.removeAttribute('aria-label');}
        makeBadge(s);local(s);
        s.dispose=()=>{
            if(s.disposed)return;s.disposed=true;s.version++;s.playVersion++;
            unsubscribePhoto(s);stopVideo(s,true);s.video?.remove();s.photo?.removeAttribute('src');s.photo?.remove();s.badge?.remove();s.schematic?.remove();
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
    window.StudyMedia={mount,warm,reveal,setAssessmentRevealed,prefetchNext,preview:n=>n.originalUrl || catalog[keyOf(n)]?.originalUrl || catalog[keyOf(n)]?.bg || n.bg || n.img || '',
        get:n=>catalog[keyOf(n)] || null};
})();
```

## dersreels/sw.js

```javascript
/* Lessogro — Service Worker (v49)
   Uygulama kabuğu: önce ağ, çevrimdışıysa önbellek (eski sürüm app.js/style.css'in takılı kalmasını önler).
   Müzik/görsel isteklerine DOKUNMAZ. */

const CACHE = 'lessogro-v49';
const SHELL = ['./', 'index.html', 'style.css', 'responsive.css', 'viewport.js', 'storage.js', 'fallback-scenes.js', 'fallback-visuals.js', 'media.css', 'media-catalog.js', 'media-sources.js', 'media-engine.js', 'photos.js', 'facts.js', 'config.js', 'leaderboard-reader.js', 'supabase.js', 'backend-league.js', 'extra-facts-science.js', 'extra-facts-social.js', 'extra-facts-humanities.js', 'content-engine.js', 'audio-dna.js', 'app.js', 'cloze.js', 'cloze.css', 'league.js', 'league.css', 'icons.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
SHELL.push('password-reset.js', 'password-reset.css');
SHELL.push('image-loader.js', 'preferences.js', 'preferences.css');
SHELL.push('extra-facts-english.js', 'mascot-owl.png');
SHELL.push('learning-path.js', 'learning-path.css');
SHELL.push('ink-engine.js', 'ink.css', 'inkwell-pair.png');
SHELL.push('practice-engine.js', 'test-layout.css');
SHELL.push('course-search.js', 'course-search.css');
SHELL.push('path-screen.css');
SHELL.push('studio-service.js');
SHELL.push('test-scores.js');
SHELL.push('mobile-ui-v42.css', 'learning-screen-v42.css');
SHELL.push('quiz-screen-v43.css', 'maskable-192.png', 'maskable-512.png', 'favicon-16.png', 'favicon-32.png', 'favicon.ico');
SHELL.push('boot-screen.js', 'boot-screen.css', 'account-sync.js', 'account-sync.css', 'account-history.js');
SHELL.push('extra-facts-v45.js', 'answer-metadata-v45.js', 'answer-policy.js');
SHELL.push('profile-frames.js', 'profile-frames.css');
SHELL.push('owl-guide.js', 'owl-guide.css');
SHELL.push('test-image-policy.js');
SHELL.push('ads-config.js', 'ads-site.js', 'feed-ads.js', 'feed-ads.css');
SHELL.push('assets/frames/monthly-gold.svg', 'assets/frames/monthly-silver.svg', 'assets/frames/monthly-bronze.svg');

self.addEventListener('install', event => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE).then(cache =>
            Promise.allSettled(SHELL.map(f => cache.add(new Request(f, { cache: 'reload' }))))
        ).catch(() => { })
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('lessogro-') && k !== CACHE).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
            .catch(() => { })
    );
});

self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;

    let url;
    try { url = new URL(req.url); } catch (e) { return; }

    if (url.origin !== self.location.origin) return;
    if(req.mode==='navigate') {
        // Navigasyon ağı sonsuza dek beklerse HTML bile boyanamaz. Kısa
        // zaman aşımından sonra mevcut aynı uygulama kabuğunu aç.
        event.respondWith((async()=>{
            const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4500);
            try {
                const response=await fetch(req,{signal:controller.signal});
                if(!response.ok)throw new Error('NAVIGATION_FAILED');
                const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put('index.html',copy)).catch(()=>{}));
                return response;
            } catch {
                const cached=await caches.match('index.html');if(cached)return cached;
                return new Response('<!doctype html><html lang="tr"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#090c0e"><title>Lessogro</title><style>html,body{background:#090c0e;color:#f5f3ec;margin:0;font:16px/1.6 system-ui}body{min-height:100dvh;display:grid;place-items:center}main{padding:32px;text-align:center;max-width:420px}button{padding:14px 22px;border:1px solid #9f844a;border-radius:14px;background:#17271e;color:#f6d36c;font:inherit}</style><main><h1>Lessogro</h1><p>Açılış dosyaları henüz bu cihazda yok. Bağlantını kontrol edip yeniden dene.</p><button onclick="location.reload()">Yeniden dene</button></main></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
            } finally {clearTimeout(timer);}
        })());
        return;
    }
    const shellImage = /\/(?:mascot-owl|inkwell-pair|apple-touch-icon|icon-192|icon-512|maskable-192|maskable-512|favicon-16|favicon-32)\.png$/i.test(url.pathname);
    if (/\.(mp3|ogg|m4a|wav|mp4|webm|png|jpe?g|webp|gif|svg)$/i.test(url.pathname) && !shellImage) return;

    event.respondWith(
        fetch(req).then(res => {
            if (res && res.status === 200 && res.type === 'basic') {
                const copy = res.clone();
                caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
            }
            return res;
        }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined)))
    );
});
```
