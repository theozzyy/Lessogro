> Bu V64 çalışma kaydı tarihçedir. Güncel Android ve marka durumu için KONUPIK-ANDROID-V65.md esas alınır.

# Lessogro · Play hazırlığı V64

19 Ekim 2026. Kaynak hazırlığıdır; yayın veya Play onayı değildir.

## Kullanıcının doğruladığı bilgiler

- Hedef kitle: **16–17 ve 18+**. 13–15 seçilmeyecek. Yaş tanımı, yaş doğrulama mekanizması değildir.
- Veri sorumlusu adı: **Oğuzhan Sart**, iletişim: **lessogro@gmail.com**. Resmî kimlik belgesi incelenmedi; isim kullanıcı beyanıdır.
- Mevcut Android projesi veya kalıcı applicationId bulunamadı. Eski öneri uygulanmadı. V65 için kullanıcı **KonuPik / com.konupik.app** kimliğini onayladı; Play kullanılabilirliği doğrulanmadı.
- Yedekleme/saklama ve aktarım sözleşmeleri kullanıcı tarafından bilinmiyor. Tamamlanmış gibi doldurulmadı.

## Mevcut teknik durum

Vanilla HTML/CSS/JS, Supabase Auth/Postgres ve Vercel statik web/PWA. Android hazırlığı Capacitor 8.5.3 kullanır; uygulama dosyaları ve Supabase JS SDK'sı `www/` içine yerel paketlenir. Uzak siteyi başlangıç sayfası yapan `server.url` yoktur. Web AdSense/CMP dosyaları Android kopyasına alınmaz; AdMob veya başka reklam SDK'sı eklenmez. Normal web In-feed yayıncı/slot kimlikleri korunur. Ödüllü +5 sikke kapalıdır.

API 36 ve JDK 21 çalışma alanında hazırlandı. `android/` projesi, AAB, imza ve gerçek cihaz kontrolü henüz yoktur: paket kimliği onayı beklenir. Araçların kurulmuş olması çalışan Android paketinin doğrulandığı anlamına gelmez.

## Android üretim akışı

1. Kalıcı paket kimliğini onaylat; Play Console'da mevcut kayıtlarla çakışmadığını kontrol et.
2. Node >=22.21.1, JDK 21, Android SDK platform 36 ve Build Tools 36.0.0 ile `npm ci`.
3. `npm run android:init -- ONAYLANAN_PAKET_KIMLIGI`. Komut açık kimlik argümanı olmadan çalışmaz. Yerel uygulamayı paketler, Capacitor Android kaynaklarını oluşturur; compile/target API 36 ayarlar, mevcut Lessogro simgesini kullanır, cleartext trafiğini ve Android uygulama yedeklemesini kapatır. İmzalama betiğini bağlar.
4. `npm run android:debug`: yalnız debug APK. `npm run android:bundle`: release AAB. Sonuç `android/app/build/outputs/` altındadır. İmza ortam değişkenleri yoksa release **imzasızdır ve Play'e yüklenebilir teslim sayılmaz**.
5. İmzalı üretimde ortamdan `LESSOGRO_KEYSTORE` (mutlak dosya yolu), `LESSOGRO_STORE_PASSWORD`, `LESSOGRO_KEY_ALIAS`, `LESSOGRO_KEY_PASSWORD` sağla. Gizli değerler komuta, kaynağa veya GitHub'a yazılmaz. Anahtar yoksa sahibi güvenli yerde oluşturup yedeklemeli; bu görevde kullanıcı adına kalıcı imza anahtarı oluşturulmadı. AAB imzasını JDK `jarsigner -verify` ile kontrol et. Sürüm kodunu önceki Play sürümünden büyük seç; mevcut Play kaydı doğrulanmadı.
6. API 36 cihaz/emülatörde soğuk açılış, çevrimdışı açılış, gerçek e-posta/parola oturumu, hesaplar arası geçiş, 2/5 başarısız tekrar ve 3/5 başarı, senkronizasyon, geri tuşu, güvenli alanlar, paylaşım, video altyazı/ses, hesap silme ve UGC akışlarını doğrula. Bu kontroller bu teslimde yapılmış sayılmaz.

Android'de e-posta doğrulama/şifre sıfırlama bağlantıları mevcut HTTPS web alanına gider; native özel URL şemalı deep link kurulmuş veya doğrulanmış değildir. E-posta işlemini webde tamamladıktan sonra uygulamada parola ile giriş gerekir. Android bağlantı ve dosya seçici davranışı cihazda ayrıca denenmelidir. Tarayıcıdaki web davranışının çalışması native doğrulama değildir.

## Hesap silme ve UGC: önce sunucu hazırlığı

Kaynak migration: `supabase/migrations/20261019165453_play_account_safety.sql`. **Canlıda uygulanmadı.** Hazır kullanıcıları silen kurulum komutu içermez; kullanıcı kendi silme RPC'sini açık onay ve son beş dakika içinde parola doğrulamasıyla çağırdığında kendi hesabını siler. Aktif Supabase oturumu ve sabit kullanıcı UUID'si doğrulanır; başka hesabın kimliği payload'dan seçilemez. Mevcut öğrenme/cüzdan FK CASCADE ilişkileri ve FK'siz lig kayıtları incelendi; bu kayıtlar, gönderiler, oturumlar ve ilgili hesap verileri temizlenir. Storage dosyası varsa silindi diye davranmak yerine işlem reddedilir; güvenli dosya temizleme servisi eklenmeden bu yol tamamlanmış sayılmaz. Denetim sırasında Storage nesne sayısı sıfırdı.

Migration; koşul kabulü, içerik/kullanıcı bildirimi, engelleme ve yetkili moderasyon kayıtlarını özel şemada RLS ile tutar. Normal hesaplar doğrudan bu tablolara erişmez. Bildirim tekrarlarında aynı istek UUID'si ikinci kayıt üretmez. Moderatör yetkisi kullanıcı metadata'sından alınmaz; özel `safety_moderators` tablosundaki sahibi tarafından doğrulanmış kullanıcı kimlikleriyle verilir. Şu an moderatör atanmış veya günlük moderasyon yapılmaya başlanmış değildir. Sahibi günlük kuyruk incelemesi, acil ihlal başvuruları, karar kaydı ve itiraz e-postası işleyişini kurmalıdır. Hazır ders bildirimi içerik kaydını otomatik silmez; editör incelemesi gerekir.

Güvenli sıra: proje/yedekleme doğrulaması → aynı sunucu şemasının test ortamında migration kontrolü → yetkili sahibi tarafından sunucu kurulum kararı → moderatör kimliği atama → gerçek test hesabıyla silme ve moderasyon uçtan uca denemesi → web/Android sürüm hazırlığı. Bu görevde canlı DDL, canlı hesap silme veya yayın yapılmadı. RPC yoksa arayüz başarı uydurmaz; e-posta başvurusunu gösterir.

`/hesap-silme` için Vercel kaynak yönlendirmesi ve girişsiz sayfa hazır. Dağıtım yapılmadığından yeni URL'nin canlı çalıştığı doğrulanmadı. Play'e **çalışan** harici URL verilmesi için ileride yayın ve oturumsuz URL kontrolü gerekir. Yedekler ve başka cihazların çevrimdışı kopyaları anında silinmiş sayılmaz.

## İçerik ve hak denetimi

Başlangıç: 1.561 aktif akış kartı, 2.525 soru, 475 beş soruluk test. İlk V64 partisi: **12 kart, 30 soru, 6 test**, altı kursta ikişer kart/birer test. Güncel kaynak toplamı **1.573 kart, 2.555 soru, 481 test**. 10.000 hedefe göre **8.427 kart eksik**. Bu parti bütün kurslara dengeli dağıtılmış 10.000 kartın tamamlandığı anlamına gelmez.

Eski soruların tüm alanları ve eski testlerin sırası/kimlikleri karşılaştırıldı; değişmediler. Yeni bilgiler özgün cümlelerle yazıldı. Matematik: doğrusal uygun bölge; fizik: potansiyel eğimi ve kararlılık; kimya: Arrhenius eksen ölçeği; teknoloji: üç değerli mantık/WHERE–CHECK ayrımı; tarih: Roma nesnelerinde temsil ve kanıt sınırı; sanat: suluboya kenarı/kâğıt ışığı. Sadece kimyanın gerçekten ilgili konusuna AYT etiketi verildi; diğerleri Lise olarak tutuldu. Beş soruluk mevcut 3 doğru başarı kuralı korunur.

Dosya sahipliği/hash denetiminde 1.573 ayrı dosya, sıfır eksik dosya, sıfır birebir metin/dosya/hash/kaynak kimliği tekrarı bulundu. Bu, bütün eski hakların ve semantik benzersizliğin bağımsız hukuk incelemesi değildir. **622 eski kartın bilgi kaynak URL'si eksik**; bu kayıtlar silinmedi veya yeniden yazılmadı. Eski CC BY-SA kayıtlarının dağıtım/uyarlama yükümlülükleri ve tüm eski kaynaklar ayrıca incelenmeden “tüm katalog yayına hazır” denemez. 10.000 hedefi için dosya eşleşmesi oranı %15,73; bağımsız hak/faktör incelemesi oranı değildir.

Yeni 4 müze dosyası kendi resmi eser sayfasında Public Domain, API'sinde isPublicDomain=true ve Met Open Access CC0 koşullarıyla doğrulandı; canlı kişi/marka görseli değil. 8 soyut konuya özgü şema üretildi; ikisinin hareketli videosunun posteri ana görseldir. Her biri farklı dosya/kaynak kimliğine sahiptir. Envanter: `media-license-inventory-v64.json`; erişilebilir atıflar: `gorsel-lisanslari-v64.html`; özgün üretim kaydı: `ORIGINAL-DIAGRAMS-V64.html`; resmi eser metadata kanıtları: `media-evidence-v64/`.

Yeni Türkçe sesli videolar: `assets/video-v64/uygun-bolge.mp4` (38,76 sn), `sql-belirsizlik.mp4` (40,16 sn). Gerçek H.264/AAC 540×960/24fps dosyaları; altyazı, döküm, WAV ve dosya hak/hash envanteri yanlarında. Genel yapay Türkçe ses kullanıldı, kişi taklidi yapılmadı. Görüntüler özgün animasyon; gerçek çekim olarak sunulmaz. Çözücüyle dosyaların baştan sona açıldığı kontrol edildi. Doğal Türkçe telaffuz ve öğreticilik için son insan dinleme onayı yine gerekir.

`V64-ICERIK-KATALOG.sql` yalnız bu partinin yeni katalog INSERT'lerini içerir; çakışmada durur, aynı kayıt yeniden çalışınca kopyalanmaz. **Canlıya aktarılmadı:** yedek/PITR paneli oturum açma sayfasına yönlendi, gerçek saklama ayarları doğrulanamadı. Yeni kartlar yerel kaynak arayüzünde görünür; yeni testlerin canlı hesap RPC'siyle kabulü katalog aktarılmadan tamamlanmış sayılmaz. Kullanıcı geçmişine/şemaya içerik aktarımı adı altında dokunulmadı.

## Saklama / yurt dışı aktarımı: eksik gerçek bilgiler

Supabase Lessogro proje ref: `dodrflkwjekldjipgbqd`, birincil bölge `eu-west-2` (**Londra**). Bölge, bütün alt işleyenlerin veya günlüklerin yalnız orada işlendiğinin kanıtı değildir. Vercel'e özgü işlem/günlük konumu, Supabase planı/yedek saklama/PITR, dışa aktarılmış yedekler, e-posta destek kayıtlarının silme süresi ve kabul edilmiş aktarım sözleşmeleri **doğrulanamadı**. Sağlayıcının kamuya açık DPA'sı, Lessogro adına imza/bildirim yapıldığını göstermez.

Sahibinden gerekenler: Supabase Database → Backups ve Logs ayarları/plan bilgisi; Vercel proje/hesap log saklama ayarları ve ilgili sözleşmeler; kabul edilmiş DPA/aktarım ekleri, varsa KVKK standart sözleşme ve bildirim kaydı; destek e-postası ve harici yedek silme süreci. Standart sözleşme yöntemi kullanılıyorsa imzalar tamamlandıktan sonra beş iş günü içinde Kuruma bildirim yükümlülüğü resmi açıklamada yer alır; bunun Lessogro için yapıldığı doğrulanmadı. Verilen adın tam yasal ad olduğu belgeyle doğrulanmadı.

## Play Console beyan taslağı — doğrudan gönderilecek kesin form değildir

| Alan | Kaynaktan görülen durum / gereken kontrol |
|---|---|
| Hedef kitle | 16–17, 18+. 13–15 seçme. Yaş doğrulama yok. |
| İçerik derecelendirme | Gerçek eğitim/UGC özellikleriyle IARC anketini sahibi doldurmalı; derece uydurulmadı. |
| Reklamlar | Hazırlanan Android paketi web reklam JS'sini dışlar, reklam SDK'sı yok, +5 kapalı. Son AAB'de kontrol sonrası Android için reklamsız beyanı değerlendir. Webdeki AdSense ayrı davranıştır. |
| Toplanan kişisel bilgiler | E-posta, kullanıcı adı ve kullanıcı UUID'si Supabase'e hesap işlevi için iletilir. Parola Auth hizmetine gönderilir; destek formuna yazılmaz. |
| Uygulama etkinliği | Test sonuçları/ilerleme, kaynak işlemleri ve lig/etkinlik bilgileri sunucuda. Yeni koşul kabulü, rapor/engel/moderasyon kurulduğunda bunlar da ilgili beyana dahil. |
| Kullanıcı içeriği | Onaylı üreticinin metin, görsel ve isteğe bağlı sesi paylaşılır. Fotoğraf/video ve ses dosyası beyanları gerçek yükleme davranışına göre değerlendirilmeli. Yorum/beğeni/kaydetme/avatar mevcut sürümde yereldir; sunucuya yayımlanmış gibi beyan etme. |
| Teknik veriler | Supabase ve hosting bağlantıları IP/istek bilgisi işleyebilir. Ayrı tanılama SDK'sı eklenmedi. Sağlayıcı günlükleri doğrulanmadan “hiç teknik veri yok” deme. |
| Paylaşım | Hizmet sağlayıcı işleme istisnaları Google tanımına ve gerçek sözleşmelere göre değerlendirilmeli. Otomatik “paylaşım yok” seçilmedi. Kullanıcının açıkça yayımladığı içerik ve lig görünürlüğü ayrıca açıklanır. |
| Şifreleme | Uygulama HTTPS API kullanır; Android cleartext kapatılacak. AAB ve trafik kontrolü tamamlanmadan mutlak “tüm veri güvenli” iddiası yok. |
| Silme | Girişsiz `/hesap-silme` ve uygulama içi kontrol kaynakta var; RPC kurulumu, gerçek uçtan uca deneme ve canlı web URL'si yayın öncesi şart. |
| İzinler | Native proje oluşturulunca birleştirilmiş manifest kontrol edilecek. INTERNET beklenir; kamera, mikrofon, konum, AD_ID veya tüm depolama izni bu görevde eklenmedi. Gerçek manifest görülmeden kesin izin listesi teslim edilmedi. |
| İnceleme erişimi | Gizli gerçek hesabı depoya koyma. Gerekirse sahibi sınırlı inceleme hesabını Play Console'un özel erişim alanında sağlamalı; e-posta/MFA erişim şartları gerçek akışla açıklanmalı. |
| Şifreleme/ihracat | HTTPS/standart kimlik doğrulama var. Ülke bazındaki beyanlar ve konsol soruları sahibi tarafından gerçek dağıtım kapsamına göre cevaplanmalı; muafiyet varsayılmadı. |

## Resmi dayanaklar

- [Google Play Data safety](https://support.google.com/googleplay/android-developer/answer/10787469)
- [Hesap silme şartları](https://support.google.com/googleplay/android-developer/answer/13327111)
- [UGC politikası](https://support.google.com/googleplay/android-developer/answer/9876937)
- [Hedef API şartı](https://developer.android.com/google/play/requirements/target-sdk)
- [Supabase bölge tanımları](https://supabase.com/docs/guides/platform/regions)
- [KVKK standart sözleşme açıklaması](https://www.kvkk.gov.tr/Icerik/8170/Yurt-Disina-Kisisel-Veri-Aktariminda-Kullanilacak-Standart-Sozlesmelerde-Dikkat-Edilmesi-Gereken-Hususlara-Iliskin-Kamuoyu-Duyurusu)
- [Met Open Access](https://www.metmuseum.org/policies/image-resources)

## En son: kişisel hesabın kapalı testi

Paket, imza, silme/UGC servisleri, hak/kaynak eksikleri ve gerçek cihaz kontrolleri tamamlandıktan sonra sahibinin hesabına uygulanan Play şartları panelden teyit edilir. Bu aşamada **12 kullanıcı davet edilmedi, 14 günlük kapalı test başlatılmadı, üretim erişimi istenmedi**. PR birleştirilmedi, Vercel yayını ve Play gönderimi yapılmadı.
