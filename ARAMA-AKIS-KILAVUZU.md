# Lessogro v37 — Ana akışta ders araması

Bu sürüm v36 üzerine uygulanmıştır. Ana sayfanın müzik düğmesinin yanında arama bulunur. Arama penceresi gerçek ders etiketlerini gösterir; ana sayfanın üstünde yalnız seçili ders yer alır.

## Kurulum

Tam paketteki `dersreels` klasörünün içeriğini mevcut proje köküne aktarın. v36 kullanıyorsanız güncelleme paketindeki şu altı dosyayı aynı konuma yerleştirmek yeterlidir:

| Dosya | Durum | Görevi |
| --- | --- | --- |
| `course-search.js` | Yeni | Müzik yanına arama düğmesi; ders penceresi; yazdıkça arama; seçili baloncuk ve kaydırma yönü |
| `course-search.css` | Yeni | Arama, seçili ders ve mobil başlık düzeni |
| `app.js` | Güncel | Mevcut akış filtresini yeni arayüze bağlayan `StudyFeed`; boş durum; kaydırma pencere konumu |
| `preferences.js` | Güncel | Mevcut cihaz tercihlerine `feedCourse` alanı ekleme |
| `index.html` | Güncel | Tek seçili ders baloncuğu; yeni stil ve betik bağlantıları |
| `sw.js` | Güncel | v37 uygulama kabuğu önbelleği; yeni iki dosyanın çevrimdışı erişimi |

Kodları tek tek kopyalayacaksanız `KOPYALA-YAPISTIR.md` bu altı dosyanın tamamını içerir. Önceki kodlara parça parça eklemek yerine ilgili dosyaların içeriğini bütünüyle değiştirin. Yeni SQL, API anahtarı veya paket kurulumu gerekmez. Paket canlı siteyi otomatik yayımlamaz.

## Ekran davranışı

1. Büyüteç veya seçili ders baloncuğu aramayı açar.
2. “Hangi derse çalışmak istiyorsun?” başlığının altında ders adına göre arama ve bütün mevcut dersler görünür. Türkçe harflerle ve aksansız girişle arama desteklenir.
3. Bir ders seçilince pencere kapanır. Yeni dersin akışı en üstünden başlar. Aynı ders tekrar seçilirse akış yeniden oluşturulmaz.
4. “Tümü” bütün dersleri mevcut akış sıralamasıyla gösterir.
5. Seçili derste içerik yoksa boş durum ve “Ders Seçimini Değiştir” düğmesi görünür.
6. Baloncuk aşağı yönde en az 32 piksel hareketten sonra gizlenir; yukarı yönde en az 20 piksel hareketten sonra geri gelir. Gerçek akış başlangıcında görünürdür. Küçük hareketler görünümü sürekli değiştirmez.
7. Müzik, logo, seri sayacı ve alt gezinme mevcut davranışlarını sürdürür. Arama penceresi Escape, kapatma düğmesi veya dış alana dokunarak kapanır; klavye odağı pencere içinde tutulur.

## Veri ve mimari

- Dersler `StudyBank.facts` ve mevcut kullanıcı gönderilerindeki `course` etiketlerinden tekilleştirilir. Ders isimleri sabit listeye yazılmaz.
- Filtre hem bilgi kartları hem ana akıştaki hızlı test kartları için gerçek `course` etiketini karşılaştırır. Metinden ders tahmini yapılmaz.
- Sıralama mevcut `StudyBank.take('feed', ...)` yöntemiyle devam eder. Beğeni, yorum, kaydetme, paylaşma, içerik kimlikleri ve medya kodları aynı kalır.
- Seçim, `StudyStorage` üzerinden mevcut `Lessogro_Preferences_v1` kaydındaki `feedCourse` alanında saklanır. Tema ve ses ayarları bu alanı korur. Başka sekmeye geçmek ders seçimini sıfırlamaz.
- Yerel kayıt engellenirse mevcut StudyStorage oturum belleği kullanılır. Kalıcı kayıt tarayıcı izin verdiği sürece sürer.
- Diğer tarayıcı sekmelerindeki tercih değişimi mevcut `storage` olayıyla yansıtılır. Yalnız tema veya ses değişince akış yeniden yüklenmez.
- Uzun akışta eski kartlar bellekten çıkarılınca `removedFeedReels` mantıksal kaydırma konumunu korur. Bu konum değişikliği baloncuğun yanlışlıkla yukarı kaydırma algılamasını önler.
- Başlık yüksekliği mevcut `viewport.js` tarafından ölçülür. Baloncuk gizlenince açılan alan içerik için kullanılabilir olur; doğal reels kaydırması aynı kalır.
- Arama arayüzü mevcut tema değişkenlerini kullanır; uzun ders isimleri satıra sarılır. Etkileşim hedefleri en az 44 pikseldir.

## Entegrasyon sırası

`index.html` içinde stil son bileşen stilinden sonra yüklenir:

```html
<link rel="stylesheet" href="test-layout.css">
<link rel="stylesheet" href="course-search.css">
```

Yeni betik `cloze.js` mevcut müzik düğmesini oluşturduktan sonra yüklenir:

```html
<script src="app.js"></script>
<script src="league.js"></script>
<script src="cloze.js"></script>
<script src="course-search.js"></script>
```

Mevcut diğer betikler ve yükleme sırası korunur. Yeni arayüz ses, ders yolu, mürekkep, sikke, ipucu veya puan motorunu yeniden kurmaz. Animasyonlar ses/performans tercihinden bağımsızdır.

## Kontrol kapsamı

JavaScript sözdizimi, yerel dosya bağlantıları ve v36 ile dosya farkları kontrol edilmiştir. Tarayıcı/telefon üzerinde etkileşim veya görsel testi çalıştırılmamıştır. Yayın sonrası açık PWA/sekmesini kapatıp tekrar açın; kullanıcı verilerini silmeniz gerekmez.
