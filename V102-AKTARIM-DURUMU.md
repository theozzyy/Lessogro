# V102 aktarım durumu — 30 Ekim 2026

**GitHub kaynak aktarımı ve onaylanan Supabase katalog eklemesi tamamlandı.**

- Depo: https://github.com/theozzyy/Lessogro
- Dal: `codex/derskaydir-v102-education-batch`
- PR: https://github.com/theozzyy/Lessogro/pull/45
- Kaynak commit: `2a9b4d9dba89aaaca4f2c939621a76f0986f9d75`
- Kaynak tree: `e0098f2279370e8db575963c84d2c1b1dbf79eeb`
- 303 kaynak dosyasının Git blob özetleri yerel dosyalarla eşleşti. Kapsam dışındaki
  5.654 mevcut dosya korundu; dosya silinmedi. Makbuz ve aktarım belgeleri aynı
  daldaki sonraki belge commit'inde yer alır.
- 17 derste 131 yeni gönderi, 131 özgün SVG, 115 bilgi kaynağı. Akış 2.051 → 2.182.
  Eski 3.751 içerik nesnesi, 2.051 görsel eşlemesi ve 688 test tanımı korunur.

## Supabase

Kullanıcının yalnız bu tam dosya ve proje için verdiği açık onayla
`V102-KESFET-KATALOG.sql`, Lessogro (`dodrflkwjekldjipgbqd`) projesinde bir kez
uygulandı. SHA-256: `3308adecb273411edea2738520098caca287ea4ea76f971a4e519c92ab9a7ffb`.

Mevcut `account_questions` ve `quest_post_catalog_v82` kataloglarına 131'er
kayıt eklendi; tüm alanlar beklenenle eşleşti. Hesap/içerik kataloğu
4.235 → 4.366, görev kataloğu 2.051 → 2.182 oldu. Eski katalog kayıtlarının
ve public/private fonksiyon/ACL tanımlarının özetleri aynı kaldı.

Şema, RPC, Auth, RLS/izinler, kullanıcılar, test/maç kayıtları, ilerleme,
puan/XP/ödül kuralları ve bakiyeler değiştirilmedi. Puanlanabilir soru eklenmedi.
Kullanıcı adına RPC çağrılmadı; eski SQL'ler yeniden çalıştırılmadı.

Canlı kanıt `verification-v102/live-catalog.json`; yerel SQL testi
`verification-v102/catalog-local.json`; etki belgesi `V102-SQL-INCELEME.md`.
Bu veya önceki onaylı SQL'leri tekrar çalıştırmayın. Yeni canlı SQL ayrı onay gerektirir.

## Yayın sınırı

PR açıldı; main birleştirilmedi. Manuel site/Play dağıtımı yapılmadı.
GitHub/hosting otomatik kontrol sonucu kaynak aktarımıyla aynı şey değildir;
başarılı site yayını iddiası yoktur. Yerel içerik/UI kanıtları
V102-ICERIK-RAPORU.md ve verification-v102/ içindedir.
