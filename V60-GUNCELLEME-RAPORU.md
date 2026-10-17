# Lessogro V60 — benzersiz ders görselleri

17 Ekim 2026. Temel: V59 tam kaynak ve GitHub main `06379d2ef28ae6b8d94e9f83de153ff824c49b78`. Önceki metin/akış/video çalışmaları korunur. Bu sürüm kullanıcının son benzersizlik, dosya lisansı ve eksik raporlama kurallarını uygular; V59’un paylaşılan görsel eşlemelerini geçersiz kılar.

## Gerçek kapsam ve eksikler

**1.273 görünür ders kartının 112’sinde onaylı, başka derse atanmayan görsel var. 1.161 kartın ayrı görseli henüz tamamlanmadı.** Eksik kartlar metin ve etkileşimleriyle kalır; başka dersin fotoğrafı, eski SVG şablonu veya video karesi gösterilmez. Bu kartların hepsinde kapsamlı internet araması yapıldığı iddia edilmez. Tüm derslerin görselini bitirdiğimiz veya bütün eski dosyaların telif sorununu çözdüğümüz söylenemez.

Hazır 112 eşleme: 61 dış kaynak dosya (35 mevcut doğrulanmış + 26 yeni), 42 yeni özgün konu çizimi, görsel olarak ayrı 5 mevcut özgün çizim, yalnız kendi dersine ait 4 video kapağı. 15 varlıkta atıf lisans koşuludur; kamu malı/CC0 ve özgün çizimlerde de köken bilgisi gösterilir. Bir dersin kendi video/kapak dosyaları aynı dersin varlıklarıdır; başka ders için kare çıkarılmadı.

Kapsam Keşfet ve aynı editoryal dersin tekil kart görünümüdür. Bankadaki 532 `feedHidden` soru varyantı ayrı ders kartı sayılmaz. Soru ekranlarının eski kaynakları ve marka/karakter dosyaları için yeni bir ticari kullanım güvencesi verilmez; belirsizler önceki `media-audit-v59.json` kaydında tutulur.

## Kullanıcıya sunulan liste

- `Lessogro-v60-ders-gorsel-listesi.html`: tek dosyalı, küçük görsel önizlemeleri içinde bulunan, ders/durum/başlık/anahtar filtreli 1.273 satırlık liste. Çevrimdışı açılabilir. Her hazır dersin dosyası, yazar/eser, kaynak ve lisans bağlantısı, atıf zorunluluğu, değişiklik, erişim tarihi ve tekrar sonucu var. Eksikler ayrı durumdadır.
- `Lessogro-v60-ders-gorsel-eslestirmesi.json`: tam makinece okunur eşleme ve 112 varlığın ayrıntılı kaynak kayıtları. Uygulamadaki karşılığı `media-unique-v60.json`.
- Uygulamada Ayarlar → Görsel kaynakları ve lisanslar güncel `gorsel-lisanslari-v60.html` sayfasını açar. Kartın ⓘ paneli kaynak, hak sahibi, lisans, uyarlama/ShareAlike koşulları ve envanter bağlantısını gösterir. Panelin ders metninin arkasında kalması ayrıca düzeltildi.

## Eski assets denetimi ve tekrarlar

Önce V59’un 1.273 kart eşlemesi denetlendi: 1.087 farklı dosya adı, 1.086 farklı dosya içeriği vardı. Bayt olarak aynı görüntüyü paylaşan 24 grup 211 kartı etkiliyordu. Yazı/renk dışlandığında 91 ortak yapı grubu ve bu gruplarda 1.238 kart vardı. Bazı eski şemalar konu yerine genel simge kullanıyordu; bunlar yeni derslere kopyalanmadı.

Tüm `assets/` altında 1.765 SVG/JPEG/PNG/WebP dosyası çözüldü: hata yok. Her dosyanın SHA-256’sı, SVG yapı özeti ve tam/merkez alan DCT pHash’i `media-audit-v60.json` içinde bulunur. Fiziksel arşivde bir bayt-aynı çift (`card-10062.svg` / `card-10086.svg`) ve 210 ortak yapı grubu hâlâ vardır; tarihsel dosyalar silinmedi. Bu arşivi benzersiz veya tümü lisanslı ilan etmiyoruz. Etkin onaylı kayıtta dosya, bayt özeti, SVG gövdesi ve özgün kaynak kimliği tekrar etmez.

Algısal kontrol: 320×224 normalize görünümden 32×32 gri örnek, 63 bit DCT pHash; hem tam görüntü hem orta çizim alanı kullanılır. Etkin 112 dosyanın tüm 6.216 çifti karşılaştırıldı; iki alandan birinde Hamming uzaklığı ≤12 ise inceleme gerekir. Tek aday Uranüs–Ceres (tam 22, merkez 12) oldu. Görsel inceleme ve kaynak kaydı bunların farklı Voyager 2/Dawn gözlemleri olduğunu doğruladı: düzgün mavi Uranüs yüzeyi ile kraterli Ceres yüzeyi. Ortak dairesel siluet yanlış pozitif üretir. Onay gerekçesi kayıtlıdır. pHash tek başına tüm olası kırpma/varyasyonları dışlayan özgünlük kanıtı değildir.

Seçim sırasında 14 yakınlık adayı içeren ara grup incelendi; ortak düzeni olan 7 eski çizim yerine konuya özel yeni gövdeler oluşturuldu. 42 yeni SVG’nin tamamı ile 26 yeni görüntü görsel olarak incelendi. Aynı geometrinin yazısını/rengini değiştirmek ayrı görsel sayılmadı.

## Yeni kaynaklar ve hak kayıtları

26 yeni dış kaynak: Ay, Mars, Jüpiter, Satürn, Uranüs, Güneş tacı, Ceres, Europa, Yengeç/Orion bulutsuları; Mona Lisa, Yıldızlı Gece, Çığlık, İzlenim Gün Doğumu, Atina Okulu, Büyük Dalga, Nilüferler; Darwin ve Mendel portreleri; beyin PET görüntüsü, lisanslı böbrek anatomisi çizimi, bezelye çiçeği; Nil yörünge gözlemi, Pisa Kulesi, Çin Seddi, Atacama.

Her biri için Commons dosyasının kendi lisans metaverisi, kaynak URL, eser adı, yazar, ticari uygulamada gösterme/dağıtım koşulları ve yerel SHA-256 saklandı. 20 dosyanın indirilen özgün içeriği kaynak SHA-1 ile eşleşti; 6 dosya Commons önizleme sürümüdür ve özgün dosyanın SHA-1 doğrulaması yapıldı diye sunulmaz. Bunlarda indirilen sürümün SHA-1’i ve nihai yerel SHA-256 ayrı saklanır. Kayıtlar `media-license-inventory-v60-new.json` ve `media-evidence-v60/` içinde.

CC BY/CC BY-SA koşulları uygulamadaki atıfla birlikte dağıtılır. ShareAlike uyarlamaları kendi aynı lisansındadır; görsel üzerine ek kısıtlama/DRM konmaz. Mars görselinde ESA/MPS OSIRIS kredisi ve [CC BY-SA 3.0 IGO](https://creativecommons.org/licenses/by-sa/3.0/igo/) korunur. Kamu malı işareti bir lisans hibesi değildir; dosya bazındaki gerekçe kaydedilir. NASA/ESA/kişi onayı ima edilmez. Tanınabilir yaşayan kişi, marka reklamı veya özel mülk tanıtımı odağı eklenmedi; eski sanat eserlerinin dosya hak kayıtları incelendi.

Nil Deltası’nın eski dosyasında Artist alanı boştu; [dosya açıklaması](https://commons.wikimedia.org/wiki/File:NileDelta-EO.JPG) yeniden okunarak NASA/MISR kurumsal kökeni ve 30 Ocak 2001 gözlemi doğrulandı. Bireysel fotoğrafçı adı uydurulmadı. Daha yeni Nil fotoğrafı 5 Şubat 2003 MODIS gözlemidir; eski deltadan kırpılmış varyasyon değildir.

Denetlenen 30 yeni adaydan 4’ünün belirtilen dosya adı kaynakta bulunamadı (ISS, eritrosit, kalp, Van); bu dosyalar eklenmedi. Sebep lisans onaylıymış gibi değiştirilmeden envanterde tutulur. Doğrulanmış mevcut ispinoz/parlamento dosyaları da uygun tekil ders ataması yapılmadığı için etkin değildir.

42 yeni çizim yapay zekâ desteğiyle kodla oluşturulmuş özgün SVG’dir; fotoğraf/gerçek deney olarak sunulmaz. Ortak yazı ve renk sistemi kullanılabilir, çizim gövdesi her konu için farklıdır: örneğin mutlak değer sayı doğrusu, modüler saat, yüzde yüzlük ızgara, diskriminant üç ayrı parabol, Pascal pistonu, Bernoulli dar boru, kapı torku, paralel direnç kolları, iyonik örgü ve elmas/grafit yapısı. Kaynak kodu `tools/build-unique-diagrams-v60.cjs`; üretim ve kullanım beyanı `ORIGINAL-DIAGRAMS-V60.html`. Yapay zekâ çıktısına evrensel telif tescili veya üçüncü taraf CC0 beyanı isnat edilmez.

## Uygulama davranışı ve veri

`unique-media-v60.js`, önceki medya kayıt zincirinin yerini alır. Onaysız/yenilenmiş ders metni, yanlış kimlik/ders veya yeni içerik eşleşmez. Yinelenen dosya/SHA/kaynak/sahip atamalarını reddeder. V60 kaydı yüklenemezse Keşfet eski kayda dönmez. Video montajı da kendi kayıtlı ders/MP4/kapak eşleşmesini ister. Eksik kartta boş görsel alanı ve kısa durum metni bulunur; bu durum açık özette metne karışmaz.

1.805 bilgi/soru nesnesi, 18 ders ve 1.273 görünür kart korunur. On bank/içerik dosyası V59 ile bayt olarak aynıdır. `app.js`, cevap politikası ve okuma davranışının JS’i değişmedi; hesap, puan, lig, reklam/ödül veya veritabanı işlemi yapılmadı. Hiçbir eski dosya silinmedi.

V59’un gerçek 49,624 saniyelik Türkçe yapay sesli kaldırma kuvveti videosu ve diğer üç özgün video korunur; ses başka derse taşınmadı. MP4, WAV, altyazı, anlatım ve lisans kayıtları tam pakettedir. Bu sürümde yeniden ses/video üretildiği iddia edilmez.

## Çalıştırılan testler

- 1.273 kartın tamamı için kayıt/eksik durumu ve 112 etkin dosyada tek sahip/dosya/SHA/kaynak, dosya varlığı ve SVG gövde kontrolü geçti. 112 dosyanın tarayıcıda gerçek çözümü geçti.
- Dosya adını değiştirme, aynı özgün kaynağı başka dosya sayma ve aynı içerik sahibine ikinci görsel atama saldırıları çalışma zamanında reddedildi. Yazı/renk varyasyonu yapısal kontrolde aynı sayıldı; %12 parlaklık değişimi (uzaklık 0) ve %2 kenar kırpması (4) pHash adayına takıldı.
- 320×568, 390×844, 508×905, 844×390 Chrome mobil bileşen denetimi. Her boyutta en uzun 25 ders: toplam 100 açma/yerleşim kontrolü. Üç dikey görünümde art arda dört dokunmatik kaydırma, tam dersten dönüş ve tek panel davranışı geçti.
- Beğeni, kaydetme, yorum penceresi ve paylaşma gerçek uygulama işleyicileriyle, yerel hesap/depolama/paylaşım taklitleri kullanılarak geçti. Canlı hesaba yorum veya veri yazılmadı.
- Eksik kartta fotoğraf/şema/video/yanlış lisans düğmesi oluşmadı. V60 kaydı yokken V59 kaydına dönüş engeli ayrıca geçti. 42 yeni SVG’de yazı sınırları çizim alanı içinde kaldı.
- ⓘ atıf panelinin metnin üstünde çizilmesi, lisans/kaynak/envanter bağlantıları ve kaynak açıklaması geçti. Liste dosyasının hazır/eksik filtresi, arama, sayfalama ve kendi içine gömülü resimleri geçti.
- Kaldırma MP4’ü 320 ve 390 genişlikte gerçek oynatıldı; native duraklat, sessiz ve Türkçe altyazı, arama açılınca/uzaklaşınca durma geçti. Native kontrollerin üstü kapalı değil.
- JS sözdizimi ve Service Worker kabuğundaki 113 dosyanın varlığı geçti. Test sonuçları `verification-v60/` içinde. Fiziksel telefon, canlı hesap, reklam ağı veya üretim sunucusunda uçtan uca test yapılmadı.

## Kurulum ve GitHub

`Lessogro-v60-kaynak-kod.zip` tam kaynak; `Lessogro-v60-guncelleme.zip` yalnız V59 üzerine yeni/değişen dosyalardır. V58’den geliyorsan tam kaynağı kullan. ZIP’teki `dersreels/` içeriğini uygulama köküne aktar; ikinci iç içe klasör oluşturma. Görselleri, atıf/envanter/kanıt sayfalarını birlikte taşı. Yeni SQL yok; eski SQL’i yeniden çalıştırma. Uygulama HTTPS/localhost üzerinden sunulur. Service Worker kabuk sürümü V60; ağır görseller topluca önbelleğe alınmaz.

GitHub için `codex/v60-benzersiz-gorseller` dalı hazırlanır; mevcut main dosyaları ile eşleşme denetlenir. Dalın otomatik Vercel dağıtımı kapalı, önceki dal ayarları korunur. PR bağlantısı teslim mesajında/aktarım kaydında belirtilir. Main birleştirme veya canlı yayın bu teslimin parçası değildir.

Değişen tüm dosya/özetler: `V60-DEGISEN-DOSYALAR.json`. Denetim araçları ve çalıştırma yönergeleri `tools/V60-ARACLAR.md` içindedir. Tarihsel V56–V59 kılavuzları güncel kapsama beyanı değildir.
