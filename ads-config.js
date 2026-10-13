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
