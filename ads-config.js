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
