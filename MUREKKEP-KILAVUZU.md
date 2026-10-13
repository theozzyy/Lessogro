# Lessogro v34 — Mürekkep Hokkası ve Tüy Kalem

## Kurulum ve dosyalar

ZIP içindeki **dersreels** klasörünün bütün içeriğini proje köküne birlikte yükleyin. `index.html` kökte olmalı; eski dosyalar paketteki güncel dosyalarla değiştirilmeli. Tarayıcı kayıtlarını silmeyin. HTTP/HTTPS üzerinden yayınlayın; açık sekmeleri ve PWA'yı kapatıp yeniden açın.

Yeni SQL veya Supabase Auth ayarı gerekmez. Mevcut skor köprüsü ve RPC korunur. Paket canlı siteyi kendiliğinden yayınlamaz.

| Dosya | Değişiklik |
| --- | --- |
| **ink-engine.js** — yeni | Saf mürekkep hesabı: 5 kademe, mutlak zamanla yenilenme, soru ve satın alma makbuzları. |
| **ink.css** — yeni | Hokka/tüy kalem, beş damla, sayaç, ücretsiz alıştırma ve duraklama görünümü. |
| **inkwell-pair.png** — yeni | Kullanıcının sağladığı özgün şeffaf dolu/boş hokka çiftinin değiştirilmemiş kopyası. |
| **cloze.js** | Mevcut test ve cüzdana mürekkep bağları; duraklama, aynı turdan devam ve ayrı ücretsiz pratik. |
| **index.html** | Yeni motor ve stilin mevcut yükleme sırasına eklenmesi. |
| **sw.js** | **lessogro-v34** önbelleği; yeni dosyalar ve hokka görseli çevrimdışı uygulama kabuğunda. |

Tam metin dosyaları ayrıca **KOPYALA-YAPISTIR.md** içindedir. PNG kod bloğuna yapıştırılamaz; ZIP'teki `inkwell-pair.png` dosyasını da yüklemek gerekir.

Mevcut `app.js`, ders yolu modeli, içerik havuzu, orijinal baykuş, medya motoru, ses motoru, Auth ve lig kodları değiştirilmez. Projenin mevcut klasik script/IIFE yapısı kullanılır; yeni paket yöneticisi veya CSS kütüphanesi eklenmez.

## Gösterge ve tüketim

Test başlığında soru ilerlemesi **1/5–5/5**, yanında ayrı bir **Mürekkep: N/5** sayacı ve beş damla vardır. Sayı ve metin, durumun yalnız renk üzerinden anlaşılmasını önler. Ders yolunda da ortak mürekkep, yenilenme zamanı ve isteğe bağlı işlemler görünür.

- Yeni kullanıcı/geçiş kaydı: **5 kademe**.
- Yeni test, testten çıkma, sayfayı yenileme veya doğru cevap mürekkebi sıfırlamaz/tüketmez.
- Bir sorunun ilk yanlış cevabı **tam bir kademe** tüketir.
- Aynı soru için tekrar denemesi, hızlı tıklama, yeniden çizim veya taslak geri yükleme ikinci kez tüketim yapmaz. Kimlik **tur clientId + fact.key** çiftidir.
- İpucu mevcut **10 Sikke** bedeli ve davranışıyla sürer; mürekkep harcamaz.
- Dolu hokka görseli 1–5 kademede, boş hokka 0 kademede kullanılır. Gerçek miktar damla ve sayıdan okunur.
- Yanlışta mevcut doğru/yanlış açıklaması gösterilir. Tüketim, 0,7 saniyelik hokka/damla animasyonuyla anlatılır; kalp, parşömen yakma veya yırtma kullanılmaz.

## Mürekkep sıfır olduğunda

Puanlı test duraklatılır. Sorular, cevaplar, ilk/tekrar doğru sayaçları ve tur kimliği korunur. Son cevabın doğru cevabı ve varsa açıklaması duraklama ekranında da gösterilir. Beklerken **Ücretsiz Alıştırma**, ders yoluna dönüş ve Lig seçenekleri kullanılabilir. Satın alma zorunlu değildir.

Beşinci sorunun yanlışı son mürekkebi tüketirse de doğru/yanlış kaydı korunur; mürekkep sıfırken bitiş puanı/ödülü dağıtılmaz. Bir kademe geldiğinde aynı puanlı tura devam edilip mevcut bitiş akışı tamamlanabilir.

Mürekkep yenilendiğinde veya isteğe bağlı bir kademe alındığında **Aynı Teste Devam Et** etkinleşir. Pratik oturumu kendiliğinden puanlı teste dönüşmez; devam seçimi açıkça yapılır.

Duraklayan turdaki kazanılmış doğru cevaplar ve hesaplanacak puan silinmez. Mevcut sistemin lig puanını ve test Sikke ödülünü test bitişinde verme kuralı korunur; yarım tur için erken bir lig veya ödül kaydı eklenmez.

## Ücretsiz pratik / alıştırma

Pratik, seçilen/erişilebilir dersin mevcut havuzundan tam beş farklı soru ve iki soru tipini kullanır. Baykuş, görseller, cevap kontrolü, doğru/yanlış geri bildirimi ve mevcut açıklamalar korunur.

Üstte **ÜCRETSİZ ALIŞTIRMA · Puan ve ödül yok** etiketi bulunur. Bu mod:

- Mürekkep tüketmez.
- Lig puanı veya puanlı tur puanı yazmaz.
- Test Sikke ödülü veya tekrar kazanılabilir bir test ödülü üretmez.
- Puanlı ders tamamlama kaydını değiştirmez ve sıradaki dersi açmaz.
- Puanlı taslağı silmez veya aynı tur kimliğine yeni cevaplar eklemez.
- Kendi taslağını ve ayrı pratik tamamlanma bilgisini tutar; puanlı ilerleme olarak göstermez. Bu kayıtlar Lessogro_PracticeDraft_v1::[owner] ve Lessogro_PracticeHistory_v1::[owner] anahtarlarını kullanır; puanlı taslak Lessogro_LessonDraft_v1::[owner] altında korunur.

Pratik sırasında ücretli ipucu ve reklam ödülü düğmeleri gösterilmez. İpucu puanlı testte mevcut kuralıyla sürer. +5 ödüllü reklam hazırlığı v52'de kapalıdır ve yalnız açıklama gösterir; reklam/ödül üretmez. Uygulamanın genel günlük giriş ödülü mevcut bağımsız kuralıyla sürer; pratik bitirme bir giriş ödülü oluşturmaz.

## Otuz dakikalık yenilenme

Her eksik kademe için **30 dakika** gerekir. Kalıcı kayıttaki `nextAt`, bir sonraki yenilenmenin mutlak milisaniye zamanıdır; kapalı uygulamada interval çalışmasına ihtiyaç yoktur.

- Tam doluyken `nextAt = 0`; yenilenme süresi birikmez.
- İlk kayıp `nextAt = şimdi + 30 dakika` başlatır.
- Sonraki yanlışlar devam eden sayacı baştan başlatmaz.
- Yeniden açılışta geçen tam 30 dakikalık dilimler hesaplanır; seviye en fazla 5 olur.
- Tam dolunca sayaç durur. Dolu geçirilen geçmiş süre bir sonraki kayba taşınmaz.
- Arayüz **Sonraki +1: dk:sn** gösterir; kapalıyken geçen süre kaybolmaz.
- Saat geri alınması mevcut zaman kaydından geriye yeni ücretsiz yenilenme başlatmaz.

Örnek: 5'ten 4'e düşüşte 30 dakikalık sayaç başlar. On dakika sonra ikinci yanlış 3'e düşürür; sonraki kademe hâlâ ilk kayıptan 30 dakika sonra gelir. Uygulama o sırada kapalı olsa da aynı hesap uygulanır.

## İsteğe bağlı +1 Mürekkep — 30 Sikke

Seviye 5/5'in altındayken **+1 Mürekkep · 30 Sikke** seçeneği vardır. Kullanıcıya onayda maliyet ve miktar açıkça gösterilir; **Vazgeç**, arka plan tıklaması veya Escape ücret kesmez.

Satın alma onayında seviye ve bakiye kilit içinde yeniden okunur:

- En az 30 Sikke gerekir; yetersiz bakiye değişmez.
- Her işlem **yalnızca bir kademe** ekler ve **30 Sikke** düşer.
- 5/5 aşılmaz. Başka sekmede bu arada dolmuşsa ücret alınmaz.
- Devam eden `nextAt` korunur; yalnız seviye 5'e ulaşırsa sayaç durur.
- Açılan onayın tek işlem kimliği vardır. Aynı onaya hızlı çift tıklama veya tekrar gelen işlem ikinci ücret kesmez.
- Test başlangıcı için ücret alınmaz. Ücretsiz bekleme ve pratik her zaman görünür alternatiflerdir.

## Depolama ve güvenli işlem mimarisi

Mürekkep ayrı, yarışabilecek bir localStorage yazımıyla tutulmaz. Mevcut kullanıcı kapsamlı günlük cüzdan kaydının içinde yer alır:

```text
Lessogro_Streak_v1::[economyOwner]
  walletBalance
  rewardDay
  dailyTestCoinsEarned
  lastLoginDate
  rewardedTestRounds
  ink:
    version
    level
    nextAt
    lastObservedAt
    consumed
    purchases
```

Bütün mürekkep işlemleri mevcut `changeWallet(owner, operation)` kuyruğunu ve **aynı cüzdan Web Lock'unu** kullanır. Satın alma planı `delta:-30` ve `record:{ink}` içerir. Bakiye, eklenen kademe ve işlem makbuzu tek JSON yazımında birlikte saklanır; eski sayısal Sikke anahtarı mevcut uyumluluk aynasıdır.

Yanlış soru için önce taslakta bekleyen tüketim yazılır. Uygulama işlem arasında kapanırsa aynı soru kimliğiyle işlem yeniden uzlaştırılır: kalıcı tüketim makbuzu varsa tekrar düşülmez; henüz yazılmadıysa tüketim tamamlanır. Bu sırada soru veya test sonucu ikinci kez ödüllendirilmez.

İlk kurulumda eksik `ink` alanı 5 ile başlar. Bozuk mevcut mürekkep kaydı ücretsiz tam dolum oluşturmaz; konservatif boş durum ve yenilenme zamanı kullanılır. Sikke bakiyesi ve mevcut günlük ödül verileri korunur.

Web Locks veya kalıcı depolama kullanılamadığında güvenli satın alma yapılmaz; Sikke düşülmez. Kaydı tamamlanamayan yanlışta puanlı tur korunarak duraklatılır ve ücretsiz pratik kullanılabilir. Mevcut StudyStorage oturum belleği, uygulamanın diğer ekranlarını kilitlemez. Kalıcı depolama kapalıysa tarayıcı kapandıktan sonra taslağın kalıcı olması garanti edilemez.

## Korunan sistemler

Puan formülü aynı kalır:

```js
Math.min(100, Math.round(100 / total * (first + retry * 0.48)))
```

Toplam beş soru, ilk doğru tam ağırlık, tekrar doğru %48 ağırlık ve tur sonunda yuvarlama korunur. Başlangıç 50 Sikke, ipucu 10, günlük giriş +3, test ödülü 2/1/0 ve günlük test ödülü tavanı 10 değişmez. Ödüllü reklamın +5 hazırlığı v52'de kapalıdır; eski simülasyon kaldırıldı, reklam isteği ve ödül verilmez. AdSense In-feed ödülsüzdür.

Ders yolu hâlâ mevcut 865 karttan 18 ders alanı ve 151 düğüm içerir. İngilizce 12 ünite/24 ders olarak kalır. Puanlı tamamlamada mevcut ders kilitleri açılır; pratik bu kayıtlara eklenmez.

Orijinal baykuş ve marka korunur. Hokka çiftinin kaynak PNG'si 1774×887 ve şeffaftır. CSS `background-size:200% 100%` ile iki 887×887 yarıyı ayrı durumlarda gösterir; tüy kalem veya hokka ayrıntıları kırpılıp değiştirilmez.

Animasyonların süreleri, görünümü ve akıcılığı performans veya ses ayarlarıyla azaltılmaz. Küçük ekran kuralları yalnız yerleşimi düzenler. Ders yolu kontrolleri kısa ekranlarda birlikte kaydırılır; Test ve duraklama ekranlarının kendi kaydırma alanları korunur. Performans modu yalnız ses efektlerini yönetir; arka plan müziği mevcut yalnız ana akış kuralıyla sürer.

## Kontrol kapsamı

Bu sürümde kaynak kodun veri akışı, kalıcı kayıt, tur/soru makbuzları, pratik ile puanlı kayıt ayrımı, mobil stil bağlantıları ve dosya yükleme sırası incelendi. 29 JavaScript dosyasının Node --check sözdizimi kontrolü geçti. v33 ile kaynak karşılaştırmasında cloze.js, index.html ve sw.js dışında mevcut uygulama dosyaları aynı kaldı. FocusAudio motorunun kaynak metni ve sağlanan hokka/baykuş görsellerinin SHA256 değerleri değişmedi.

Tarayıcı/telefon veya canlı Supabase üzerinde çalışma zamanı denemesi yapılmadı. Önceki sürümlerin tarayıcı ölçümleri bu sürümün doğrulaması sayılmaz.
