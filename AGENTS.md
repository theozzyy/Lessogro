# Ortak akış okuma kuralı

## V80 dekoratif hareket

- Lig/akış hareketi yalnız `study-motion.js/css` sunum katmanıdır. Gerçek lig
  sırası, dönem, puan, ödül, kullanıcı kimliği ve içerik kaydı bu katmandan yazılmaz.
- Podyum yalnız gerçek ilk üç sırayı gösterir; alt sabit “Senin sıran” satırı eklenmez.
- Akış dekorasyonu yalnız kayıtlı özgün SVG sunumunun arkasındadır. Fotoğraf,
  video veya bilimsel şekil/etiket/yön/ölçek canlandırma için değiştirilmez.
- Görünmeyen kart/podyum, gizli sekme, hareketi azalt ve veri tasarrufu koşullarında
  dekoratif hareket durur. Ses efektleri tercihi görsel hareket anahtarı değildir.
- Okuma bileşeni, kart yüksekliği, snap, kaydırma ve sağ aksiyon sütunu korunur.

## V79 test erişimi ve puan tavanı

- Güncel kullanıcı kararı: başarısız testin tekrarı isteğe bağlıdır. Bitirilmiş
  beş soruluk deneme sıradaki teste erişim sağlar; başarılı ders/rozet sayılmaz.
  Farklı dersteki `pendingFailure` yeni testi kilitlemez. Gerçek ders sırası ve
  bağımsız sınıf/seviye yolları korunur. `TEST-ILERLEME-SOZLESMESI.md` geçerlidir.
- Başarı eşiği değişmez: 5 soruda en az 3 doğru. Eski tamamlanmalar ve geçmiş
  puanlar sıfırlanmaz. Puan hesabı aynı UID + test kimliği için en iyi sonuçtaki
  artıştır; toplam en fazla 100'dür. Aynı makbuz iki kez puan eklemez.
- Profilin ana ilerleme/rozet görünümü kısa özet ve küçük ikon şerididir.
  Büyük sayaçlar, koşullar ve veri açıklamaları aynı profil içindeki ayrıntı
  görünümüne aittir. Rozet koşulları ve kazanılma kayıtları sunum için değiştirilmez.

## Ders ve seviye kapsamı

- Akış ve Öğren/Test için tek ders/seviye seçimi `learning-scope.js` içindedir.
  Seçimi `StudyScope.set` ile yayınlayın; ekranlara ayrı seviye varsayımı eklemeyin.
- İngilizce CEFR yalnız açık katalog etiketinden okunur. `Orta`, `Zor`,
  `B1/B2`, eksik etiket veya metin içeriği B2'ye dönüştürülmez. Sıfır içerikli
  C2 seçimi boş durum gösterir; başka seviyeden içerikle doldurulmaz.
- Seviye seçiliyken dersin soru havuzundaki her kayıt aynı açık düzeyde olmalı.
  Eski dersleri filtre için bölüp kimlik/ön koşul/ilerleme kayıtlarını değiştirmeyin.
- `profile-learning.js` seviyeye özel sonuçları ders kimliklerinden hesaplar;
  `progress.courses` toplamını B2 istatistiği gibi sunmayın. Hızlı sorular ve
  ücretsiz alıştırmalar beş soruluk başarılı ders yerine sayılmaz.
- Rozetler görsel başarı kayıtlarıdır; Sikke, enerji veya yetki vermez.
  Bulut başarılarının kaynağı mevcut eşitlenmiş hesap/sonuç kayıtlarıdır.
  Yerel rozet tarihi cihazda ilk doğrulama tarihidir; sunucuda ortak kazanım
  tarihi veya cihazlar arası rozet senkronizasyonu varmış gibi sunmayın.

## Akış sözleşmesi

Güncel uygulama markası DersKaydır. Kullanıcıya görünen yeni metinlerde
`BRAND-CONTRACT.md` kurallarını izleyin; uyumluluk kimliklerini veya dış
adresleri körlemesine yeniden adlandırmayın.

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

Keşfet'in özgün SVG sunumu `feed-diagrams.js/css` içindedir. Yalnız kayıtlı,
yerel ve özgün şema olarak tanımlı varlıkları bu renk katmanına alın; fotoğraf
ve üçüncü taraf çizimleri otomatik renklendirmeyin. Geometri ve konu etiketleri
değiştirilmez. Uygulamaya ait marka alanı `brand.js` ile yalnız sunum kopyasında
DersKaydır olur. Bilinmeyen SVG özelliğinde özgün görsel gösterilir. Renk ve
boşluk düzeni için yeni lisans veya bilgi kaynağı uydurulmaz.

Yeni kartlarda `KESFET-ICERIK-SOZLESMESI.md` kurallarına uyun. V71'in
`feedOnly` kayıtları soru veya test değildir; bu kayıtları ödül/ilerleme
havuzlarına katmayın. Yeni görsel için dosya bazında hak kaydı ve yeni bilgi
için kaynak/tekrar incelemesi olmadan içerik üreticisini çalıştırmayın.

## Soru kökeni ve özgün yazım

- Yeni soru kökü, bağlam, örnek, seçenek ve çözüm uygulama için özgün yazılır.
  MEB/ÖSYM, yayınevi veya başka uygulamadan soru alınmaz; yalnız sayıları veya
  birkaç kelimeyi değiştirerek soru türetilmez.
- MEB programları müfredat eşleştirmesi, diğer başvuru kaynakları bilgi ve dil
  doğrulaması içindir. Kaynak URL'si metin/soru kopyalama izni değildir.
- Yeni sorunun yazım dosyasını, kalıcı kimliğini, kaynak rolünü ve inceleme
  kaydını koruyun. Kısa yerleşik ifade ile özgün soru senaryosunu ayırın.
- `SORU-KOKEN-DENETIMI-V74.md` ve `question-origin-audit-v74/` eski havuzdaki
  açık noktaları kaydeder. Eksik kaydı veya eşleşme bulunamamasını otomatik
  “özgündür/telif onaylıdır” beyanına dönüştürmeyin.
- Köken incelemesi için mevcut soruları, kaynaklarını, kimliklerini veya
  kullanıcı ilerlemesini sessizce değiştirmeyin/silmeyin. Somut şüpheyi anahtar
  ve kaynakla raporlayın; içerik değişikliği gerekiyorsa ayrıca kararlaştırın.
