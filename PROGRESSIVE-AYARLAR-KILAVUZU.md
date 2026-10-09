# Lessogro v32 — Kademeli görsel yükleme ve Profil ayarları

Bu kılavuz, v31'de eklenen görsel kuyruğunun **v32'de geçerli** davranışını açıklar. Animasyon ve ses kuralları v32'de ayrılmıştır.

## Kurulum

ZIP içindeki **dersreels** klasörünün içeriğini proje köküne yükleyin. `index.html` kökte olmalı. Değişen metin dosyalarının tam içerikleri **KOPYALA-YAPISTIR.md** içindedir; eski dosyaların altına ikinci kopya eklemeyin.

HTTP/HTTPS üzerinden sunun. `image-loader.js` bir ES module'dür; mevcut klasik `media-engine.js` bunu `import('./image-loader.js')` ile yükler. Eski `StudyMedia` / `StudyPhotos` entegrasyonu senkron olarak hazır kalır. Modülü ayrı klasik `<script src="image-loader.js">` etiketiyle eklemeyin.

## İlgili dosyalar

| Dosya | İşlev |
| --- | --- |
| `image-loader.js` | Ortak indirme/bitmap kuyruğu, aktif kart önceliği, sıralı beşli prefetch, hata sonrası bekleme ve kullanılmayan önbelleği bırakma. |
| `preferences.js` | İlk boyamadan önce tema; kalıcı tema/ses efekti tercihleri ve sekmeler arası eşitleme. |
| `preferences.css` | Siyah/beyaz tema ve ayar kontrolleri. Ses tercihi animasyon stillerini değiştirmez. |
| `index.html` | Profil ayarları HTML'i. `storage.js` ve `preferences.js` başlıkta yüklenir; tema CSS'i sonradan uygulanır. |
| `app.js` | Ayarın ses efektlerine bağlanması, `originalUrl` aktarımı ve aktif karttan sonraki beş kartlık tampon. |
| `cloze.js` | Ses efektlerinin ayarlardan okunması; ayrı müzik kontrolü ve mevcut Test görsel entegrasyonu. |
| `media-engine.js` | Şema önce, hazır fotoğraf sonra; ortak kuyruğa abonelik, eski DOM korumaları ve görünürlük yaşam döngüsü. |
| `media-sources.js` | `originalUrl` desteği; Wikimedia konu/lisans çözümleme; `localOnly` ders şeması istisnası. |
| `media-catalog.js` | Kartın `originalUrl` ve yerel ders şeması eşlemesini korur. |
| `media.css` | Fotoğrafın `opacity-0` → `opacity-100` geçişi ve medya yerleşimi. |
| `sw.js` | `lessogro-v32` PWA kabuğu; yeni İngilizce veri dosyası ve baykuş da dahil. |

İngilizce ve Test değişikliklerinin ayrıntıları **V32-GUNCELLEME-KILAVUZU.md** içindedir. Supabase Auth/skor/RLS dosyaları ve Sikke tutarları v32'de değiştirilmez.

## Görselin yaşam döngüsü

1. Kart oluşturulurken dersin CSS gradient'i ve konu şeması hazırdır; ağ beklenmez. Profil küçük resimlerinin şeması yalnız görünür olduğunda üretilir. Cevabı gizleyen quiz kartlarında mevcut gizlilik davranışı korunur.
2. Aktif kart kuyrukta **3**, açık Test görseli **2**, sonraki kartlar ve görünür profil küçük resimleri **1** önceliğe sahiptir.
3. Orijinal görsel için **5 veya 12 saniyelik indirme iptali yoktur**. Şema görsel hazır olana kadar kalır. Kaydırma, abonelikten çıkma veya modalı kapatma ortak indirmeyi kesmez.
4. `onload`, `complete` ve `naturalWidth/naturalHeight` ile tam görüntü doğrulanır. `decode()` bitmap'i hazırlamak için kullanılır; sorunlu bir decode çağrısı görünümü kalıcı olarak kilitlemez.
5. Fotoğraf hazır olduğunda net bitmap, mevcut opacity geçişiyle şemanın üzerine gelir. Ses/Performans modu ve azaltılmış hareket tercihi bu animasyonun süresini değiştirmez.
6. Gerçek `onerror` durumunda şema kalır. Aktif/öncelikli görseller 2, 4, 8, 16, 32 ve en fazla 60 saniyelik aralıklarla yeniden denenir. Hatalı arka plan prefetch işleri sürekli tekrar edilmez; kart aktif olunca yeniden denenir. İnternet geri geldiğinde hata beklemeleri temizlenir.

Wikimedia **adres bulma/API** işlemlerinin mevcut bekleme süresi ayrı kalır. API geçici olarak başarısız olursa aktif kart tekrar çözülür. Bu süre, başlamış fotoğraf indirmesini kesmez. Kalıcı olarak kaldırılmış veya uygun fotoğrafı bulunmayan içerikte konu şeması görünür kalır.

İngilizce dilbilgisi ve kelime kartları `localOnly` ders şemalarıdır. Bu kartlarda ilgisiz dış fotoğraf araması ve fotoğraf yeniden deneme döngüsü başlatılmaz.

## Sonraki beş kart ve öncelik

`StudyMedia.prefetchNext(activeElement)` aktif kartın ardından **beş içeriği** DOM sırasıyla seçer. Yeni kart eklendiğinde ve aktif kart değiştiğinde pencere yeniden hesaplanır. Filtre değişiminde eski bekleyen pencere bırakılır; devam eden indirmeler tamamlanabilir.

Arka planda aynı anda **bir** indirme/çözümleme işi başlar. Aktif karta ayrı kapasite ayrılır. Hızlı kaydırmada önceki işler sürerken toplam en fazla üç iş çalışır; yeni bekleyen işlerde aktif kart ilk sıradadır. `fetchpriority="high"` / `"low"` tarayıcıya öncelik ipucu verir; ağ hızını garanti etmez. [MDN fetchPriority](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/fetchPriority).

Kuyruğa alınmış `<img>` öğelerinde `loading="eager"` kullanılır; native lazy yükleme, ekran dışında özellikle indirilmek istenen beş kartı engellemez. Hangi işin başlayacağını Intersection Observer ve kuyruk belirler.

Tarayıcı **Veri Tasarrufu** bildiriyorsa sonraki beşli indirme yapılmaz; aktif kart yüklenir. Sekme arka plandayken yeni işler başlatılmaz. Bu kurallar yalnız ağ işlerini yönetir; animasyonları kapatmaz veya azaltmaz.

Akışta altı başlangıç kartı ve en fazla 12 DOM kartı tutulur. Tamamlanmış, kullanılmayan bitmap önbelleği 12'ye; sahipsiz kayıt önbelleği 24'e doğru budanır. Görünür veya sonraki beşli pencere tarafından kullanılan kayıtlar bu yumuşak sınırlara dahil olduklarında korunur. Gizli profil/modal ve eski kartların DOM fotoğrafları bırakılır. Fotoğraf verileri localStorage'a/base64'e yazılmaz; mevcut URL/lisans önbelleği sürer.

`decode()` davranışı: [MDN HTMLImageElement.decode](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode).

## Kart verisi ve orijinal URL

Mevcut `bg` alanları çalışmaya devam eder. Bir karta ayrıca `originalUrl` verirseniz bu yüksek kaliteli adres önce kullanılır. `originalUrl` başarısızsa konuya ait çözülen CDN/thumbnail adresi de denenir. Rastgele fotoğraf havuzu eklenmez.

Mevcut doğru görsel adresini bu alana taşımak için:

```js
// facts.js içindeki aynı konunun CDN adresini kullanın.
const updatedFact = {
    ...existingFact,
    originalUrl: existingFact.originalUrl || existingFact.bg
};
```

Yeni URL eklerken görselin kaynağı/lisansı için kartın `mediaAttribution` alanını veya aynı anahtara ait katalog kaydının `attribution` alanını doldurun. Kaynak bilgi rozeti ve lisans temizleme devam eder.

## Profil > Ayarlar

- **Siyah:** Tam siyah uygulama zemini ve Zinc yüzeyler.
- **Beyaz:** Açık zemin, koyu metin ve uyarlanmış Test/Lig/form renkleri.
- **Performans modu açık:** Yalnız ses efektleri kapalıdır. Animasyonlar, görsel geçişler ve görünür kartın video hareketi aynı biçimde sürer.
- **Performans modu kapalı:** Ses efektleri kullanılabilir. Animasyon zamanlaması değişmez.
- **Müzik:** Bağımsız düğmesi, bağımsız tercihi ve yalnız ana akışta çalma kuralı korunur.

Fotoğrafın üzerindeki Reels yazıları, düğmeleri ve kaynak rozeti her iki temada okunabilir beyaz tonlarda kalır. İşletim sisteminin azaltılmış hareket ayarı v32'de animasyonları değiştiren bir dal oluşturmaz.

Tercihler `Lessogro_Preferences_v1` anahtarında cihaz bazında saklanır:

```json
{"theme":"dark","effects":false}
```

`effects` yalnız SFX durumudur. Varsayılan siyah tema ve `false`, sessiz başlangıç sağlar; animasyonlar açık kalır. Eski ses efekti tercihi varsa bir kez yeni anahtara taşınır. Başka sekmede değişen tercih `storage` olayıyla eşitlenir. Kalıcı depolama engellenirse uygulama devam eder ve Ayarlar bölümünde oturumluk saklama açıklaması görünür.

```js
StudyPreferences.setTheme('light');
StudyPreferences.setEffects(false); // Ses efektleri kapalı; animasyonlar değişmez.
const { theme, effects } = StudyPreferences.get();
```

HTML mevcut Tailwind sınıflarını içerir. Proje, ek Tailwind çalışma zamanına ihtiyaç duymadan `preferences.css` ile aynı görünümü alır; yeni büyük CDN/CSS bağımlılığı eklenmez.

## Yayın

Tüm dosyaları birlikte yayınlayın; ES module, tema stilleri, yeni İngilizce veri dosyası ve baykuşu atlamayın. Açık sekmeleri yenileyip PWA'yı yeniden açın. Yeni SQL gerekmez. Daha önce tespit edilen Gmail SMTP ayarı için **AUTH-SMTP-KILAVUZU.md** geçerlidir. Canlı yayın bu paketin hazırlanmasıyla otomatik yapılmaz.
