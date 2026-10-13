# Lessogram v39 — Ders filtresi, oturum devamı ve mobil kartlar

v38 kaynak kapsülü sürümünün üzerine uygulanır. Ders içerikleri mevcut StudyBank/StudyLessons verilerinden gelir. Ders kimlikleri, soru havuzları, tamamlama ve kilit kuralları değiştirilmedi.

## Kurulum

Proje kökünde şu dört dosyayı bütünüyle değiştirin:

| Dosya | Değişiklik |
| --- | --- |
| cloze.js | Oynat/devam için ortak yönlendirme, doğru ders kimliği, seçimden bağımsız oturum bağlamı ve tek seferlik onay |
| learning-path.js | Seçili filtreye göre başlık/ilerleme/üniteler, kart içi devam ve ayrı yarım kalan ders bölümü |
| path-screen.css | Mobilde tam genişlikli metinler ve konu etiketleri, altta eylemler, okunaklı ders seçici |
| sw.js | Mevcut PWA kabuğu için lessogro-v39 önbellek sürümü |

v38'deki index.html zaten path-screen.css dosyasını en son yükler. Dosyaların tam içeriği KOPYALA-YAPISTIR.md içinde bulunur. Tam ZIP kullanıyorsanız dersreels klasörünün içeriğini proje köküne aktarın.

Bu güncelleme yeni SQL, Supabase ayarı veya paket kurulumu gerektirmez. Yayınlandıktan sonra açık PWA'yı kapatıp yeniden açın. Kullanıcı verilerini veya tarayıcı depolamasını silmeniz gerekmez.

## Seçim ve yarım kalan oturum

- Ders yolu, ders/ünite/konu/seviye filtrelerinden hesaplanır. İlerleme sayısı görünür gerçek derslerin tamamlanma kayıtlarını kullanır; genel ders tamamlama verileri korunur.
- Tüm konular seçiliyken mevcut ders sırası korunur. Konu seçildiğinde yalnız o konuyla ilişkili dersler görünür; mevcut ön koşullar uygulanır.
- Aynı seçime ait oturumda soru ilerlemesi kendi ders kartının içinde gösterilir.
- Farklı ders veya konuda kalan oturum, seçili ilk/aktif ders kartının ardından **Yarım kalan ders** başlığı altında kendi ders/ünite/konu adlarıyla sunulur. Bu alanın bulunduğu ünite daraltılırsa alan da kapanır; üniteyi açarak erişilebilir.
- Başka dersteki oturuma devam edip ders yoluna dönmek görüntülenen filtreyi değiştirmez.
- Yeni oturumlarda doğrulanmış ders bağlamı mevcut taslağın selection alanına eklenir. Eski taslaklar desteklenir; ders kimliği ve gerçek konu ilişkileri kullanılır.

## Başlatma ve devam

Dairesel oynat ve metin düğmesi aynı openPathLesson akışını kullanır. Aynı ders/konuda kayıtlı oturum varsa aynı sorudan devam edilir. Kilitli ders başlatılamaz. Hızlı tekrar dokunma ve onay penceresinin kapanma süresinde yeniden onaylama ikinci bir test oluşturmaz.

Başka test yerine yeni ders başlatmak için mevcut onay davranışı korunur. Onay verilmeden yarım kalan oturum silinmez. Önceki testin sonuç/ödül kaydı henüz tamamlanmadıysa yeni kart başka dersin sorularını açmaz; açıklayıcı bilgi gösterilir ve kayıt korunur.

Mürekkep yokken seçilen dersin başlatma hedefi korunur. Mürekkep yenilenince bu ders açılır; başka bir taslak seçilen hedefin yerini alamaz. Eski oturum gerekiyorsa yeni teste geçiş onayı verilene kadar saklanır.

## Mobil görünüm

Kartta önce ders bilgileri ve tüm konu etiketleri, sonra oynat ve devam kontrolleri bulunur. Metin yüksekliğe göre sarılır; kelime ortasından bölünmez veya kırpılmaz. Dokunma hedefleri en az 44 px'dir. Ders seçicisi mobilde tam genişliktedir; açılan filtre alanları tek sütun kullanır. Geniş içerik alanı iki sütun kullanabilir.

Baykuş, koyu tema, kaynak kapsülü, Test/Lig ve alt gezinme korunur. Mevcut animasyonların süreleri veya kalitesi değiştirilmedi. Performans tercihi yine yalnız ses efektleriyle ilişkilidir.

## Korunan kurallar

Beş soruluk test, çoktan seçmeli/boşluk doldurma türleri, puan hesabı, lig kuyruğu, günlük ödüller, ipucu maliyeti, cüzdan kilidi, mürekkep tüketimi/yenilenmesi ve satın alma hesapları aynıdır. Ödüllü reklam v52'de +5 kapalı hazırlıktır; reklam/simülasyon/ödül üretmez. Ücretsiz karma pratik ayrı kalır. İçerik, soru veya açıklama çıkarılmadı.

## Kontroller

Yerel ve dış ağ istekleri engellenmiş izole tarayıcı oturumunda:

- Oynat ile doğru dersin beş soruluk ve iki soru türünü içeren testi açıldı.
- Aynı oturumun kimliği ve soru ilerlemesi devam düğmesiyle korundu.
- Farklı ders taslağı seçili karttan sonra kendi adıyla gösterildi; devam edip dönünce filtre değişmedi.
- Yeni ders onayını tekrar tıklamak yeni ikinci oturum oluşturmadı.
- Belirli konu filtresi gerçek ders ilişkileri ve görünür ilerleme sayılarıyla kontrol edildi.
- Mürekkep sıfırken seçilen hedef ve eski taslak korundu; onay iptali taslağı silmedi.
- 320, 360, 390, 428 ve 768 px genişliklerde Astronomi bölünmedi, yatay taşma görülmedi ve düğmeler metni sıkıştırmadı.

JavaScript sözdizimi ve değişiklik kapsamı ayrıca incelendi. Bu kontroller fiziksel iPhone/Android cihaz veya canlı Supabase yazma işlemi testi değildir.
