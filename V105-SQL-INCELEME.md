# V105 SQL inceleme girdisi ve kurulum durumu

Tam dosya: `supabase/migrations/20261101143058_duel_pool_novelty_v105.sql`
SHA-256: `b459bb16346dd5b6a054b598d0046093783134cafcd12a6c8d3a07f880e740df`
Hedef önceki sürüm: V104. Hazırlıkta yalnız salt okunur hedef incelemesi yapıldı. Sonraki kullanıcı aktarım isteği ve bu dosyaya özel açık onayla yalnız aşağıda incelenen dosya bir kez uygulandı.

## Etki

- Bir yeni özel, RLS açık ve istemciye kapalı `duel_seen_questions_v105` tablosu. Oyuncu/soru kimliği, tekrar ailesi, ders/seviye, kullanım sayısı, son görülme ve son maç kimliği tutar. Öğren geçmişi okunmaz. Kullanıcı silinince kayıt silinir; 90 günlük maç temizliğinde sayım korunur. Son maç kimliği bu nedenle maç tablosuna FK değildir.
- Mevcut özel Düello makbuzlarına `user_history_v105 boolean` alanı: eski gerçek Düello makbuzlarından oyuncu/soru geçmişini tek sefer doldurmak içindir. Mevcut maç, cevap, puan ve makbuz kimlikleri değişmez.
- Mevcut özel Düello soru önbelleğine `checked_payload_v105 text`: dört seçenek ve tek cevap/yayın-kaynak koşullarının veri özetidir. Metin/seçenek/cevap/source değişikliği özeti geçersiz kılar; yeni yayın öncesi özel doğrulama yardımcısı gereklidir.
- Yalnız 18 eski **Düello cache** kaydının boş kaynak alanları, prompt/seçenek/doğru cevap ön koşullarıyla doldurulur. Öğren `account_questions` veya `account_lessons` güncellenmez. Yeni soru yok; bütün mevcut soru metinleri, anahtarları ve seçenekleri aynıdır.
- 7 mevcut özel Düello fonksiyonu güncellenir: `duel_pool_v93`, `duel_options_v93`, `duel_choose_v93`, `duel_pair_v85`, `duel_meta_v93`, `duel_decorate_v87`, `duel_record_seen_v95`.
- 8 özel yardımcı eklenir: konu kimliği/etiketi/geriye uyumlu çözümleme, içerik kataloğu/doğrulaması, yakın soru listesi, taze havuz ve kullanıcı bazlı görülme yazıcısı. Hepsi invoker, boş search_path ve PUBLIC/anon/authenticated için EXECUTE kapalıdır. Mevcut güvenilir RPC'nin yetkisi altında kullanılırlar; yeni public RPC/policy/grant yoktur.

## Korunanlar

Öğren/test içerikleri, sıralar, kilitler, tamamlanmalar ve geçmiş, kullanıcı/kimlik doğrulama, soru/maç sayısı, 20 sn, puan/ücret/ödül/mürekkep hesapları, arkadaş kodları ve eski maçların setleri değiştirilmez. Geçmiş maçlar yeniden seçilmez. Silme, sıfırlama, tablo düşürme veya servis dağıtımı yoktur.

## Yerel uygulama kanıtı ve işlem sınırı

İdempotens iki uygulama ile doğrulandı. Sentetik veride değişen veri tabloları yalnız Düello cache, yeni kullanıcı-soru geçmişi ve makbuzların yeni bayrağıdır. Backfill aynı makbuzu tekrar saymaz. Yeni alanlar için CREATE/ADD IF NOT EXISTS ve indeksler kullanılır; eski fonksiyon izin/security/configleri korunur.

Tek BEGIN/COMMIT işlemi. `lock_timeout=5s`, `statement_timeout=90s`. Eski soru açılışı tetikleyicisiyle backfill yarışmasın diye önce maç tablosunda SHARE ROW EXCLUSIVE kilidi alınır; kurulurken kısa süre yazmaları bekletebilir. Kilit alınamazsa işlem durur. Canlı kurulumdan önce V104 fonksiyon/şema karşılaştırması ve içerik ön koşulları tekrar salt okunur kontrol edilmeli; farklı kurulum otomatik ezilmemelidir. PGlite bir canlı eşzamanlı yük/kapasite kanıtı değildir.

Konu başına 5 yeni uygun soru yoksa maçı başlatmamak kasıtlıdır. 393 kapsamın 34'ü ilk beşli için yetersiz; 300 ek kapsam iki tamamen farklı beşli için yetersizdir. Bu eksikler `V105-KONU-HAVUZLARI.csv` içinde görünür; Learn verisi değiştirilerek veya başka dersle karıştırılarak kapatılmaz.

Onay/kurulum durumu: **Bu V105 dosyasına ayrı açık onay alındı; Supabase apply_migration ile bir kez uygulandı ve doğrulandı.** Migration geçmişinde duel_pool_novelty_v105 kayıtlıdır. SQL dosyasındaki LOCAL DRAFT başlığı onay girdisinin değişmeden korunan tarihsel başlığıdır; tekrar uygulama gerekçesi değildir. Veri içermeyen durum verification-v105/live-install-status.json içindedir. Ayrıntılı canlı metadata/denetimler yerelde tutulur. Yeni canlı SQL yine ayrı dosya onayı gerektirir; V105 veya eski SQL’leri yeniden çalıştırmayın.
