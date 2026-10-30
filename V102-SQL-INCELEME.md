# V102 katalog SQL incelemesi — 30 Ekim 2026

Dosya: `V102-KESFET-KATALOG.sql`.
SHA-256: `3308adecb273411edea2738520098caca287ea4ea76f971a4e519c92ab9a7ffb`.
Hedef: **Lessogro / dodrflkwjekldjipgbqd**.
Durum: **Tam dosyaya özel açık kullanıcı onayıyla canlıya bir kez uygulandı ve doğrulandı.**

## Neden gerekiyor?

131 yeni yerel gönderi V102 akışına bağlıdır. Mevcut bildirim işlevi `fact:` hedefini
`lessogro_private.account_questions`, mevcut görev işlevi gönderi anahtarını
`lessogro_private.quest_post_catalog_v82` içinde doğrular. Yeni kimliklerin bu mevcut
işlevlerce tanınması için yalnız katalog satırları gerekir. Fonksiyonlar değişmez.

Salt okunur hedef incelemesinde hesap/içerik kataloğunda 4.235, görev kataloğunda
2.051 kayıt bulundu. V102 her iki tabloda da 0. 131 anahtar ve note_id mevcut
kataloglarla çakışmıyor. İki tabloda kullanıcı tetikleyicisi bulunmuyor. Kullanıcı
kayıtları, yanıtlar, raporlar veya bakiyeler okunmadı.

## Tam etki

- `account_questions`: 131 sabit yeni anahtar/note_id/ders/başlık. Boş
  `accepted_answers=[]`, boş `answer_policy={}`, `answer_language='tr'`.
  Puanlanabilir soru eklenmez.
- `quest_post_catalog_v82`: aynı 131 gönderinin anahtar/ders kaydı.
- İki ekleme tek transaction içindedir. Aynı kayıtlarla tekrar çalıştırma yeni
  kopya oluşturmaz. İçerik, note_id veya görev dersi çakışması tüm işlemi durdurur.
- Eski katalog satırlarının özetleri önce/sonra karşılaştırılır; değişiklikte geri
  alınır. `ON CONFLICT DO NOTHING` kullanılır; eski satır güncellenmez/silinmez.
- Şema, migration geçmişi, RPC, Auth, RLS/izinler, kullanıcılar, testler, maçlar,
  puan/XP/ödül/giriş ücreti, Sikke/Mürekkep ve ilerleme kuralları değişmez.
- V101 veya önceki SQL dosyaları tekrar çalıştırılmaz. Uygulama veya hosting
  ayarı değiştirilmez. Kullanıcı adına görev/ödül/bildirim RPC'si çalıştırılmaz.

## Doğrulama

İzole PostgreSQL/PGlite testinde ilk ve ikinci çalıştırma 131+131 satır verdi.
Eski nöbetçi kayıt korundu. Üç çakışma türü ayrı ayrı reddedildi; kısmi kayıt
bırakılmadı. Yeni puanlanabilir soru 0. Makbuz: `verification-v102/catalog-local.json`.
Hedef şema/sayaç/özet incelemesi: `verification-v102/live-catalog-preflight.json`.

İşlem onaydan sonra uygulanırsa hedefin aynı olduğu, dosyanın bu hash'i taşıdığı ve
kayıtların hâlâ uyumlu olduğu yeniden kontrol edilir. Sonrasında 131+131 satırın
tüm alanları, eski katalog özetleri ve fonksiyon/ACL özeti karşılaştırılır.

PostgreSQL 17 [INSERT belgesi](https://www.postgresql.org/docs/17/sql-insert.html)
çakışmada eklememe davranışının başvurusudur. Supabase changelog kontrolünde bu
mevcut iki tabloya yapılan veri eklemesini etkileyen yeni API/DDL özelliği kullanılmadı.

## Ayrı onayın kaynağı

Önceki kullanıcı talimatı `AGENTS.md` içinde “Yeni canlı SQL ayrı onay gerektirir.”
olarak korunuyor. Genel aktarım isteği kapsamında GitHub aktarımı yapılır; canlı
yazma adımı bu tam dosyanın ayrıca onaylanmasını bekler.


## Tamamlanan canlı aktarım

Kullanıcı yalnız bu V102 katalog SQL dosyasını ve belirtilen projeyi açıkça
onayladı. Onaylanan SQL dosyası/hash değiştirilmeden bir kez çalıştırıldı.
Dosyanın taslak inceleme başlığı tarihsel onay girdisidir; yeniden çalıştırmayın.

Sonuç: account_questions 4.235 → 4.366; quest_post_catalog_v82 2.051 → 2.182.
131+131 kaydın tüm alanları eşleşti. Puanlanabilir yeni soru 0. Eski katalog
özetleri ve bütün public/private fonksiyon/ACL özeti önce/sonra aynı kaldı.
Kullanıcı RPC'si çağrılmadı; şema, kullanıcı verisi, ödül veya bakiye değişmedi.
Kesin makbuz: verification-v102/live-catalog.json.
