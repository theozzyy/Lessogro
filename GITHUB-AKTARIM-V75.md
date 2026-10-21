# KonuPik V75 — GitHub aktarımı

22 Ekim 2026. Hedef depo: `theozzyy/Lessogro`. İnceleme dalı: `codex/konupik-v75`.

## Kapsam

- Ana sayfa/Keşfet, Öğren, Test, Lig, Profil ve Ayarlar arayüzü.
- V74 kaynakları ana dala daha önce birleştirilmiştir. Bu aktarımın tabanı: `e58e05a68230560f6f217538341c992a5b629023`.
- Değiştirilecek sekiz mevcut uygulama dosyasının taban Git blob kimlikleri ana daldaki kayıtlarla birebir eşleşmiştir; başka düzenlemelerin üzerine yazılmaz.
- Yerel V75 delta paketindeki 36 kaynak/belge/kontrol dosyası aynen aktarılır. Bunlara bu not, aktarım manifesti ve yalnız bu dal için otomatik dağıtımı kapatan `vercel.json` kaydı eklenir.
- `vercel.json` içindeki yönlendirmeler ve diğer dal ayarları korunur; yalnız `git.deploymentEnabled["codex/konupik-v75"]=false` eklenir.
- SQL, Supabase işlemi, içerik/veri değişikliği, AAB veya imza anahtarı yoktur. Ana dala birleştirme ve site dağıtımı bu aktarımın kapsamında değildir.

## Kaynak ve kontrol kayıtları

`UI-V75-KILAVUZU.md` ilk yerel teslim anının tarihli kaydıdır. Sonundaki “GitHub aktarımı yapılmadı” cümlesi o teslim anını anlatır; bu dal V75 GitHub aktarımını içerir.

Önceden çalıştırılan kontrol sonuçları `verification-v75/` altındadır. GitHub aktarımı sırasında testler yeniden çalıştırılmadı; dosyaların manifest/hash eşitliği kontrol edildi. Lig/çerçeve ekran görüntüleri fixture verisidir; gerçek kullanıcı/puan kaydı eklenmez.

Mevcut tek kart kuralı korunur. Çok uzun metin 320×568’de 8,75 px, yatay 844×390’da 8,25 px’ye inebilir. Bu okunabilirlik sınırı çözülmüş gibi sunulmaz. Fiziksel cihaz/canlı hesap doğrulaması yapılmadı.
