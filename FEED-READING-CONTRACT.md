# KonuPik — tek panelde tam metin, V69

20 Ekim 2026 tarihli görsel referanslı kullanıcı isteğiyle geçerlidir.
V66'nın açık metinde kartı doğal yüksekliğe uzatma kararı bununla değişir.
Önceki V68 denemesi geri alınmıştır; bu sürüm o yarım denemeyi içermez.

## Davranış

- Kapalı görünüm mevcut kısa özettir: derslerde en fazla beş satır,
  videoda iki satır. Çok kısa ekranda önizleme satırı azalabilir.
- “Daha fazla göster” aynı kartta tam metni gösterir. Kart ve akış yüksekliği
  değişmez. Sayfa, bölümleme, metin kırpma veya iç kaydırıcı oluşturulmaz.
- Görsel üst bölgede, konu etiketi ve metin altında; etkileşim araçları sağ
  kenarda, kaynaklar ve menü alttadır. Görsel dosyası değiştirilmez.
- Ortak bileşen gerçek başlık, görsel için ayrılan alan, etiket, kontrol ve
  kaynak yüksekliklerini ölçer. Kaynak satırları dar ekranda aç/kapat düğmesinin
  yanında yerleşebilir. Etkileşim araçlarının sütunu metne ayrılmaz.
- Referanstaki gibi açık okuma sırasında yalnız kategori seçim satırı
  geçici olarak gizlenir; marka, seri, müzik ve arama görünür kalır. Kapatma,
  karttan ayrılma veya ekran değiştirme bu durumu sonlandırır.
- Önce görsel için panelin yaklaşık %26'sı ayrılır. 12 px metin bununla
  sığmazsa üst görsel alanı en az 48 px kalacak şekilde metne yer açılır.
  Sığan en büyük yazı boyutu 0,25 px basamaklarla ölçülür. Satır aralığı 1,35;
  alt ölçüm sınırı `.5rem` (varsayılan kökte 8 px) tasarım değişkenidir.
- “Daha az göster” özgün önizleme puntosunu ve yerleşimini geri getirir.
  Açma/kapama `scrollTop` ve snap türünü değiştirmez. Menü/form odak
  korumaları sürer; normal klavye ve dokunmatik gezinme devam eder.
- Sağ aksiyon sütunu kartın doğrudan çocuğudur; açık/kapalı metinden bağımsız
  aynı kartın alt kenarına bağlı kalır. `.is-copy-expanded` için ayrı `top`
  veya viewport'a bağlı `position:fixed` kuralı eklenmez. Ortak kontrolde
  sütun ile dört düğmenin aç/kapat öncesi/sonrası konumları karşılaştırılır.
- Video açılan açıklamayı gizleyemez; açıklama açılınca duraklar. Gerçek video,
  altyazı, sessize alma ve kaynak bağlantıları korunur.

## Punto ve sığma sınırı

### V76 özgün şema sunumu

Kayıtlı yerel özgün SVG'ler `feed-diagrams.js/css` ile yalnız gösterim sırasında
renklendirilir. Ana dosyadaki şekil koordinatları, metinler, oranlar ve kaynak
kayıtları değişmez. Yalnız dekoratif tam tuval zemini kart zeminine bırakılır;
boş dış paylar, bütün etiket ve atıfların sınırları ölçülerek azaltılır. Fotoğraf,
üçüncü taraf bilimsel çizim ve test görselleri bu renk dönüşümüne katılmaz.

Ortak okuyucu, şemaya başlık ile metin arasında gerçekten kalan alanı verir.
Bu alan aç/kapat sırasında değişebilir; kart yüksekliği, sağ sütun ve alt menü
değişmez. Şema sütunla aynı düşey aralığa gelirse onun genişliği de ayrılır.
Renk gösterimini yeniden tam ekran karartmanın altına almayın. Desteklenmeyen
SVG öğelerinde mevcut kaynak görsel korunur; kısmi/yeni bir çizim üretilmez.

V76, aşağıdaki eski alt punto sınırını değiştirmez. 320×568 gibi kısa ekranda
çok uzun bir metni hem okunabilir büyük puntoyla hem eksiksiz tek panelde
göstermek her içerik için mümkün değildir. Metni kesme, yeni iç kaydırma ya da
kartı uzatma yoluyla bu sınırlama gizlenmez; teslimde açıkça raporlanır.

Tek ekran + eksiksiz metin tercihi, dar/kısa ekranda küçük punto gerektirir.
Bu bir okunabilirlik garantisi değildir. En uzun metin ve bütün gerçek dersler
için bulunan en küçük punto doğrulama raporunda yazılır. Pinch zoom engellenmez;
kullanıcının yakınlaştırmasını geri alan bir ölçüm/zoom sıfırlaması yapılmaz.

Gelecekte sınırsız uzunlukta metnin her ekrana sığacağı iddia edilmez. Yeni
içerik alt sınırda da taşarsa `data-reading-fit="overflow"` ve ortak kontrol
bunu hata sayar. İçerik silerek, gizleyerek veya yeni kaydırıcı ekleyerek
geçiştirilmez; kuralın değiştirilmesi gerekiyorsa önce kullanıcıya açıklanır.

## Tekrarlanabilir kontrol

`tools/check-feed-reading.cjs`, uygulamanın gerçek `createReelElement`
renderer'ını ve CSS dosyalarını yerel bir test sayfasında çalıştırır. Güncel
`index.html` içindeki içerik modüllerini kullanır; gelecekteki ek içerikler de
kontrole alınır. Harici ağ istekleri engellenir; gerçek reklam/ödül veya
sunucu yazma işlemi yapılmaz.

Playwright kurulu bir ortamda:

```text
node tools/check-feed-reading.cjs
```

Bağımlılık başka bir çalışma ortamındaysa `PLAYWRIGHT_MODULE`, mevcut
Playwright modülünün mutlak yolunu; `CHROME_PATH` mevcut Chrome çalıştırılabilir
dosyasını gösterebilir. `FEED_CHECK_OUTPUT` sonuçların klasörünü değiştirir.
Kontrol için yeni uygulama bağımlılığı eklenmemiştir. Bu, fiziksel Android
cihaz kontrolü veya canlı site doğrulaması değildir.
