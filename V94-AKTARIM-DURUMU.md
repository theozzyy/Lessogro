# V94 kurulum durumu — 26 Ekim 2026

- Kullanıcı: “Evet, yalnız V94 SQL’ini uygula” onayı verdi.
- Hedef: Lessogro `dodrflkwjekldjipgbqd`; normal migration aracı iki defa
  `Invalid or expired requestState` verdi; bu denemelerde V94 kaydı oluşmadı.
- Aynı onaylı kaynak komutları ve migration kaydı tek atomik DO işlemiyle
  kuruldu. Kaynak SHA-256 SQL içinde tekrar kontrol edildi. Yalnız dış
  BEGIN/COMMIT, aynı atomik işlem kapsamında çalışması için sınır olarak ele
  alındı; iş komutları değişmedi. Onaylı kaynak bütünü history'de saklandı.
- Canlı kayıt: `20261026110736 / duel_wildcards_english_v94`, tek statement.
  Kaynak/history SHA-256: `fa2eddd837678fb49e50d00b5726eb80f733b060bcc5a427648e3326fe9ae2da`.
- Yerelde metadata ekleme hatasının bütün DDL ve yeni soruları geri aldığı;
  tekrarın history veya soru çoğaltmadığı doğrulandı.
- Canlıda 225 kanonik soru + düello + erişim/provenans kaydı; geçersiz cevap/
  açıklama/kaynak 0. İngilizce A1 85, A2 110, B1 65, B2 135, C1 135 = 530.
  Tüm düello soru anahtarları 2.842 → 3.067. Eski soru/cevap metinleri aynı.
- 5 özel gövde güncellendi, diğer 99 fonksiyon aynı. Hesap, geçmiş, ders,
  eski sorular, maç, cevap, cüzdan, XP ve lig dahil 12 grubun sayı/hash'leri aynı.
  Yeni iş tablosu/alan/izin yok; public/özel tabloların RLS durumu aynı.
- Canlı salt okunur seçimde Tümü + Tarih → Tarih, tek konu/5 farklı ortak
  soru; aynı ders havuzu, İngilizce seviye jokeri ve çelişen seçim reddi doğrulandı.
  Bu kontrol maç oluşturmadı, cevap/ücret/ödül yazmadı. Fiziksel cihaz veya
  iki gerçek oyuncu testi yapılmadı.
- Makbuz: verification-v94/live-database.json. Eski proje geneli güvenlik
  danışmanı uyarıları aynı kaldı; verification-v94/security-notes.json.
- V94 kaynakları sonraki kullanıcı isteğiyle GitHub PR #37 olarak aktarıldı;
  ayrıntılı makbuz aşağıdadır. Main birleştirmesi veya frontend/site/Play
  dağıtımı yapılmadı. Öğren'deki önizleme düzeltmesi, istemci kaynakları
  yayımlandığında canlı arayüze ulaşır.
- Migration'ı yeniden çalıştırmayın. Gelecek canlı SQL ayrı kapsam/onay gerektirir.

## Onaylı altı soruluk netlik eki

- `20261026143807_duel_question_clarity_v94.sql` ayrı açık onayla normal migration aracı üzerinden kuruldu.
- Canlı sürüm `20261026145114 / duel_question_clarity_v94`; kaynak/history SHA-256
  `834c0c00b0a9337c57abfb90d8880e454b13b517cfe270889152342a8bcb35b6`.
- Yalnız yeni altı soruda beş yönerge ve bir yanlış seçenek; doğru cevap,
  kimlik, soru sayısı veya kayıtlı sonuç değişmedi. Hiçbir eski V93 sorusu değişmedi.
- Altı beklenen değer canlıdan eşleşti; tek kanonik cevap, 104 fonksiyon ve
  12 kayıt grubu korundu. Makbuz verification-v94/question-clarity-live.json.
- Etkin soru girdisi tools/duel-questions-v94-effective.json içindedir.
  İlk V94 kaynak ve hash'i değişmedi. İki migration'ı tekrar çalıştırmayın.

## GitHub aktarımı — 26 Ekim 2026

- Hedef özel `theozzyy/Lessogro` deposu; dal `codex/derskaydir-v94-learn-duel`.
- [PR #37](https://github.com/theozzyy/Lessogro/pull/37) açıldı; main'e birleştirilmedi.
- Başlangıç main `115beacb530a26efcfbe67b6af5f59f80acacdcd`; V93 PR #36 birleştirilmişti.
- Kaynak commit `5b29e13872952c90dd8c1a921370bfe619738117`; ağaç `cab8b89662c868febad2a6a13b8ec8507919eef1`.
  30 kaynak dosyasının Git blob özetleri uzak ağaçtan yerel dosyalarla eşleşti.
  Diğer 5.000 dosya korundu; dosya silinmedi. Bu kayıt ve belge durumları
  aynı PR'a yalnız belge commit'iyle eklendi; çalışma zamanı/SQL değişmedi.
- İki V94 SQL kurulumu önceki açık onaylarla zaten canlıdaydı. Makbuzlar
  verification-v94/live-database.json ve question-clarity-live.json içindedir.
  Bu GitHub aktarımında Supabase sorgusu/yazması veya migration tekrarı yapılmadı.
- ZIP, ekran görüntüsü, bağımlılık, native çıktı ve gizli bilgi yüklenmedi.
  Cevap anahtarı yazım girdileri kaynak depoda tutulur; Vercel/native/SW
  istemci paketlerine alınmaz. Main/site/Play dağıtımı yapılmadı.

Makbuz: verification-v94/github-transfer.json.
