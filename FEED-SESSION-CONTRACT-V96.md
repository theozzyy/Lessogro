# Ana sayfa akış sözleşmesi · V96

Bu kural yalnız Ana sayfa gönderi seçimi/sayfalaması içindir. Öğren, Düello,
test puanlaması, 5 soru / 3 doğru, görev ödülleri ve hesap kayıtları değişmez.

- Gönderi kimliği `contentKey` / banka anahtarıdır. Her render için oluşturulan
  `uid` tekilleştirme anahtarı değildir. `feed-session.js` bu ayrımı uygular.
- `sessionStorage` içinde kullanıcı + tarayıcı sekmesi bazında yayımlanan
  kimlikler tutulur. Sayfalama, filtre değişimi ve aynı sekmede yenileme bu
  listeyi sıfırlamaz. Depolama engellenirse o sayfanın belleğinde tekilleştirme
  devam eder; yeniden yükleme sonrasında kalıcılık garanti edilemez.
- Listeye eklenen/önden yüklenen gönderi seçilmiş sayılır; bu, okunma veya
  görev tamamlama kanıtı değildir. Görevlerin mevcut görünürlük/etkinlik
  doğrulaması korunur. Birkaç önden yüklenen gönderi, filtre değişince
  görülmeden oturum listesine girmiş olabilir. Yeni sekme yeni oturumdur.
- Sonlu havuz bittiğinde bir bitiş kartı gösterilir; ardından seçim `null`
  döndürür. Aynı içerikleri sessizce başa sarma veya tekrar kimliklendirme yoktur.
- Eski kartlar yalnız tamamen görüntü alanının üstünde kaldığında bellekten
  çıkarılır. Çıkarılan yüksekliği `scrollTop` değerinden düşürerek mevcut
  görünür kart korunur. Bu işlemde tarayıcı scroll anchoring ile çift telafi
  yapılmaz. Kullanıcının açık filtre/yenileme eyleminin mevcut davranışı ayrıdır.
- Yeni şemalarda `visual.composition` yapısal aile, `compositionId` karta özel
  kompozisyondur. Alternatif varken son yapısal aileden farklı aile seçilir.
  Eski etiketlenmemiş çizimlere hayalî kompozisyon etiketi verilmez. Sonlu
  havuzda tek aile kaldığında aile tekrarlanabilir; gönderi kimliği tekrarlanmaz.
- Kart okuyucu ve aksiyon rayı değiştirilmez. Daha fazla/az aynı kartta tam
  metni açar/kapatır; sayfalama yeni metin kaydırıcısı veya sayfa oluşturmaz.
- V96 kayıtları `feedOnly`, boş cevap/çeldirici içerir. Quiz/öğren testlerine
  sokulmaz. Her karta ayrı SVG, bilgi kaynağı ve yerel hak metadatası gerekir.

## Mevcut doğrulama araçları

`node tools/audit-content.cjs . verification-v96/catalog-audit.json`

`node tools/check-feed-batch-v96.cjs`

`node tools/check-feed-session-v96.cjs`

`node tools/check-feed-reading.cjs`

Tarayıcı kontrolleri mevcut Playwright kurulumu ile çalışır;
`PLAYWRIGHT_MODULE` ve gerekirse `CHROME_PATH` ortam değişkenleri verilebilir.
Mevcut araçlar kullanılır; yeni test çerçevesi veya canlı kullanıcı işlemi yoktur.

## Katalog işlemi

Tam dosya için ayrı açık kullanıcı onayı alınan `V96-KESFET-KATALOG.sql`
27 Ekim 2026'da yalnız mevcut iki kataloğa 40'ar kayıt ekledi. Tekrar çalıştırma.
`verification-v96/live-catalog.json` uygulama/koruma kanıtıdır. SQL başlığındaki
"hazırlandı" ifadesi onaylanan değişmez kaynakta bırakılmıştır; güncel durum
makbuzdadır. Yeni canlı SQL yine ayrı onay gerektirir. Frontend/site dağıtımı
bu katalog kurulumunun parçası değildir.
