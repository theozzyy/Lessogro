# Lessogro v34 — Mürekkep Hokkası ve Tüy Kalem

v33'teki ders yolu ve beş soruluk testlere, her kullanıcıya ait, testler arasında ortak bir mürekkep kaynağı eklendi. Her kullanıcıda en fazla 5 kademe vardır; aynı sorunun ilk yanlış cevabı bir kademe tüketir. Yeni test başlamak mürekkebi sıfırlamaz ve giriş ücretsizdir.

## Kurulum

ZIP içindeki **dersreels** klasörünün bütün içeriğini proje köküne birlikte yükleyin; `index.html` kökte olmalı. Mevcut dosyaları paketteki güncel dosyalarla değiştirin. Yeni **ink-engine.js**, **ink.css** ve **inkwell-pair.png** dosyalarını da yükleyin.

Uygulamayı HTTP/HTTPS üzerinden açın. Yayın sonrası açık sekmeleri ve PWA'yı kapatıp yeniden açın; önbellek sürümü **lessogro-v34**. Mürekkep, taslak, ilerleme ve Sikke kayıtlarını korumak için mevcut tarayıcı verilerini silmeyin.

Yeni SQL veya Supabase Auth ayarı gerekmez. Bu paket canlı siteyi kendiliğinden yayınlamaz.

- Mürekkep, pratik, satın alma ve dosya mimarisi: [MUREKKEP-KILAVUZU.md](MUREKKEP-KILAVUZU.md)
- Güncellenen/yeni metin dosyalarının tam kodları: [KOPYALA-YAPISTIR.md](KOPYALA-YAPISTIR.md)
- Ders yolu ve beş soruluk Test modeli: [DERS-YOLU-KILAVUZU.md](DERS-YOLU-KILAVUZU.md)

## v34 davranışı

- **Ayrı göstergeler:** 1/5 soru adımı yanında hokka, beş mürekkep damlası ve sayı/metin etiketi.
- **Kalıcı kaynak:** Testler arasında ortak mürekkep; yanlışta bir kademe, doğru/geri dönme/yenileme/ipucunda tüketim yok. Aynı sorunun tekrar denemesi ikinci bir tüketim oluşturmaz.
- **Zamanla dolum:** Eksik hokka her 30 dakikada bir kademe kazanır. Uygulama kapalıyken geçen süre hesaplanır; doluyken süre birikmez.
- **İsteğe bağlı satın alma:** Onayla 30 Sikke karşılığı yalnız bir kademe. Cüzdan, mürekkep ve işlem makbuzu aynı güvenli kayda yazılır; mevcut sayaç doluma kadar korunur.
- **Duraklama:** Sıfır mürekkepte puanlı tur ve cevaplar korunur. Mürekkep gelince aynı tura devam edilir.
- **Ücretsiz pratik:** Ayrı görünüm ve kayıt; mürekkep, puan, lig, Sikke veya puanlı ders tamamlama ödülü üretmez.
- **Mevcut sistemler:** Baykuş, ders yolu, puan formülü, Sikke/ipuçları/reklam ödülü, lig ve medya akışı korunur. Performans modu yalnız ses efektlerini yönetir.
- **Görsel:** Sağlanan dolu/boş hokka ve tüy kalem PNG'si değiştirilmeden kullanılır; iki durum CSS ile ayrı gösterilir.

## Önceki özelliklerin belgeleri

- İngilizce ve baykuş: [V32-GUNCELLEME-KILAVUZU.md](V32-GUNCELLEME-KILAVUZU.md)
- Görsel kuyruğu ve Profil ayarları: [PROGRESSIVE-AYARLAR-KILAVUZU.md](PROGRESSIVE-AYARLAR-KILAVUZU.md)
- Şifre sıfırlama: [SIFRE-SIFIRLAMA-KILAVUZU.md](SIFRE-SIFIRLAMA-KILAVUZU.md)
- Gmail SMTP: [AUTH-SMTP-KILAVUZU.md](AUTH-SMTP-KILAVUZU.md)
- Günlük Sikke/test ödülleri: [GUNLUK-SIKKE-KILAVUZU.md](GUNLUK-SIKKE-KILAVUZU.md)
- İpucu/reklam simülasyonu: [SIKKE-IPUCU-KILAVUZU.md](SIKKE-IPUCU-KILAVUZU.md)
- Ana akış sesleri: [ANA-AKIS-SES-KILAVUZU.md](ANA-AKIS-SES-KILAVUZU.md)
- Skor köprüsü: [SKOR-KOPRUSU-KILAVUZU.md](SKOR-KOPRUSU-KILAVUZU.md)

Önceki sürüm belgeleri kendi sürümlerini anlatır. Mürekkep ve pratik davranışı için v34 kılavuzu esas alınır. Kontrol kapsamı güncel kılavuzda ayrıca belirtilir.
