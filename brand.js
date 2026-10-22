/* Güncel marka sunumu. Teknik kimlikler ve tarihsel hak kayıtları korunur. */
(() => {
    'use strict';
    const name = 'DersKaydır';
    const displayName = value => String(value).replace(/\b(?:KonuPik|Lessogro)\b/gi, name);
    function ownCredit(meta) {
        // Üçüncü taraf yazar, sağlayıcı ve lisans atıfları yeniden adlandırılmaz.
        if (!meta || !/^(?:KonuPik|Lessogro)(?:$| özgün çizim)/.test(String(meta.provider || ''))) return meta;
        const out = {...meta};
        for (const key of ['provider', 'author', 'credit', 'usageTerms']) {
            if (typeof out[key] === 'string') out[key] = displayName(out[key]);
        }
        return out;
    }
    function ownDiagram(svg) {
        // Yalnız kayıtlı, uygulamaya ait SVG'nin sunum kopyası çağırır.
        // Geometri, konu etiketleri, kaynak dosyası ve envanter özeti değişmez.
        for (const text of svg.querySelectorAll('text')) {
            const spans = [...text.children];
            for (let i = 0; i + 1 < spans.length; i++) {
                if (spans[i].textContent === 'Konu' && spans[i + 1].textContent === 'Pik') {
                    spans[i].textContent = 'Ders'; spans[i + 1].textContent = 'Kaydır';
                }
            }
        }
        const walker = document.createTreeWalker(svg, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) walker.currentNode.nodeValue = displayName(walker.currentNode.nodeValue);
    }
    const api = Object.freeze({name, ownCredit, ownDiagram});
    window.DersKaydirBrand = api;
    window.KonuPikBrand = api; // Önceki modüllerin teknik API adıyla uyumluluk.
})();
