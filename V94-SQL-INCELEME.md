# V94 — onayla uygulanmış SQL incelemesi

Dosya: `supabase/migrations/20261026110736_duel_wildcards_english_v94.sql`

SHA-256: `fa2eddd837678fb49e50d00b5726eb80f733b060bcc5a427648e3326fe9ae2da` · 1183278 bayt.

Mevcut V93 üzerine bu tam V94 dosyası açık kullanıcı onayıyla kurulmuştur.
Canlı tarih/isim `20261026110736 / duel_wildcards_english_v94`; kaynak/history
özeti birebir aynıdır. SQL başlığındaki LOCAL REVIEW DRAFT hazırlık notudur.
V94, V93 veya eski migration'ları yeniden çalıştırmayın. Normal migration aracı
oturum durumu hatası verdi; aynı onaylı komutlar ve migration geçmişi tek
atomik DO işlemiyle uygulandı. Kanıt verification-v94/direct-install.json ve
verification-v94/live-database.json içindedir.

## İşlem

- Tek `BEGIN / COMMIT`; yeniden uygulama idempotent.
- 5 mevcut özel fonksiyon: `duel_options_v93`, `duel_choose_v93`,
  `duel_pair_v85`, `duels_v85`, `duel_decorate_v87`.
  Ders ve seviye jokerleri bağımsız kesişir; snapshot `duelWildcardLevelVersion:94`
  döndürür. Public RPC adı/yönlendirmesi ve V86 kod kapısı korunur.
- 225 yeni soru `lessogro_private.account_questions` ve
  `lessogro_private.duel_questions_v85` içine eklenir. Aynı 225 anahtar,
  açıklama/provenansla `lessogro_private.duel_question_scopes_v93` içine yazılır.
  Her biri zaten var olan tek dersin gerçek erişimine bağlanır.
- Normal öğrenme dersi/testi, gönderi veya ilerleme kaydı eklenmez.
  Yeni tablo/alan/izin/RLS/Cron/Auth ayarı yoktur. Puan, ücret, iade ve XP
  fonksiyon gövdeleri değiştirilmez. Bakiye veya kullanıcı kaydı sıfırlanmaz.
- Yalnız yeni `v94-*` kimlikler ve ayrılmış negatif uyumluluk note_id'leri
  kullanılır. Eski soru/cevap metni değişmez; dolu kaydı ezme yoktur.
  Çakışmada veya beklenmedik fonksiyon gövdesinde tüm işlem durur.

## Yerel doğrulama

Gerçek RPC gövdeleri ve sentetik kullanıcılarla PGlite kontrolü geçti:
225 tek doğru cevap, 10 konu ×30; bağımsız ders/seviye/sınıf/konu jokerleri;
yetersiz tek konu için ücret almadan ret; aynı 5 soru, seçenek ve 15 saniye;
iki oyuncunun son üç maç geçmişi; ücretsiz kodlu arkadaş maçı;
mevcut puan/XP/görev/iade geçmişi ve fonksiyon eşitliği.

Yerel kanıt `verification-v94/local-database.json`; bu testte üretim yazması 0.
Sonraki onaylı canlı kurulum makbuzu `verification-v94/live-database.json`:
225 yeni soru, 530 İngilizce toplamı, 12 kayıt grubunun eşit hash/sayıları,
99 korunan fonksiyon ve kaynak/history özeti doğrulandı. Gerçek oyunculu maç
veya fiziksel cihaz testi yapılmadı; site/Play dağıtımı yoktur.
