# KonuPik · Android V65

Güncel marka **KonuPik**, Android kimliği **com.konupik.app**. Güncel teslim/derleme durumu ve komutlar: [KONUPIK-ANDROID-V65.md](KONUPIK-ANDROID-V65.md). Aşağıdaki eski sürüm kayıtları tarihçedir; güncel yayın veya derleme onayı değildir.

# V60: benzersiz ders görselleri

Güncel sürüm: [V60-GUNCELLEME-RAPORU.md](V60-GUNCELLEME-RAPORU.md). **1.273 kartın 112’sinde onaylı ayrı görsel var; 1.161 kart görsel bekliyor.** Eksik kartlar başka ders görseli kullanmaz. [Ders–görsel–lisans listesi](gorsel-lisanslari-v60.html) ve [JSON eşleme](media-unique-v60.json). Önceki kılavuzlardaki görsel kapsama sayıları tarihsel kayıttır.

# V59 güncellemesi

Güncel kurulum, değişiklik ve doğrulama raporu: [V59-GUNCELLEME-RAPORU.md](V59-GUNCELLEME-RAPORU.md). Eski sürüm kılavuzları tarihsel kayıt olarak korunur.

# Lessogro v56 — Keşfet içeriği ve görsel envanteri

18 dersin her birine 8 kart ve 4 beş soruluk test: **144 kart, 72 test, 360 soru**. Eski sorular ve kimlikler korunur. Keşfet yalnız dosya bazında doğrulanmış 12 görsel varlığını kullanır; kaynak ve lisanslar Ayarlar'dan erişilir. Gerçek anlatımlı video üretilemedi; sahte video eklenmedi.

Kurulum, değişen dosyalar, veri aktarımı ve tamamlanmayan işler: **[KESFET-V56-KILAVUZU.md](KESFET-V56-KILAVUZU.md)**. Yeni sunucu test kimlikleri için `V56-ICERIK-KATALOG.sql` veri aktarımı gereklidir; şema değişikliği veya canlı SQL işlemi yapılmadı. Bu dalda Vercel otomatik dağıtımı kapalıdır.

## Önceki v55 teslim kaydı

Kaynak: `theozzyy/Lessogro/main`, `f56350acd917330bb639b9511b4741015b160431`.
V54 güncelleme ZIP'indeki dokuz uygulama dosyası bu kaynakla birebir eşleşti.

- Manuel In-feed yalnız gerçek ve okunabilir yayıncı ders akışında, olumlu gerçek CMP kararıyla çalışır. SDK'nın ilk bağlantısı da izin bekler. Giriş, arama/seçim, profil/ayar, test/sonuç, yükleme/hata/boş akış ve açık pencerelerde kartlar kaldırılır; yeni istek yoktur.
- Yayıncı, slot, layout anahtarı ve `fluid` biçimi aynıdır. Varsayılan sıklık altı özgün ders kartında bir aday, reklamlar arasında en az üç ders kartıdır. In-feed Sikke vermez; ayrı +5 ödül özelliği kapalıdır.
- `/dersler` altında mevcut veriden **63 ders/ünite anlatımı**, **18 ders grubu** ve ana dizin bulunur. Sayfalar statik HTML'dir; giriş, reklam, Supabase, özel hesap verisi veya JavaScript gerektirmez. Yeni ders/soru kaydı eklenmedi.
- Vercel'de yalnız gerçek sayfalara rewrite; her sayfada başlık, açıklama ve canonical vardır. `sitemap.xml` ve `robots.txt` eklendi. Service Worker gerçek 404/5xx yanıtını korur; bilinmeyen URL'yi uygulama index'iyle yanıtlamaz.

**Bu teslimde test eklenmedi/çalıştırılmadı; dağıtım, hesap ayarı veya SQL işlemi yapılmadı.** Kaynak incelemesi ve v54/güncel repo dosya karşılaştırması yapıldı. Canlı yönlendirme, gerçek CMP ve Google'ın değerlendirmesi doğrulanmadı.

## Aktarma ve manuel adımlar

1. V55 güncelleme paketindeki `dersreels` içeriğini mevcut web köküne aynı yollarla ekle/üzerine koy. `okuma` klasörünün bütün dosyalarını, `vercel.json`, `sw.js`, `sitemap.xml` ve `robots.txt` dosyalarını birlikte aktar. Ek Node bağımlılığı veya build komutu gerekmez; HTML hazırdır. Bu sürüm için SQL yoktur.
2. **AdSense panelinde Otomatik reklamlar'ı ayrıca kapat.** Reklamlar → Siteye göre listesinde site görünüyorsa Düzenle → Otomatik reklamlar: Kapalı → Siteye uygula/kaydet. Site görünmüyorsa Düzenle düğmesi varmış gibi ilerleme; Siteler bölümünde aynı hesap/alan adı kaydını kontrol et. Kod hesap ayarını değiştirmez. Uygulama sekmeleri aynı `/` URL'sini kullandığından yalnız URL istisnalarına güvenme.
3. **CMP eksikse reklam kapalı kalır.** Mevcut köprü yalnız gerçek TCF/izin API'sini okur; SDK'yı izin mesajını başlatmak için önceden yüklemez. Sadece SDK ile açılan bir mesaj bu sürümde bağımsız izin sağlayıcısı yerine geçmez. Sertifikalı sağlayıcının gerçek entegrasyonunu/mesajını ayrıca kur ve yayımla; URL veya izin değeri uydurma. Bu teslim yeni CMP kurmaz.
4. Kaynakları daha sonra sen yayımladığında doğrudan `/dersler` ve bir konu URL'sinin girişsiz HTML verdiğini, bilinmeyen URL'nin 404 olduğunu ve engellenen ekranlarda manuel reklam bulunmadığını kontrol et. Ardından sitemap'i Search Console'a gönderip AdSense'te yeniden inceleme isteyebilirsin. Canlı reklama tıklayarak kontrol yapma.

Politika uyarısının giderildiği veya onay alınacağı garanti edilmez. Ayrıntılı dosya ve ekran listesi: [V55 kılavuzu](V55-ACIK-DERS-REKLAM-KILAVUZU.md).

## Ders anlatımlarının bakımını yapmak

`tools/build-public-lessons.cjs` yalnız `extra-facts-v53.js`, `extra-facts-english.js`, `extra-facts-v45.js` editoryal verilerini okuyup statik dosyaları derler. `node tools/build-public-lessons.cjs` HTML, rota manifesti, Vercel rewrite, sitemap ve SW okuma haritasını aynı listeden üretir. Bu komut uygulama veya reklam çalıştırmaz, ağa/veritabanına bağlanmaz, soru dosyalarına yazmaz. Hazır dosyalar pakete dahildir.

## Önceki sürüm notları (arşiv)

Aşağıdaki notlar eski teslimlerin kaydıdır. V55 için yukarıdaki davranış ve aktarım adımları geçerlidir; eski SQL veya reklam kurulumu bu güncelleme nedeniyle yeniden yapılmaz.

### v54 — Reklam ekranı ve yayıncı içerik kontrolü

Güncel GitHub `main` kaynağı `41fb427b` korunmuştur. Mevcut In-feed yayıncı/slot/layout/biçim ve altı organik ders sıklığı değişmez. `ads-screen.js` tek bir uygunluk kapısıdır: yüklü, okunabilir yayıncı ders akışı dışında SDK ilk yüklemesi ve In-feed başlatma yapılmaz. Sekme/popup/yükleme/boş/hata durumunda manuel reklam alanları kaldırılır; aynı içerik sınırı yeniden başlatılmaz. Gerçek CMP kararı olmadan birim isteği yapılmaz. Ödüllü +5 seçeneği kapalı ve ayrı kalır.

**AdSense panelinde Otomatik reklamlar ayrıca kapatılmalıdır.** SPA sekmelerinin URL'si aynı olduğundan sayfa hariç tutması bu sekmeleri tek tek ayıramaz. Daha önce çalışmış SDK'nın diğer ekranlarda otomatik yerleşim yapmasını uygulama koduyla garanti ederek durduramayız. Bu teslim hesap ayarını değiştirmez veya dağıtım yapmaz. Yasal sayfalar reklamsız kalır. Ayrıntılı denetim ve elle yapılacak adımlar teslimdeki `V54-REKLAM-RAPORU.md` içindedir.

Bu güncelleme **SQL veya Supabase şema değişikliği gerektirmez**; önceki migration'ları yeniden çalıştırmayın. Ders/soru kayıtları, ilerleme, puan/ödül kuralları ve diğer ekran tasarımları aynıdır.

## Korunan v53 içerik ve başarı kuralı bilgileri

Güncel `main` (`fe18c916`) üzerine eklenen kaynak güncellemesi. Eski 935 soru ve derslerin kalıcı kimlik/soru kümeleri korunur. `extra-facts-v53.js` 50 konunun üçer soru varyantını sona ekler; ana akış konu başına yalnız bir kart gösterir. Test ve ücretsiz karma havuz 150 yeni sorunun tamamını kullanabilir. Konular lise düzeyinde, uygun olanlar TYT/AYT/KPSS etiketiyle hazırlanmıştır.

Beş soruda en az üç doğru başarılıdır. Mevcut soru içi tekrarında doğru cevaplanan soru da toplam doğruya bir kez sayılır; mevcut puan indirim formülü değişmez. Başarısız sonuç kırmızı ve “Başarısız” metniyle gösterilir. “Tekrar Dene” aynı beş soru kimliğini/sırasını baştan başlatır; farklı puanlı teste geçiş kalıcı başarısızlık kaydıyla engellenir. Eski tamamlanmış dersler silinmez.

**Sunucu kurulumu:** üst teslim klasöründeki `ICERIK-KATALOG-GOCU.sql`, sonra `TEST-BASARI-GOCU.sql` mevcut v44/v45/v46 altyapısına uygulanmalıdır. Bunlar canlıda çalıştırılmadı. İlk dosya yalnız yeni katalog kayıtlarını ekler, ikincisi mevcut fonksiyonlara dar başarı/ilerleme kontrolleri bağlar; yeni tablo/sütun yoktur. Beklenen altyapı veya fonksiyon metni farklıysa işlem geri alınır. Bu SQL'ler uygulanmadan çevrimiçi puanlı test başlatma engellenir; eski hesap verileri korunur ve ücretsiz alıştırma kullanılabilir.

Kaynaklar, dağılım, kurulum sırası ve kapsam sınırı üst klasördeki `V53-RAPOR.md` ile `KAYNAKLAR.md` içindedir. Deployment veya uzak veri işlemi yapılmadı.

## Korunan v52 reklam ve yasal sayfa bilgileri

Güncel `main` kaynağı (`99e234c`) korunarak hazırlanan kaynak güncellemesidir. Akıştaki mevcut AdSense In-feed birimi değişmedi. Ayrı Ad Manager ödüllü reklam hazırlığı kapalıdır: +5 etiketi yalnız `rewarded-ad-config.js` kaynağından gelir; düğme açıklama açar, reklam veya Sikke üretmez. Eski simülasyon kaldırıldı.

Giriş ve Ayarlar'dan herkese açık Gizlilik Politikası, Kullanım Koşulları ve Telif / İçerik Bildirimi sayfalarına erişilir. Kullanıcı içeriği mülkiyeti devredilmez. Wikimedia lisans doğrulaması ve bilgi alanları korunur/güçlendirilir.

Deployment, Ad Manager bağlantısı ve Supabase değişikliği yapılmadı. V52 için SQL adımı yoktur. Eski sunucu reklam RPC'si doğrudan çağrı riski taşımaya devam edebilir; istemci engeli sunucu doğrulaması yerine geçmez. Ayrıntı ve gelecekteki gerçek entegrasyon ön koşulları: [V52 ödüllü reklam incelemesi](V52-ODULLU-REKLAM.md). Üst teslim klasöründeki `INCELEME-VE-DEGISIKLIKLER.md` doğrulanamayan hizmet ayarlarını ve veri akışını içerir.

## Korunan v50 In-feed entegrasyon bilgileri

Bu klasör uygulamanın web köküdür. Tam paketin üst klasöründe önceki kurulum ön koşulları ve kontrol raporları bulunur. Bu sürüm v49 üzerine hazırlanmıştır. Mevcut akış ve reklam bileşeni kullanılır; framework veya yeni backend eklenmez.

## Gerçek yapılandırma

Kullanıcının verdiği değerler `ads-config.js` dosyasına aynen bağlanmıştır:

```javascript
client: 'ca-pub-2289264236304057'
productionOrigins: ['https://lessogro.vercel.app']
inFeed: {
    enabled: true,
    slot: '5621596912',
    layoutKey: '-6t+ed+2i-1n-4w',
    everyOrganic: 6,
    minOrganicGap: 3,
    maxActiveUnits: 3,
    fillTimeoutMs: 20000
}
```

Bu özet bir yapılandırma alıntısıdır; çalıştırılacak eksiksiz dosya `dersreels/ads-config.js` içindedir. Reklam birimi her oluşturulduğunda bu değerler `ins.adsbygoogle` üzerindeki `data-ad-client`, `data-ad-slot`, `data-ad-layout-key` alanlarına aktarılır; `data-ad-format` değeri `fluid` olarak kalır.

## Aktarma

1. v49 kuruluysa **Lessogro-v50-guncelleme.zip** içindeki `dersreels` dosyalarını uygulamanın web kökündeki karşılıklarının üzerine koy. Yeni `ads-consent.js` dosyasını da ekle.
2. Daha eski sürüm kullanıyorsan tam v50 paketinin `dersreels` içeriğini kullan; güncelleme ZIP'i yalnız v49'dan farkları içerir.
3. GitHub üretim dalına gönder ve Vercel dağıtımının tamamlanmasını bekle. Bu teslim canlı siteye kendiliğinden dağıtım yapmaz.
4. `sw.js` önbelleği v50'ye geçirir. Yeni dosyaların tamamını birlikte yükle.

**Yeni SQL veya Supabase ayarı gerekmez.** Kullanıcı, soru, test, sikke, mürekkep, lig ve hesap eşitleme verileri değişmedi. `kontroller` klasörü çalışma raporudur; uygulamaya yüklenmesi gerekmez.

Tam paketteki SQL dosyaları önceki kurulumun değiştirilmemiş ön koşullarıdır. Çalışan projede bu reklam güncellemesi nedeniyle yeniden çalıştırma. İlk kurulum için mevcut sıra: `dersreels/supabase-online.sql` → `TEST-PUAN-GOCU.sql` → `HESAP-ESITLEME.sql` → `CEVAP-ICERIK-GOCU.sql` → `LIG-DONEM-ODUL-GOCU.sql` → `REHBER-SEZON-GOCU.sql`. Cron ilk kez kurulacaksa özelliği etkinleştirip mevcut `LIG-CRON-KURULUM.sql` dosyasını çalıştır.

## İzin mesajı için kalan AdSense adımı

Kullanıcı Google'ın izin mesajını henüz yayımlamadığını belirtti. v50 gerçek reklam birimini etkin yapılandırır, fakat izin varmış gibi yerel bir değer üretmez.

AdSense → **Gizlilik ve mesajlaşma → Avrupa yönetmelikleri → Mesaj oluştur** bölümünde `lessogro.vercel.app` sitesini seç, sitenin gerçek gizlilik politikası adresini ve mesaj seçeneklerini tamamla, ardından **Yayımla** seçeneğini kullan. Taslak kaydetmek yayımlamak değildir. Google, yayımlanmış mesajı mevcut AdSense site etiketi üzerinden dağıtabilir; ikinci bir AdSense SDK etiketi ekleme.

Yeni `ads-consent.js`, yayımlanan Google mesajının gerçek TCF API'sine bağlanır. `CONSENT_API_READY` yalnız API'nin hazır olduğunu bildirir; izin sayılmaz. Gerçek kullanıcı kararı geldikten sonra:

- İzin belirsiz, reddedilmiş veya sağlayıcı hatalıysa yeni reklam isteği gönderilmez. Normal akış kullanılır.
- TCF kapsamında Google için gerekli cihaz erişimi ve temel reklam amaçları sağlanıyorsa kişiselleştirilmemiş reklam isteği açılabilir.
- Kişiselleştirme için ayrıca gerekli amaç izinleri aranır. İzin değişince aynı sağlayıcıdan güncel karar okunur; yerel tercih reklam izni sayılmaz.
- V55 düzeltmesi: CMP'nin `gdprApplies:false` cevabı tek başına reklam izni sayılmaz. Aynı gerçek olumlu Google/amaç izin kanıtları yoksa istekler kapalı kalır.
- Mevcut bir `LessogroAdConsent` sağlayıcısı varsa yeni adaptör onu değiştirmez. TCF dizgesi üretilmez veya değiştirilmez; son doğrulama Google SDK'sında kalır.

**CMP/izin bilgisi alınamıyorsa reklamlar görünmez.** Mesajı AdSense panelinde yayımlama ve site onayı bu kod tesliminde yapılmış sayılmaz. Site onayı, izin ve reklam doluluğu Google tarafındaki koşullardır.

[Google'ın izin mesajı yayımlama yönergesi](https://support.google.com/adsense/answer/10960768?hl=en) · [Resmî Privacy & Messaging API](https://developers.google.com/funding-choices/fc-api-docs?hl=en) · [Google TCF reklam koşulları](https://support.google.com/adsense/answer/9804260?hl=en)

## Akıştaki sıklık ve güvenli başlatma

- Yaklaşık her **6 normal organik gönderiden sonra 1** reklam yerleşimi oluşturulur. Hızlı soru kartı, boş durum ve tek içerik modalı sayılmaz.
- İki reklam arasında en az **3 normal gönderi** gerekir. Sıklık `ads-config.js` içindeki `everyOrganic` ve `minOrganicGap` ile değiştirilir; üçten küçük aralık korunur ve üçe yükseltilir.
- Aynı anda en fazla **3 reklam kartı** tutulur. Bu sınır toplam üç reklamdan sonra akışı durdurmaz: eski kart sanal pencereden çıktıkça yeni, farklı içerik sınırları için yerleşim devam eder.
- Aynı organik içerik sınırı sayfa ömründe tekilleştirilir. Filtre sıfırlama, tekrar çizim veya sekmeye geri dönme aynı birimi yeniden başlatmaz. Her kart için en fazla bir `push({})` vardır; otomatik yenileme yoktur.
- Ekrana yaklaşık 200 piksel yaklaşınca yüklenir. Gizli sekmede, başka uygulama bölümünde, izin beklerken veya reklam stili hazır değilken istek oluşturulmaz.
- `Sponsorlu` etiketi açıktır. Google'ın reklam öğeleri, doğal oranları ve hedefi korunur. Sahte sosyal sayaç, özel tıklama yakalayıcı veya reklamı örten katman yoktur.
- `unfilled`, `unfill-optimized`, hata veya 20 saniyelik zaman aşımında tüm reklam kartı kaldırılır. 250 pikselden dar kullanılabilir alan da istek olmadan kaldırılır.
- Akış reklamı izlemek veya tıklamak sikke kazandırmaz. Mevcut isteğe bağlı **reklam izle, sikke kazan** kontrolü ayrı kalır.

## Ana script ve ortam sınırlaması

Ortak `index.html` head alanındaki mevcut `ads-site.js` yükleyicisi korunur. Yalnız `https://lessogro.vercel.app` origin'inde, kullanıcının verdiği SDK URL'si `async` ve `crossorigin="anonymous"` ile head içine bir kez eklenir. Aynı publisher SDK'sı zaten varsa tekrar eklenmez. Kartlar SDK yüklemez.

Yerel HTTP/localhost, farklı alan adı ve Vercel Preview adreslerinde gerçek SDK ve reklam isteği yoktur. Auto ads, tam ekran veya sabit kenar reklamı bu sürüm tarafından açılmaz; panelde de bu biçimleri kendiliğinden etkinleştirme.

## v49'a göre değişen uygulama dosyaları

| Dosya | Değişiklik |
| --- | --- |
| `ads-config.js` | Gerçek slot/stil anahtarı, etkin birim ve tek merkezden sıklık ayarı. |
| `ads-consent.js` | Yayımlanmış Google/TCF kararını mevcut izin sözleşmesine bağlayan opsiyonel modül. |
| `ads-site.js` | Eşzamanlı reklam kartı sınırının yapılandırmaya aktarılması; tekil head SDK ve üretim kontrolü korunur. |
| `feed-ads.js` | Sonsuz akışta altılı aralık sürer; toplam sayfa sınırı yerine eşzamanlı kart sınırı ve güvenli bekleyen yerleşimler. |
| `index.html` | Yeni opsiyonel izin modülünün ortak head'e eklenmesi; hata açılışı engellemez. |
| `sw.js` | v50 önbelleği ve yeni yerel modül. |

`app.js`, `course-search.js`, `media-engine.js`, reklam stili, test ve ekonomi kaynakları v49 ile aynıdır.

## Kontroller

Kontrollerde gerçek uygulama dosyaları ve verilen gerçek yapılandırma okunur; Google SDK'sı tıklamasız **Test reklamı** taklidiyle karşılanır. Bütün gerçek uzak trafik engellenir. Canlı reklam tıklaması, canlı gösterim veya Supabase yazımı yapılmaz. Test taklidi uygulama koduna dahil değildir.

Head SDK tekilliği, gerçek `ins` alanlarının tam eşleşmesi, yerel/Preview engeli, izin yok/izin değişimi, altılı sıklık, minimum aralık, sonraki yerleşimlerin devamı, filtre/yeniden çizim tekilleştirmesi, boş reklam kaldırması ve küçük ekranlar raporlanır. CMP adaptörü ayrıca ağsız karar örnekleriyle kontrol edilir.

Gerçek Google reklamının dolacağı, sitenin onaylandığı veya paneldeki izin mesajının yayımlandığı bu kontrollerle varsayılmaz. Canlı reklama tıklayarak test etme.
