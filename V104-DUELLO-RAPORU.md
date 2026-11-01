# V104 — düello arayüzü ve eşleştirme

Maç ekranı VS oyuncuları, gerçek skor/soru sayacı, aynı zaman kaynağına bağlı
20 saniyelik halka/çubuk/sayaç, büyük kilitlenen seçenekler ve tek bekleme
mesajıyla düzenlendi. Normal alt menü yalnız oyun ve geri sayımda gizlenir;
çıkış mevcut onay penceresini kullanır. Logo/sikke/mürekkep/ikonlar aynı kalır.
Baykuş dosyası korunur; önceki hak belirsizliği nedeniyle yeniden etkinleştirilmez.

Tümü için mevcut joker desteği vardı. Farklı ders kapsamlarından hesaplanan
başarı ortalamalarının kıyası, ilk 12 aday sınırı ve kuyruk kilit sırası sorunları
yerelde yeniden üretildi. Her alan bağımsız jokerdir; başarı seçilecek aynı ortak
ders/seviyede karşılaştırılır. Mevcut açık içerik, eşik ve bekleme kuralları korunur.

Yeni aday girişi/heartbeat/aktif geri dönüş eşleştirmeyi dener. Aynı match_id
iki ekrana otomatik gelir. İki ücret onayından sonra geri sayım ve oyun başlar;
Aramayı durdur tetikleyici değildir. Yeni servis veya doğrudan Realtime tablo
erişimi açılmaz. Kuyruk 3 sn, canlı maç 1,2 sn, boş lobi 8 sn kontrollü yenilenir.

Yerel sentetik PostgreSQL: Tümü+Tarih, aynı ders, bağımsız B1, uyumsuz filtreyi
reddetme, sonraki uygun aday, aynı beş kimlik/sıra/şık/süre, erken cevap sızmaması,
tek tahsilat, iptal iadesi ve açılış/reconnect kontrolleri geçti.
Chromium: açık/koyu tema; 320×568, 360×800, 390×844, 430×932 ve 844×390;
uzun şık/%200 yazı, iptal yarışı, eski hesap isteği, azaltılmış hareket ve ses
durdurma kontrolleri geçti. Kanıtlar database.json ve browser.json içindedir.
Bunlar iki canlı oyuncu, eşzamanlı yük veya fiziksel telefon testi değildir.

Değişen kaynaklar: duels.js, duels.css, sw.js (cache adı), .vercelignore,
AGENTS.md; V104 SQL dosyası; iki yerel kontrol aracı ve inceleme/durum belgeleri.
Diğer sayfalar, içerik ve marka varlıkları değiştirilmedi.

SQL tam dosya onayıyla bir kez uygulandı; operasyon durumu
verification-v104/live-install-status.json içindedir. Ayrıntılı canlı veritabanı
özetleri/metadata ve ekran PNG'leri GitHub paketinden çıkarıldı; yerel teslimde
bulunur. GitHub makbuzu V104-AKTARIM-DURUMU.md içindedir. Main/site/Play yayını yapılmadı.
