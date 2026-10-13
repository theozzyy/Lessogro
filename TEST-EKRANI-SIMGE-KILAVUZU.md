# v43 — Dosyalar ve entegrasyon

## Değişen dosyalar

| Dosya | Değişiklik |
| --- | --- |
| cloze.js | Test üst çubuğu; gerçek kaynak kapsülü; soru bağlamı; ayrı cevap kutuları; şık seçimi ve ortak kontrol; kaynak paneline testten erişim; düşük bakiye bağlantısı; gerçek medya varsa gösterim. |
| quiz-screen-v43.css | Yalnız soru/sonuç/ara ekranına kapsamlı yeni stiller; koyu yüzey, altın soru çubuğu, küçük maskot, okunaklı cevaplar ve yeşil ana eylem. |
| index.html | Yeni CSS son sırada; favicon ICO/16/32 tanımları. |
| manifest.json | Normal PWA simgelerinden ayrı maskable 192/512 dosyaları. |
| sw.js | v43 önbellek adı; yeni CSS ve simgelerin uygulama kabuğuna eklenmesi. |
| icon-192.png, icon-512.png | Yeni sağlanan görselin 192 ve 512 kare çıktıları. |
| apple-touch-icon.png | iOS ana ekranı için 180 kare çıktı. |
| maskable-192.png, maskable-512.png | Android/diğer PWA maskeleri için koyu zeminli güvenli boşluk. |
| favicon-16.png, favicon-32.png, favicon.ico | Tarayıcı sekmesi/yer imi simgeleri; ICO iki çözünürlük içerir. |
| app-icon-source.png | Kaynak görselin değişmemiş kopyası; uygulamada büyük arka plan olarak kullanılmaz. |

## Entegrasyon

Mevcut HTML içindeki cloze-page hâlâ cloze.js tarafından üretilir; ikinci bir test ekranı veya bağımsız ekonomi motoru yoktur. Yeni CSS, **mobile-ui-v42.css** sonrasında yüklenir. Eski CSS dosyalarını silmeyin; animasyon, medya, ders yolu, Mürekkep ve lig bileşenleri onları kullanır.

Test/Lig seçimi ders yolu ekranında korunur. Soru çözülürken üstte geri düğmesi / Test başlığı yer alır. Geri dönmek mevcut taslağı kaydeder; puan ve Mürekkep tüketmez. Alt gezinme aynı dört sekmeyi ve Öğren aktif durumunu kullanır.

Kaynak sayacına dokunmak mevcut kaynak panelini açar. Aynı reklam/alıştırma/satın alma düğmeleri bu panele taşınır; işlem mantığı kopyalanmaz. +5 ödüllü reklam hazırlığı v52'de kapalıdır; düğme yalnız açıklama açar, reklam/ödül üretmez. Panel açıkken test klavye girişleri engellenir; kapanınca odak tetikleyen kontrole döner. Tam dolu hokkada satın alma pasiftir. 30 Sikke işlemi mevcut onay, Web Lock ve işlem makbuzuyla yalnız bir kademe ekler.

## Cevap ve kayıt akışı

- MC: seçili şık altın çerçeve ve aria-pressed ile belirtilir. Kontrol et, mevcut answerMC → result → yanlışsa consumeWrongInk akışını kullanır.
- Cloze: kısa cevap kutuları soru cümlesinden sonra gösterilir; mevcut harf/sayı bankası, metin alanı, Türkçe/İngilizce normalizasyonu ve kabul edilen alternatif cevaplar korunur.
- Cevap boşken kontrol pasiftir. Kısa cevapta yeterli harf/sayı veya kabul edilen alternatif gerekir; uzun serbest cevap mevcut boş olmayan metin kuralını kullanır.
- Soru taslağına yalnız isteğe bağlı selectedIndex alanı eklenir. Eski taslaklar bu alan olmadan açılır. Şık sıralaması ve seçimi aynı testte yenileme sonrası korunur. İpucuyla elenen şık seçiliyse seçim temizlenir.
- Doğru/yanlış açıklama çekmecesi, tekrar deneme, devam, puan hesabı, ödül tekilleştirmesi ve sonuç kaydı mevcut akışı kullanır.
- Görsel kaynaklı sorular mevcut medya motoruyla önceden yüklenir; cevap kontrolünde aynı görsel yeniden bağlanmaz. Medya kaynağı olmayan sorunun görsel alanı gizlenir. İndirme/yedekleme motoru değişmez.

## Değişmeyen sistemler

facts/extra-facts, StudyLessons, practice-engine, backend-league, supabase, test-scores, ink-engine, StudyStorage ve ses motorları değişmez. cloze.js içindeki cüzdan işlemleri, Mürekkep tüketimi/satın alma/yenilenme, günlük ödüller, puan formülü, finish ve bulut puan gönderim işlevleri aynı kalır. Beş soruluk testler ve ücretsiz karma alıştırma mevcut veri havuzunu kullanır.

Hokka varlığı **inkwell-pair.png** ve baykuş **mascot-owl.png** önceki sürümle aynı dosyalardır. Animasyon tanımları, süreleri veya cihazlara göre kalitesi azaltılmaz. Ana sayfa/profil/ders yolu düzeni değiştirilmez.

## Simge tanımları

Manifest: any 192/512 → icon-192.png / icon-512.png; maskable 192/512 → maskable-192.png / maskable-512.png. HTML: apple-touch-icon 180; favicon ICO ve PNG 16/32/192. Referans verilen eski dosya adları da yeni resimle değiştirilmiştir; eski mor tasarım kullanılmaz.

Simge çıktıları tam kare kaynağın oranı korunarak üretilmiştir. Maskable sürüm kaynak görseli %84 ölçekte, ortalanmış koyu bir kare içinde tutar; kitap/tüy ayrıntılarını yuvarlak veya köşeli maskelerde güvenli alana taşır. Kaynak PNG'yi yeniden tasarlama veya başka maskot üretme işlemi yapılmadı.

## Dağıtım ve kontrol sınırı

v42 üzerine güncelleme ZIP'i veya tam ZIP kullanılabilir. Kullanıcı verilerini temizlemeyin. v43 için yeni veritabanı işlemi gerekmez; eski test puanı göçü yalnız henüz kurulmadıysa uygulanır.

33 JavaScript dosyasının sözdizimi, değişmeyen dosyaların SHA-256 karşılaştırması, korunan puan/ekonomi işlevleri ve PNG boyutları kaynak düzeyinde incelendi. Mobil cihazda veya canlı sitede davranış testi bu teslim kapsamında çalıştırılmadı; canlı dağıtım yapılmadı.
