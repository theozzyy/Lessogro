# Lessogro v30 — Auth hata düzeltmesi

v29 üzerine giriş/kayıt ve şifre sıfırlama hata mesajları düzeltildi. Misafir ekranı ile skor köprüsü ortak anonim oturum oluşturur; Supabase'te misafir girişi kapalıysa aynı sayfada tekrarlı giriş isteği göndermez.

Paylaşılan Auth kayıtlarında e-posta gönderiminin nedeni **Gmail SMTP `535 5.7.8 Username and Password not accepted`** olarak kesinleşti. SMTP hesabının kullanıcı adı ve Uygulama Şifresi Supabase panelinde düzeltilmelidir. Kod güncellemesi tek başına bu sunucu ayarını değiştirmez.

## Kurulum

ZIP içindeki `dersreels` klasörünün içeriğini projenin köküne yükleyin; `index.html` kökte olmalı. V29'u güncellemek için `supabase.js`, `backend-league.js`, `app.js`, `password-reset.js` ve `sw.js` dosyalarını birlikte değiştirin.

1. **[AUTH-SMTP-KILAVUZU.md](AUTH-SMTP-KILAVUZU.md)** içindeki Gmail ve Supabase SMTP ayarlarını uygulayın.
2. Misafirlerin bulut ligine katılması isteniyorsa Supabase'te Anonymous Sign-Ins özelliğini açın ve sayfayı yenileyin. Kapalıyken yerel misafir ilerlemesi devam eder.
3. Yayın sonrası PWA'yı yeniden açın; eski açık sekmeleri yenileyin. Önbellek sürümü `lessogro-v30` oldu.

Değişen beş dosyanın tam kodları: **[KOPYALA-YAPISTIR.md](KOPYALA-YAPISTIR.md)**.
Mevcut publishable yapılandırması ve ortak Supabase istemcisi kullanılır. Bu güncelleme için SQL gerekmez. Uygulamayı HTTP/HTTPS üzerinden sunun.

## Özellik kılavuzları

- Şifre sıfırlama: [SIFRE-SIFIRLAMA-KILAVUZU.md](SIFRE-SIFIRLAMA-KILAVUZU.md)
- Günlük Sikke / test ödülleri: [GUNLUK-SIKKE-KILAVUZU.md](GUNLUK-SIKKE-KILAVUZU.md)
- İpucu ve reklam simülasyonu: [SIKKE-IPUCU-KILAVUZU.md](SIKKE-IPUCU-KILAVUZU.md)
- Ana akış sesleri: [ANA-AKIS-SES-KILAVUZU.md](ANA-AKIS-SES-KILAVUZU.md)
- Skor köprüsü: [SKOR-KOPRUSU-KILAVUZU.md](SKOR-KOPRUSU-KILAVUZU.md)
- Görsel / lig: [RENDER-VE-LIG-KILAVUZU.md](RENDER-VE-LIG-KILAVUZU.md)

Auth kayıtları ve kaynak kod incelendi. Canlı e-posta gönderimi, şifre değiştirme veya otomatik test çalıştırılmadı; SMTP panelindeki bilgiler tarafımızdan değiştirilmedi.
