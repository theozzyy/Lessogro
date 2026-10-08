# Lessogro — Medya ve Arka Plan Motoru

Bu belge önceki medya motoru güncellemesini açıklar. Güncel paket ayrıca Supabase canlı ligini içerir: **SUPABASE-KURULUM.md**. Medya dosyaları ve eşlemeleri bu sonraki güncellemede korunmuştur.

## Bu sürümdeki medya

| İçerik | Sayı |
| --- | ---: |
| Sabit `bg` adresi tanımlanmış kart | 745 |
| Ayrı harici kaynak adresi | 101 |
| Birincil görseli kendi yerel çizimi olan kart | 644 |
| Kart başına yerel yedek | 745 |
| Tam boy / soru / yatay soru SVG dosyası | 2.235 |

101 adres, mevcut Wikimedia görselleri ve tek bir Unsplash piyano klavyesi görselinden oluşur. Bu sayı **101 bağlantının canlı olarak doğrulandığı** anlamına gelmez. Ayrı, doğrudan fotoğraf adresi bulunmayan kartlar için kartın metni, konusu, çizim türü ve kavramlarından ayrı yerel SVG dosyaları hazırlanmıştır. Bütün kartlara 745 farklı gerçek fotoğraf sağlandığı iddia edilmez.

Her kartın `bg` adresi farklıdır. CDN boyut/kalite parametreleri benzersizlik hesabına katılmaz. Önceki ortak dosya bir karta bırakılmış, diğer kartın kendi çizimi kullanılmıştır. Üretim aracı medya adresi çakışmasında durur; farklı kartların SVG içeriklerini SHA-256 ile karşılaştırarak birebir aynı çizim dosyasının yazılmasını da engeller. Çizimler aynı tasarım dilini ve kavrama uygun çizim ailelerini paylaşabilir; her kartın dosyası ayrıdır. Aynı kartın farklı ekranlarda veya öğrenme tekrarı sırasında aynı medyayı kullanması bilinçlidir.

Kaime kartında tarihî kağıt para temsili, Mariana kartında sabit batimetri haritası ve derinlik kesiti yedeği vardır. Kaime çizimi tarihî bir arşiv belgesinin fotoğrafı olarak sunulmaz. Paylaşılan kullanıcı görselleri korunur; aynı adres iki ayrı kullanıcı kartına atanırsa ikinci kart kendi konu çizimini kullanır.

## Hangi dosya ne yapar?

| Dosya | Görevi / değişiklik |
| --- | --- |
| `media-catalog.js` | 745 anahtarın açık `bg`, `fallback`, soru varyantları, `videoUrl`, tema ve kaynak kaydı. Kartların normalleştirilmiş verilerine `bg/videoUrl` alanlarını ekler. |
| `media-engine.js` | Katmanlar, görünürlük, yükleme zaman aşımı, hata yönetimi, video yaşam döngüsü ve temiz kaynak rozeti. |
| `media.css` | Fade-in, Ken Burns, kaynak rozeti ve test/profil medya yerleşimi. |
| `media-overrides.json` | Kartın birincil medyasını, kaynak/artist/lisans bilgisini veya videosunu sabitlemek için düzenlenen dosya. |
| `assets/media/` | 745 konuya ait üçer SVG varyantı. Klasörün tamamını yayınlayın. |
| `tools/build-media.cjs` | Veri dosyalarından SVG dosyalarını ve sabit kataloğu yeniden yazan Node aracı. Yayındaki tarayıcı tarafından çalıştırılmaz. |
| `MEDYA-SAYILARI.json` | Üretim aracının yazdığı kart/kaynak sayıları. |
| `photos.js` | Mevcut `StudyPhotos.mount/warm/reveal` çağrılarını yeni motora bağlayan küçük uyumluluk dosyası. |
| `visual-scenes.js` | Kaime/kağıt para ve Mariana/okyanus derinliği için iki yeni sahne. Diğer sahneler korunur. |
| `app.js` | Yeni oluşturulan kayıtlara medya alanlarını taşır; kaynak rozeti dokunuşunu kartın duraklatma/beğenme ve profil açma hareketlerinden ayırır. |
| `index.html` | Yeni katalog/motor/CSS dosyalarını doğru sırayla yükler. |
| `facts.js` | Yalnız medya dosyası yönlendirmesinin açıklama satırı güncellenmiştir; kart içeriği/kimlikleri korunur. |
| `sw.js` | Önbellek adı `lessogro-v17`; yeni motor/katalog/CSS kabuğa eklenir. Kurulum, etkinleşme ve fetch politikaları korunur. |
| `README.md`, `MEDYA-MOTORU.md` | Yayınlama ve medya düzenleme açıklamaları. |

Önceki dinamik seçim dosyaları `photo-catalog.js` ve `photos.css` bu paketten kaldırılmıştır. Yeni `index.html` onları yüklemez. `photos.js` adı mevcut quiz entegrasyonuyla uyum için korunur.

Medya güncellemesinde lig/quiz altyapısı korunmuştu. Sonraki Supabase güncellemesinde `league.js` ve `cloze.js` buluta bağlandı; güncel değişiklikler SUPABASE-KURULUM.md içindedir. Soru/puan formülü, ders filtreleri, `responsive.css` ve `viewport.js` korunur. Test turu mevcut 6 soruyla devam eder. Beğeni, kaydetme, kullanıcı gönderisi ve içerik geçmişi sıfırlanmaz. Eski kayıtlar yeni katalogla `contentKey` veya kalıcı `id` üzerinden eşleşir.

## Yükleme ve yedek sırası

1. Kart oluşturulduğu anda dersin CSS degrade teması uygulanır.
2. Kartın kendi SVG şeması inline `data:` görseli olarak hazırdır; harici ağ isteği gerektirmez.
3. Yakındaki kartın katalogda yazılı birincil adresi ayrı `<img>` katmanına yüklenir. İlk kart öncelikli, diğer kartlar `loading="lazy"` ve IntersectionObserver ile hazırlanır; sıradaki kart önden yüklenir.
4. Resim gerçekten yüklendiğinde 480 ms yumuşak geçişle görünür. SVG/tema arkada kalır.
5. 404, ağ/çözümleme hatası veya 8 saniye zaman aşımında başarısız katman gizlenir; aynı konuya ait yedek görünür kalır. Başka bir kartın rastgele fotoğrafı seçilmez. SVG de engellenirse tema kalır.
6. Bağlantı geri geldiğinde görünür kartların sabit adresleri yeniden denenir. Eski kart kaldırıldığında dinleyiciler ve zamanlayıcılar temizlenir.

Harici sunucuların hiç hata vermesi garanti edilemez. Motorun amacı bu hataların görsel alanını boş bırakmasını ve kullanıcıya hata metni göstermesini önlemektir. Siteye özel bir Content Security Policy varsa yerel fallback için `img-src 'self' data:` ve kullandığınız kaynak alan adları izinli olmalıdır.

Service Worker harici fotoğrafları/video dosyalarını veya 2.235 SVG dosyasını zorla önbelleğe almaz. Önceki medya fetch politikası korunmuştur. Önbelleğe alınan motor ve konu çizim kodu çevrimdışında inline yedeği hazırlayabilir; ilk kurulum/yayın dosyalarının alınması internet gerektirir.

## Hareket ve video

Statik arka planlar aktif kartta 28 saniyelik, yaklaşık %6.5 yakınlaşan Ken Burns hareketi kullanır. Ekrandan çıkan, duraklatılan veya sekmesi gizlenen kartın hareketi durur. Hareketi azaltma tercihi açıkken animasyon ve otomatik video kapatılır.

Katalogda `videoUrl` varsa görünür reel sessiz, `loop`, `muted`, `playsinline` video oynatabilir. Aynı anda bir reel video oynar; modal kart önceliklidir. Test/profil videoları başlatılmaz. Veri tasarrufu modu, autoplay reddi, video hatası veya takılmada sabit fotoğraf/çizim kullanılır. Video durunca uygulamanın mevcut müzik mekanizması aynen devam eder.

Bu teslimde hazır MP4/WebM klip eklenmemiştir; bütün kartlar statik medya ve Ken Burns ile çalışır. Lisansı belirli bir klibi aşağıdaki alanla bağlayabilirsiniz. Kısa dikey, ses izi olmayan MP4/H.264 veya cihazlarınızın desteklediği WebM dosyaları seçin.

## Tek kartın görselini veya videosunu değiştirme

`media-overrides.json` içine kartın anahtarıyla kayıt ekleyin. Anahtarı `media-catalog.js` veya `HAVUZ-OZETI.md` içinde bulabilirsiniz. Örnek şablon:

```json
{
  "legacy-10000": {
    "bg": "assets/photos/kaime-belgesi.jpg",
    "fit": "contain",
    "attribution": {
      "author": "Eser sahibi",
      "provider": "Wikimedia Commons",
      "license": "Görselin gerçek lisansı",
      "source": "https://commons.wikimedia.org/wiki/File:GERCEK_DOSYA_ADI",
      "licenseUrl": "https://GERCEK_LISANS_ADRESI"
    },
    "videoUrl": "assets/video/kaime.webm",
    "videoAttribution": {
      "author": "Video sahibi",
      "provider": "Video kaynağı",
      "license": "Videonun gerçek lisansı"
    }
  }
}
```

Bu şablondaki adresler örnektir; yayınlamadan önce gerçek dosya ve kaynak bilgilerini yazın. Fotoğraf konuyu doğrudan temsil etmeli ve başka kartın dosyasıyla aynı olmamalıdır. Wikimedia adreslerinde aynı dosyanın farklı thumbnail boyutları ayrı görsel kabul edilmez. Unsplash için doğrudan sabit `images.unsplash.com/photo-...` adresi ve fotoğraf sayfası/artist/lisans bilgisi kullanılabilir. Video eklerken poster görevi görecek ilgili `bg` adresini de tanımlayın.

Uygulama klasöründe çalıştırın:

```sh
node tools/build-media.cjs
```

Ardından bütün klasörü yayınlayın. Motor soru varyantını soru sırasında kullanır; yanıt verildiğinde ilgili kartın normal medyasına döner. Yerel test görselinde cevap başlığı ve kavram etiketleri gizlidir. Gerçek kaynak resminin içinde bulunan yazılar değiştirilmez.

## Kaynak rozeti

Sol alttaki küçük `ⓘ` rozeti dokunma, klavye veya fareyle açılır. Panelde temiz eser sahibi/kaynak/lisans satırı ve kaynak/lisans bağlantıları bulunur. Uzun ve ham Wikimedia HTML açıklamaları ekrana yazılmaz. “No machine-readable author provided”, “assumed” gibi otomatik metinler temizlenir. Kaynak metaverisine ulaşılamazsa sanatçı veya CC lisansı uydurulmaz; kaynak sayfası ve “Lisans bilgisi” gösterilir. Yerel yedek görünürken rozet yerel çizime aittir.

## Yayın ve sınırlar

ZIP'teki **dersreels klasörünün tüm içeriğini**, `assets/media/` alt klasörü dahil, mevcut statik siteye aktarın. README ve bu dosyayı GitHub'a ekleyebilirsiniz. Yalnız app.js değiştirmeniz yeterli değildir. `index.html`, katalog, motor ve CSS birlikte güncellenmelidir. Yayından sonra uygulamayı internetle yeniden açın; güncel v18 kabuğu eski önbelleğin yerine geçer.

Bu çalışmada kaynak kodu ve medya yazım kayıtları incelenmiştir; tarayıcı etkileşim veya gerçek telefon testi çalıştırılmamıştır. Wikipedia API alan adına bu ortamdan DNS erişimi sağlanamadığı için 745 kart için yeni doğrudan fotoğraf adresi çıkarılamadı; mevcut adresler ve yerel konu çizimleri sabitlendi. Lig sunucusuna yayın yapılmadı; mevcut kurulum açıklaması README'de durur.

Teknik kaynaklar: [MediaWiki Imageinfo](https://www.mediawiki.org/wiki/API:Imageinfo), [MDN video öğesi](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video), [Mariana haritasının kaynak/lisans sayfası](https://commons.wikimedia.org/wiki/File:Mariana_trench.png), [piyano fotoğrafının kaynak/lisans sayfası](https://unsplash.com/photos/a-close-up-of-a-piano-with-a-person-in-the-background-8QrPJ3Kfie4).
