# V105 — Düello soru havuzu ve tekrar önleme

Durum: yerel uygulama ve doğrulama tamamlandı. Sonraki aktarım isteği ve dosyaya özel açık onayla V105 SQL’i bir kez Supabase apply_migration ile uygulandı; kurulum doğrulandı. GitHub aktarımı V105-AKTARIM-DURUMU.md içinde izlenir. Main birleştirmesi veya manuel site/Play dağıtımı yapılmadı. V105 veya eski SQL dosyalarını yeniden çalıştırmayın.

## Asıl neden

`duel_pool_v93`, iki oyuncunun `quest_open_lessons_v82` sonucunu kesiştiriyordu. Öğren kilitleri bu nedenle Düello havuzunu da daraltıyordu. Sıfır ilerlemeli sentetik iki hesapta `Güneş Sistemi ve yörüngeler` için yalnız 5 kayıt gelmesi yeniden üretildi; o ünitenin üç testinde aslında 15 soru var. V95 seçicisi en az kullanılan/eski soruları sıralıyor, fakat az havuzda önceki beşliyi kesin olarak dışlamıyordu. Ekranda şıkları karıştırmak bunu çözmüyordu.

## Seçim nasıl çalışır?

1. Öğren'in `account_lessons.fact_keys` kayıtları ile mevcut Düello ek havuzu `duel_question_scopes_v93` salt okunur birleştirilir. Yalnız `duel_lessons_v85` ve `duel_questions_v85` içinde zaten kayıtlı içerik katılır. Ana Sayfa `feedOnly` içerikleri katılmaz. Yeni kayıt/müfredat/test eklenmedi.
2. Ders, açık seviye ve ünite kimliğinden `unit:` önekli kararlı konu kimliği türetilir. Bir maç tek ders, tek seviye ve tek ünitededir. Görünen adlar API'de etiket olarak kalır. Eski istemcinin konu adı yalnız belirtilen ders/seviye kapsamında tek bir kimliğe çözümlenirse kabul edilir; belirsiz adlar birleştirilmez.
3. Dört ayrı ve boş olmayan seçenek, tek kabul edilen doğru cevap ve kaynak kaydı denetlenir. Bilinen `rejected/withheld/unverified` ek kayıtlar alınmaz. Eski modelde ayrı yayın bayrağı yoktur; mevcut Düello kaydı kullanılabilir içerik sınırıdır. Yapısal doğrulama olgusal doğruluğun otomatik kanıtı değildir.
4. `checked_payload_v105` yalnız Düello önbelleğinde doğrulanan soru/seçenek/cevap/kaynak içeriğinin özetini saklar. İçerik değişirse eşleşme havuzuna otomatik girmez. Sonraki içerik yayımlayıcısı bilgi incelemesinden sonra özel `duel_validate_catalog_v105()` yardımcısını çalıştırmalıdır. Bu fonksiyon Öğren tablosuna yazmaz. Her heartbeat'te cevap anahtarlarını tekrar çözümlemek gerekmez.
5. İki oyuncunun önceki açılmış düellosundaki ve **aynı kapsamdaki son düellosundaki** kimlikler/tekrar aileleri kesin olarak çıkarılır. Arada başka konuda maç oynamak, beş soruluk dar konuya hemen aynı setle dönmeyi sağlamaz. Öğren geçmişi kullanılmaz.
6. Öncelik iki oyuncunun da hiç görmediği sorulardadır. Son üç düello mümkün olduğunca korunur; eski soru kullanımı gerektiğinde az kullanılan ve uzun süredir görülmeyenler, eşitliklerde rastgele seçimle öne çıkar. Bir maçta aynı kimlik veya bilinen tekrar ailesi iki kez alınmaz. Daha eski tekrar kullanımı maç öncesinde mevcut uyarı alanıyla bildirilir.
7. Beş soru tek sunucu işleminde seçilip `duel_matches_v85.question_keys` içine tek sırayla kaydedilir. İstemci soru seçmez. Yeniden bağlantı aynı kaydı okur. Mevcut ortak kuyruk kilidi, sıralı hesap kilitleri ve tekil üyelik korunur.
8. Tümü yalnız seçildiği alan için `*` jokeridir. Tümü + Tarih aynı Tarih ünitesine çözümlenir. Uyumlu kapsamda kalan beş farklı soru yoksa eşleşme oluşturulmaz, diğer dersten tamamlama veya hemen önceki sorulara gizli dönüş yapılmaz. Arayan kullanıcı kuyruğunda bekleyebilir, dar konu için yeni arama/davet açık hata verir. Yeni soru yetersiz konular seçicide belirtilir.

## Astronomi ve kapsam eksikleri

Astronomi'de mevcut 19 üniteye bağlı toplam 115 kayıt okunabilir duruma geldi; tek maçta 115 sorunun karışımı kullanılmaz. `astronomi-solar` ve `astronomi-stars` ayrı ayrı 15'er sorudur. Eksik 18 kaynak bağlantısı NASA/ESA sayfalarıyla karşılaştırılarak **yalnız Düello önbelleğinde** doldurulur; soru kökü, seçenek veya cevap değişmez. İnceleme: `duel-source-review-v105.json`.

393 kayıtlı ders/seviye/ünite kapsamının 359'unda başlangıç için en az 5 uygun tekrar ailesi, yalnız 59'unda en az 10 aile bulunuyor. 34 kapsam beşli için yetersiz; 359 kapsamın 300'ü de iki tamamen farklı beşli için yeterli değil. Konu bazında kesin sayılar `V105-KONU-HAVUZLARI.csv` içindedir. Bunları uydurma yeni sorularla doldurmadım; kurala uygun biçimde durdurulurlar. Genişletme mevcut Öğren testlerini değiştirmeden ayrıca Düello ek kayıtlarıyla yapılabilir.

| Ders / seviye | Uygun aile toplamı¹ | En az 5 aileli konu | En az 10 aileli konu |
| --- | ---: | ---: | ---: |
| Astronomi | 115 | 19 | 2 |
| Biyoloji | 89 | 17 | 0 |
| Coğrafya | 81 | 16 | 0 |
| Edebiyat | 91 | 17 | 1 |
| Felsefe | 91 | 17 | 1 |
| Fizik | 91 | 18 | 0 |
| Kimya | 103 | 19 | 0 |
| Matematik · 10. Sınıf | 125 | 7 | 7 |
| Matematik · 11. Sınıf | 80 | 3 | 3 |
| Matematik · 12. Sınıf | 178 | 7 | 7 |
| Matematik · 9. Sınıf | 135 | 7 | 7 |
| Mimari | 91 | 17 | 1 |
| Müzecilik | 96 | 17 | 1 |
| Müzik | 95 | 18 | 1 |
| Psikoloji | 95 | 18 | 0 |
| Sanat | 97 | 18 | 1 |
| Tarih | 269 | 26 | 7 |
| Teknoloji | 85 | 17 | 0 |
| Türkçe | 55 | 6 | 1 |
| Tıp | 91 | 17 | 0 |
| Vatandaşlık | 98 | 18 | 0 |
| İngilizce · A1 | 85 | 5 | 4 |
| İngilizce · A2 | 110 | 8 | 6 |
| İngilizce · B1 | 110 | 3 | 3 |
| İngilizce · B2 | 135 | 12 | 3 |
| İngilizce · C1 | 135 | 12 | 3 |

¹ Kapsamlar arası toplamdır; aynı aile başka ünitede kayıtlıysa yeniden sayılabilir. Maç seçimi tek konu içinde aile bazında tekilleşir. Toplamları yeni yazılmış soru sayısı olarak yorumlamayın: bu işte yeni soru metni eklenmedi.

## Öğren ve mevcut kurallar

`learning-path.js`, `cloze.js`, `learning-scope.js`, `profile-learning.js`, soru bankaları ve bütün ders/test dosyaları aynı kaldı. `quest_open_lessons_v82`, XP/doğrulama fonksiyonları, `account_lessons`, `account_questions`, test-best ve kullanıcı ilerlemesi değiştirilmedi. Düello açılıp bitirilmesi Öğren tamamlanması sayılmaz.

Beş soru, 20 saniye, bir saniyelik sorular arası bekleme, doğru cevap/puan formülü, 10 Sikke iki taraflı onay, ücretsiz arkadaş maçı, ödül/XP ve iade kuralları aynı fonksiyonlarda kaldı. Doğru cevap ve rakip seçimi reveal öncesi gizli kalır. Marka, maskot, ikon, akış, profil, diğer sekmeler ve bütün CSS dosyaları aynı kaldı.

## Doğrulama

- Gerçek PostgreSQL fonksiyonları PGlite'ta, sentetik hesaplarla çalıştırıldı. Migration iki kez uygulanınca veri özeti aynı; eski fonksiyon ACL/security/config özellikleri korundu. Eski 7 Düello fonksiyonu değişti; Öğren fonksiyonları değişmedi.
- Eski 5 soru sınırı, tam konu havuzu, ilk 15 sorunun üç ayrık beşli oluşturması, sonraki maçın bir öncekiyle çakışmaması, farklı rakibe karşı kişisel geçmiş ve dar havuz reddi denetlendi. Başlamadan iptal edilmiş teklif soruları görülmüş sayılmaz; makbuz ve backfill tek seferliktir.
- 26 ders/seviye bileşiminde seçim kendi kararlı konusunda kaldı. Tümü/Tarih, aynı ders, farklı ders, bağımsız CEFR, farklı ünite ve eski ad/yeni kimlik uyumluluğu kontrol edildi.
- Tam maç akışında iki oyuncuya aynı sıra/seçenek/süre, yeniden bağlantıda aynı set, reveal öncesi gizlilik, iki üyelik, ücretin iki onaydan önce alınmaması ve yalnız bir kez alınması denetlendi. Öğren tablosu/verisi/ilerlemesi ve açık ders listesi bütün bu maçlardan önce/sonra aynı.
- Chromium gerçek yerel Düello JS/CSS ve sentetik RPC ile 320/360/390/430 px'te kontrol edildi. Konu kimliği gönderme, okunur etiket, yetersiz içerik mesajı, tekrar oyna seçim koruması ve eski sunucuya uyumluluk geçti. Bu bir fiziksel cihaz, canlı iki kullanıcı veya eşzamanlı yük testi değildir.

Kanıtlar: `verification-v105/database.json`, `browser.json`, `source-preservation.json`. Kaynak SQL SHA-256: `b459bb16346dd5b6a054b598d0046093783134cafcd12a6c8d3a07f880e740df`.

## Değişen dosyalar

- `duels.js`: kararlı konu kimliği gönderme, uygunluk mesajları ve tekrar/davet kapsamını koruma. Soru çekme veya istemcide rastgelelik eklenmez.
- `sw.js`: yalnız önbellek sürüm anahtarı.
- `supabase/migrations/20261101143058_duel_pool_novelty_v105.sql`: özel Düello havuzu, geçmiş, seçim ve etiket çözümleyicileri.
- `.vercelignore`: SQL, cevap içeren kaynak incelemesi ve sentetik kanıtların web varlığı olarak sunulmasını önler.
- Yerel testler, kapsam CSV'si, kaynak incelemesi, bu rapor ve SQL etki belgesi. `AGENTS.md` yeni sözleşmeyi kaydeder.

Yeni V105 dosyası için ayrı açık onay alındı ve yalnız aynı dosya uygulandı. 15 fonksiyon gövdesi, yeni özel geçmiş ve doğrulama alanları, kaynak düzeltmeleri ve korunacak veriler salt okunur doğrulandı. Gerçek iki oyunculu canlı test veya frontend yayını yapılmadı; yerel istemcinin GitHub aktarımı ayrı durum kaydındadır. Ayrıntılı canlı denetim kayıtları yereldedir; depoda yalnız veri içermeyen kurulum durumu bulunur.
