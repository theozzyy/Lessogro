# V95 SQL incelemesi — canlıya uygulandı ve doğrulandı

Hedef: Lessogro `dodrflkwjekldjipgbqd`. Aşağıdaki tam dosya açık kullanıcı onayıyla 27 Ekim 2026 tarihinde uygulandı:

[Tam SQL](supabase/migrations/20261027113133_duel_question_cycle_v95.sql)

SHA-256: `d5038320876e6d77da9ded0751374a61ea9db32f72d32f4c74f092b895113c24`. 280,262 bayt. Yerel gerçek RPC ve eski
regresyonlar geçti; makbuz verification-v95/local-database.json bu özete bağlıdır.

## Değişiklikler

1. İki yeni özel/RLS açık tablo:
   - `duel_question_usage_v95`: sıralı iki kullanıcı, ders/seviye/konu/aile,
     gösterim sayısı ve son zaman. Mevcut maçların 90 günlük temizliğinde
     korunur; iki hesaptan biri silinince silinir.
   - `duel_seen_receipts_v95`: maç/soru tekilleştirme makbuzu; maçla silinir.
   Anon/authenticated doğrudan tablo veya yardımcı erişimi yoktur.
2. Üç yeni invoker yardımcı: `duel_fingerprint_v95`, `duel_record_seen_v95`,
   `duel_seen_trigger_v95`. Bir after insert/update gösterim tetikleyicisi.
   Kurulum kısa maç-yazım kilidi altında hâlen var olan açılmış maçlardan
   yeni özetleri doldurur; eski maç satırını değiştirmez.
3. Dört mevcut özel fonksiyon: `duel_pool_v93` (B1 sabit ders beşlisini hariç
   tutar), `duel_options_v93` (ayrı aile sayar), `duel_choose_v93` (çift döngüsü,
   ortak geçmiş, en az kullanım/en eski), `duel_meta_v93` (doğru tekrar uyarısı).
   Public RPC, kullanıcı kilitleri, hesap doğrulama ve maç yaratıcı değişmez.
4. 48 yeni B1 sorusu `account_questions`, `duel_questions_v85`,
   `duel_question_scopes_v93` içine eklenir. Öğrenme derslerinin `fact_keys`,
   test/ünite/ön koşul/ilerleme kayıtlarına ekleme veya yazma yoktur.
5. Dört mevcut `v94-b1perfect-02/-10/-18/-21` kapsam kaydına yalnız
   `provenance.repeatFamilyV95` eklenir; aynı kalıp tek aile sayılır. Metin,
   seçenek, doğru cevap, kimlik ve geçmiş sonuçları değişmez.

## Güvenlik ve geri alma

- Tek BEGIN/COMMIT; var olan dört gövdede beklenen önceki/kendi hash kontrolü.
- Kimlik/kanonik cevap/kapsam/provenans çakışmasında bütün işlem hata verir.
- Yerelde tekrar çalıştırma kayıt veya gösterim çoğaltmadı. Çakışmada bütün
  değişiklikler geri alındı. Kurulum kısmi bırakılmamalı; eski SQL topluca çalıştırılmamalı.
- Mevcut kullanıcı, maç, cevap, bakiye, puan, XP veya ders geçmişi silinmez.
- 5 soru/15 saniye, puan formülü, 10 Sikke iki kabul, ücretsiz arkadaş maçı,
  iade, davet kodu, lig ve normal testte 3/5 değişmez.
- Dosyaya özel açık kullanıcı onayıyla dashboard üzerinden aynı kaynak ve migration
  geçmişi atomik kuruldu. Geçmiş `20261027113133 / duel_question_cycle_v95` ve
  kaynak SHA-256 eşleşmesi salt okunur doğrulandı. İlk satır-sonu hash uyuşmazlığı
  yazmadan durdu; kurulum zarfındaki CRLF→LF normalizasyonundan sonra kurulum geçti.
  Kaynak dosya değişmedi. Bu dosyayı tekrar çalıştırmayın.
- Canlıda 48 yeni sorunun üç tablo eşleşmesi, üç konuda 30'ar seçim ailesi,
  RLS/erişim sınırları ve 12 korunan kayıt grubunun aynı sayı/hash değerleri
  doğrulandı. Onaylı dört fonksiyon dışında 100 mevcut gövde aynı kaldı.
  Kontrol maçı, cevap veya ödül oluşturulmadı. Makbuz verification-v95/live-database.json.

Özet V95-DUELLO-RAPORU.md. SQL'in eski taslak başlığı onaylı kaynak hash'ini
korumak için aynen bırakıldı; bu belge ve canlı makbuz güncel kurulum durumudur.
