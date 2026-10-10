# Lessogro v38 — Kaynak kapsülü ve sade ders yolu

v37 üzerine Test/ders yolu ekranı son taslağın görsel hiyerarşisine göre güncellendi. Sikke ve Mürekkep tek kompakt kapsülde; kaynak işlemleri kapsülden açılan alt panelde. Gerçek ders ve ilerleme bilgileri kullanılır.

## Kurulum

Tam ZIP içindeki **dersreels** klasörünün içeriğini proje köküne aktarın. v37 güncellemesinde **cloze.js**, **learning-path.js**, **index.html** ve **sw.js** dosyalarını değiştirin; **path-screen.css** dosyasını ekleyin.

- Kurulum ve mimari: [KAYNAK-KAPSULU-KILAVUZU.md](KAYNAK-KAPSULU-KILAVUZU.md)
- Beş dosyanın eksiksiz kodu: [KOPYALA-YAPISTIR.md](KOPYALA-YAPISTIR.md)

Yeni SQL veya Supabase ayarı gerekmez. Önbellek sürümü **lessogro-v38**. Paket canlı siteyi kendiliğinden yayımlamaz. Yayın sonrası PWA/sekmesini kapatıp yeniden açın; kullanıcı verilerini silmeyin.

## Yeni görünüm

Küçük ders seçicisi, başlıkla aynı alanda baykuş, tek satır tamamlama bilgisi, ince ilerleme çubuğu ve sade ünite başlıkları kullanılır. Aktif derste tek **Devam et** eylemi bulunur. Yarım test bilgisi kartın içindedir; ayrı tekrar bannerı yoktur. Yol simgesi etkileşimsizdir. Sonraki derslerin açıklamaları, seviyeleri, kilitleri ve ön koşulları erişilebilir kalır.

Kaynak panelinde mevcut reklam ödülü, yenilenme süresi, onaylı **30 Sikke → +1 Mürekkep** ve ücretsiz alıştırma bulunur. Ekonomi, mürekkep, beş soruluk test, puan/lig, ders tamamlama ve pratik kuralları aynıdır. Ana sayfanın v37 araması, içerik akışı, müzik ve alt gezinme korunur.

JavaScript sözdizimi, yerel dosya bağlantıları ve değişiklik kapsamı kontrol edildi. Tarayıcı/telefon etkileşim veya görsel testi çalıştırılmadı.

## Önceki sürüm belgeleri

- Ana sayfa ders araması: [ARAMA-AKIS-KILAVUZU.md](ARAMA-AKIS-KILAVUZU.md)
- Kompakt mürekkep: [KOMPAKT-MUREKKEP-KILAVUZU.md](KOMPAKT-MUREKKEP-KILAVUZU.md)
- Mürekkep ve güvenli ekonomi: [MUREKKEP-KILAVUZU.md](MUREKKEP-KILAVUZU.md)
- Ders/test modeli: [DERS-YOLU-KILAVUZU.md](DERS-YOLU-KILAVUZU.md)

Bu belgeler kendi sürümlerini anlatır; v38 kurulumu için güncel kılavuzu kullanın.