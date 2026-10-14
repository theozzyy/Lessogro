/* Gerçek CMP'nin TCF kararını mevcut reklam izin kapısına bağlar.
 * CMP veya TC string üretmez, sağlayıcı URL'si yüklemez, yerel izin varsaymaz.
 * Gerçek izin sağlayıcısı bağımsız hazır olmalıdır: izin almak için reklam
 * SDK'sı yüklenmez. Sağlayıcı/mesaj yayımlama bu kaynak değişikliğinin dışındadır. */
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
            // v55: GDPR uygulanmıyor bilgisi, kullanıcı izni yerine geçmez.
            // Mevcut gerçek TCF sağlayıcısından olumlu izin kanıtı yoksa kapalı kal.
            if(data.gdprApplies!==true && data.gdprApplies!==false)return publish(false,false,'jurisdiction-unknown');
            const applies=data.gdprApplies;
            if(typeof data.tcString!=='string' || !data.tcString.trim())return publish(false,false,'tc-string-missing',applies);
            if(!consentFor(data,1))return publish(false,false,'google-device-consent-missing',applies);
            if(![2,7,9,10].every(purpose=>flexibleFor(data,purpose)))return publish(false,false,'google-purpose-permission-missing',applies);
            const personalized=consentFor(data,3) && consentFor(data,4);
            publish(true,personalized,personalized?'personalized-consent-ready':'non-personalized-consent-ready',applies);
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
