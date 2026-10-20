# KonuPik · bilgi kaynakları ve medya denetimi

20 Ekim 2026. Mevcut ders/soru metinleri ve kimlikleri değiştirilmedi. Denetimin kapsamı aşağıdaki kanıtlarla sınırlıdır; telif veya hukuki uygunluk garantisi değildir.

## Envanter

- 1.585 etkin kart, 2.585 soru, 487 ders/test havuzu; tüm kartlarda kayıtlı yerel görsel dosyası mevcut.
- Ortak `tools/audit-content.cjs`: eksik medya, kayıtlı SHA-256 uyuşmazlığı, eksik yazar/kaynak/lisans alanı ve tam dosya/metin tekrarları 0. Bu, anlamsal özgünlük veya her eserin hukuki hak incelemesinin tamamlandığı anlamına gelmez.
- 1.367 özgün kod şeması, 4 özgün video posteri; 214 üçüncü taraf görsel. Şemalar fotoğraf diye sunulmuyor. Medya dosyaları bu sürümde değiştirilmedi; mevcut atıf ve lisans bağlantıları korundu.

## Güncel dış kaynak kontrolü

`MEDYA-DENETIM-V70.json` her etkin üçüncü taraf dosyasının kartını, dosya yolunu, yazarını, lisansını, doğrudan kaynağını ve bu denetimin sonucunu kaydeder.

- 170 Wikimedia Commons dosyasının kendi kaynak sayfası alındı. Kayıtlı lisans türleri kamu malı/CC0, CC BY ve CC BY-SA ailesidir; NC/ND kayıt yok. Kaynakların lisans metni/bağlantıları envanterle karşılaştırıldı; sitenin genel footer lisansı görselin lisansı sayılmadı.
- Met'in 42 web eser sayfası HTTP 429 verdi; bu başarısızlık kayıtları saklandı. Ardından [belgelenmiş açık koleksiyon API'sinde](https://metmuseum.github.io/) **aynı 42 mevcut eser kimliği** okundu; hepsinde `isPublicDomain=true` doğrulandı. Ham güncel nesne kayıtları `media-evidence-v70/met-*.json` içinde. API'de bulunan her görüntünün sınırsız lisanslı olduğu iddia edilmez; yalnız bu nesneler denetlendi. Mevcut CC0 atıfları korunur.
- İki Chandra X-ışını görselinin kendi sayfasındaki NASA/SAO kredisi ile [görüntü kullanım politikası](https://chandra.harvard.edu/photo/image_use.html) karşılaştırıldı. Farklı kurum görüntüleri, logolar ve destek/ortaklık izni kapsam dışında; bunlara genel kullanım hakkı atfedilmedi.
- CC BY-SA dosyaları için yazar, kaynak, sürüme uygun lisans bağlantısı ve yapılan ölçekleme/JPEG değişikliği bildirimleri korunur. Uyarlanmış dosyanın aynı/uyumlu lisans şartı uygulama koduna mülkiyet devri gibi yorumlanmaz. Mevcut dosya/lisans kimlikleri değiştirilmedi.
- Yaşayan kişilerin tanınabilirliği, özel mülk, eser/fotoğraf hak katmanları ve konuya uygunluk açısından tüm tarihi arşivin bağımsız ayrıntılı incelemesi **tamamlanmış sayılmadı**. Kaynakta bir lisans satırı görmek bu hakların hepsini garanti etmez; yayın öncesi bu kapsam kapanmalı.

## Bilgi kaynağı partisi

İlk 622 eksik akış kaynağından **9 karta** TCMB, OpenStax, NASA, Dışişleri Bakanlığı, NOAA, USGS, Natural History Museum ve Royal Society of Chemistry kaynakları bağlandı. Ayrıntı: `information-sources-v70.json`; uygulama `information-sources-v70.js` üzerinden gerçek “Bilginin kaynağı” bağlantısını kullanır. Sorulara veya eski veri kayıtlarına yazılmaz.

**613 kartta bilgi kaynağı URL'si hâlâ eksik.** Tam kimlik/metin listesi `V70-KAYNAK-EKSIKLERI.json`. Ayrıca URL'si bulunan eski kayıtların hepsi yeniden bağımsız içerik incelemesinden geçirilmiş değildir. Bu çalışma tüm derslerin doğrulandığı şeklinde raporlanmaz.

`legacy-10022` Eiffel kartında somut uyumsuzluk bulundu: [resmî kaynak](https://www.toureiffel.paris/en/news/history-and-culture/why-does-eiffel-tower-change-size) 15 cm ölçüsünü güneş nedeniyle tepe hareketinin çapı olarak açıklar; mevcut metin bunu dikey uzama diye sunar. Kullanıcının mevcut metin/soruları yeniden yazmama sınırı nedeniyle değiştirilmedi. “Doğrulandı” etiketi veya desteklemeyen bir kaynak eklenmedi; editoryal engel olarak kaydedildi.

## Mevcut altı video

Altı gerçek yerel MP4 bu sürümün ortak renderer'ında oynatıldı/durduruldu, VTT altyazıları çözüldü. Otomatik ses yok; kontrol ve sessiz başlangıç doğrulandı. `verification-v70/video-check.json` her dosyanın süre/boyut/altyazı sonucunu içerir.

Ses/metin/görüntü envanterleri `assets/video-v57`, `assets/video-v59`, `assets/video-v64` içindedir. Türkçe yapay ses/özgün hareketli şema bildirimi korunur. Model kayıtlarında Coqui GlowTTS/HiFiGAN MIT lisans kanıtları mevcut; bu sürümde yeni ses/video üretilmedi. Gerçek Android codec/ses testi ve bütün anlatımların insan tarafından dinlenerek pedagojik incelemesi yapılmadı. Video sayısı Play yayın şartı değildir.
