# V61 içerik ve görsel araçları

Bu araçlar V60 içeriğini koruyarak yeni V61 verilerini derler. Uygulamanın tema, kaydırma, video, reklam ve ilerleme koduna müdahale etmez.

Kanonik editoryal kaynak `../../content-v61-authored.json` dosyasıdır. 72 konu/test grubu, 144 ders kartı ve 360 soru içerir. `../../content-v61.json` ve `../../extra-facts-v61.js` derlenmiş çıktılardır. Eski soru kimlikleri ve ders sıraları derleme sırasında karşılaştırılır.

Proje kökünde Node.js ile:

```sh
npm install --no-save sharp playwright
node tools/v61/build-content.cjs
node tools/v61/build-server-catalog.cjs
node tools/v61/render-diagrams.cjs
node tools/v61/audit-active-visuals.cjs
node tools/v61/audit-historical-visuals.cjs
node tools/v61/build-visual-registry.cjs
node tools/v61/verify-content.cjs
node tools/v61/check-diagrams.cjs
node tools/tests/verify-v61-media.cjs
```

Tarayıcı denetimi kurulu Chrome'u kullanır. `draw-*.cjs` dosyalarında her kartın ayrı çizim geometrisi bulunur. Fotoğrafı onaylanan kartlar için çizim etkinleştirilmez. `photos-approved-v61.json`, dosya bazlı kanıtlar ve `media-unique-v61.json` onaylı eşleşmelerin kayıtlarıdır. `media-research-v61.json` yalnız arama adaylarını kaydeder; bu adayların kullanıma onaylandığı anlamına gelmez.

SHA-256, kaynak kimliği, renk/metinlerden arındırılmış SVG gövdesi ve tam/merkez görüntü pHash karşılaştırılır. Benzerlik adayları `visual-review-decisions.json` içinde somut gerekçeyle değerlendirilir. pHash özgünlüğün matematiksel kanıtı değildir.

Araçların ürettiği ara banka/katalog/ölçüm dosyaları bu klasörde `.gitignore` kapsamındadır; yayımlanacak uygulama dosyaları değildir. `baseline-v60.json` eski dosyaların SHA-256 değerlerini ve yalnız izin verilen `index.html` eklerini doğrulamak için saklanır.

`V61-ICERIK-KATALOG.sql` yalnız mevcut kataloğa INSERT yapar; şema, RLS, fonksiyon veya kullanıcı verisi değiştirmez. Bu görevde veritabanına uygulanmadı. Kullanıcının açık onayıyla yapılan SELECT karşılaştırmasında kimlik/sıra/test çakışmaları sıfırdı; bu, kurulum yapıldığı anlamına gelmez.

Görsel açığı hâlâ tamamlanmamıştır. Güncel sayı ve araştırma durumları `media-unique-v61.json` ve V61 raporundan okunmalıdır; bütün boş kartlarda kapsamlı arama tamamlandığı iddia edilmez.
