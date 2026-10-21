# Ortak akış okuma kuralı

Geçerli kullanıcı kararı `FEED-READING-CONTRACT.md` içindedir. Ders ve video
kartlarında bu sözleşmeyi koruyun. Eski sürüm raporları güncel davranışı
tanımlamaz.

- Açık ve kapalı okuma aynı tek panel yüksekliğinde kalır. Metin açmak için
  `height:auto`, `flex-basis:auto`, yeni kart/sayfa, metin bölümleri veya ayrı
  `overflow:auto/scroll` alanı eklemeyin.
- Tek uygulama noktası `feed-reading.js` / `feed-reading.css` dosyalarıdır.
  Metnin tamamı korunur, kullanılabilir alana sığan en büyük punto ölçülür.
  Yeni kart türü için ayrı bir genişletme yolu oluşturmayın.
- Kart/akış yüksekliğini, snap ayarını veya `scrollTop` değerini aç/kapat
  nedeniyle değiştirmeyin. Kaydırmayı `preventDefault` ile engellemeyin.
- Hızlı test ve reklam kartlarının ayrı yükseklik kuralları bu okuma
  sözleşmesinin kapsamı dışındadır. Puanlama, veri veya reklam kodunu bu
  görünümü düzeltmek için değiştirmeyin.
- Kaynak/lisans bağlantılarını ve etkileşim düğmelerini koruyun. Metin,
  soru/cevap ve içerik kimliği bu yerleşim için yeniden yazılmaz.
- Bu davranışın değişmesi gerekirse önce mevcut kuralı, ölçülen engeli ve
  değişikliğin nedenini kullanıcıya açıklayın. Sessizce eski uzayan kart
  davranışına dönmeyin.
- İlgili iş kapsamında kontrol istendiğinde `tools/check-feed-reading.cjs`
  ortak renderer ile bütün dersleri ve videoları kontrol eder. Yeni içerik
  veya stil nedeniyle taşma varsa bunu başarılı saymayın. Küçük puntoları
  sonuç raporunda saklamayın; gerçek cihaz doğrulamasıyla karıştırmayın.

## Keşfet içerik grupları

Yeni kartlarda `KESFET-ICERIK-SOZLESMESI.md` kurallarına uyun. V71'in
`feedOnly` kayıtları soru veya test değildir; bu kayıtları ödül/ilerleme
havuzlarına katmayın. Yeni görsel için dosya bazında hak kaydı ve yeni bilgi
için kaynak/tekrar incelemesi olmadan içerik üreticisini çalıştırmayın.
