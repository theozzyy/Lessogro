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
        return isProduction() && settings.siteCodeEnabled && !!settings.client && loaded && validUnit()
            && window.LessogroAdScreen?.eligible()===true && consent.adRequestsAllowed;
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
            screen:window.LessogroAdScreen?.getState() || {eligible:false,reason:'screen-gate-unavailable'},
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
        if(!isProduction() || !settings.siteCodeEnabled || !validUnit()
            || window.LessogroAdScreen?.eligible()!==true || !consent.adRequestsAllowed)return Promise.resolve(false);
        if(!settings.client){problem='client-not-configured';emit();return loadJob=Promise.resolve(false);}
        const existing=findScript();
        if(existing.error){problem=existing.error;emit();return loadJob=Promise.resolve(false);}
        // v55: SDK bağlantısı da gerçek olumlu CMP kararını bekler. CMP reklam
        // SDK'sıyla başlatılmaz; gerçek sağlayıcı bağımsız olarak hazır olmalıdır.
        // Auto ads hesap ayarı ayrıca kapatılmalıdır: SPA ekran istisnası değildir.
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
    function activate() {
        refreshConsent();
        if(window.LessogroAdScreen?.eligible()===true && consent.adRequestsAllowed)load().catch(()=>{
            loaded=false;problem='site-script-unavailable';setRequestGate();emit();
        });
    }
    window.addEventListener('lessogro:ad-consent-ready',activate);
    window.addEventListener('lessogro:ad-screen',activate);
    refreshConsent();
    // Başlangıç/giriş ekranında SDK yüklenmez. Yüklü SDK SPA geçişinde yeniden
    // başlatılmaz; istek kapısı kapanır ve In-feed düğümleri kaldırılır.
})();
