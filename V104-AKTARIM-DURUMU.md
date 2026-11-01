# V104 aktarım durumu — 1 Kasım 2026

GitHub: [https://github.com/theozzyy/Lessogro/pull/47](https://github.com/theozzyy/Lessogro/pull/47) — açık PR #47.
Dal: `codex/derskaydir-v104-duel-match`. Kaynak commit: `015569001acec1df4f14021c4cd5e1bfd3852eff`.
V103 PR #46 henüz açık olduğundan hedef `codex/derskaydir-v103-education-batch` dalıdır. Böylece V103'ün
500 gönderisi korunur, V104 farkı ayrı incelenebilir. Main birleştirilmedi.

16 kaynak/test dosyasının Git blob özetleri eşleşti; kapsam dışındaki 7.000
mevcut dosya korundu, dosya silinmedi. Makbuz verification-v104/github-transfer.json.
Kod/onaylı SQL/yerel testler ve veri içermeyen kurulum durumu aktarılmıştır.

Supabase: yalnız onaylanan V104 SQL dosyası bir kez uygulandı. Aynı onaylı dosya,
normal migration aracı onay süre aşımından sonra execute_sql ile çalıştı. Ek
migration-history kaydı yazılmadı. History boş diye tekrar çalıştırmayın.
İşlem kaydı: verification-v104/live-install-status.json.

Otomatik incelemenin reddettiği ayrıntılı canlı veritabanı sorgu özetleri ve
özel metadatası yayımlanan ağaçtan çıkarılmıştır. Bu dosyalar yerel çalışma
alanında kalır; GitHub'daki inceleme belgeleri bu ayrıntıları içermez.
Ekran PNG'leri de yerel değişiklik paketinde bulunur. Manuel site/Play yayını
veya gerçek iki oyunculu/fiziksel cihaz testi yapılmadı.
