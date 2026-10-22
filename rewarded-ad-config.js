/* Ödüllü reklam, AdSense In-feed yapılandırmasından tamamen ayrıdır.
 * +5 yalnız planlanan ödüldür; bu kapalı yapılandırma reklam veya ödül üretmez. */
(() => {
    'use strict';
    window.StudyRewardedAdConfig = Object.freeze({
        enabled:false,
        provider:'google-ad-manager',
        format:'rewarded',
        rewardCoins:5,
        rewardCurrency:'DersKaydır Sikke',
        // Gerçek Ad Manager reklam birimi ve güvenilir sunucu doğrulaması henüz yok.
        adUnitPath:null,
        verificationContractVersion:null,
        unavailableMessage:'Ödüllü reklamlar Ad Manager yapılandırması tamamlandığında açılacak.'
    });
})();
