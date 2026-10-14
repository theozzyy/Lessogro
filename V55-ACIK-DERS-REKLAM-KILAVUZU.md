# V55 — V54 denetimi, reklam kapısı ve açık ders anlatımları

14 Ekim 2026. Kaynak repo: `theozzyy/Lessogro`, `main` kaydı: **f56350acd917330bb639b9511b4741015b160431**. Güncel 529 kaynak dosyası Git blob kimlikleriyle yerel kaynağa eşleştirildi. Repo ve çalışma klasöründe uygulanabilir `AGENTS.md` bulunmadı. Mevcut HTML/CSS/Vanilla JavaScript PWA mimarisi korundu.

Bu teslim **kaynak incelemesi ve dosya karşılaştırmasıdır**. Test eklenmedi/çalıştırılmadı; gerçek reklam gösterimi veya tıklaması yapılmadı. Yalnız statik ders sayfalarını oluşturan veri derleyicisi çalıştırıldı. Vercel'e dağıtım, reklam hesabında değişiklik ve Supabase SQL/migration işlemi yapılmadı.

## 1. V54 ZIP ve rapor doğrulaması

`Lessogro-v54-guncelleme.zip` içindeki dokuz uygulama dosyası güncel repo ile birebir eşleşti: `ads-screen.js`, `ads-site.js`, `feed-ads.js`, `feed-ads.css`, `app.js`, `index.html`, `sw.js`, `gizlilik-politikasi.html`, `README.md`.

| V54 raporundaki konu | Kaynaktaki durum ve v55 işlemi |
|---|---|
| Reklam yalnız ders akışında, diğer ekranlarda kaldırılıyor | Temel kapı ve kaldırma gerçekten mevcut. Kaynak hover penceresi, gerçek `.toast.active` sınıfı ve pencere açılış animasyonundaki boşluklar v55'te kapatıldı. |
| Gerçek yayıncı metni doğrulanıyor | İlk kayıtta doğrulanıyordu; sonraki DOM denetimi zayıftı. V55 gerçek kimlik, ders etiketi, başlık ve tam anlatım metnini kaydeder ve yeniden karşılaştırır. Görünür kartın metni akış alanıyla kesişmelidir. |
| Gerçek CMP kararı olmadan reklam isteği yok | Birim `push` kapısı vardı; SDK olumlu izin gelmeden yüklenebiliyordu. Ayrıca `gdprApplies:false` tek başına izin sayılıyordu. V55 hem SDK bağlantısını hem birim isteğini gerçek olumlu karara bağlar; bölge bilgisi izin yerine geçmez. |
| Aynı birim tekrar başlatılmıyor | `loadJob`, kayıt durumu ve `visited` tekilleştirmesi mevcut ve korunuyor. |
| Altı organik içerik, minimum üç aralık, dolmayan birim kaldırma | Kaynak kodunda mevcut; değerler ve yerleşim artırılmadı. |
| +5 ödüllü özellik kapalı | `rewarded-ad-config.js` içinde `enabled:false`; `rewarded-ads.js` reklam/cüzdan çağrısı yapmıyor. Aynen korundu. |
| Herkese açık ders alanı bir sonraki seçenek | V54'te bu alan gerçekten yoktu. V55 mevcut öğretici verileri statik HTML'ye bağlar. |
| 20 kontrol geçti | Eski rapor ve 20 sonuç içeren geçmiş kontrol kaydı mevcut. Bunlar gerçek tarayıcı/CMP/Google onayını kanıtlamaz; v55 için yeniden çalıştırılmadı ve yeni başarılı test sonucu olarak kullanılmadı. |

Ekran görüntüsündeki politika uyarısı doğrulanmış bir kullanıcı bildirimi olarak dikkate alındı. Google'ın tam olarak hangi URL/yerleşimi işaretlediği, mevcut canlı sürümün panel ayarları ve Otomatik reklamların açık/kapalı olması bu teslimde doğrulanmadı. Hesabın “Reklamlar” tablosunun boş görünmesi Otomatik reklamlar'ın kapalı olduğuna kanıt değildir.

## 2. Ekran bazında manuel In-feed davranışı

| Ekran/durum | Yeni SDK/birim isteği | Mevcut manuel kart |
|---|---|---|
| Üretim ana akışı; gerçek özgün ders metni okunabilir; gerekli gerçek izin mevcut | Uygun aday yakına gelince en fazla bir kez | İki özgün ders arasında, “Sponsorlu” etiketiyle |
| İzin belirsiz, reddedilmiş, sağlayıcı eksik/hatalı | Yok | Kaldırılır |
| Giriş/kayıt/karşılama/açılış veya hesap yükleme/hatası | Yok | Kaldırılır |
| Akış yükleme/yenileme, hata veya boş akış | Yok | Kaldırılır |
| Ders/kategori seçimi ve arama penceresi | Yok | Kaldırılır |
| Profil/ayar, Ekle, Öğren, Lig, test ve test sonucu | Yok | Kaldırılır |
| Hızlı soru/kullanıcı yüklemesi görünür; okunabilir yayıncı dersi yok | Yok | Kaldırılır |
| Yorum, kaynak bilgisi (hover dahil), rehber, bildirim ve kaynak/ödül penceresi | Yok | Kaldırılır |
| `/dersler` ve bütün konu/ünite sayfaları, yasal sayfalar | Kod bulunmaz | Oluşturulmaz |
| Yerel, Vercel Preview, izin verilen üretim adresi dışı, gizli belge | Yok | Oluşturulmaz/kaldırılır |

İlk SDK yüklemesi **tek ortak head yükleyicisinden** yapılır. Önce uygun akış ve gerçek olumlu izin gerekir. CMP'yi başlatmak için reklam SDK'sı önceden yüklenmez. Yüklü SDK SPA ekran geçişinde yeniden yüklenmez; birim kapısı kapanır, gözlemci/zamanlayıcılar bırakılır ve manuel kartlar kaldırılır. Daha önce gönderilmiş bir ağ isteği geriye alınamaz; üçüncü taraf SDK aynı belge ömründe kalabilir. **Google'ın Otomatik reklam yerleşimlerini hesap ayarı adına kapatma garantisi verilmez.**

Korunan gerçek değerler:

- Yayıncı: `ca-pub-2289264236304057`
- Slot: `5621596912`
- Biçim: `fluid`
- Layout: `-6t+ed+2i-1n-4w`
- Varsayılan: **6 özgün ders kartında 1 aday**, iki reklam arasında **en az 3** ders; son kartın ardından reklam koymak yerine sonraki özgün dersi bekler. Sıklık `ads-config.js` içindedir.

Gerçek SDK/izin olmadan reklam alanı oluşturulmaz. Birim dolmazsa veya mevcut zaman aşımına ulaşırsa kaldırılır; sahte reklam ve otomatik yeniden istek yoktur. Tıklama alanına özel katman, sosyal sayaç, teşvik veya Sikke olayı eklenmedi. **“Reklam İzle +5 Sikke” kapalı kalır.** Ad Manager bu sürümün kapsamında değildir.

## 3. Google'ın girişsiz okuyabileceği alan

**Yeni kayıt veya onay için dolgu metin üretilmedi.** Mevcut 50 v53 konu anlatımı ve İngilizce'nin 13 ünitesi, toplam **63 konu/ünite sayfası** olarak sunulur. İçerik kaynakları:

- `extra-facts-v53.js`: mevcut `feedCard.title/text` anlatımı; ilgili mevcut `text/explanation/source` kayıtları çözümlü örnek olarak.
- `extra-facts-english.js`: mevcut 12 ünite, 120 açıklamalı örnek.
- `extra-facts-v45.js`: mevcut 13. İngilizce ünitesi, 10 açıklamalı örnek.

Toplam 280 mevcut açıklamalı örnek, **18 ders grubu**, 63 ders sayfası ve ana dizinle **82 statik HTML dosyası**. Örnekler mevcut kayıt metinlerinin aynısıdır; testteki soru metinleri/cevaplar/seçenekler/sıralama ve kimlikler değiştirilmedi. Kütüphane katalogdaki her eski kaydı yeni bir sayfaya çevirdiğini iddia etmez; bu sürüm yukarıdaki mevcut anlatımlarını yayımlar.

| Ders | Konu/ünite sayfası | Ders | Konu/ünite sayfası |
|---|---:|---|---:|
| Matematik | 5 | İngilizce | 13 |
| Psikoloji | 4 | Fizik | 4 |
| Kimya | 4 | Biyoloji | 3 |
| Felsefe | 3 | Mimari | 3 |
| Müzecilik | 3 | Müzik | 3 |
| Teknoloji | 3 | Vatandaşlık | 3 |
| Astronomi | 2 | Coğrafya | 2 |
| Edebiyat | 2 | Sanat | 2 |
| Tarih | 2 | Tıp | 2 |

Yayımlandıktan sonra kullanılacak örnek adresler:

- `https://lessogro.vercel.app/dersler`
- `https://lessogro.vercel.app/dersler/matematik`
- `https://lessogro.vercel.app/dersler/matematik/kosullu-olasilik-tablosu`
- `https://lessogro.vercel.app/dersler/ingilizce/unite-13`

Şu anda dağıtım yapılmadığından bu yeni yolların canlıda çalıştığı iddia edilmez. Hazır yerel dosyalar `okuma/` içindedir. Sayfada yalnız yerel CSS/favicon ve normal kaynak bağlantıları bulunur; script, iframe, uzak medya/font, AdSense, Supabase, hesap/yorum/puan/ilerleme okuması yoktur. Kaynaklar link olarak sunulur, dış kaynak metinleri yeni kopya olarak indirilmez. Anlatım HTML yanıtının içindedir; kullanıcı ya da Google tarayıcısı JavaScript ve oturum olmadan okuyabilir.

## 4. Yönlendirme, arama görünürlüğü ve önbellek

- `vercel.json` eski üç yasal rewrite'ı korur. Üretilen 82 gerçek sayfaya açık yollar eklenir; dersler için wildcard/catch-all → index kuralı yoktur. Bilinmeyen URL için kaynakta Vercel'in normal 404 davranışı korunur; dağıtım ayarlarının bunu ayrıca değiştirmediği canlıda doğrulanmalıdır.
- Her dersin ayrı title, mevcut anlatımdan meta açıklaması ve `https://lessogro.vercel.app/dersler/...` canonical'ı vardır. Fiziksel `.html` kopyası da aynı canonical'a işaret eder.
- Sitemap yalnız 82 mevcut okuma URL'si ile üç yasal sayfayı içerir; profil, sonuç, arama veya hata URL'si yoktur. Uydurma `lastmod` eklenmedi. `robots.txt` taramaya izin verir ve gerçek sitemap adresini bildirir. Bunlar indeksleme/AdSense onay garantisi değildir.
- SW v55, okuma ve yasal sayfaları kendi anahtarında saklar. Başarılı HTML dışında navigasyon önbelleğine yazmaz; ağdan gelen 404/5xx yanıtını aynı durumla döndürür. Çevrimdışında yalnız aynı bilinen sayfanın kaydını verir; kayıt yoksa 503 ve `noindex` döndürür. Bilinmeyen URL uygulama kabuğunu veya başka dersi göstermez.
- Giriş alanına ve Ayarlar'a görünür **“Dersleri giriş yapmadan oku / Ders anlatımlarını oku”** bağlantısı eklendi. Etkileşimli uygulamanın giriş ve hesap akışı değiştirilmedi.
- Bakım derleyicisi `tools/build-public-lessons.cjs`, HTML/canonical/sitemap/rewrite/SW haritasını aynı gerçek rota listesinden üretir. Hazır çıktılar pakete dahildir; yayın için yeni bağımlılık veya derleme zorunluluğu yoktur.

## 5. Değişen dosyalar

| Dosya/klasör | İşlem |
|---|---|
| `ads-site.js` | SDK bağlantısına gerçek olumlu izin kapısı |
| `ads-consent.js` | Bölge cevabı izin sayılmaz; gerçek Google/amaç izinleri gerekir |
| `ads-screen.js` | Tam ders DOM doğrulaması, özel kayıtlı reklam komşuları, metnin okunabilirliği, hover/toast/açık pencere engeli |
| `feed-ads.js` | Manuel reklamı ortak kapıda kendi gerçek komşularıyla kaydet |
| `index.html` | Giriş/Ayarlar okuma bağlantıları, kök meta açıklama/canonical |
| `sw.js` | V55 cache, bilinen okuma yolları, ayrı sayfa anahtarları ve gerçek hata yanıtları |
| `vercel.json` | Yalnız üretilmiş 82 sayfanın URL eşlemeleri |
| `gizlilik-politikasi.html` | İzin bekleyen SDK ve reklamsız okuma alanının gerçek davranışı |
| `README.md` | Güncel aktarım, kapalı CMP durumu ve manuel adımlar |
| `okuma/` | 82 HTML, ortak CSS ve yalnız editoryal kaynak eşlemelerini içeren manifest |
| `tools/build-public-lessons.cjs` | Mevcut içerikten statik çıktı derleyicisi |
| `sitemap.xml`, `robots.txt` | Mevcut herkese açık URL keşfi |
| `DEGISEN-DOSYALAR.json`, bu kılavuz | Kaynak karşılaştırması ve teslim bilgileri |

Tam dosya listesi ve önceki/yeni blob kimlikleri `DEGISEN-DOSYALAR.json` içindedir. Mevcut `ads-config.js`, ödül dosyaları, `app.js`, ders/soru/cevap dosyaları, puan/ilerleme/lig/kimlik doğrulama ve SQL dosyaları korunur.

## 6. Senin elle yapman gerekenler

1. **Kaynak aktarımı:** Güncelleme ZIP'inin `dersreels` içeriğini aynı yollarla repo web köküne aktar. Yeni `okuma` klasörü ve tüm rotaları eksiksiz koy. Kaynak paketini ben dağıtıma göndermedim. Bu sürüm için SQL yoktur; eski migration'ları tekrar çalıştırma.
2. **Otomatik reklamlar:** AdSense → Reklamlar → Siteye göre bölümünde `lessogro.vercel.app` görünüyorsa Düzenle'den Otomatik reklamlar'ı kapatıp siteye uygula/kaydet. Site görünmüyorsa düğme varmış gibi ilerleme; Siteler listesinde aynı hesapta doğru alan adının kayıtlı olduğuna bak. Eksik liste ayarın kapalı olduğunu göstermez; gerekirse Google destek yolundan ilerle. SPA sekmeleri aynı URL'de olduğundan yalnız sayfa istisnaları yeterli değildir. Bu teslim hiçbir hesap ayarını değiştirmez.
3. **Gerçek CMP:** Sertifikalı sağlayıcının gerçek izin entegrasyonu/mesajı bağımsız hazır olmalıdır. Mevcut köprü sadece gerçek TCF yanıtını okur; mesaj veya TC dizgesi üretmez. Yalnız AdSense SDK'sı yüklendikten sonra başlayan mesaj akışı v55'in izin öncesi SDK yasağını tek başına karşılamaz. Doğru sağlayıcı kodu/mesajı ayrıca belirlenene kadar reklamlar kapalı kalır. Telefon dili, bölge veya yerel saklama izne çevrilmez.
4. **Senin sonraki yayının:** Dağıtımdan sonra girişsiz `/dersler`, konu sayfası, sitemap ve gerçek 404 yanıtını; engellenen ekranlarda manuel kart kalmamasını ve izinsiz reklam bağlantısı olmamasını doğrula. Vercel'in üretim erişim koruması/bot engeli varsa Google'ın açık ders sayfalarını okuyabildiğini ayrıca incele; özel uygulama hesabını herkese açma. Canlı reklama tıklayarak doğrulama yapma.
5. **Google değerlendirmesi:** Yayın ve hesap ayarları tamamlanınca Search Console'a `/sitemap.xml` gönder; AdSense'in uyarı ekranında gerçekten sorunları giderdikten sonra yeniden inceleme iste. Kaynağın hazırlanması, politika ihlalinin kesin çözüldüğü veya onay verileceği anlamına gelmez.

Bu turda canlı site/CMP/AdSense hesabı açılmadı; yeni URL'lerin canlı HTTP durumları, reklam doluluğu ve Google taraması doğrulanmadı. Önceki v54 kontrol sonuçları incelendi; yeni kontroller çalıştırılmadı.

## Resmî kaynaklar

- [Google yayıncı içeriği olmayan ekranlar politikası](https://support.google.com/publisherpolicies/answer/11112688?hl=tr)
- [AdSense Otomatik reklam ayarları ve site listesinin ön koşulu](https://support.google.com/adsense/answer/9261307?hl=tr)
- [Vercel uygulama içi rewrite tanımı](https://vercel.com/docs/routing/rewrites)
- [Google sitemap ve canonical URL önerileri](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google soft-404 ve gerçek hata yanıtları](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors)
