# Lessogro v33 — Ders yolu ve beş soruluk testler

v32 üzerine gerçek ders ilerlemesini gösteren bağlı bir öğrenme yolu eklendi. Her erişilebilir ders, kendi mevcut içeriklerinden seçilen tam beş soruyla açılır; çoktan seçmeli ve boşluk doldurma soruları her turda birlikte bulunur.

## Kurulum

ZIP içindeki **dersreels** klasörünün bütün içeriğini proje köküne birlikte yükleyin; `index.html` kökte olmalı. Mevcut dosyaları paketteki güncel dosyalarla değiştirin. Uygulamayı HTTP/HTTPS üzerinden açın; yayın sonrası açık sekmeleri ve PWA'yı yeniden açın. Önbellek sürümü **lessogro-v33**. Mevcut kullanıcı verilerini silmeyin.

Yeni SQL veya Supabase ayarı gerekmez. Bu paket canlı siteyi kendiliğinden yayınlamaz.

- Güncel kapsam, veri modeli, dosyalar ve kayıt kuralları: [DERS-YOLU-KILAVUZU.md](DERS-YOLU-KILAVUZU.md)
- Değişen/yeni altı metin dosyasının tam kodları: [KOPYALA-YAPISTIR.md](KOPYALA-YAPISTIR.md)

## v33 davranışı

- **Ders yolu:** Mevcut 865 kart, 18 ders alanında 151 ders düğümü. İngilizce: 12 ünite ve 24 ders. Ders/ünite/konu/seviye seçimi korunur.
- **Gerçek ilerleme:** Beş soru tamamlanınca ders kaydedilir ve sıradaki düğüm açılır. Tamamlanan, sıradaki ve kilitli dersler farklı gösterilir. Eski toplam istatistiklerden yeni düğümlere sahte tamamlanma yazılmaz.
- **Test:** Tam beş farklı soru; A–D seçenekler ve metinle boşluk doldurma. Dil kurallarına göre cevap normalizasyonu, mevcut açıklamalar ve aynı soruda bir tekrar hakkı vardır.
- **Sonuç:** Beş cevabın dökümü, gerçek puan/Sikke/lig durumu, yeniden çözme ve sıradaki ders. Yarım kalan tur aynı kimlik ve ipucu durumuyla devam eder.
- **Ödüller:** Puan formülü, Sikke başlangıcı 50, ipucu 10, reklam simülasyonu +10, günlük giriş +3 ve günlük test ödülü sınırı 10 korunur.
- **Baykuş:** Sağlanan orijinal şeffaf PNG, oranı korunarak Test deneyiminde kullanılır.
- **Animasyon ve ses:** Performans modu yalnız ses efektlerini yönetir; animasyon kalitesine etkisi yoktur. Müzik ayrı ayarıyla yalnız ana akışta çalar.
- **Medya/PWA/lig:** Mevcut görsel kuyruğu, reels akışı, Auth ve skor köprüsü korunur. Yeni ders yolu dosyaları PWA kabuğuna eklendi.

## Kontrol kapsamı

28 JavaScript dosyasının sözdizimi kontrolü, kaynak kod incelemesi, içerik envanteri ve önceki sürümle dosya karşılaştırması tamamlandı. Bu sürüm için tarayıcı/telefon veya canlı Supabase çalışma zamanı denemesi yapılmadı. Ayrıntılar güncel kılavuzda.

## Önceki özelliklerin belgeleri

- İngilizce ve baykuş eklenmesi: [V32-GUNCELLEME-KILAVUZU.md](V32-GUNCELLEME-KILAVUZU.md)
- Görsel kuyruğu ve Profil ayarları: [PROGRESSIVE-AYARLAR-KILAVUZU.md](PROGRESSIVE-AYARLAR-KILAVUZU.md)
- Şifre sıfırlama: [SIFRE-SIFIRLAMA-KILAVUZU.md](SIFRE-SIFIRLAMA-KILAVUZU.md)
- Gmail SMTP: [AUTH-SMTP-KILAVUZU.md](AUTH-SMTP-KILAVUZU.md)
- Günlük Sikke/test ödülleri: [GUNLUK-SIKKE-KILAVUZU.md](GUNLUK-SIKKE-KILAVUZU.md)
- İpucu/reklam simülasyonu: [SIKKE-IPUCU-KILAVUZU.md](SIKKE-IPUCU-KILAVUZU.md)
- Ana akış sesleri: [ANA-AKIS-SES-KILAVUZU.md](ANA-AKIS-SES-KILAVUZU.md)
- Skor köprüsü: [SKOR-KOPRUSU-KILAVUZU.md](SKOR-KOPRUSU-KILAVUZU.md)

Önceki sürümlerin belgeleri tarihseldir. Güncel Test soru sayısı, ders yolu ve kontrol kapsamı için bu README ile **DERS-YOLU-KILAVUZU.md** esas alınır; önceki sürüm kontrolleri v33 doğrulaması sayılmaz.
