# V57 Keşfet okuma bileşeni kontrolü

17 Ekim 2026. `node work/v57-reading-check.cjs` ve `node --check outputs/Lessogro-kesfet-v57/dersreels/feed-reading.js` başarılı.

Gerçek `app.js` dosyasındaki `createReelElement` işlevi, gerçek `feed-reading.js` ve index dosyasındaki tüm yerel stiller aynı sırayla kullanıldı. Kimlik doğrulama, reklam, ödül ve ses için yalnız test içinde etkisiz taklitler kullanıldı. Tarayıcı isteği yerel dosyalarla yanıtlandı; dış ağ isteği ve gerçek reklam çağrısı yoktu. Görsel yalnız geometri kontrolü için mevcut lisans envanterindeki Dünya fotoğrafıdır; matematik dersi için yeni medya eşleştirmesi değildir.

## Bulunan ve düzeltilen sorunlar

- Eski `#reels-page` stilleri, daha düşük özgüllükteki yeni kuralları eziyordu. Dar ve kendi içinde kayan metin alanı ile 48 piksel sosyal sütun yeni görünümde de kalabiliyordu. `feed-reading.css` gerçek sayfa kapsamında eski seçicileri geçersiz kılıyor: tam genişlik metin, görünür taşma, ayrı yatay sosyal satır.
- Kısa metnin gizlenen önizlemesi ekran daralınca yeniden ölçülmüyordu. Hedef alan gözleniyor ve kapalı önizleme ölçüm için görünür hale getiriliyor.
- Paragraf ayırıcı, bazı ondalık nokta ifadelerindeki karakterleri atlayabiliyordu. Yeni ayırıcı metnin tamamını koruyor.
- Kısa giriş metni zaten dersin başındaysa iki kez gösterilmiyor. Veri dosyası değişmiyor.
- Düğmenin font tanımı geçerli ayrı CSS özellikleriyle yazıldı.

## Başarılı kontroller

320×568, 360×740 ve390×844 ekranlarda:

- Kapalı önizleme120 piksel:24 piksel satır yüksekliğiyle tam5 satır.
- Metin alanı ekran genişliğinde; yatay sayfa taşması yok.
- `overflow-y: visible`; uzun metin kart içi ayrı kaydırıcı oluşturmuyor. Yalnız dış akış kayıyor.
- Medya ile metin/sosyal işlemler üst üste binmiyor.
- Açma, kapama, klavye Enter, `aria-expanded`/`aria-controls` ve aynı anda yalnız bir kartın açık kalması çalışıyor.
- Açılan metnin tüm karakterleri/paragrafları kaynakla aynı;3.14 gibi ondalıklar korunuyor.
- Kısa metinde düğme gizli;900→320 piksel daralmada gerektiğinde düğme geliyor.
- Çok uzun başlık ve HTML benzeri düz metin taşmıyor; metinden img/script DOM düğümü oluşmuyor.
- Okuma metnine dokunma ses/duraklatma etkileşimini tetiklemiyor.
- Hareket azaltmada ok geçiş animasyonu kapalı.
- Tarayıcı JavaScript hatası0, dış ağ isteği0.

JSON sonuçları: `work/v57-reading-check-results.json`. Altı ekran görüntüsü: `work/v57-reading-{320,360,390}-{collapsed,expanded}.png`.

Sınırlar: Headless Chrome bileşen kontrolüdür. Gerçek telefonda dokunma/VoiceOver, oturumlu hesap, canlı API, gerçek reklam veya ödül işlemi denenmedi. Çok kısa ekranlarda düğme dış akışta aşağı kaydırılarak erişilebilir; alt gezinmenin üzerinde ayrıca sabitlenmez.
