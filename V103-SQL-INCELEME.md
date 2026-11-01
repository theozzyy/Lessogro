# V103 katalog SQL incelemesi — 31 Ekim 2026

Dosya: `V103-KESFET-KATALOG.sql`.
SHA-256: `7cbd0f6fb0b732a9e2ada9c8a968f29207191119a47516aa598bd302a0e4767a`.
Hedef: **Lessogro / dodrflkwjekldjipgbqd**.
Durum: **Tam dosyaya özel kullanıcı onayıyla canlıya bir kez uygulandı ve doğrulandı.**

## Gereklilik ve etki

V103'ün 500 yerel gönderisinin mevcut bildirim ve bulut görev sayımında
tanınması için mevcut iki özel kataloğa kayıt gerekir. Salt okunur hedef
incelemesinde `account_questions` 4.366, `quest_post_catalog_v82` 2.182 kayıt
taşıyor; V103 her ikisinde de 0. İki tablonun beklenen sütunları mevcut,
kullanıcı tetikleyicisi yok. Şema veya RPC değişikliğine gerek yok.

- `account_questions`: 500 yeni sabit anahtar/note_id/ders/başlık. Boş
  `accepted_answers=[]`, `answer_policy={}`, dil `tr`. Puanlanabilir soru eklenmez.
- `quest_post_catalog_v82`: aynı 500 gönderinin anahtar/ders kaydı.
- Tek transaction, aynı veriyle yeniden çalıştırmada kopya yok. Anahtar, note_id
  veya içerik/ders çakışmasında bütün işlem durur. Eski satırlar güncellenmez/silinmez.
- Eski katalogların özetleri transaction içinde önce/sonra karşılaştırılır.
- Şema, migration geçmişi, RPC, RLS/izinler, Auth, hesaplar, yanıtlar, geçmiş maçlar,
  ilerleme, puan/XP/ödül, giriş ücreti ve Sikke/Mürekkep bakiyeleri değişmez.
- Önceki V102 veya başka SQL'ler tekrar çalıştırılmaz. Kullanıcı adına görev,
  bildirim, görüntüleme veya ödül RPC'si test amacıyla çağrılmaz.

## Doğrulama

İzole PostgreSQL/PGlite kontrolü ilk ve ikinci çalıştırmada 500+500 kayıt verdi.
Eski nöbetçi kayıt korundu. İçerik, note_id ve görev-ders çakışmaları ayrı ayrı
reddedildi; kısmi ekleme olmadı. Makbuz: `verification-v103/catalog-local.json`.
Hedefin salt okunur şema/sayaç/özet kaydı: `verification-v103/live-catalog-preflight.json`.

Onay gelirse proje ve dosya özeti yeniden doğrulanır. Sonrasında 500+500 kaydın
bütün alanları, eski kataloglar ve fonksiyon/ACL özetleri karşılaştırılır.

Başvuru: [PostgreSQL 17 INSERT](https://www.postgresql.org/docs/17/sql-insert.html).
[Supabase changelog](https://supabase.com/changelog) kontrolünde bu mevcut tablolara
veri eklemesini etkileyen yeni API/DDL özelliği kullanılmıyor.

## Ayrı onayın kaynağı

Önceki kullanıcı talimatı `AGENTS.md` içinde **“Yeni canlı SQL ayrı onay gerektirir.”**
olarak korunuyor. GitHub aktarımı genel talimatınız kapsamında sürer; canlı yazma
bu tam dosya ve belirtilen proje için ayrı onayınızı bekler.

## Tamamlanan canlı adım

Onaylanan dosya, aynı SHA-256 ile bir kez çalıştırıldı. account_questions 4.366 → 4.866,
quest_post_catalog_v82 2.182 → 2.682 oldu. 500+500 kaydın tüm alanları eşleşir;
puanlanabilir soru eklenmedi. Eski iki katalog ile fonksiyon/ACL özetleri aynı kaldı.
Tam makbuz verification-v103/live-catalog.json. SQL dosyasının inceleme başlığı
tarihsel onay girdisidir; dosyayı değiştirip yeniden çalıştırmayın.
