# DersKaydır V80 GitHub aktarımı

23 Ekim 2026. Depo: `theozzyy/Lessogro`. Dal: `codex/derskaydir-v80-motion`.
Taban main commit: `bfadfed7be54824d54f90b6fecb96500a260eab7`.

## Kapsam

- Gerçek mevcut lig verisiyle altın/gümüş/bronz podyum ve özgün CSS ışık hareketi.
- Aynı hesap/dönem/kapsam içindeki gerçek sıra değişiminde 320 ms'lik geçiş.
- Kayıtlı özgün eğitim SVG'lerinin altında ders alanına uygun hafif dekorasyon.
- Görünmeyen kart/podyum, gizli ekran, hareketi azalt ve veri tasarrufunda duraklatma.
- Metin açılınca dekorasyon durur; kart yüksekliği, kaydırma ve sağ düğmeler korunur.
- Yeni kalıcı kullanıcı verisi, içerik, puan, rozet, dış görsel veya ses eklenmez.
- Supabase, SQL, API/RPC ve puanlama dosyaları değişmez. Bu güncelleme SQL gerektirmez.
- V79'un daha önce onaylanmış SQL işlemi bu aktarım kapsamında yeniden çalıştırılmaz.

## Kontroller

Önceki yerel uygulama kontrolleri `verification-v80/` içindedir.
1.793 gerçek akış kartı sekiz ekran boyutunda; 320/360/390/430 px açık/koyu
arayüz; 669 ders havuzunda beş soru ve 3/5 eşiği doğrulandı. Bu aktarımda
uygulama testleri yeniden çalıştırılmadı; dosya içerikleri/hash'leri kontrol edilir.

Lig yanıtı yalıtılmış testte sentetikti. Görsellerdeki kontrol hesapları
üretime yazılmadı; gerçek kullanıcı/lig puanı değildir. Fiziksel cihaz testi yok.
Headless sekme gizliliği yerine görünürlük olayı taklit edilerek doğrulandı.
Uzun metinlerde mevcut 8,75 px / yatayda 8,25 px alt punto sınırı raporda
korunur; okunabilirlik garantisi sayılmaz.

## Aktarım sınırı

`vercel.json` güncel main dosyasından alınır; yalnız bu inceleme dalının
`git.deploymentEnabled` değeri false eklenir. Önceki ayarlar korunur.
PR main'e birleştirilmez ve site dağıtımı yapılmaz. Referans WhatsApp
dosyaları, ZIP, AAB, imza anahtarı veya parolalar yüklenmez.

Otomatik onay denetimi, PNG kontrol görüntülerinin hassas veri durumunu
doğrulayamadığı için görüntü aktarımını reddetti. Görseller ve onları içeren
yerel ZIP manifesti bu GitHub aktarımının dışında bırakıldı. Kaynak kodu ve
metin/JSON kontrolleri aktarılır; görüntüler yerel V80 tesliminde kalır.
Bu aktarımın dosya kapsamı `GITHUB-AKTARIM-V80.json` içindedir.

`HAREKET-V80.md` ve `README-GUNCELLEME-V80.md` içindeki “GitHub'a aktarılmadı”
satırları ilk yerel teslim anını kaydeder. Daha sonraki aktarım bu belge ve
ilgili PR ile kaydedilir.

