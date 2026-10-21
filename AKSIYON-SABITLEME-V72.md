# KonuPik V72 · Sağ aksiyon sütunu düzeltmesi

21 Ekim 2026. Temel: yerel V71 kaynakları. Yalnız akış kartı yerleşimi ve bu davranışın mevcut kontrolü güncellendi; GitHub'a aktarım, site dağıtımı, Android paketi veya Supabase işlemi yapılmadı.

## Kök neden ve çözüm

`app.js` aksiyon sütununu `.reel-item.reading-reel` kartının doğrudan çocuğu olarak oluşturur; kart `position:relative`, sütun `position:absolute` kullanır. Varsayılan sütun kartın altından 18 px'e bağlıdır. `feed-reading.css` içindeki `.is-copy-expanded > .actions` kuralı ise açılınca `bottom:auto` ve başlık yüksekliğine bağlı `top` veriyordu. Bu ikinci koordinat sistemi düğmeleri yukarı taşıyordu; sorun metnin veya akışın uzaması değildi.

Açık duruma özel bu kural kaldırıldı. Açık/kapalı iki durumda da aynı kartın sağ alt kenarı kullanılır; viewport'a bağlı `fixed`, JS ile konum takibi veya yeni scroll alanı yoktur. Kartlar arasında geçince sütun kendi kartıyla kayar.

780 px ve daha kısa ekranlarda açılan kaynak satırı ayrıca metin sütunundan 52 px dışarı taşıyordu. Düğmeler eski alt konumunda kalınca paylaş düğmesiyle çakıştığı ölçüldü. Bu satırın genişliği metin alanının %100'ünde tutuldu; atıflar/içerik silinmedi. Yalnız gerekli dar-ekran satır kırılımı değişti.

## Değişen uygulama/kontrol dosyaları

- `feed-reading.css`: açık/kapalı ortak kart içi aksiyon çapası ve dar ekran kaynak genişliği.
- `FEED-READING-CONTRACT.md`: aksiyon sütununun iki durumda aynı yerde kalması, fixed kullanılmaması ve konum karşılaştırması kalıcı kurala eklendi.
- `tools/check-feed-reading.cjs`: mevcut gerçek-renderer kontrolüne sütun ve dört düğmenin konum/boyut eşitliği, metin/kaynakla çakışmama, sonraki karta aidiyet ve iki durumda gerçek tıklama kontrolleri eklendi. Yeni test çerçevesi/bağımlılık yoktur.
- `sw.js`: güncel CSS'nin çevrimdışı kabuğa alınması için yalnız cache adı `konupik-v72` oldu; kullanıcı depolaması temizlenmez.

## Yeniden üretim ve sonuç

Yerel Chromium'da gerçek renderer/CSS ile ekran görüntüsündeki Magna Carta kartı önce ve sonra ölçüldü. Eksi fark yukarı sıçramadır:

| Ekran | Önce açılırken Y farkı | Sonra Y farkı |
|---|---:|---:|
| 320 × 568 | -108.41 px | 0 px |
| 390 × 844 | -356.73 px | 0 px |
| 520 × 907 | -415.33 px | 0 px |

Mevcut kontrol, **1.603 kartın tamamını sekiz görünümde** inceler; genişletme gerektiren her metinde aç/kapat, tamamının korunması, sabit kart/akış yüksekliği ve scrollTop, yatay/iç kaydırma olmaması, sütun ve düğme koordinatlarının değişmemesi ölçüldü. Altı video kartının açıklamaları da her boyutta aynı kuralla kontrol edildi.

| Ekran | İncelenen kart | Açılan uzun metin | En küçük ölçülen punto | Yerleşim hatası |
|---|---:|---:|---:|---:|
| 320 × 568 | 1603 | 1188 | 8.5 px | 0 |
| 320 × 740 | 1603 | 1188 | 11.5 px | 0 |
| 360 × 800 | 1603 | 1024 | 12 px | 0 |
| 390 × 844 | 1603 | 972 | 12 px | 0 |
| 508 × 907 | 1603 | 883 | 13.75 px | 0 |
| 520 × 907 | 1603 | 883 | 13.75 px | 0 |
| 844 × 390 | 1603 | 1602 | 8.25 px | 0 |
| 1280 × 900 | 1603 | 883 | 13.5 px | 0 |

Beğeni, yorum aç/kapat, kaydet ve paylaş açık/kapalı durumlarda tarayıcı tıklamalarıyla kontrol edildi. Ana akış fare tekeri, dokunma emülasyonu ve klavye ile kaydırıldı; sonraki kartın görünen düğmesinin o karta ait olduğu doğrulandı. Rapor formunun doğru içerikle açılması da korundu. Dış ağ kapalıydı; hesap/sosyal sunucu çağrıları fixture ile yalıtıldı. Gerçek kullanıcı verisine veya canlı servise yazılmadı. Bu kontrol fiziksel Android cihaz ya da canlı site doğrulaması değildir.

Punto sığdırma algoritması değiştirilmedi. Dar/kısa görünümde çok uzun metin küçük puntoya iner; 320 × 568'de kaynaklar için sağ sütun ayrıldığı için minimum 9,25'ten 8,5 px'e düşer. Yatay 844 × 390 görünümünde minimum 8,25 px'tir. Bunlar erişilebilir okunabilirlik garantisi değildir; tek kartta eksiksiz metin tercihiyle ilgili önceki sınır sürer. Bu görevde metin silinmedi, yeniden yazılmadı veya kaydırıcıya taşınmadı.

`node --check` ile kontrol aracı ve Service Worker sözdizimi de denetlendi. `4178` kaynak dosyası hash karşılaştırmasında yalnız yukarıdaki dört dosya değişti; silinen dosya 0. `app.js`, `feed-reading.js`, görsel/video, içerik, soru, cevap, puan, lig, reklam ve hesap dosyaları birebir korundu.

## Kullanım

`KonuPik-v72-guncelleme.zip` içindeki `dersreels/` içerikleri mevcut V71 proje köküne karşılık gelir. Mevcut klasörleri silmeden yalnız aynı adlı dosyaları güncelleyin. Bu yerleşim düzeltmesi için SQL/migration gerekmez. Android kaynak hazırlayıcısı güncel kök CSS'yi sonraki native hazırlığında alır; üretilmiş Android public kopyaları veya AAB bu görevde değiştirilmedi.

Detaylı ölçümler: `V72-DOGRULAMA.json`. Mevcut V71 içerik aktarım SQL'inin önceki durumu bu UI göreviyle değişmedi.
