# Lessogro v36 — Tek satır Mürekkep alanı

Bu sürüm v35 üzerine yalnız ders yolu ekranındaki Mürekkep panelinin görünümünü ve panelin kazandırdığı alana göre üst aralıkları düzenler.

## Değişen uygulama dosyaları

| Dosya | Değişiklik |
| --- | --- |
| `cloze.js` | Yalnız `inkPanel()` içindeki ders yolu düğmelerinin HTML yapısı: +1 Mürekkep, sikke görseli/30 Sikke fiyat satırı ve iki satırlı Ücretsiz Alıştırma etiketi. Olay kimlikleri ve işlem fonksiyonları aynı. |
| `test-layout.css` | Hokka, miktar/damla/sayaç ve iki düğme normal mobil genişlikte aynı satır. Ders yolu dikey boşlukları 10 px; ders yolu üstündeki fazladan 4 px kaldırıldı. |
| `sw.js` | Yalnız önbellek sürümü `lessogro-v36`; güncel görünümün PWA'ya ulaşması için. |

Yeni bir uygulama motoru veya görsel dosyası eklenmedi. Mevcut hokka PNG'si ve Lidya sikke SVG'si kullanılır. Test içindeki ayrı soru/mürekkep başlığı ile mürekkep bitiş ekranı aynı kalır.

## Yerleşim

- Solda özgün hokka/tüy kalem.
- Ortada gerçek mürekkep miktarı, beş damla ve yenilenme bilgisi.
- Sağda **+1 Mürekkep / 30 Sikke** ve **Ücretsiz Alıştırma** düğmeleri.
- Panelin temel yüksekliği yaklaşık 70 px; sabit yüksekliğe kırpılmaz. Uzun sayaç metni veya büyütülmüş yazı gerektiğinde sarılır.
- 320 px altındaki dar içerik alanlarında iki düğme alt satıra geçebilir. Bütün kontroller erişilebilir kalır.
- Kazanılan dikey alan, mevcut tek kaydırma düzeninde ders yoluna kalır. Ders kartlarının metinleri, soru içerikleri ve baykuş değiştirilmez.

## Aynı kalan davranışlar

Gerçek cüzdan ve mürekkep kayıtları, 30 Sikke karşılığı onayla yalnız +1 kademe, 30 dakikalık yenilenme, puanlama, ipucu, lig, ders ilerlemesi ve beş soruluk karma ücretsiz alıştırma aynı kodları kullanır. +5 ödüllü reklam hazırlığı v52'de kapalıdır ve reklam/ödül üretmez. Animasyon ve ses ayarları değişmez.

## Kurulum

Tam ZIP kullanılıyorsa `dersreels` klasörünün içeriğini proje köküne aktarın. v35'e elle uygulanıyorsa yalnız **cloze.js**, **test-layout.css** ve **sw.js** dosyalarını paketteki tam içeriklerle değiştirin. Aynı kodu dosyanın sonuna ikinci kez eklemeyin.

Bu üç dosyanın eksiksiz kod blokları **KOPYALA-YAPISTIR.md** içindedir. Yeni SQL, Supabase ayarı veya bağımlılık gerekmez.

Yayın sonrası PWA ve açık sekmeleri kapatıp tekrar açın. Önbellek **lessogro-v36**; kullanıcı verilerini silmeyin. Paket canlı siteyi kendiliğinden yayınlamaz.

## Kontrol kapsamı

Kaynak farkları incelendi; güncellenen JavaScript dosyaları sözdizimi kontrolünden geçti. v35 ile karşılaştırmada uygulama değişikliği yalnız yukarıdaki üç dosyada bulunur. Tarayıcı/telefon etkileşim veya görsel testi çalıştırılmadı.
