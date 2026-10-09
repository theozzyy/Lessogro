# Lessogro v31 — Kademeli görsel yükleme ve Profil ayarları

## Kurulum

ZIP içindeki **dersreels** klasörünün içeriğini projenin köküne yükleyin. `index.html` kökte olmalı. Tüm dosyaların tam içerikleri **KOPYALA-YAPISTIR.md** içinde bulunur; eski dosyaların altına ikinci kopya eklemeyin.

Uygulamayı HTTP/HTTPS üzerinden sunun. Yeni `image-loader.js` bir ES module'dür; mevcut klasik `media-engine.js` bunu `import('./image-loader.js')` ile yükler. Böylece eski `StudyMedia` / `StudyPhotos` entegrasyonu senkron olarak hazır kalır. Modülü ayrıca klasik `<script src="image-loader.js">` etiketiyle eklemeyin.

## Değişen dosyalar

| Dosya | İşlev |
| --- | --- |
| **Yeni `image-loader.js`** | ES module: ortak indirme/bitmap kuyruğu, aktif kart önceliği, sıralı beşli prefetch, hata sonrası bekleme ve eski önbelleği bırakma. |
| **Yeni `preferences.js`** | İlk boyamadan önce tema; kalıcı tema/efekt tercihleri ve sekmeler arası eşitleme. Mevcut klasik betiklere uyumlu küçük köprü. |
| **Yeni `preferences.css`** | Siyah/beyaz tema, ayar kontrolleri, performans ve azaltılmış hareket kuralları. |
| `index.html` | Profil ayarları HTML'i; eski efekt düğmesini kaldırır. `storage.js` ve `preferences.js` başlıkta yüklenir; yeni CSS en son eklenir. |
| `app.js` | Ayarların ses/animasyon kanalına bağlanması, `originalUrl` aktarımı ve aktif karttan sonra beş kartlık tampon. |
| `cloze.js` | Eski efekt düğmeleri kaldırılır; efektler ayarlardan okunur. Ana akış müzik düğmesinin ayrı kurulumu korunur. |
| `media-engine.js` | Şema önce, hazır fotoğraf sonra; ortak kuyruğa abonelik, eski DOM korumaları, modal/sayfa değişiminde kaynak bırakma. |
| `media-sources.js` | Çözülen kayıtlarda `originalUrl` desteği; var olan Wikimedia konu ve lisans çözümleyicisi. |
| `media-catalog.js` | Kartın özel `originalUrl` alanını katalogda korur. |
| `media.css` | Fotoğrafın `opacity-0` → `opacity-100` durum sınıfları. |
| `sw.js` | `lessogro-v31`; yeni üç dosyayı PWA kabuğuna ekler. |

`facts.js`, içerik havuzu, Supabase Auth/skor/RLS dosyaları, Sikke tutarları ve quiz soru algoritmaları bu güncellemede değiştirilmedi. Şifre sıfırlama akışı mevcut dosyalarıyla devam eder.

## Görselin yaşam döngüsü

1. Kart oluşturulurken dersin CSS gradient'i ve konu şeması hazırdır; ağ beklenmez. Profil küçük resimlerinde şema yalnız görünür olduğunda üretilir. Cevabı gizleyen quiz kartlarında mevcut gizlilik davranışı korunur.
2. Aktif kart kuyrukta **3**, açık test görseli **2**, sonraki kartlar ve görünür profil küçük resimleri **1** önceliğe sahiptir.
3. Orijinal görsel için **5 veya 12 saniyelik indirme iptali yoktur**. Şema görsel hazır olana kadar kalır. Kaydırma, abonelikten çıkma veya modalı kapatma ortak indirmeyi kesmez.
4. `onload` + `complete` + `naturalWidth/naturalHeight` ile tam görüntü doğrulanır. `decode()` bitmap'i hazırlamak için kullanılır; sorunlu bir decode çağrısı görünümü kalıcı olarak kilitlemez.
5. Fotoğraf hazır olduğunda bulanık/eksik resim yerine net bitmap açılır; opacity ile şemanın üzerine geçer. Performans modunda bile bu kısa geçiş 180 ms'dir. İşletim sistemi azaltılmış hareket tercihi açıksa geçiş uygulanmaz.
6. Gerçek `onerror` durumunda şema kalır. Aktif/öncelikli görseller 2, 4, 8, 16, 32 ve en fazla 60 saniyelik aralıklarla yeniden denenir. Hatalı arka plan prefetch işleri sürekli tekrar edilmez; kart aktif olunca yeniden denenir. İnternet geri geldiğinde hata beklemeleri temizlenir.

Wikimedia **adres bulma/API** işlemlerinin mevcut güvenlik süresi ayrı kalır. API geçici olarak başarısız olursa aktif kart tekrar çözülür. Bu süre, başlamış fotoğraf indirmesini kesmez. Kalıcı olarak kaldırılmış veya hiç uygun fotoğrafı bulunmayan içerikte konu şeması görünür kalır.

## Sonraki beş kart ve öncelik

`StudyMedia.prefetchNext(activeElement)` aktif kartın ardından **beş içeriği** DOM sırasıyla seçer. Yeni kart eklendiğinde ve aktif kart değiştiğinde pencere tekrar hesaplanır. Filtre değişiminde eski bekleyen pencere bırakılır; devam eden indirmeler tamamlanabilir.

Arka planda aynı anda **bir** indirme/çözümleme işi başlar. Aktif karta ayrı kapasite ayrılır. Hızlı kaydırmada önceki işler sürerken toplam en fazla üç iş çalışır; yeni bekleyen işlerde aktif kart ilk sıradadır. `fetchpriority="high"` / `"low"` tarayıcıya öncelik ipucu verir, ağ hızını garanti etmez. [MDN fetchPriority](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/fetchPriority).

Kuyruğa alınmış `<img>` öğelerinde `loading="eager"` kullanılır; native lazy yükleme, ekran dışında özellikle indirilmek istenen beş kartı engellemez. Hangi işin başlayacağını Intersection Observer ve kuyruk belirler.

Tarayıcı **Veri Tasarrufu** bildiriyorsa sonraki beşli indirme yapılmaz; aktif kart yine yüklenir. Sekme arka plandayken yeni işler başlatılmaz. Bu iki durum tema/efekt anahtarından bağımsızdır.

Akışta altı başlangıç kartı ve en fazla 12 DOM kartı tutulur. Tamamlanmış, kullanılmayan bitmap önbelleği 12'ye; sahipsiz kayıt önbelleği 24'e doğru budanır. Görünür veya sonraki beşli pencere tarafından kullanılan kayıtlar bu yumuşak sınırlara dahil olduklarında korunur. Gizli profil/modal ve eski kartların DOM fotoğrafları bırakılır. Fotoğraf verileri localStorage'a/base64'e yazılmaz; mevcut URL/lisans önbelleği sürer.

`decode()` davranışı: [MDN HTMLImageElement.decode](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode).

## Kart verisi ve orijinal URL

Mevcut `bg` alanları çalışmaya devam eder. Bir karta ayrıca `originalUrl` verirseniz bu yüksek kaliteli adres önce kullanılır. `originalUrl` başarısızsa konuya ait çözülen CDN/thumbnail adresi de denenir. Alakasız rastgele fotoğraf havuzu eklenmedi.

Mevcut doğru görsel adresini bu alana taşımak için:

```js
// facts.js içindeki mevcut kart nesnesinde, aynı konunun CDN adresini kullanın.
const updatedFact = {
    ...existingFact,
    originalUrl: existingFact.originalUrl || existingFact.bg
};
```

Yeni URL eklerken görselin kaynağı/lisansı için kartın `mediaAttribution` alanını veya aynı anahtara ait katalog kaydının `attribution` alanını doldurun. Mevcut kaynak bilgi rozeti ve lisans temizleme devam eder.

## Profil > Ayarlar

- **Siyah:** Tam siyah uygulama zemini ve Zinc yüzeyler.
- **Beyaz:** Açık zemin, koyu metin ve uyarlanmış Test/Lig/form renkleri.
- **Performans modu açık:** Dekoratif animasyonlar, blur/parlamalar, arka plan video hareketi ve ses efektleri kapalıdır. Fotoğraf yükleme ve kısa opacity geçişi devam eder.
- **Performans modu kapalı:** Efektler tekrar kullanılabilir. İşletim sistemi azaltılmış hareket tercihi yine önceliklidir.
- **Müzik:** Mevcut bağımsız düğmesi ve ana akışta çalma kuralı korunur.

Fotoğrafın üzerindeki Reels yazıları, düğmeleri ve kaynak rozeti her iki temada okunabilir beyaz tonlarda kalır.

Tercihler `Lessogro_Preferences_v1` anahtarında cihaz bazında saklanır:

```json
{"theme":"dark","effects":false}
```

Varsayılan siyah tema ve kapalı efektler, önceki sürümün sessiz başlangıcını korur. Eski ses efekt tercihi varsa bir defa yeni anahtara taşınır. Başka sekmede değişen tercih `storage` olayıyla eşitlenir. Kalıcı depolama engellenirse uygulama devam eder ve Ayarlar bölümünde oturumluk saklama açıklaması görünür.

Programatik kullanım:

```js
StudyPreferences.setTheme('light');
StudyPreferences.setEffects(false); // Performans modu açık
const { theme, effects } = StudyPreferences.get();
```

HTML Tailwind sınıflarını içerir. Mevcut proje Tailwind çalışma zamanına ihtiyaç duymadan `preferences.css` ile aynı görünümü alır; yeni büyük CDN/CSS bağımlılığı eklenmedi.

## Yayın ve inceleme kapsamı

Paketin tüm dosyalarını birlikte yayınlayın; yeni ES module ve CSS dosyalarını atlamayın. Yayın sonrası açık sekmeleri yenileyip PWA'yı yeniden açın. Yeni SQL gerekmez. Daha önce tespit edilen Gmail SMTP ayarı için **AUTH-SMTP-KILAVUZU.md** geçerlidir.

Kaynak kod; kuyruk, görünürlük, eski abonelikler, hata durumları ve tema bağlantıları açısından incelendi. Bu teslimde otomatik test, tarayıcı testi veya telefonlarda performans ölçümü çalıştırılmadı. Canlı yayın yapılmadı.
