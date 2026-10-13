# Lessogro v50 — Gerçek In-feed, eksiksiz değişen dosyalar

Bu dosyalar v49 üzerine uygulanır. Gerçek birim bağlıdır; CMP mesajı henüz yayımlanmadığı için panel adımı README.md içinde ayrıca anlatılmıştır. Yeni SQL yoktur. Dosyaları bütünüyle değiştir, eski işlevlerin altına ikinci kopya ekleme.

## dersreels/ads-config.js

```javascript
/* v50 — Kullanıcının verdiği gerçek AdSense In-feed birimi.
 * Yerel/Preview ortamında ve gerçek izin kararı gelmeden istek gönderilmez. */
(() => {
    'use strict';
    window.LessogroAdConfig = Object.freeze({
        client:'ca-pub-2289264236304057',
        productionOrigins:Object.freeze(['https://lessogro.vercel.app']),
        siteCodeEnabled:true,
        inFeed:Object.freeze({
            enabled:true,
            slot:'5621596912',
            layoutKey:'-6t+ed+2i-1n-4w',
            everyOrganic:6,
            minOrganicGap:3,
            maxActiveUnits:3,
            fillTimeoutMs:20000
        })
    });
})();
```

## dersreels/ads-consent.js

```javascript
/* Gerçek CMP'nin TCF kararını mevcut reklam izin kapısına bağlar.
 * CMP veya TC string üretmez, sağlayıcı URL'si yüklemez, yerel izin varsaymaz.
 * Google Privacy & messaging mesajı AdSense panelinde ayrıca yayımlanmalıdır. */
(() => {
    'use strict';
    if(window.LessogroAdConsent)return;
    try {
        const raw=window.LessogroAdConfig || {};
        const native=!!window.cordova || !!window.Capacitor &&
            (typeof window.Capacitor.isNativePlatform==='function'?window.Capacitor.isNativePlatform():
                typeof window.Capacitor.getPlatform==='function' && window.Capacitor.getPlatform()!=='web');
        if(native || location.protocol!=='https:' || !Array.isArray(raw.productionOrigins) ||
            !raw.productionOrigins.includes(location.origin) || /^(localhost|127\.|\[::1\])/.test(location.hostname))return;

        const GOOGLE=755, listeners=new Set();
        let state=Object.freeze({adRequestsAllowed:false,personalizedAdsAllowed:false});
        let provider=null, epoch=0, listenerId=null, reason='cmp-unavailable', gdprApplies=null;
        function publish(allowed=false,personalized=false,nextReason='consent-unavailable',applies=null) {
            reason=nextReason;gdprApplies=applies;
            if(state.adRequestsAllowed===allowed && state.personalizedAdsAllowed===personalized)return;
            state=Object.freeze({adRequestsAllowed:allowed,personalizedAdsAllowed:personalized});
            for(const listener of [...listeners])try {listener();}catch{}
        }
        function restriction(data,purpose) {
            return data.publisher?.restrictions?.[purpose]?.[GOOGLE];
        }
        function consentFor(data,purpose) {
            const rule=restriction(data,purpose);
            return (rule===undefined || rule===1) && data.vendor?.consents?.[GOOGLE]===true &&
                data.purpose?.consents?.[purpose]===true;
        }
        function flexibleFor(data,purpose) {
            const rule=restriction(data,purpose);
            if(rule===1)return consentFor(data,purpose);
            // Google'ın esnek amaçlar için varsayılan hukuki temeli meşru menfaattir.
            if(rule!==undefined && rule!==2)return false;
            return data.vendor?.legitimateInterests?.[GOOGLE]===true &&
                data.purpose?.legitimateInterests?.[purpose]===true;
        }
        function accept(data,success) {
            if(success!==true || !data || data.cmpStatus!=='loaded')return publish(false,false,'cmp-not-ready');
            if(!['tcloaded','useractioncomplete'].includes(data.eventStatus))return publish(false,false,'consent-pending');
            if(data.gdprApplies===false)return publish(true,false,'cmp-gdpr-not-applicable',false);
            if(data.gdprApplies!==true)return publish(false,false,'jurisdiction-unknown');
            if(typeof data.tcString!=='string' || !data.tcString.trim())return publish(false,false,'tc-string-missing',true);
            if(!consentFor(data,1))return publish(false,false,'google-device-consent-missing',true);
            if(![2,7,9,10].every(purpose=>flexibleFor(data,purpose)))return publish(false,false,'google-purpose-permission-missing',true);
            const personalized=consentFor(data,3) && consentFor(data,4);
            publish(true,personalized,personalized?'personalized-consent-ready':'non-personalized-consent-ready',true);
        }
        function currentProvider() {
            try {return typeof window.__tcfapi==='function'?window.__tcfapi:null;}catch {return null;}
        }
        function connect() {
            const next=currentProvider();
            if(next===provider)return;
            const previous=provider,previousListener=listenerId;
            const generation=++epoch;
            provider=next;listenerId=null;
            publish(false,false,next?'cmp-not-ready':'cmp-unavailable');
            if(previous && Number.isInteger(previousListener)) {
                try {previous('removeEventListener',2,()=>{},previousListener);}catch{}
            }
            if(!next)return;
            try {
                next('addEventListener',2,(data,success)=>{
                    if(generation!==epoch || next!==provider)return;
                    if(currentProvider()!==next){connect();return;}
                    try {
                        if(Number.isInteger(data?.listenerId))listenerId=data.listenerId;
                        accept(data,success);
                    } catch {publish(false,false,'cmp-data-invalid');}
                });
            } catch {publish(false,false,'cmp-listener-unavailable');}
        }
        window.LessogroAdConsent=Object.freeze({
            getState() {connect();return state;},
            subscribe(callback) {
                if(typeof callback!=='function')return ()=>{};
                listeners.add(callback);return ()=>listeners.delete(callback);
            },
            getDiagnostics() {connect();return Object.freeze({providerReady:!!provider,reason,gdprApplies});}
        });
        // İki hazır olma bildirimi de aynı TCF aboneliğini kullanır. API hazır olması izin sayılmaz.
        try {
            window.googlefc=window.googlefc || {};
            window.googlefc.callbackQueue=window.googlefc.callbackQueue || [];
            window.googlefc.callbackQueue.push({CONSENT_API_READY:connect});
            window.googlefc.callbackQueue.push({CONSENT_DATA_READY:connect});
        } catch {}
        connect();
        window.addEventListener('lessogro:ads-state',connect);
        window.addEventListener('pageshow',connect);
        window.addEventListener('online',connect);
        window.dispatchEvent(new CustomEvent('lessogro:ad-consent-ready'));
    } catch {}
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
            maxActiveUnits:integer(unit.maxActiveUnits ?? unit.maxUnitsPerPage,3,1,10),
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
/* v50 — Web AdSense In-feed. Gerçek slot ve izin yoksa DOM/reklam isteği yok.
 * Google'ın sağladığı ins içeriği değiştirilmez; tıklamalar/ödüller yakalanmaz. */
(() => {
    'use strict';
    if(window.StudyFeedAds)return;
    const visited=new Set(),records=new Map(),candidates=new Map();
    let container=null,options={},observer=null,count=0,lastBoundary=0,reservations=0,requests=0;
    let layoutFrame=0,snapFrame=0,refreshFrame=0,oldSnap='',oldBehavior='',mutating=false;
    const config=()=>window.LessogroAds?.settings?.inFeed || window.LessogroAdConfig?.inFeed || {};
    const integer=(value,fallback,min,max)=>Number.isSafeInteger(value)?Math.max(min,Math.min(max,value)):fallback;
    const interval=()=>Math.max(integer(config().everyOrganic,6,3,100),integer(config().minOrganicGap,3,3,100));
    const limit=()=>integer(config().maxActiveUnits ?? config().maxUnitsPerPage,3,1,10);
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
        // Sanal pencereden çıkan reklamın yeri yeni içerik sınırlarına açılır.
        if(!refreshFrame)refreshFrame=requestAnimationFrame(()=>{refreshFrame=0;refresh();});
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
        if(!after.isConnected || after.parentElement!==container || visited.has(key) || records.size>=limit())return;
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
            if(visited.has(key)){candidates.delete(key);continue;}
            if(records.size>=limit())break;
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
        cancelAnimationFrame(refreshFrame);refreshFrame=0;
        cancelAnimationFrame(snapFrame);snapFrame=0;
        if(mutating && container){container.style.scrollSnapType=oldSnap;container.style.scrollBehavior=oldBehavior;mutating=false;}
        // visited ve tekil istek sayıları korunur; sınır yalnız eşzamanlı kartlara uygulanır.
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
    <script defer src="ads-consent.js" data-optional="true"></script>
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
        if(event.target?.dataset?.optional==='true' || /\/(?:ads-config|ads-consent|ads-site|feed-ads)\.js(?:[?#]|$)/.test(event.filename || ''))return;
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

## dersreels/sw.js

```javascript
/* Lessogro — Service Worker (v50)
   Uygulama kabuğu: önce ağ, çevrimdışıysa önbellek (eski sürüm app.js/style.css'in takılı kalmasını önler).
   Müzik/görsel isteklerine DOKUNMAZ. */

const CACHE = 'lessogro-v50';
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
SHELL.push('ads-config.js', 'ads-consent.js', 'ads-site.js', 'feed-ads.js', 'feed-ads.css');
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
