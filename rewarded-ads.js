/* Ayrı ödüllü reklam sağlayıcısı için kapalı arayüz.
 * SDK yüklemez, reklam istemez, tamamlanma olayı üretmez ve cüzdanı değiştirmez.
 * Yalnız enabled bayrağını değiştirmek bu taslak arayüzü etkinleştirmez. */
(() => {
    'use strict';
    let provider = null;
    const config = () => window.StudyRewardedAdConfig || null;
    const status = () => Object.freeze({
        enabled:config()?.enabled === true,
        available:false,
        reason:'AD_MANAGER_SETUP_REQUIRED',
        provider:config()?.provider || null,
        format:config()?.format || null,
        plannedRewardCoins:config()?.rewardCoins ?? null,
        providerRegistered:!!provider,
        message:config()?.unavailableMessage || 'Ödüllü reklamlar şu anda kullanılamıyor.'
    });

    /**
     * Gelecekteki ayrı Ad Manager adapter sözleşmesi:
     * id: 'google-ad-manager'; format: 'rewarded';
     * prepare(context): Promise<{available:boolean}>;
     * present(context): Promise<{outcome:'closed'|'completed'|'failed', receipt?:object}>;
     * dismiss(): void.
     * Kullanıcı açıkça kabul etmeden prepare/present çağrılmamalıdır. Reddetme
     * ve kapatma ödül vermez, normal uygulama kullanımı devam eder.
     * Adapter sonucu tek başına ödül kanıtı DEĞİLDİR. Etkinleştirmeden önce
     * mevcut hesap sunucusunda UID'ye bağlı güvenilir doğrulama ve aynı reklam
     * makbuzuna bir kez uygulanabilen atomik cüzdan işlemi tamamlanmalıdır.
     * Tıklama, süre ölçümü veya istemci custom event'i kanıt sayılmamalıdır.
     * Bu sürüm adapter fonksiyonlarını çağırmaz; makbuz/ödül yolu içermez.
     */
    function registerProvider(candidate) {
        if(!candidate || candidate.id !== 'google-ad-manager' || candidate.format !== 'rewarded'
            || !['prepare','present','dismiss'].every(key => typeof candidate[key] === 'function')) {
            return Object.freeze({ok:false,reason:'UNSUPPORTED_REWARDED_PROVIDER'});
        }
        provider = candidate;
        return Object.freeze({ok:true,available:false,reason:'AD_MANAGER_SETUP_REQUIRED'});
    }
    function unregisterProvider() {provider = null;}
    function request() {
        // Fail closed: şimdilik adapter, ağ, makbuz ve cüzdan çağrısı yoktur.
        return Promise.resolve(Object.freeze({ok:false,...status(),coins:0}));
    }
    window.StudyRewardedAds = Object.freeze({status,registerProvider,unregisterProvider,request});
})();
