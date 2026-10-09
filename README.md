# Lessogro v35 — Sade Test / ders yolu

v34 üzerine, taslağın koyu stilini gerçek arayüz bileşenlerine uygulayan ders yolu düzeni ve tüm derslerden karma ücretsiz alıştırma eklendi. Uygulamanın mevcut marka adı ve mimarisi korundu.

## Kurulum

ZIP içindeki **dersreels** klasörünün bütün içeriğini proje köküne birlikte yükleyin; `index.html` kökte olmalı. Mevcut dosyaları paketteki güncel dosyalarla değiştirin. Yeni **practice-engine.js** ve **test-layout.css** dosyalarını da yükleyin.

HTTP/HTTPS üzerinden açın. Yayın sonrası sekmeleri ve PWA'yı kapatıp yeniden açın. Önbellek sürümü **lessogro-v35**; ilerleme, taslak, mürekkep ve Sikke kayıtları için tarayıcı verilerini silmeyin.

Yeni SQL veya Supabase Auth ayarı gerekmez. Paket canlı siteyi kendiliğinden yayınlamaz.

- Dosya haritası, entegrasyon ve açıklamalar: [SADE-TEST-KILAVUZU.md](SADE-TEST-KILAVUZU.md)
- Altı yeni/güncel metin dosyasının tam kod blokları: [KOPYALA-YAPISTIR.md](KOPYALA-YAPISTIR.md)

## v35 değişiklikleri

- **Daha düzenli Test alanı:** Sekmeler, bakiye/reklam, kompakt mürekkep paneli, konu seçimi, gerçek taslaktan devam, ders yolu ve ünite kartları.
- **Tüm içerik erişilebilir:** Üniteler açılıp kapanır; ders açıklamaları, seviyeler, soru sayıları ve ön koşullar korunur. Uzun metinler kırpılmadan sarılır.
- **Gerçek veri:** Bakiye, mürekkep, ders adları, tamamlanma ve yarım kalan test adımı mevcut kayıtlardan gelir.
- **Karma ücretsiz alıştırma:** Ders/konu filtresinden bağımsız, bütün gerçek soru havuzundan rastgele beş benzersiz soru. Her tur iki soru tipi ve beş farklı ders; tekrar deneme mevcut aynı soru davranışını korur.
- **Ayrı pratik:** Mürekkep, lig puanı, Sikke ödülü veya puanlı ders ilerlemesi üretmez. Kayıtlı puanlı test korunur.
- **Ekonomi korunur:** Onayla 30 Sikke yalnız +1 Mürekkep; 30 dakikalık yenilenme, mevcut ödüller ve ipucu/reklam kuralları aynı.
- **Animasyon korunur:** Performans tercihi yalnız ses efektlerini kontrol eder. Özgün baykuş ve hokka görselleri aynı dosyalardır.

30 JavaScript dosyasının sözdizimi kontrolü tamamlandı. Tarayıcı/mobil cihaz ve canlı Supabase etkileşim testi çalıştırılmadı.

## Önceki özelliklerin belgeleri

- Mürekkep ve güvenli cüzdan: [MUREKKEP-KILAVUZU.md](MUREKKEP-KILAVUZU.md)
- Ders yolu ve beş soru modeli: [DERS-YOLU-KILAVUZU.md](DERS-YOLU-KILAVUZU.md)
- İngilizce ve baykuş: [V32-GUNCELLEME-KILAVUZU.md](V32-GUNCELLEME-KILAVUZU.md)
- Görsel kuyruğu ve Profil ayarları: [PROGRESSIVE-AYARLAR-KILAVUZU.md](PROGRESSIVE-AYARLAR-KILAVUZU.md)
- Şifre sıfırlama: [SIFRE-SIFIRLAMA-KILAVUZU.md](SIFRE-SIFIRLAMA-KILAVUZU.md)
- Gmail SMTP: [AUTH-SMTP-KILAVUZU.md](AUTH-SMTP-KILAVUZU.md)
- Günlük Sikke/test ödülleri: [GUNLUK-SIKKE-KILAVUZU.md](GUNLUK-SIKKE-KILAVUZU.md)
- İpucu/reklam simülasyonu: [SIKKE-IPUCU-KILAVUZU.md](SIKKE-IPUCU-KILAVUZU.md)
- Ana akış sesleri: [ANA-AKIS-SES-KILAVUZU.md](ANA-AKIS-SES-KILAVUZU.md)
- Skor köprüsü: [SKOR-KOPRUSU-KILAVUZU.md](SKOR-KOPRUSU-KILAVUZU.md)

Önceki belgeler kendi sürümlerini anlatır. Güncel Test düzeni ve **karma ücretsiz alıştırma** için v35 kılavuzu esas alınır; v34 belgesindeki seçili dersle sınırlı pratik açıklaması v35'te geçerli değildir.