// Akış kaynak ekleri. StudyBank sorularını/cevaplarını veya kimliklerini değiştirmez.
(() => {
 'use strict';
 const sources=Object.freeze({
 'legacy-10000':'https://sanalmuze.tcmb.gov.tr/wps/wcm/connect/sanalmuze/tr/main%2Bmenu/emisyon%2Bgruplari/kaime',
 'legacy-10005':'https://openstax.org/books/psychology-2e/pages/6-2-classical-conditioning',
 'legacy-10006':'https://science.nasa.gov/universe/black-holes/',
 'legacy-10010':'https://www.mfa.gov.tr/data/dispolitika/uluslararasikuruluslar/bm/21.pdf',
 'legacy-10011':'https://oceanservice.noaa.gov/facts/oceandepth.html',
 'legacy-10013':'https://www.usgs.gov/water-science-school/science/water-density',
 'legacy-10014':'https://www.nhm.ac.uk/discover/octopuses-keep-surprising-us-here-are-eight-examples-how.html',
 'legacy-10031':'https://eclipse.gsfc.nasa.gov/SEhelp/ApolloLaser.html',
 'legacy-10033':'https://periodic-table.rsc.org/element/6/Carbon'});
 window.KonuPikInformationSources=Object.freeze({get:fact=>fact?.feedCard?.source||fact?.source||sources[fact?.key]||null});
})();
