# KonuPik V73 · GitHub ve Supabase aktarımı

21 Ekim 2026. Kullanıcı V73 kaynaklarının GitHub'a aktarılmasını ve gereken SQL'in Supabase'de çalıştırılmasını açıkça istedi.

## Supabase · Tamamlandı

- Doğru proje: Lessogro `dodrflkwjekldjipgbqd`, `eu-west-2`.
- `mathematics_v73_catalog` migration'ı uygulandı; canlı geçmiş sürümü `20261021190630`.
- Yeni kayıtlar: **90 yalnız-Keşfet kimliği + 505 soru = 595 katalog satırı; 162 ders ve 162 beş soruluk test**.
- Hazırlanan katalogdaki bütün alanlarla salt okunur karşılaştırma: 595/595 soru-kart, 162/162 ders, 162/162 test eşleşti; farklılık **0**.
- Eski 2.585 soru, 487 ders ve 3.072 test/quick katalog satırının işlem öncesi/sonrası sayıları ve bütün satır özetleri aynı kaldı.
- Mevcut iki işlevde yalnız aynı sınıf yolu ön koşulu eklendi; yeni yardımcı özel işlevin PUBLIC yetkisi kapalı. Önceki gövde sürümleri beklenen hash'lerle eşleşmeden uygulama başlamadı; uygulama sonrası iki hash de beklenen değer.
- Hesap/ilerleme/sikke/lig tablolarına bu SQL yazmaz. Test tamamlanma, sikke verme veya hesap silme RPC'si çağrılmadı.
- Kanıt: `verification-v73/supabase-live-check.json`.

İlk yerel hazırlık dosyası `20261021164357_mathematics_v73_catalog.sql`, canlı migration geçmişiyle eşleşmesi için kaynakta **`supabase/migrations/20261021190630_mathematics_v73_catalog.sql`** olarak yeniden adlandırıldı. SQL içeriği değişmedi; `V73-MATEMATIK-KATALOG.sql` ile birebir aynı. Bu iki dosya aynı işlemin alternatif gösterimidir. Eski migration'lar veya önceki V71 katalog SQL'i topluca çalıştırılmadı.

## GitHub

Güncel main `566bb32e545965b521fc708d78b9d8756894f815` (birleştirilmiş V72) üzerinden `codex/konupik-v73` dalı hazırlanır. Mevcut dosyalarda uzak Git blob özeti önceki V72 kaynaklarıyla karşılaştırıldı; bu görev dışındaki uzak değişikliklerin üzerine yazılmıyor. Önceki dosyalar silinmez.

Kaynak/veri/görseller, 90 dosya bazında hak kaydı, müfredat eşleştirmeleri, mevcut kontroller ve SQL kanıtı taşınır. Kök ZIP, node_modules, AAB/APK, keystore/parola veya derleme önbelleği Git'e eklenmez.

Vercel'in Git önizlemesi yalnız bu dal için mevcut `vercel.json` düzeniyle kapalıdır. **PR main'e birleştirilmez ve site dağıtımı yapılmaz.** Yeni arayüzün canlı siteye geçmesi, sahibin birleştirme/dağıtım adımını bekler.

## İçerik ve mevcut doğrulamalar

- 9: 20 kart / 120 soru / 41 beş soruluk oturum.
- 10: 21 kart / 125 soru / 42 oturum.
- 11: 15 kart / 80 soru / 24 oturum.
- 12: 34 kart / 180 soru / 55 oturum.
- Toplam: **90 kart, 505 özgün soru, 90 konu testi + 24 adet 3×5 ünite değerlendirmesi = 162 oturum**, 90 ayrı özgün matematiksel SVG.
- 9–11 TYMM ve 12 önceki genel program; resmî yıllık plan eşleştirmesi kaynak JSON'unda. Eski içerik ve setler korunur. Yeni sınıf yolları birbirinden ve eski yoldan ayrıdır; 3/5 ve başarısız aynı-beş-soru tekrarı korunur.
- Yerel hazırlıktaki mevcut kontroller `verification-v73/` içindedir; bu aktarımda yeniden test çalıştırılmadı. Katalog doğrulaması gerçek Supabase'de salt okunur yapıldı. Yeni canlı arayüz, gerçek Android cihaz ve gerçek hesapla uçtan uca tamamlanma/ödül testi yapıldığı iddia edilmez.
- İlk teslim manifestlerindeki `productionSqlApplied:false` ve SQL başlığındaki “hazırlandı” ifadeleri ilk hazırlık anına aittir. Güncel canlı uygulama kanıtı bu aktarım notu ve `supabase-live-check.json` dosyasıdır.
