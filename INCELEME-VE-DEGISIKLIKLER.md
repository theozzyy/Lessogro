# Lessogro v52 — reklam ayrımı ve yasal sayfalar

## Kaynak ve kapsam

13 Ekim 2026 tarihinde `theozzyy/Lessogro` deposunun `main` dalındaki `99e234c5f70dc4284a5d4e1007db85eda953a244` sürümü esas alındı. Uygulama HTML/CSS ve tarayıcı JavaScript'i kullanan bir PWA; hesap/lig işlemleri mevcut Supabase RPC'leri üzerinden yürütülüyor. React/native proje veya yeni backend eklenmedi.

Son depodaki 519 dosya yerel dosyalarla Git blob kimliği üzerinden eşleştirildi; eksik `ads.txt` ve `.gitkeep` aynı commit'ten alındı. V50 ZIP'i güncel projenin yerine geçirilmedi. Kaynak/lisans katalogları, görsel dosyaları ve eski SQL kayıtları korunuyor. Değişiklikler yalnız bu yerel v52 paketinde; GitHub'a gönderilmedi ve deployment yapılmadı.

## Değişen uygulama dosyaları

| Dosya | Değişiklik |
|---|---|
| `rewarded-ad-config.js` (yeni) | Planlanan ödül tek noktada `rewardCoins:5`; özellik kapalı. Gerçek Ad Manager birim yolu ve doğrulama tanımı boş. |
| `rewarded-ads.js` (yeni) | Ayrı sağlayıcı arayüzü. Bu sürüm reklam SDK'sı, ağ çağrısı, tamamlanma makbuzu veya cüzdan işlemi üretmez. Bayrak tek başına açılması yeterli değildir. |
| `cloze.js`, `cloze.css` | +5 pasif düğmesi yalnız açıklama açar. 2,5 saniyelik simülasyon, reklam başlatma/ödül RPC'leri ve yerel sikke artışı kaldırıldı. Yetersiz bakiye mesajı çalışan reklam ödülü vaat etmiyor. |
| `account-sync.js` | `ad_start` ve `ad_claim` çağrıları engellendi; eski reklam simülasyonu kuyruğu yeniden gönderilmez. Diğer hesap işlemleri korunur. |
| `gizlilik-politikasi.html` | “Veri sorumlusu: Oğuzhan Sart”, gerçek yerel/uzak kayıt ayrımı, kapalı ödül seçeneği, saklama/silme/aktarım ve yaş belirsizlikleri. |
| `kullanim-kosullari.html`, `telif-icerik-bildirimi.html` (yeni) | Kullanıcı hakları, sınırlı barındırma/gösterme izni, e-posta ile kaldırma bildirimi ve lisans koşulları. |
| `index.html` | Giriş ve Ayarlar'da üç yasal sayfaya görünür bağlantı; iki ayrı ödüllü reklam modülü için yerel script sırası. Mevcut ikon sistemi kullanılır. Reklam engelleyicisi bu isteğe bağlı dosyaları engellerse uygulama açılışı durmaz. |
| `vercel.json`, `sw.js` | Üç public sayfa için ayrı rota/cache anahtarı; v52 kabuğu ve yeni dosyalar. Yasal sayfalar uygulamanın index önbelleğini değiştirmez. |
| `media-sources.js`, `media-engine.js` | Wikimedia görsellerinin tüm kullanım yollarında aynı lisans kontrolü; yazar/kaynak/lisans bağlantısı, kırpma ve ShareAlike açıklamaları. |

İlgili tarihî kılavuzların reklam açıklamaları da kapalı +5 hazırlık durumuna getirildi. Tam liste `DEGISEN-DOSYALAR.json` içindedir. Soru, puan, sikke harcama, mürekkep ve animasyon kuralları değiştirilmedi. SQL dosyaları değiştirilmedi; v52 için SQL çalıştırma adımı yoktur.

## İki reklam türü

- Akıştaki AdSense In-feed dosyaları aynen korundu: `ca-pub-2289264236304057`, slot `5621596912`, `fluid`, layout `-6t+ed+2i-1n-4w`. Sıklık yaklaşık altı organik içerikte bir, en az üç organik içerik aralığı olarak kalır. Mevcut üretim alanı ve CMP izin kontrolleri korunur. Mevcut izin sağlayıcısı hazır değilse gösterim garantisi yoktur.
- Akış reklamının yükleme/gösterim/tıklama olayları sikke veya test puanına bağlanmadı.
- Ödüllü düğme +5 planlanan ödülü gösterir, kapalı görünür. Klavye/dokunma ile yalnız şu açıklama açılır: **“Ödüllü reklamlar Ad Manager yapılandırması tamamlandığında açılacak.”** Kapatma/Escape normal kullanıma döner. Reklam isteği ve sikke artışı yoktur.

### Sunucuyla ilgili çözülmemiş sınır

Eski SQL kaynaklarında `lessogro_account_operation` içindeki reklam başlangıç/ödül dalları yalnız başlangıç kaydı ve 2,5 saniye geçmesiyle +10 verebiliyor. Yeni istemci bu yolu kullanmıyor; fakat istemci engeli sunucu erişim kontrolünün yerine geçmez. Bu tanım canlı Supabase'de varsa doğrudan RPC çağrısı riski sürer. Canlı fonksiyon tanımı doğrulanamadı. Supabase değişikliği yasağı nedeniyle bu görevde kapatılmadı; **backend'in güvenli ödül doğrulamasına geçtiği iddia edilmez**. Eski tarihî SQL'leri bu v52 için yeniden çalıştırmayın.

### Gerçek Ad Manager entegrasyonundan önce gerekenler

1. Gerçek Ad Manager ağı, web ödüllü reklam birimi yolu, envanter/talep ve hesap onayları; bu bilgiler verilmedi. AdSense slotu bu alana taşınmamalı.
2. Desteklenen web `REWARDED` biçimi, açık kullanıcı seçimi, kapatma/reddetme ve dolmayan reklamda normal kullanımın devamı. Tıklama hiçbir durumda ödül değildir. [Google web ödüllü reklam örneği](https://developers.google.com/publisher-tag/samples/display-rewarded-ad), [ödül politikası](https://support.google.com/admanager/answer/7496282?hl=en).
3. Gerçek kurulumda kullanılabilir güvenilir doğrulama yöntemi; GPT tarayıcı olayı tek başına güvenli sunucu kanıtı değildir. Web GPT için AdMob SSV varmış gibi varsayılmadı. Sunucu gerçek UID/niyet/makbuzu doğrulayıp tutarı kendisi belirlemeli; cüzdan ve işlem geçmişine aynı makbuzla yalnız bir atomik +5 uygulamalı. Eski simülasyon dalları kapatılmadan ve doğrulama tamamlanmadan bayrak açılmamalı.
4. Gerekli izin/CMP, hedef yaş ve gerçek işlenen veriler kararlaştırılmalı; gizlilik metni güncellenmeli. Ödül uygulama içinde aynı kullanıcıya ait ve devredilemez kalmalı.

## Gerçek veri akışı

- **Uzak hesap:** Supabase Auth sabit UID; hesap test sonuçları/en iyi puan, ders tamamlamaları, sikke işlemleri, mürekkep/tarih, etkinlik/seri, rehber durumu ve çerçeveler mevcut hesap RPC'leriyle eşitlenir.
- **Yerel:** devam eden test/cevap taslağı, beğeni, kaydetme, yorum, avatar, seçili ders ve tema/ses tercihleri tarayıcı kayıtları arasındadır. Yorumlar için buluta gönderme RPC'si ve avatar Storage yüklemesi bulunmadı; tüm cihazlara taşındıkları vaat edilmez.
- **Stüdyo:** mevcut onaylı üretici metin, görsel ve sesi Supabase gönderi RPC'siyle yayımlar. Görsel/ses data URL olarak gönderi verisinin parçası; bu kodda Supabase Storage bucket yüklemesi bulunmadı. Üretici kendi gönderisini silebilir.
- **Yerel cache:** UID kapsamlı hesap snapshot ve bekleyen işlemler çıkışta silinmez. Tarayıcı site verilerini temizlemek yerel kayıtları siler, sunucu hesabını silmez. Service Worker eski uygulama kabuklarını güncellemede temizler; mevcut cache için genel süre yok. Medya metadata cache'i yedi günlük geçerlilik ve en fazla 96 kayıt kullanır; bu süre hesap saklama süresi değildir.
- **Harici:** Supabase; Vercel; Google reklam/izin; Wikimedia/Wikipedia görsel/API; Unsplash ve jsDelivr SDK istekleri teknik bağlantı verisi iletebilir. AdSense site betiği birim izninden önce yüklenebildiği için “izin öncesi hiçbir Google bağlantısı yok” iddiası yapılmadı. Üç yasal sayfa reklam/uygulama/kimlik doğrulama betiği yüklemez.

## Doğrulanan hizmet durumu ve bilinmeyenler

| Konu | Bulgular / gereken bilgi |
|---|---|
| Supabase bölgesi | Dashboard oturum açma ekranına yönlendirdi. Gerçek bölge, plan, log, backup/PITR, export ve canlı SQL erişilemedi. Project Settings bölge/plan, Logs saklama ve Backups/PITR ayarları gerekir. Bölge koddaki proje adresinden tahmin edilmedi. |
| Vercel | Proje ekranında Hobby, üretim `99e234c` Ready görüldü. Logs seçili son 30 dakikada kayıt göstermiyordu; bu, hiç log tutulmadığını kanıtlamaz. Analytics ekran bağlantısı etkinleştirme öneriyordu. Log Drains, Firewall/log saklama, tüm işleme ülkeleri ve sözleşmeler ayrıca doğrulanamadı. |
| Aktarım güvencesi | Lessogro adına kabul/imza edilmiş DPA, KVKK standart sözleşmesi veya başka aktarım güvencesi/bildirim kaydı kaynaklarda bulunmadı. Sağlayıcının kamu belgesi Lessogro'nun güvencesini kanıtlamaz. Kabul edilen sözleşmeler ve varsa imza/bildirim kaydı gerekir. |
| Saklama | Hesap, lig arşivi, güvenlik günlüğü, yedek/export ve başvuru e-postaları için kesin süre/silme planı yok. Bu veri türlerinin süreleri ve yedekten silme/anonimleştirme işlemi netleştirilmeli. |
| Hesap silme | Uygulama içi hesap silme RPC/ekranı ve genel telif bildirme formu yok; talepler e-posta ile. Eski SQL'de gönderi FK'si cascade değil, bazı lig arşivleri FK'siz; hesap silinince tüm içerik/arşivlerin otomatik silindiği varsayılmadı. Canlı tanımlar ve arşiv anonimleştirme planı gerekir. |
| Yaş | Belgelenmiş hedef yaş, yaş doğrulaması veya ebeveyn akışı yok. Eğitim içeriği çocuk hedefi kanıtı değildir. Hedef yaş, çocuk/genç kullanım ve uygun reklam yaş işlemleri yayıncı tarafından netleştirilmeli. CMP tek başına çocuk uyumunu kanıtlamaz. |
| İsim | “Oğuzhan Sart” kullanıcı tarafından sağlandı; tam yasal ad olduğu bağımsız doğrulanmadı. Şirket adı eklenmedi. |

Supabase DB/Auth/yedek bölgesi tüm hizmet faaliyetlerinin aynı ülkede kaldığını garanti etmez; bazı log/telemetri/destek işlemleri farklı yerlerde olabilir. Projeye özel bilgi gerekir. [Bölge belgeleri](https://supabase.com/docs/guides/platform/regions), [veri yerleşimi açıklaması](https://supabase.com/legal/privacy-resources/data-residency-and-transfers-faq), [günlükler](https://supabase.com/docs/guides/observability/logs), [yedekler](https://supabase.com/docs/guides/platform/backups), [Vercel gizlilik](https://vercel.com/legal/privacy-notice), [Vercel log sınırları](https://vercel.com/docs/logs/runtime).

**Koşullu yükümlülük:** KVKK standart sözleşmesi kullanılıyorsa imzalanmasından itibaren beş iş günü içinde Kuruma bildirim gerekir. Lessogro'da bu sözleşmenin kullanıldığı veya bildirildiği doğrulanmadı. AB SCC veya genel DPA bunu kendiliğinden kanıtlamaz. [Kurum duyurusu](https://www.kvkk.gov.tr/Icerik/8170/Yurt-Disina-Kisisel-Veri-Aktariminda-Kullanilacak-Standart-Sozlesmelerde-Dikkat-Edilmesi-Gereken-Hususlara-Iliskin-Kamuoyu-Duyurusu).

Google/CDN teknik veri açıklamaları: [Google partner verileri](https://policies.google.com/technologies/partner-sites?hl=tr), [Wikimedia politikası](https://foundation.wikimedia.org/wiki/Policy%3APrivacy_policy/en), [jsDelivr politikası](https://github.com/jsdelivr/jsdelivr/blob/master/Privacy%20Policy.md). Yaş ayarları ayrıca değerlendirilmelidir: [Google yaş işlemi yönergesi](https://support.google.com/adsense/answer/3248194?hl=en).

## Telif ve medya

Kaynak bağlantısı tek başına kopyalama izni olarak gösterilmiyor. Kullanıcı içerik mülkiyeti devredilmez; izin yalnız hizmette barındırma/gösterme ve gereken teknik işleme içindir. Telif/kişilik hakkı kaldırma bildirim yolu `lessogro@gmail.com`; olmayan otomatik başvuru/kaldırma işlevi vaat edilmez.

Wikimedia hazır URL, önbellek, API, önizleme ve görsel/video yollarında aynı doğrulama kullanılır. CC BY/CC BY-SA sürüm ve resmî bağlantısı, yazar, kaynak dosya eşleşmesi; CC0/PD bağlantısı kontrol edilir. Bilinmeyen/eksik/uyuşmayan kayıt açılmaz; geçerli metadata çözülene kadar mevcut şema kullanılır. Yazar/kaynak/lisans kayıtları ve cevap öncesi kaynak gizleme korunur; bilgi alanında kadraj/kırpma ve ShareAlike açıklaması vardır.

Mevcut yedi kayıtta “CC BY-SA 3.0” etiketi / 2.5 bağlantısı çelişiyor: `legacy-10119`, `legacy-10135`, `science-astronomi-isik-yili`, `science-astronomi-gunes-tutulmasi`, `science-biyoloji-lizozom`, `science-fizik-kondansator`, `science-fizik-transformator`. Kayıtlar tahminle yeniden lisanslanmadı, silinmedi. Geçerli ve tutarlı metadata olmadan görsel yüklenmez. Tüm dosyaların hak durumu tek tek doğrulanmış değildir. [Wikimedia yeniden kullanım](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Sayfalar ve kontrol kapsamı

- Canlı **https://lessogro.vercel.app/gizlilik-politikasi** oturum açmadan okunabildi. Canlı sürüm eski metindir; bu v52 değişiklikleri yayımlanmadı.
- Yeni `/kullanim-kosullari` ve `/telif-icerik-bildirimi` için HTML ve Vercel rewrites hazır. Bu görevde yeni sayfaların canlıda yayımlandığı iddia edilmez. Giriş ve Profil → Ayarlar bağlantıları source içinde eklendi; dosyalar uygulama auth katmanından bağımsızdır.
- Dosya farkları ve kaynak yolları salt okunur incelendi. Değişen yedi JavaScript dosyasının çalıştırılmadan yapılan sözdizimi denetimi başarılı: `account-sync.js`, `cloze.js`, `media-sources.js`, `media-engine.js`, `rewarded-ad-config.js`, `rewarded-ads.js`, `sw.js`. Çalışan uygulama/test senaryosu veya reklam tıklama/gösterim testi yapılmadı. Gerçek/fake reklam, sahte tamamlanma/ödül, Ad Manager bağlantısı, SQL çalıştırma ve deployment yoktur.
- Bu inceleme hukuki uygunluk belgesi değildir; belirsiz hizmet ayarları ve gerçek sözleşme/saklama/yaş bilgileri tamamlanmalıdır.
