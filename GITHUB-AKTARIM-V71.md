# KonuPik V71 · GitHub aktarımı

21 Ekim 2026. V71 güncellemesi, V70 birleştirmesini içeren main `b26ec4a45aac0c52f61f4213003eff8b92f9df29` üzerinden `codex/konupik-v71` dalına aktarılır. Taslak PR hazırlanır; main birleştirmesi, site dağıtımı veya canlı SQL işlemi yapılmaz. Vercel Git önizlemesi yalnız bu dal için kapalıdır.

## İçerik

- 18 mevcut ders alanına birer yeni Keşfet kartı: toplam 1.603 kart. Yeni kayıtlar feedOnly'dir; mevcut 2.585 soru ve 487 test korunur.
- Her yeni karta ayrı yerel görsel: 7 gerçek fotoğraf/tarihî eser görüntüsü, 1 açıkça yalancı renkli uydu görüntüsü, 10 özgün SVG kod çizimi. Dosya bazında kaynak, hak sahibi, lisans, değişiklik ve tarih kayıtları görsellerin yanındadır; erişilebilir envanter `gorsel-lisanslari-v71.html` içindedir.
- Mevcut ortak akış okuma, görünüm, kaydırma, test, puan, sikke ve lig kodları değiştirilmez. Yeni veri ve medya mevcut uygulama zincirine bağlanır.
- Eski kartlarda eksik/bozuk dosya bulunmadığı için tamamlanan eski eksik görsel sayısı 0'dır. Bu durum eski görsellerin bütün telif/bağlam incelemesinin tamamlandığı anlamına gelmez. Önceki 613 kartın bilgi kaynağı eksikliği sürer.

## Veritabanı sınırı

`V71-KESFET-KATALOG.sql` yalnız dosya olarak aktarılır; Supabase'de çalıştırılmaz. 18 feedOnly kimliğin mevcut özel kataloğa güvenli eklenmesini hazırlar; şema, RLS, RPC, kullanıcı veya ödül verisini değiştirmez. Kartlar JS ile akışta görünür; SQL ayrıca incelenip uygulanana kadar bu yeni kimlikler için sunucuya bağlı içerik bildirimi/günlük seri etkinliği eksik kalabilir. Eski migration'ları topluca çalıştırmayın.

## Raporların zamanı ve kontroller

`V71-TESLIM.md` ve teslim JSON'larındaki “GitHub aktarılmadı” bilgisi yerel paketin hazırlandığı anın kaydıdır. Bu dal/PR daha sonraki GitHub aktarımıdır. Kaynak ZIP'in 65 dosyası aynen korunur; buna yalnız mevcut Vercel yapılandırmasındaki dal istisnası ve bu not eklenir. Depodaki V70 mağaza dosyaları ve diğer bağımsız çalışmalar korunur.

Önceki veri/varlık/sözdizimi kontrolleri raporlarda belirtilmiştir. Bu aktarımda ek test veya canlı reklam/cihaz/hesap işlemi yapılmaz; ZIP ve Git blob/tree bütünlüğü karşılaştırılır. Gizli anahtar, parola, AAB/APK, ZIP, bağımlılık veya derleme önbelleği aktarılmaz. Bu çalışma Play veya AdSense onayı ve telif/hukuk garantisi değildir.
