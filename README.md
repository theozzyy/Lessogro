# Lessogro v31 — Progressive görseller ve Profil ayarları

Son v30 üzerine kademeli görsel yükleme, öncelikli beşli prefetch ve kalıcı tema/performans ayarları entegre edildi.

## Kurulum

ZIP içindeki `dersreels` klasörünün içeriğini projenin köküne yükleyin; `index.html` kökte olmalı. Dosyaları birlikte yayınlayın ve PWA'yı yeniden açın. Önbellek sürümü `lessogro-v31` oldu.

- Yeni dosyalar: `image-loader.js`, `preferences.js`, `preferences.css`.
- Güncellenen dosyalar: `index.html`, `app.js`, `cloze.js`, `media-engine.js`, `media-sources.js`, `media-catalog.js`, `media.css`, `sw.js`.
- **Tam dosya kodları:** [KOPYALA-YAPISTIR.md](KOPYALA-YAPISTIR.md).
- **Kurulum, mimari ve API:** [PROGRESSIVE-AYARLAR-KILAVUZU.md](PROGRESSIVE-AYARLAR-KILAVUZU.md).

ES module HTTP/HTTPS üzerinden yüklenir. `image-loader.js` mevcut medya motoru tarafından dinamik import edilir; klasik script etiketiyle eklemeyin. Büyük Tailwind CDN çalışma zamanı eklenmedi; Tailwind sınıfları ile birlikte yeni scoped CSS hazırdır.

## Davranış

- Konu şeması/gradient hemen hazır; asıl fotoğraf bitince net olarak üzerine geçer.
- Yavaş fotoğraf indirmesi 5/12 saniyede iptal edilmez; aktif hata durumunda kontrollü yeniden deneme yapılır.
- Aktif kart öncelikli, sonraki beş içerik arka planda sırayla hazırlanır.
- Profil > Ayarlar: Siyah/Beyaz tema ve Performans modu. Tercihler localStorage üzerinde kalıcıdır.
- Performans modu dekoratif hareket, video hareketi ve ses efektlerini kapatır; fotoğraf ve kısa geçiş çalışır. Müzik bağımsız kalır.

Yeni SQL gerekmez. Önceki Gmail SMTP ayarı için [AUTH-SMTP-KILAVUZU.md](AUTH-SMTP-KILAVUZU.md) geçerlidir.

## Mevcut özellikler

- Şifre sıfırlama: [SIFRE-SIFIRLAMA-KILAVUZU.md](SIFRE-SIFIRLAMA-KILAVUZU.md)
- Günlük Sikke / test ödülleri: [GUNLUK-SIKKE-KILAVUZU.md](GUNLUK-SIKKE-KILAVUZU.md)
- İpucu / reklam simülasyonu: [SIKKE-IPUCU-KILAVUZU.md](SIKKE-IPUCU-KILAVUZU.md)
- Ana akış sesleri: [ANA-AKIS-SES-KILAVUZU.md](ANA-AKIS-SES-KILAVUZU.md)
- Skor köprüsü: [SKOR-KOPRUSU-KILAVUZU.md](SKOR-KOPRUSU-KILAVUZU.md)

Kaynak kod incelendi. Otomatik/tarayıcı testleri veya telefonlarda performans ölçümü çalıştırılmadı; canlı yayın yapılmadı.