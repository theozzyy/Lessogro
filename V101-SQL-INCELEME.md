# V101 katalog SQL incelemesi — 29 Ekim 2026

Dosya: `V101-KESFET-KATALOG.sql`.
SHA-256: `82e84c688cdceb06a8f45c21a0917629e97029f4970da66afc90d2e22d2157c4`.
Hedef: **Lessogro / dodrflkwjekldjipgbqd**.
Durum: **Tam dosyaya özel açık kullanıcı onayıyla canlıya uygulandı ve doğrulandı.**
SQL dosyasının onay bekleyen taslak başlığı tarihsel inceleme girdisidir;
onaylanan dosya/hash değiştirilmedi. Yeniden çalıştırmayın.

## Gereken davranış

Mevcut `lessogro_safety` işlevi, `fact:` bildirim hedefini `account_questions`
tablosunda doğrular; eksik kimliği `INVALID_TARGET` ile reddeder.
Mevcut `quests_v82` işlevi, görüntülenen gönderiyi `quest_post_catalog_v82`
tablosunda doğrular; eksik anahtarı `INVALID_QUEST_POST` ile reddeder.
Görev sayımı da bu kataloğa katılarak yapılır. İstemci kartları açılırken bu iki
bulut işlevinin de yeni kimlikleri tanıması için yalnız katalog eklemesi gerekir.

Salt okunur kontrolde V101 için iki tabloda da **0 kayıt** bulundu.
Başlangıçta 4.085 hesap/içerik kataloğu, 1.901 görev gönderisi kaydı var.
Kullanıcı kaydı, rapor içeriği, cevap geçmişi veya bakiye okunmadı.

## Tam etki

- Mevcut özel `account_questions` tablosuna aynı 150 yeni gönderinin sabit
  kimlik, ders ve başlığı eklenir. `accepted_answers=[]`, `answer_policy={}`;
  bu kartlar puanlanabilir soru olarak tanımlanmaz.
- Mevcut özel `quest_post_catalog_v82` tablosuna aynı 150 anahtar/ders eklenir.
- İki ekleme tek transaction içindedir. Aynı verilerle tekrar çalıştırmak
  kayıtları çoğaltmaz. Farklı içerik/kimlik çakışması tüm işlemi durdurur.
- Eski katalog kayıtlarının özetleri işlem öncesi/sonrası aynı olmalıdır;
  uyuşmazlıkta bütün işlem geri alınır. Mevcut iki tabloda kullanıcı tetikleyicisi yok.
- Şema, RPC/fonksiyon, RLS/izinler, kullanıcılar, testler, sonuçlar, ilerleme,
  puan/XP/ödül kuralları veya bakiyeler değiştirilmez. Gerçek görüntüleme,
  rapor veya ödül oluşturmak amacıyla kullanıcı RPC'si çağrılmaz.
- Eski V96/V97 veya başka SQL dosyası yeniden çalıştırılmaz.

## Yerel kanıt

İzole PostgreSQL/PGlite testinde ilk çalıştırma ve tekrar çalıştırma 150+150
kayıt verdi; eski nöbetçi kayıt korundu. İçerik, `note_id` ve görev dersi
çakışmaları ayrı ayrı reddedildi; kısmi ekleme bırakılmadı. Puanlanabilir yeni
soru sayısı 0. Makbuz: `verification-v101/catalog-local.json`.

Yalnız yukarıdaki hash'e sahip dosya bir kez uygulandı. Sonrasında 150+150
satırın tüm alanları eşleşti; eski katalog ve bütün fonksiyon/ACL özetleri aynı
kaldı. Hesap kataloğu 4.085 → 4.235, görev kataloğu 1.901 → 2.051 oldu.
Puanlanabilir soru eklenmedi. Makbuz: `verification-v101/live-catalog.json`.
