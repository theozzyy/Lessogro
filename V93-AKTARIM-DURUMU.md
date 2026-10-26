# V93 GitHub aktarımı — 26 Ekim 2026

- Hedef: özel `theozzyy/Lessogro`; dal `codex/derskaydir-v93-duel-pool`.
- [PR #36](https://github.com/theozzyy/Lessogro/pull/36) açıldı; main'e birleştirilmedi.
- Başlangıç main: `5ffcf1f489b0da3247f124b8ebf10bc299c6087d`. V92 PR #35 birleştirilmişti.
- İlk kaynak commit: `7ba2c15bfdf14332673fbf9727ab9b553f7006aa`; ağaç `2a6f1372199c8b2c67bdac72059c6319cb936446`.
  26 dosyanın Git blob özetleri uzak GitHub ağacından yerel kaynakla
  eşleştirildi. Dosya silinmedi; diğer ana dal dosyaları korundu.
  Bu makbuz ve belge durumları aynı PR'a ayrı belge commit'iyle eklendi.
- V93 SQL önceki kullanıcı onayıyla canlıya zaten uygulandı:
  `20261025235347 / duel_scope_pool_v93`.
  Onaylı kaynak `20261025213703_duel_scope_pool_v93.sql` SHA-256:
  `7060d0f80de7e1d69d51c42675b807d9d4d9d1e0d53e43a560209b6088045dca`.
  Canlı doğrulama `verification-v93/live-database.json` içindedir.
  Bu GitHub aktarımında Supabase sorgusu/yazması veya migration tekrarı yoktur.
- 229 yeni düello sorusu: Tarih 139, İngilizce 50, Türkçe 25, Matematik 15.
  2.309 eski boş kaynak bağlantısı mevcut depodan kurtarıldı; bu yeni doğruluk
  veya telif onayı değildir. 304 eski URL hâlâ eksik; 383 konu 30 sorunun altında.
- 96 sentetik tarayıcı senaryosu ve 196 davranış kontrolü, yerel veritabanı
  doğrulamaları ve üretim varlık derlemesi geçti. Fiziksel cihaz/canlı iki
  oyuncu testi yapılmadı. Ayrıntılar V93-DUELLO-RAPORU.md içindedir.
- Cevap anahtarı girdileri kaynak depoda bulunur; .vercelignore/native/SW
  kapsamından çıkarılmıştır. ZIP, yerel ekran görüntüsü, bağımlılık, native
  çıktı veya gizli bilgi yüklenmedi. Main/site/Play dağıtımı yapılmadı.

Makbuz: `verification-v93/github-transfer.json`.
