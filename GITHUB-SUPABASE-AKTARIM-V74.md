# KonuPik V74 · GitHub ve Supabase aktarımı

21 Ekim 2026. Kullanıcı B2/C1 paketini GitHub'a ve gereken SQL'i Supabase'e aktarmamı açıkça istedi. Bu not ilk hazırlık raporlarındaki “uygulanmadı” durumunun sonraki kaydıdır.

## Supabase: uygulandı

- Proje: Lessogro `dodrflkwjekldjipgbqd`, eu-west-2, PostgreSQL 17.
- Yalnız `english_b2_c1_v74_catalog`, canlı migration sürümü **20261021200810** uygulandı.
- 100 yeni soru + 100 yalnız-Keşfet kimliği, 20 ders ve 20 beş soruluk test: **240/240 kayıt tüm katalog alanlarıyla eşleşti; fark 0**.
- Önceki 3.180 kart/soru katalog satırı, 649 ders ve 3.234 test/quick katalog satırının işlem öncesi/sonrası sayıları ve bütün satır özetleri aynı kaldı.
- Mevcut özel yol yardımcısına yalnız yeni İngilizce seviye yolları eklendi; iki test/hesap RPC'sinin gövdeleri aynı kaldı. Hesap, puan, bakiye, ilerleme veya lig tablolarına yazılmadı; gerçek test tamamlama/ödül RPC'si çağrılmadı.
- Kanıt: `verification-v74/supabase-live-check.json`. Eski migration'lar topluca çalıştırılmadı.

CLI'nin ilk hazırlık dosyası canlı migration geçmişiyle uyum için `supabase/migrations/20261021200810_english_b2_c1_v74_catalog.sql` olarak yeniden adlandırıldı; SQL içeriği aynıdır. Kök `V74-INGILIZCE-KATALOG.sql` aynı işlemin SQL Editor kopyasıdır. Bu SQL ve ilk manifestlerdeki “hazırlandı/productionSqlApplied:false” bilgileri hazırlık anının tarihsel kaydıdır; güncel durum bu not ve canlı doğrulama JSON'udur. Yeniden çalıştırmak gerekmez.

## GitHub

Güncel main `b922d324cb5964ece1ee78c5431e4b6b402fb981` üzerinden `codex/konupik-v74` dalına kaynak, veri, 100 ayrı SVG ve metadata, kaynak/CEFR/lisans kayıtları ve SQL kanıtı taşınır. Mevcut dosyalar uzak blob özetleriyle karşılaştırılır; kapsam dışı dosyalar silinmez/değiştirilmez.

PR açılır; **main'e birleştirme veya site dağıtımı yapılmaz**. Yalnız bu dalın Vercel Git önizlemesi mevcut `vercel.json` düzeniyle kapalıdır. Yeni arayüzün canlıya geçmesi sahibin birleştirme/dağıtım adımını bekler. ZIP, AAB/APK, node_modules, keystore/parola veya önbellek Git'e yüklenmez.

## İçerik ve doğrulama kapsamı

B2: 50 kart / 10 ders-test / 50 soru. C1: 50 / 10 / 50. Her test tam beş soru; 3/5 ve başarısız aynı testin aynı beş sorusunu çözme şartı korunur. B2/C1 ayrı başlangıç yollarıdır. Eski 3.198 içerik nesnesi ve 649 test korundu. Ortak akış/sağ aksiyon CSS/okuma davranışı değişmedi.

Önceki yerel kontroller `verification-v74/` içindedir: 100 kart, 100 soru eşleştirmesi, 300 soru UI gösterimi, sekiz görünümde ortak akış, izole SQL ve çakışma denetimi. Bu aktarımda bu testler yeniden çalıştırılmadı; yüklenen dosya özetleri ve canlı katalog yalnız okunarak doğrulandı. Fiziksel cihaz veya gerçek hesapla yeni test/ödül uçtan uca kontrolü yapıldığı iddia edilmez.

Kullanıcının ayrıca istediği bütün soru havuzunun köken incelemesi bu aktarımın ardından yürütülür. Yeni B2/C1 sorularının görevde yazılmış olması, eski bütün soruların bağımsız olarak doğrulandığı anlamına gelmez. “Tüm sorular kesinlikle özgün” beyanı bu notla verilmez.
