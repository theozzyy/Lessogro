# DersKaydır V78 — GitHub aktarımı

23 Ekim 2026. Depo: `theozzyy/Lessogro`; inceleme dalı:
`codex/derskaydir-v78-levels-profile`.

- Önceki V77 PR #21 ana dala birleştirilmiştir. Taban commit
  `7a316f7372f1dc3ad7e5f8da51d2cbaec3a8c572`, taban ağaç
  `0d96906702d0a3d854c3652f43c1a24edacd5d74`.
- Ortak ders/seviye filtresi, kesin CEFR/sınıf etiketleri, akış ve Öğren/Test
  kapsamı, profil ilerlemesi ve dört görsel rozet yerel V78 kaynaklarından aktarılır.
- Yeni soru, test veya içerik eklenmedi; mevcut kimlikler ve içerikler korunur.
  Seviye bilgisi eksikleri `LEVEL-MAPPING-AUDIT-V78.json` içinde kaydedilmiştir;
  etiketsiz içerik B2 sayılmaz. C2 şu anda açıklamalı boş durumdur.
- Testler beş soru ve en az üç doğruyla geçme düzenini korur. Sikke, Mürekkep,
  lig, akış okuma ve sağ etkileşim düğmeleri değiştirilmedi.
- Rozetler ekonomik ödül vermez; kazanım tarihi cihaz/hesap bazında ilk
  doğrulamadır. Sunucu rozet tablosu veya cihazlar arası kazanım tarihi eşitlemesi yoktur.
- Canlı Supabase'e yazılmaz, SQL/migration gerekmez. Mevcut hesap geçmişi
  salt okunur API üzerinden kullanılır; canlı oturum testi yapılmış sayılmaz.
- Yerel Chrome kontrolleri 320/390/430 px, açık tema ve %200 yazı boyutunu kapsar.
  `verification-v78/fixture-*` görüntüleri ve davranış kaydındaki senaryolar
  yalıtılmış sentetik veridir; gerçek kullanıcı başarıları değildir.
  Gerçek B2 dersinin beş sorusu da B2 olarak kontrol edilmiştir.
- Aktarım sırasında testler yeniden çalıştırılmaz. Fiziksel Android cihaz
  kontrolü, yeni Android/AAB derlemesi veya Play işlemi yapılmaz.
- `vercel.json` yalnız bu inceleme dalına `git.deploymentEnabled=false`
  ekleyerek otomatik dağıtımı kapatır; mevcut yönlendirmeler korunur.
- PR ana dala birleştirilmez. İlk yerel teslimin `changed-files-v78.json`
  ve `SEVIYE-PROFIL-V78.md` dosyalarındaki "GitHub'a aktarılmadı" bilgisi
  ilk teslim anına aittir; bu belge sonraki GitHub aktarımını açıklar.

Tam işlev, veri kaynağı, saklama sınırları ve eksik etiket raporu:
`SEVIYE-PROFIL-V78.md`.
