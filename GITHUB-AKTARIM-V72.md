# KonuPik V72 · GitHub aktarımı

21 Ekim 2026. V72 düzeltmesi, V71'i içeren güncel main `e586bced48f8809a9c0d6a241331d094367d46b4` üzerinden `codex/konupik-v72` dalına aktarılır. Taslak PR hazırlanır; main birleştirmesi, site dağıtımı ve Supabase işlemi yapılmaz. Vercel Git önizlemesi yalnız bu dal için kapalıdır.

## Kapsam

- Açık metinde aksiyon sütununu üst başlığa taşıyan CSS kaldırıldı. Kalp, yorum, kaydet ve paylaş, iki durumda da kendi kartının aynı sağ alt kenarına bağlıdır; fixed konum yoktur.
- Dar/kısa ekranda kaynak satırının paylaş düğmesinin alanına taşması engellendi. Metin, görsel ve sosyal işlem kodları korunur.
- Ortak okuma sözleşmesine ve mevcut gerçek-renderer kontrolüne aksiyon konumu, kart aidiyeti, metin/kaynakla çakışmama ve iki durumda tıklama denetimi eklendi. Service Worker cache adı V72 oldu.

## Kanıt ve sınırlar

Yerel uygulama hazırlığında 1.603 kart ve altı video sekiz ekran boyutunda kontrol edildi. Önce/sonra referans ölçümleri ve tüm sonuçlar `V72-DOGRULAMA.json`, açıklamalar `AKSIYON-SABITLEME-V72.md` içindedir. Gerçek cihaz veya canlı site doğrulaması yapılmış sayılmaz; sunucu işlemleri yalıtılmış fixture ile kontrol edilmiştir. Çok uzun metinde 320 × 568'de 8,5 px, yatay 844 × 390'da 8,25 px küçük punto sınırı ayrıca raporlanır.

Bu GitHub aktarımında testler yeniden çalıştırılmaz; yedi teslim dosyasının ZIP/kaynak/Git blob bütünlüğü ve değişmeyen uzak dosyalar karşılaştırılır. Paket ve raporlardaki “GitHub aktarılmadı” bilgisi önceki yerel teslim anına aittir; bu dal/PR sonraki aktarımdır.

Yalnız yedi V72 teslim dosyası, bu aktarım notu ve mevcut Vercel yapılandırmasına dal istisnası eklenir. Başka dosyalar silinmez veya değiştirilmez. Yeni SQL/migration gerekmiyor ve hiçbir SQL çalıştırılmıyor. Önceki V71 katalog SQL'inin canlı durumu bu görevde incelenmez veya değiştirilmez. AAB/APK, ZIP, parola/anahtar ve derleme önbelleği yüklenmez.
