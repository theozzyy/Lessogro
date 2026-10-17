# Lessogro V59 — güncelleme ve doğrulama raporu

17 Ekim 2026. Temel: kullanıcının verdiği V58 tam kaynak ZIP’i. V58 güncelleme ZIP’indeki dosyaların tam kaynakla aynı olduğu ayrıca doğrulandı. Ek talimatların Keşfet metni, lisanslı görseller, Lessogro ders videosu ve mobil kontroller bölümleri uygulandı.

## Kurulum

- **Lessogro-v59-kaynak-kod.zip**: tüm uygulama kaynakları ve varlıkları.
- **Lessogro-v59-guncelleme.zip**: yalnız V58 üzerine değişen/yeni dosyalar. ZIP’teki `dersreels/` klasörünün içeriğini mevcut uygulama köküne aktar; ikinci bir iç içe klasör oluşturma. Daha eski bir sürüm için tam kaynak paketini kullan.
- Görsel, video, altyazı, kaynak ve lisans dosyalarını birlikte aktar. Uygulama HTTPS veya localhost üzerinden sunulur; index.html’e dosya olarak çift tıklamak modül/video altyazısı kontrollerinin karşılığı değildir.
- Yeni SQL veya veritabanı işlemi yok. Eski SQL dosyalarını bu güncelleme için yeniden çalıştırma. Kullanıcı verilerini/yerel depolamayı silme.
- Service Worker kabuk sürümü V59 oldu. Ağ bağlantısıyla açıp güncel dosyaları yükle. Ağır medya topluca önbelleğe alınmaz. V58/V59 lisans sayfalarının çevrimdışı yönlendirme anahtarları düzeltildi.
- Bu işte canlı yayın, GitHub aktarımı veya Android/iOS paket derlemesi yapılmadı.

## Akış düzeltmesi

V58, “Daha fazla göster” tıklamasında kartı otomatik yüksekliğe çıkarıp üstüne ek boşluk koyuyordu. V59’da kapalı ve açık kart aynı akış panelinin boyunda kalır. Scroll snap açık kalır; akışa ikinci sayfa veya kart eklenmez. Kart içinde ayrı metin kaydırıcısı yoktur.

Açık metin 15–16 px ve düzenlenmiş satır aralığıyla gösterilir. En fazla üç cümlelik kısa okuma alanı, ekran yüksekliğine göre ölçülür; sığmayan bölüm için “Tam dersi oku” düğmesi bulunur. Çok küçük alanda önizleme kelime sınırında üç noktayla biter. Özgün ders metni ve kaynakları değiştirilmez: tam metin aynı derse bağlı erişilebilir ayrıntı penceresinde bulunur. Dönüşte akış konumu ve odağı korunur. Düğmeler normal belge düzeninde, metnin altında durur. Bir seferde tek kartın özeti açık kalır.

Tema, üst başlık, alt gezinme ve sağdaki beğeni/yorum/kaydet/paylaş işleyicileri korunur. Dar yatay görünümde sosyal düğmelerin metin etiketleri gizlenir; erişilebilir düğme adları korunur. Bu düzen kontrollerin üst başlıkla çakışmasını önler.

## Mevcut derslere görseller

Yeni ders/soru ekleyerek sayıyı artırmak yerine, mevcut dokuz kartın görselleri konuya özel gerçek görüntülerle değiştirildi. Fotoğraf gereken alanlarda yapay zekâ fotoğrafı üretilmedi. Yeni altı dosyanın her biri için Commons dosya sayfası/metaverisi, hak sahibi, kamu malı gerekçesi, kaynak URL, erişim tarihi, değişiklik, bağlandığı dersler ve atıf kaydı saklandı. İndirilen özgün dosyalar kaynak SHA-1 değerleriyle eşleşti; yerel çıktılar SHA-256 ile doğrulandı.

| Dosya | Mevcut ders kimlikleri | Konu |
|---|---|---|
| `assets/licensed-v59/olympus.jpg` | `legacy-10055` | Olympus Mons — Viking görüntü mozaiği |
| `assets/licensed-v59/io.jpg` | `science-astronomi-io-volkanlari` | Io — Galileo yüzey mozaiği |
| `assets/licensed-v59/eclipse.jpg` | `science-astronomi-ay-tutulmasi` | 3 Mart 2007 tam Ay tutulması — fotoğraf dizisi |
| `assets/licensed-v59/nile.jpg` | `social-delta`, `legacy-10050` | Nil Deltası — Terra/MISR gözlemi |
| `assets/licensed-v59/amazon.jpg` | `legacy-10034`, `social-menderes` | Amazon havzası — uzaydan nehir ve orman |
| `assets/licensed-v59/bee.jpg` | `legacy-10067`, `science-biyoloji-mutualizm` | Çiçekte polen toplayan arı |

Dosyaların tümü kaynak dosya sayfasında kamu malı olarak işaretlidir. NASA görüntüleri gerçek kamera/gözlem mozaiğidir; yapay zekâ üretimi veya ölçüm grafiği olarak sunulmaz. NASA/US Navy işaretleri ve kurum onayı izlenimi kullanılmaz. Arı fotoğrafı Jon Sullivan’ın kendi kamu malı beyanına dayanır. Görüntülerde tanınabilir kişi, logo veya özel mülk odağı bulunmadığı ayrıca incelendi. Bunlar her ülkedeki bütün olası haklar için genel bir garanti değildir.

Her dosyanın doğrudan kaynak ve hak durumu bağlantıları:

- **Olympus Mons — Viking görüntü mozaiği** — NASA/JPL/USGS; [PIA00300 Olympus Mons.jpg](https://commons.wikimedia.org/wiki/File:PIA00300_Olympus_Mons.jpg); [Public domain](https://creativecommons.org/publicdomain/mark/1.0/).
- **Io — Galileo yüzey mozaiği** — NASA / JPL / University of Arizona; [Io highest resolution true color.jpg](https://commons.wikimedia.org/wiki/File:Io_highest_resolution_true_color.jpg); [Public domain](https://creativecommons.org/publicdomain/mark/1.0/).
- **3 Mart 2007 tam Ay tutulması — fotoğraf dizisi** — U.S. Navy photos by Mass Communication Specialist Seaman Joshua Valcarcel; [Lunar eclipse March 2007.jpg](https://commons.wikimedia.org/wiki/File:Lunar_eclipse_March_2007.jpg); [Public domain](https://creativecommons.org/publicdomain/mark/1.0/).
- **Nil Deltası — Terra/MISR gözlemi** — ; [NileDelta-EO.JPG](https://commons.wikimedia.org/wiki/File:NileDelta-EO.JPG); [Public domain](https://creativecommons.org/publicdomain/mark/1.0/).
- **Amazon havzası — uzaydan nehir ve orman** — NASA; [Amazon-river-NASA.jpg](https://commons.wikimedia.org/wiki/File:Amazon-river-NASA.jpg); [Public domain](https://creativecommons.org/publicdomain/mark/1.0/).
- **Çiçekte polen toplayan arı** — Jon Sullivan; [Bee Collecting Pollen 2004-08-14.jpg](https://commons.wikimedia.org/wiki/File:Bee_Collecting_Pollen_2004-08-14.jpg); [Public domain](https://creativecommons.org/publicdomain/mark/1.0/).

Kullanıcıya görünen kaynak sayfası: `gorsel-lisanslari-v59.html`. Akışın bilgi alanındaki atıf/kaynak bağlantıları korunur. Ayrıntılı kayıt: `media-license-inventory-v59.json`, `media-evidence-v59/`.

Keşfet’teki 1.273 görünür editoryal kartın tamamı bir yerel görsele bağlıdır: 223 kart dış kaynak fotoğraf/bilimsel görsel, 1.050 kart mevcut özgün SVG şema kullanır. Her karta ayrı fotoğraf eklendiği iddia edilmez. Matematik ve kavram anlatımı için şemalar korunur. Kart bazında dosya, yazar, kaynak ve lisans listesi `media-v59-coverage.json` içindedir.

## Eski görsellerin denetimi

Önceden etkin olan 31 dış kaynak görselin dosya lisans metaverisi yeniden çevrimiçi sorgulandı; 37 yerel dış kaynak dosyanın SHA-256 değerleri doğrulandı. DNA çiziminde API’nin kısa lisans alanı CC BY-SA 3.0 döndürürken dosya sayfası ve hak sahibinin Permission alanı ayrıca CC0 seçeneği içeriyordu. Bu açık CC0 beyanı sayfadan kontrol edildi; metaveri farkı silinmeden inceleme notuyla kaydedildi. Kayıt: `media-evidence-v59/existing-recheck.json`.

Önceki envanterdeki **573 doğrulanmamış eski kayıt** (395 yerel kayıt, 178 uzak kaynak/arama kaydı) güvenli kabul edilmedi; dosya bazında `media-audit-v59.json` içine aktarıldı. Bunların Keşfet’te etkinleştirilmemesi korunur. Ayrıca 15 marka/karakter/simge/çerçeve dosyası için dosya bazında hak sahipliği kanıtı bulunamadığı ayrı raporlandı. Tam kaynak paketi eski dosyaları korur; bunların ticari telif durumunun çözüldüğü iddia edilmez. Keşfet dışındaki eski test/profil varlıkları için de genel bir telif uygunluğu iddiası yoktur.

## Gerçek üretilmiş video ve ses

Yeni ders videosu: **Kaldırma kuvveti: neden yüzeriz?** Mevcut `v56-fizik-t01-q4` dersinin yüzme dengesi, batan hacim ve yoğunluk oranı içeriğinden üretildi. Anlatım, [OpenStax Arşimet ilkesi ve kaldırma kuvveti](https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy) ile karşılaştırıldı. NotebookLM videosu, sesi, içeriği veya marka öğesi kullanılmadı.

Yerel Coqui Türkçe GlowTTS ve HifiGAN modelleri gerçekten çalıştırıldı. [Resmî model listesinde](https://github.com/coqui-ai/TTS/blob/dev/TTS/.models.json) Türkçe modeller MIT olarak belirtilir. Model ağırlıkları uygulamaya eklenmez. Türkçe ses yalnız bu Lessogro dersi ve ona bağlı video için üretildi; başka proje/içeriğe aktarılmadı. Şemalar ve animasyonlar kodla çizildi; gerçek deney kaydı gibi sunulmaz. Harici müzik veya üçüncü taraf video yoktur. Arial yalnız raster yazı çıktısıdır; font dosyası dağıtılmaz.

| Dosya | Gerçek çıktı |
|---|---|
| `assets/video-v59/kaldirma.mp4` | 49,624 saniye, 540×960, 24 fps, H.264 + AAC |
| `assets/video-v59/kaldirma.wav` | 22.050 Hz, mono, PCM 16 bit Türkçe ses |
| `assets/video-v59/kaldirma.tr.vtt` | Açılıp kapatılabilir Türkçe altyazı |
| `assets/video-v59/kaldirma-transcript.txt` | Türkçe anlatım ve bilgi kaynağı |
| `assets/video-v59/kaldirma-poster.jpg` | Video kapak karesi |
| `assets/video-v59/kaldirma.timing.json` | Sahne ve anlatım zamanları |
| `assets/video-v59/inventory.json` | Üretim, ses kullanım kapsamı ve dosya SHA-256 kayıtları |

Üç eski video korundu. Dört video arasından seçim, uygun ders havuzunda en az 12 normal seçimden sonra yapılır; her kart video değildir. Ses kendiliğinden açılmaz. Yerleşik oynat/durdur, sessiz düğmesi ve altyazı denetimleri bulunur. Video alanı duraklatıldığında ders metninin üstünde, oynarken genişleyen alanda yer alır; sosyal kontroller için sağ alan ayrıdır. Arama/ayrıntı açılınca, sayfa değişince veya karttan uzaklaşınca durur.

Ek düzeltme: gizli ders arama panelinin içindeki dialog’un `display` değeri, açık pencere sanılarak videoyu hemen durduruyordu. Yalnız gerçekten çizilen/açık pencereler oynatmayı durduracak şekilde düzeltildi. Kapalı arama paneli ve açık arama paneli ayrı ayrı denendi.

Üretim kaynağı `tools/render-video-v59.py` içindedir. Python paketleri ve resmî modeller kullanıcı ortamında ayrıca gerekir; bunlar web uygulamasını çalıştırmak için gerekli değildir. Medya indiricisi `tools/download-media-v59.cjs`, yerel arayüz denetimi `tools/tests/verify-v59.cjs` içindedir. Araç kullanımı `tools/V59-ARACLAR.md` içinde açıklanır.

## Veri korunması

V58’e göre 1.805 içerik nesnesinin tüm metin, kimlik, cevap, yanlış seçenek, açıklama ve kaynak alanları aynıdır. 18 dersin verileri korundu. Mevcut hiçbir dosya silinmedi. Puan, mürekkep, sikke, lig, kimlik doğrulama, depolama ve veritabanı dosyaları değiştirilmedi. Gerçek hesaba veya sunucuya test verisi yazılmadı.

## Çalıştırılan doğrulamalar

- Chrome’da 320×568, 390×844, 508×905 ve yatay 844×390 görünüm. En uzun 25 ders her boyutta ayrı açıldı: toplam 100 yerleşim kontrolü. Açık/kapalı kart yüksekliği, metnin panelde kalması, yatay taşma ve kart içi kaydırıcı olmaması geçti.
- Üç dikey görünümün her birinde açık karttan başlayarak art arda dört gerçek dokunmatik kaydırma olayı gönderildi. Sonraki kartlara geçiş ve tam dersten aynı konuma dönüş geçti.
- Gerçek uygulamadan alınan beğeni, kaydetme, yorum açma ve paylaşma işleyicileri yerel bellek/hesap/paylaşım taklitleriyle geçti. Gerçek yorum gönderimi veya canlı hesap senkronizasyonu yapılmadı.
- Dokuz yeni görsel eşlemesinin tamamı tarayıcıda çözüldü; 1.273 kartta dosya varlığı/eşleme kontrol edildi.
- Yeni MP4, 320×568 ve 390×844’te gerçekten yüklendi ve oynadı. Yerleşik duraklat düğmesine tıklandı; sessiz durumu ve Türkçe VTT aç/kapa denetlendi. Native kontrollerin üstünü metnin örtmediği, kapalı aramanın oynatmayı engellemediği, açık aramanın ve karttan uzaklaşmanın videoyu durdurduğu geçti.
- FFmpeg tüm yeni MP4’ü hata olmadan çözdü. WAV sinyali 49,624 saniye ve sessiz olmayan RMS değeriyle doğrulandı. Bağımsız bir insan dinleme testi yapıldığı iddia edilmez.
- Dört uygulama JS dosyasının sözdizimi, görsel/video dosya özetleri ve veri korunması geçti. Sonuç dosyaları ve ekran görüntüleri `verification-v59/` içindedir.

Bunlar gerçek yerel bileşen ve tarayıcı kontrolleridir. Fiziksel telefon, canlı oturum, reklam ağı veya yayın ortamında uçtan uca test yapıldığı iddia edilmez. Tarayıcı kontrolleri sırasında dış sunucuya uygulama isteği veya kullanıcı verisi gönderilmedi. Kaynak/lisans doğrulaması için ayrıca salt okunur Commons/OpenStax/model listesi erişimleri yapıldı.

## Değişen dosyalar

`V59-DEGISEN-DOSYALAR.json` tüm yeni/değişen dosyaları ve SHA-256 değerlerini içerir. Esas değişiklikler: `feed-reading.js/css`, `feed-videos.js/css`, `licensed-media-v59.js`, `index.html`, `sw.js`, yeni medya/kanıt/envanter dosyaları ve güncel rapor. Önceki kılavuzlar tarihsel kayıt olarak bırakılmıştır; bu güncelleme için V59 raporu esas alınır.
