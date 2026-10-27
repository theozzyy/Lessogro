# V97 katalog eki — ayrı onayla uygulandı

Tam SQL: [V97-KESFET-KATALOG.sql](V97-KESFET-KATALOG.sql).

Hedef: mevcut Lessogro `dodrflkwjekldjipgbqd`. Ayrı açık kullanıcı onayıyla uygulandı.
Canlı kanıt: `verification-v97/live-catalog.json`. SQL başlığındaki hazırlık notu
onaylı kaynak değişmesin diye korunur. Yeniden çalıştırmayın.

- Mevcut `lessogro_private.account_questions`: 30 yeni `v97-*` akış kimliği,
  sabit sayısal gönderi kimliği, ders ve konu başlığı. `accepted_answers=[]`;
  puanlanabilir soru veya test değildir. Mevcut içerik bildirimi hedef doğrulaması
  için gereklidir.
- Mevcut `lessogro_private.quest_post_catalog_v82`: aynı 30 gönderinin anahtar
  ve ders kaydı. Mevcut bulut gönderi inceleme görevinin bu kimlikleri tanıması içindir.
- İki ek tek transaction içindedir. Aynı anahtarda içerik/ders çakışması veya
  sayısal kimlik çakışması tüm işlemi durdurur. `ON CONFLICT DO NOTHING` yalnız
  birebir aynı kayıtları atlar; tekrar çoğaltmaz.
- Şema, tablo, RPC, yetki/RLS, ödül/puan formülü, test ve kullanıcı kayıtları
  eklenmez/değiştirilmez/silinmez. Eski göçler tekrar çalıştırılmaz.
- İzole yerel PostgreSQL/PGlite kontrolü: iki kez uygulamada tablo başına 30
  kayıt, eski sentinel korunması ve ikinci tablo çakışmasında ilk tablo eklerinin
  de geri alınması geçti. Kanıt `verification-v97/catalog-local.json`.
- Kaynak SHA-256: `415371ef030b514f6bc1ca587a677ab2283cec3792d45ad845900267be11a314`.

Frontend bu kimlikleri yerel mevcut veri zincirinden gösterir. Bulut bildirim ve
görev tanıma için gereken 30’ar katalog satırı ve alan/ders eşleşmeleri canlıda
doğrulandı. Eski 48 kayıt grubunun sayı/hash değerleri ve sunucu fonksiyon özeti
korundu. Canlı kullanıcıyla rapor/ödül işlemi üretilmedi.
AGENTS.md'deki önceki ayrı canlı SQL onayı kuralı geçerlidir.
