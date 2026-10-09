# Lessogro v29 — Supabase Şifre Sıfırlama

Son v28 sürümünün üzerine **Şifremi Unuttum / Yeni Şifre** akışı eklendi. E-posta isteği, recovery bağlantısından otomatik modal açılması, parola doğrulaması ve başarı/hata durumları hazırdır.

## Kurulum

ZIP içindeki `dersreels` dosyalarını projenin köküne yükleyin. `index.html` kökte olmalı. V28'i güncellemek için:

1. Yeni `password-reset.js` ve `password-reset.css` dosyalarını ekleyin.
2. `index.html`, `supabase.js`, `app.js` ve `sw.js` dosyalarını birlikte değiştirin.
3. Supabase → Authentication → URL Configuration'da Site URL'yi `https://lessogro.vercel.app/` olarak tutun; Redirect URLs listesinde `https://lessogro.vercel.app` ve `https://lessogro.vercel.app/` yer alsın. [Supabase dönüş adresleri](https://supabase.com/docs/guides/auth/redirect-urls).
4. Yayın sonrası PWA'yı yeniden açın; eski açık sekmeleri yenileyin. Önbellek sürümü `lessogro-v29` oldu.

Tam HTML ve dosya kodları: **[KOPYALA-YAPISTIR.md](KOPYALA-YAPISTIR.md)**.
Entegrasyon, modal davranışları ve Supabase ayarları: **[SIFRE-SIFIRLAMA-KILAVUZU.md](SIFRE-SIFIRLAMA-KILAVUZU.md)**.

Mevcut Supabase publishable yapılandırması ve ortak istemci kullanılır. Bu güncelleme için SQL gerekmez. Kodları HTTP/HTTPS üzerinde sunun; yeni ES module dosyasını `file://` ile açmayın.

## Önceki özelliklerin kılavuzları

- Günlük Sikke / test ödülleri: [GUNLUK-SIKKE-KILAVUZU.md](GUNLUK-SIKKE-KILAVUZU.md)
- İpucu ve reklam simülasyonu: [SIKKE-IPUCU-KILAVUZU.md](SIKKE-IPUCU-KILAVUZU.md)
- Ana akış sesleri: [ANA-AKIS-SES-KILAVUZU.md](ANA-AKIS-SES-KILAVUZU.md)
- Skor köprüsü: [SKOR-KOPRUSU-KILAVUZU.md](SKOR-KOPRUSU-KILAVUZU.md)
- Görsel / lig: [RENDER-VE-LIG-KILAVUZU.md](RENDER-VE-LIG-KILAVUZU.md)

Bu teslimde kaynak kod incelendi; canlı e-posta gönderimi veya şifre değiştirme testi yapılmadı.
