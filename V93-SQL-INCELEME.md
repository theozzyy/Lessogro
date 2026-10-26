# V93 SQL — inceleme ve uygulanan canlı adım

Hedef: Lessogro (`dodrflkwjekldjipgbqd`). 26 Ekim 2026'da proje ve mevcut
düello kataloğu salt okunur doğrulandı. Kullanıcının dosya özelindeki açık
onayıyla migration **uygulandı**: canlı sürüm `20261025235347`.
History kaydındaki kaynak SHA-256 onaylı dosyayla birebir eşleşti.

Tam dosya: `supabase/migrations/20261025213703_duel_scope_pool_v93.sql`

SHA-256: `7060d0f80de7e1d69d51c42675b807d9d4d9d1e0d53e43a560209b6088045dca`

Dosya Supabase CLI `migration new duel_scope_pool_v93` ile oluşturuldu;
CLI'nin dosya tarih damgası korunmuştur. Eski migration'lar tekrar çalıştırılmaz.

## Tam etki

- Yeni özel/RLS açık `duel_question_scopes_v93` tablosu + bir ders indeksi.
- Mevcut `account_questions` ve `duel_questions_v85` içine 229 yeni kanonik
  soru/cevap ve dört seçenek eklenir; soru erişimi yeni tabloda mevcut 11 konu
  dersinin kimliğine bağlanır. Normal ders listesi, test veya gönderi eklenmez.
- 2.309 eski `duel_questions_v85` kaydının yalnız **boş kaynak başlığı ve URL'si**
  depodaki mevcut kaynakla doldurulur. Dolu kaynak değiştirilmez; bu yeni olgu
  doğrulaması değildir. Eski soru/cevap/metin/seçenek kimlikleri korunur.
- `duel_queue_v85` ve `duel_invites_v85` tablolarına `topic_v93`;
  `duel_matches_v85` tablosuna seçim sürümü ve tekrar sayısı eklenir.
- 6 özel yardımcı fonksiyon; 3 mevcut özel gövde güncellenir:
  `duels_v85`, `duel_pair_v85`, `duel_decorate_v87`.
- Public RPC adı/yönlendirmesi, V86 kod kapısı, puan/cevap/süre/ücret/iade/XP
  uygulayıcıları, Auth, normal testler, hesap/ilerleme ve Cron değiştirilmez.
- Yardımcılar anon/authenticated doğrudan çağrısına, yeni tablo doğrudan okumaya
  kapalıdır. Mevcut yetkili public RPC kullanılır.
- Başlangıç gövde guard'ı, içerik/kimlik çakışması denetimi ve tek işlem vardır.
  Tekrar çalıştırma içerik çoğaltmaz; kayıt çakışmasında mevcut veriyi ezmek
  yerine bütün işlem durur. Canlı hesap, bakiye veya geçmiş silinmez/sıfırlanmaz.

Yerel gerçek RPC ve idempotence sonuçları: `verification-v93/local-database.json`.
96 yerleşim / 196 davranış: `verification-v93/layout.json`.

Bu dosya için açık onay alındı ve kurulum tamamlandı. Yeni canlı SQL sonraki
işlerde yine ayrı onay gerektirir; bu migration tekrar çalıştırılmaz.
Makbuz `verification-v93/live-database.json`: 229 yeni soru, 2.309 kaynak
bağlantısı ve izinler doğrulandı. Hesap/ilerleme/puan/bakiye/maç geçmişinin
korunan 9 grup özeti ve 95 mevcut fonksiyon kurulum öncesiyle eşleşti.
Site, GitHub main veya Play sürümü otomatik dağıtılmadı.
