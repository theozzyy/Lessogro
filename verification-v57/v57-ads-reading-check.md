# V57 okuma görünümü ve reklam ekran kapısı

17 Ekim 2026. `node work/v57-ads-reading-check.cjs` ve `node --check outputs/Lessogro-kesfet-v57/dersreels/ads-screen.js` başarılı.

## Düzeltilen iki uyumsuzluk

1. Okuma bileşeni, giriş cümlesi zaten açıklamanın başındaysa giriş cümlesini ikinci kez eklemiyor. Reklam kapısındaki beklenen yayıncı metni aynı kuralla oluşturuluyor. Özgün yayıncı kaydı, sabit kimlik, konu, metin ve varsa başlık doğrulaması korunuyor; yaklaşık metin eşleşmesi eklenmedi.
2. Aynı karede birden çok kart eklendiğinde `eligible()` yeni DOM'a göre doğru olsa bile `data-feed-ads-eligible` eski false durumunda kalabiliyordu. Bu sırada CSS yeni manuel reklam alanını gizliyor ve genişlik kontrolü onu sıfır genişlik nedeniyle siliyordu. Kayıt tamamlanınca ekran durumu eşzamanlı yenileniyor; sonraki animasyon karesindeki kontrol de korunuyor.

## Gerçek yerel modüllerle doğrulama

`StudyBank`, güncel bütün içerik JavaScript dosyaları ve `content-engine.js` kullanılarak üretildi. Gerçek `createReelElement`, `feed-reading.js`, `feed-videos.js`, `ads-screen.js`, `feed-ads.js` ve index içindeki gerçek stil sırası çalıştırıldı.

- Akışta izin verilen 1273 yayıncı kartı: 338 `feedCard` + 935 önceki kısa kart. Her biri kapalı, açık ve yeniden kapalı durumda gerçek yayıncı kontrolünü geçti.
- 3 video dersinin gerçek video DOM'u oluşturuldu; açıklaması kapalı ve açıkken yayıncı doğrulamasını geçti.
- 11 olumsuz veri kontrolü geçti: sonradan değiştirilmiş kapalı/açık metin, kimlik, ders etiketi, başlık, değiştirilmiş note metni, sahte giriş, bilinmeyen kullanıcı içeriği, gizli havuz sorusu, hızlı test ve boş kart reddedildi.
- 25 ekran/durum kontrolü geçti. Ana ders akışı uygundu. Profil/test/sonuç ekranı, ayrı profil/test/gizlilik/okuma rotası, hash rotaları, açılış, hesap yükleme/hata durumu, akış yükleme/yenileme, giriş/kayıt, yorum, tek gönderi penceresi, ayarlar, kaynak/lisans, ders arama, rehber, kaynak/ödül pencereleri, dialog/alert, boş açıklama ve boş akış uygun değildi.
- Yedi gerçek yayıncı kartında altıncı kartın arkasında yalnız bir ekran dışı manuel alan ayrıldı. Yorum penceresi açıldığında kaldırıldı; pencere kapanınca aynı sınırda yeniden oluşturulmadı.
- Gerçek AdSense SDK'sı yüklenmedi. Google push sayısı 0, dış ağ isteği 0, JavaScript hatası 0. Manuel alan kontrolünde yalnız sağlayıcı yerine etkisiz test nesnesi kullanıldı; gerçek `ins` isteği gönderilmedi.

Makinece okunabilir sonuç: `work/v57-ads-reading-check-results.json`.

Sınırlar: Bu yerel Headless Chrome kontrolüdür. Üretim CMP/çerez kararının geldiği, Google hesabındaki otomatik reklam ayarı veya gerçek reklam sunumu doğrulanmadı. Kullanıcı hesabı, bakiye, Supabase veya canlı site işlemi yapılmadı. Bu rapor Google politika onayı anlamına gelmez.
