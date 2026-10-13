# Lessogro v49 — AdSense site kodu ve hazır In-feed entegrasyonu

Bu klasör uygulamanın web köküdür. Tam paketin üst klasöründe kontrol raporları ve önceki kurulum ön koşulları bulunur. Bu sürüm v48 üzerine hazırlanmıştır. Test, lig, hesap eşitleme, sikke, mürekkep, rehber, içerik ve animasyon dosyaları korunmuştur.

**Üretim adresi:** `https://lessogro.vercel.app`

**Şu an In-feed reklam gösterilmez.** Gerçek reklam birimi kodu henüz paylaşılmadığı için `inFeed.enabled: false`, `slot: ''` ve `layoutKey: ''` bırakılmıştır. Sponsorlu kart, reklam birimi isteği veya geliştirme yer tutucusu uygulamaya eklenmez. Publisher kimliği kullanıcının verdiği `ca-pub-2289264236304057` değeridir.

## 1. Dosyaları projeye aktar

- v48 kullanıyorsan güncelleme ZIP'indeki `dersreels` dosyalarını web kökündeki karşılıklarının üzerine yaz. Yeni dosyaları da ekle; eski işlevlerin altına ikinci kopya yapıştırma.
- Tam paket kullanıyorsan `dersreels` klasörünün içi web köküdür. Mevcut GitHub/Vercel klasör yapını koru.
- GitHub üretim dalına gönderildikten sonra Vercel dağıtımının tamamlanmasını bekle. Kodun yerel dosyada bulunması canlı siteye gönderildiği anlamına gelmez.
- `kontroller` klasörü yalnız rapor ve ekran görüntüsüdür; uygulamanın çalışması için GitHub'a veya web köküne koyman gerekmez.
- **Bu reklam güncellemesi için yeni SQL, Cron veya Supabase anahtarı gerekmez.** Tam paketteki mevcut SQL dosyaları önceki sürümlerin değiştirilmemiş ön koşullarıdır; reklam eklemek için yeniden çalıştırma. Güncelleme ZIP'inde SQL yoktur.

Yalnız Supabase'i ilk kez kuranlar için önceki kurulum sırası korunmuştur: `dersreels/supabase-online.sql` → `TEST-PUAN-GOCU.sql` → `HESAP-ESITLEME.sql` → `CEVAP-ICERIK-GOCU.sql` → `LIG-DONEM-ODUL-GOCU.sql` → `REHBER-SEZON-GOCU.sql`. Cron henüz kurulmamışsa önce Supabase Cron'u etkinleştir, ardından mevcut `LIG-CRON-KURULUM.sql` dosyasını çalıştır. Çalışan projede bu sırayı reklam güncellemesi nedeniyle yeniden uygulama.

## 2. Ortak head ve üretim sınırlaması

`index.html` içindeki ortak `<head>`, `ads-config.js` ve `ads-site.js` dosyalarını bir kez yükler. `ads-site.js` yalnız tam üretim origin'i eşleştiğinde aşağıdaki site kodunu aynı `<head>` içine bir kez ekler:

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2289264236304057"
        crossorigin="anonymous"></script>
```

SDK, bileşenlere veya `<body>` içine eklenmez. Aynı publisher kodu varsa yeniden oluşturulmaz; çakışan publisher veya birden fazla site kodu varsa yükleme durur. Ortak head ayrıca AdSense'in desteklediği sahiplik meta etiketini içerir:

```html
<meta name="google-adsense-account" content="ca-pub-2289264236304057">
```

`localhost`, HTTP, başka alan adları ve Vercel Preview adresleri üretim listesinde değildir. Bu ortamlarda Google SDK'sı bile yüklenmez. `productionOrigins` listesine wildcard, Preview alanı veya yerel adres ekleme. Kod web PWA içindir; native bir hedef ortaya çıkarsa AdSense bu hedefte açılmaz.

Üretimde site kodu doğrulama için yüklenebilir; gerçek In-feed birimi ve izin kararı hazır değilken `pauseAdRequests = 1` uygulanır. Reklam engelleyici, Google SDK hatası veya reklam stilinin yüklenememesi uygulamanın açılışını durdurmaz. Reklam stili başlangıç çizimini bekletmeden yüklenir; stil hazır değilse sponsorlu kart oluşturulmaz.

**Otomatik reklam biçimleri bu kodla açılmadı.** AdSense panelinde Auto ads'ı kapalı tut. Tam ekran, sabit kenar veya uygulamayı örten reklam eklenmedi. Site kodu tek başına bir akış gönderisine In-feed birimi yerleştirmez.

## 3. Gerçek In-feed kodunu alınca

AdSense → **Reklamlar → Reklam birimine göre → In-feed** ekranını aç. Otomatik tarama akışı bulamadığı için manuel stil oluşturabilir, panelde mobil genişlik önizlemesini kullanabilirsin. Kaydedip **Kodu al** seçeneğindeki kodun tamamını paylaş.

Gereken değerler, Google'ın gerçek kodundaki `data-ad-slot`, `data-ad-layout-key` ve publisher bilgisidir. `data-ad-format="fluid"` olan In-feed birimini kullan. Başka bir reklam türünün slotunu bu alana koyma. Kod gelmeden değer üretme veya `enabled` değerini açma.

Tek yapılandırma noktası `ads-config.js` dosyasıdır. Gerçek kod ve izin entegrasyonu tamamlanınca bu dosyadaki `inFeed` alanları güncellenir. Sıklık da buradadır:

- `everyOrganic: 6`: yaklaşık altı normal gönderiden sonra bir yerleşim.
- `minOrganicGap: 3`: iki yerleşim arasında en az üç normal içerik. Daha küçük ayar koruma tarafından üçe yükseltilir.
- `maxUnitsPerPage: 3`: sayfa ömründe en fazla üç yerleşim; otomatik reklam yenileme yoktur.
- `fillTimeoutMs: 20000`: cevap gelmeyen reklam kartı kaldırılır.

## 4. İzin/çerez durumu

Mevcut projede bir reklam CMP'si veya çerez izin sağlayıcısı bulunmadı. Bu sürüm böyle bir sağlayıcı kurulmuş gibi davranmaz. `LessogroAdConsent` köprüsü yoksa veya hata verirse reklam birimi istekleri kapalı kalır. Yerel uygulama tercihi reklam izni sayılmaz.

Mevcut veya daha sonra kurulacak gerçek izin sağlayıcısının adaptörü şu sözleşmeyi sağlamalıdır:

- `window.LessogroAdConsent.getState()`: güncel karar olarak iki boolean döndürür: `adRequestsAllowed` ve `personalizedAdsAllowed`.
- `window.LessogroAdConsent.subscribe(callback)`: karar değiştiğinde callback'i çağırır; varsa abonelikten çıkma işlevi döndürür.
- Köprü sonradan eklenirse `lessogro:ad-consent-ready` olayı yayınlanır. Olayın içeriği izin sayılmaz; modül gerçek sağlayıcının `getState()` sonucunu tekrar okur.

Bu köprü bir CMP değildir ve tek başına izin şartlarını karşılamaz. Google'ın gerekli bölgeler için sertifikalı CMP şartını sağlayan gerçek sağlayıcıyla bağlanmalıdır. İzin olmadan reklam açmak için sabit `true` döndüren bir adaptör ekleme. İzin geri alındığında yeni istekler durur ve akıştaki reklam kartları kaldırılır.

## 5. Akışın çalışma biçimi

- Yalnız ana akışın normal gönderileri sayılır. Hızlı sorular, boş durumlar ve tek içerik modalı reklam sıklığını artırmaz.
- Yeterli normal içerik yoksa reklam eklenmez. Ders filtresi, sıralama ve kullanıcı içerik kayıtları değişmez.
- Yerleşim organik karttan sonra ayrı `.feed-ad` bileşeni olarak oluşturulur. `Sponsorlu` etiketi görünürdür; beğeni, yorum, kaydetme, paylaşım veya uydurma sosyal sayaçları yoktur.
- Ekrana yaklaşık 200 piksel yaklaşınca gerçek Google birimine yalnız bir kez `push({})` yapılır. Organik içerik sınırı sayfa ömründe tekilleştirilir; filtre sıfırlaması aynı yerleşimi tekrar istemez.
- Google kendi iframe/creative öğelerini ve hedefini yönetir. Uygulama reklam öğelerini taklit etmez, tıklamaları yakalamaz veya bir yönlendirme katmanı oluşturmaz.
- Reklamın doğal yüksekliği korunur; görsel/video 9:16'ya zorlanmaz. In-feed için kullanılabilir genişlik 250 pikselden azsa kart istek göndermeden kaldırılır.
- `unfilled`, `unfill-optimized`, yükleme hatası veya zaman aşımında kart tamamen kaldırılır. Görünen normal içerik konumu korunur; tıklanabilir sahte kart kalmaz.
- Medya ön yüklemesi reklamı atlayıp sonraki beş içerikle devam eder. Kaydırma yönü hesabı ve klavyeyle kart geçişi değişken reklam yüksekliğini dikkate alır.
- Akış reklamı sikke veya başka ödül kazandırmaz. Mevcut isteğe bağlı ödül kontrolü bu entegrasyondan ayrıdır; mevcut projedeki demo davranışı olduğu gibi korunmuştur. Bu değişiklik gerçek ödüllü reklam SDK'sı kurmaz.

## 6. AdSense panelinde son adımlar

Vercel üretim dağıtımı tamamlandıktan sonra AdSense → **Siteler → lessogro.vercel.app** üzerinden kod/sahiplik doğrulamasını yap ve site incelemesini iste. Gerekirse eklenen meta etiketiyle doğrulama yöntemini seç.

**Site onayı ve gerçek In-feed reklam biriminin hazır olması ayrı gerekliliklerdir.** AdSense onayı gelmeden reklamların görünmesi garanti değildir. Onay ve birim hazır olsa da izin, reklam engelleyici veya doluluk koşulları nedeniyle her yerleşimde reklam gelmeyebilir.

Resmî Google kaynakları:

- [Siteyi bağlama ve incelemeye gönderme](https://support.google.com/adsense/answer/7584263?hl=en)
- [In-feed reklam birimini manuel oluşturma ve önizleme](https://support.google.com/adsense/answer/9274643?hl=en)
- [In-feed yerleşimi ve minimum boyut/aralık](https://support.google.com/adsense/answer/9189037?hl=en)
- [Dolmayan reklamları yönetme](https://support.google.com/adsense/answer/10762946?hl=en)
- [Reklam isteklerini duraklatma](https://support.google.com/adsense/answer/7670312?hl=en)
- [Google'ın CMP gereksinimleri](https://support.google.com/adsense/answer/13554116?hl=en)

## 7. Değişen uygulama dosyaları

| Dosya | Değişiklik |
| --- | --- |
| `index.html` | Ortak head yükleyicileri, doğrulama meta etiketi, opsiyonel reklam stili ve modülü; reklam hataları açılışı engellemez. |
| `ads-config.js` | Üretim origin'i, gerçek publisher ve boş/kapalı In-feed ayarları. |
| `ads-site.js` | Tekil SDK yükleme, üretim/izin kontrolü ve güvenli hata durumu. |
| `feed-ads.js` | Seyrek yerleşim, yakınlık yüklemesi, tekilleştirme ve dolmayan kartın kaldırılması. |
| `feed-ads.css` | Koyu temaya uygun sponsorlu kart; doğal reklam boyutlarını korur. |
| `app.js` | Normal gönderi ekleme, aktif kart, kaydırma ve sanal pencere bağlantıları. |
| `course-search.js` | Değişken reklam yüksekliğiyle seçili ders baloncuğunun kaydırma hesabı. |
| `media-engine.js` | Reklamı atlayıp sonraki beş gerçek görseli ön yükler. |
| `sw.js` | Yeni yerel dosyaların v49 önbelleği; Google reklam trafiği önbelleğe alınmaz. |

## 8. Yapılan kontroller ve sınırlar

Gerçek reklam ağı ve uzak veri tabanı trafiği engellenerek tarayıcı kontrolleri yapıldı. Reklam senaryolarında yalnız izole, tıklamasız **Test reklamı** taklidi kullanıldı; bu taklit uygulama dosyalarında değildir. Gerçek reklam tıklaması yapılmadı.

Kontroller: yerel/Preview engeli, üretim ve boş slot, tek head SDK'sı, izin yok/izin geri alma, seyrek yerleşim, yaklaşınca tek istek, dolmama/zaman aşımı, dar ekran, doğal yüksek reklam, filtre tekilleştirmesi ve engellenmiş SDK ile uygulama açılışı. Mevcut 935 sorunun cevap öncesi görsel koruması ve Haftalık Lig davranışı da yeniden kontrol edildi.

`kontroller` raporları sonuçları ve ağ kısıtlamasını açıkça belirtir. Gerçek Google creative'i, doluluk, site onayı, canlı Vercel dağıtımı ve canlı Supabase bu yerel kontrollerde doğrulanmış sayılmaz. AdSense'in manuel birim önizlemesini kullan; canlı reklamı tıklayarak test etme.
