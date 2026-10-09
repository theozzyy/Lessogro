# Lessogro — online haftalık lig ve zero-asset medya

Son Supabase sürümünün tam uygulamasıdır. **`assets/media` klasörü yoktur ve yüklenmesi gerekmez.** PWA için gereken üç uygulama ikonu pakette kalır. 745 kartın metinleri, kimlikleri ve soru havuzu korunur.

## 1. Çalıştırılacak SQL

**[supabase-online.sql](supabase-online.sql) dosyasının tamamını Supabase → SQL Editor'a yapıştırıp Run'a basın.** Küçük bir CREATE TABLE örneği yerine uygulamanın bütün servis fonksiyonlarını da kuran tam migration dosyasıdır.

Tablo:

| Alan | Tip ve anlam |
| --- | --- |
| `id` | Yeni tabloda UUID; mevcut UUID/metin/tamsayı kimliği korunur. |
| `user_id` | Supabase Auth kullanıcısının UUID'si. |
| `username` | Küçük harf, 3–20 karakter, `a-z`, `0-9`, `_`. |
| `score` | Haftalık toplam test puanı. |
| `league` | Gerçek lig adı; yeni oyuncu `Tahta`. |
| `week` | Türkiye saatine göre pazartesinin tarihi, DATE. |
| `updated_at` | Son yazma zamanı. |

SQL ayrıca:

- `(user_id, week)` ve `(username, week)` benzersiz indekslerini kurar.
- `SELECT` için anonim ve giriş yapmış kişilere erişim verir.
- INSERT/UPDATE/UPSERT için `auth.uid() = user_id` kontrolü yapar; diğer oyuncunun skorunu değiştirmeye izin vermez.
- Bir ismin başka hesap tarafından başka haftada alınmasını da engeller.
- Tekrar gönderilen test turunu bir kez sayan `leaderboard_rounds` makbuzlarını ve atomik RPC'yi kurar.
- Profil, hafta, gerçek sıra ve genel sıralama RPC'lerini kurar.
- `leaderboard` tablosunu `supabase_realtime` publication'ına ekler.

### Mevcut veriyi koruma

Önceki `owner_id` varsa değerleri `user_id` alanına kopyalanır; eski alan silinmez. Haftası olmayan satırlara `updated_at` tarihinin haftası atanır. Eski tek sütunlu kullanıcı adı/sahip benzersizliği haftalı indekslerle değiştirilir. Önceki leaderboard RLS politikaları bu dosyadaki sahiplik politikalarıyla değiştirilir. Eski `week` metin/sayı tipindeyse `week_legacy` adıyla saklanır ve DATE alanı oluşturulur. Bu isim zaten varsa işlem durur; veri üzerine yazılmaz.

Mevcut satırlar silinmez. Tekrarlı ad/hafta veya hesap/hafta kaydı varsa benzersiz indeks kurulamaz ve transaction geri alınır; önce bu kayıtları inceleyin. Önceki kümülatif skorlar eski satırda korunur; geçmiş toplamın hangi haftalarda kazanıldığı bilinmediği için haftalara bölünmez. Yeni haftada yeni satır 0 puanla başlar. Lig yükseltme/reset görevi eklenmemiştir; mevcut lig adı yeni haftaya taşınır.

`user_id=NULL` eski oyuncu satırları okunabilir fakat otomatik sahiplenilmez. Kimliği doğrulanan eski oyuncunun Auth UUID'sini yönetici olarak bağlayabilirsiniz:

```sql
update public.leaderboard
set user_id = 'DOGRULANMIS_AUTH_UUID'
where username = 'dogrulanmis_ad' and user_id is null;
```

Şablondaki değerleri gerçek UUID/ad ile değiştirin. Kullanıcı adını bilmek sahiplik kanıtı değildir.

## 2. Supabase Auth ve anahtar

Authentication → Sign In / Providers bölümünde **Email** ve **Anonymous Sign-Ins** seçeneklerini açın. URL Configuration'a sitenin HTTPS adresini ve e-posta yönlendirme adreslerini ekleyin. Email doğrulaması açıksa kayıt sonrasında e-postadaki bağlantı gerekir.

**Anonim oyuncu ile kimliksiz `anon` rolü farklıdır.** `signInAnonymously()` oyuncuya UUID/JWT verir ve `authenticated` rolünü kullanır. Bu sayede anonim oyuncu da kendi satırına yazabilir. Yalnız publishable anahtarıyla oturumsuz gelen kişiye tüm satırlarda yazma açmak, herkesin başka oyuncunun puanını değiştirmesine yol açar; bu izin verilmez. [Supabase anonim oturum belgesi](https://supabase.com/docs/guides/auth/auth-anonymous).

`config.js` içinde proje URL'si ve verdiğiniz publishable anahtar hazırdır. Secret/service_role anahtarı istemciye eklenmez.

Normal giriş/kayıt e-posta/şifreyle çalışır. Önceki yerel hesaplar Supabase hesabı değildir; bir kez bulut hesabı oluşturulmalıdır. Aynı kullanıcı adıyla cihazdaki beğeni/kayıt/konu geçmişi okunmaya devam eder.

**Misafir olarak devam et** düğmesi, ağ veya bulut kurulumu beklenirken dersleri açar. Anonim Auth açıksa misafir de gerçek bulut kimliği alır. İnternet yoksa/anonim Auth kapalıysa cihazdaki misafir hesabıyla devam edilir; tur kaydı cihazda bekler. Bağlantı geldiğinde anonim Auth tekrar denenir. Anonim hesap başka cihazdan geri açılamaz; cihaz verisinin silinmesi/çıkış o kimliği kaybettirebilir. Cihazlar arası kalıcı hesap için e-posta hesabı kullanın.

## 3. Girişteki kilitleyen uyarı neden kalktı?

Önceki sürümde giriş sonucunun başarılı olması `lessogro_my_profile`/`lessogro_claim_profile` RPC'lerinin çalışmasına bağlıydı. Eksik SQL veya ağ hatası lig hatasını giriş hatası haline getiriyordu.

Bu sürümde Auth kimliği doğrulandıktan sonra lig profilinin bağlantı/şema hatası geçici profil olarak yakalanır. Akış açılır. Skor gönderimi gerçek Auth sahipliğini kontrol eder; veritabanı hazır değilse kuyrukta bekler. Gerçek kullanıcı adı çakışması veya yanlış şifre sessizce başarılı sayılmaz.

`getLeague` ve `getLeaderboard` ağ/şema hatasında son gerçek tabloyu `source:'cache'` ile; kayıt yoksa `source:'unavailable', rows:[]` ile döndürür. Boş başarılı tablo `source:'supabase', rows:[]` olarak normal şekilde gösterilir. Lig ekranındaki bağlantı durumu ders/test sekmesini engellemez. Sahte rakip veya tahmini sıra üretilmez.

## 4. Lig fonksiyonları

Tam kod **[supabase.js](supabase.js)** içindedir. **[backend-league.js](backend-league.js)** tarayıcı adaptörüdür; eski Base44 sunucu dosyasının yerine bu dosya kullanılır. `index.html` yükleme sırası hazırdır.

```js
// Kendi hesabının bu haftaki yeni TOPLAM puanı; ek puan değildir.
const result = await LeagueBackend.submitScore('kullanici', 250, 'Tahta');
// Başarılıysa pending:false; ağ/şema hatasında pending:true, stored:true/false.

const league = await LeagueBackend.getLeague('Tahta'); // ilk 50
const global = await LeagueBackend.getLeaderboard(); // bu hafta, bütün ligler
// { rows, players, week, source, syncedAt }

const stop = LeagueBackend.subscribe(() => {
  // Açık tabloyu tekrar sorgula; payload'dan sıra tahmin etme.
});
stop();
```

`submitScore` `upsert(..., {onConflict:'user_id,week'})` kullanır. Aynı cihazdaki bekleyen toplam yazımları kullanıcı/hafta bazında son kayıtla birleştirilir; tek gönderim kuyruğu kullanılır. Geçmiş haftanın mutlak toplamı yeni haftaya taşınmaz. Depolama kapalıysa çevrimiçi yazma denenir; çevrimdışı kayıt garanti edilemez.

**Quiz tamamlanınca toplamı overwrite eden UPSERT kullanılmaz.** `submitRound` RPC'si tur puanını sunucuda ekler. Aynı hesapta iki cihazın tamamladığı turlar birbirinin skorunu ezmez. `clientId` tur makbuzu yeniden gönderimde ikinci kez puan eklenmesini engeller. İlk kez sunucuya ulaşan tur o anki sunucu haftasına yazılır; daha önce onaylanan tekrar gönderim kendi makbuz haftasına döner.

Altı soru / 100 puan ve ilk doğru/tekrar doğru ağırlıkları korunur. SQL bildirilen sayaçları kontrol eder; cevapların kendisini sunucuda doğrulayan bir antihile sistemi değildir. Doğrudan `submitScore` çağrısı toplamı değiştirme API'sidir; farklı cihazlardan aynı anda mutlak toplam yazmak için quiz yerine kullanılmamalıdır.

Ligim ilk 50 oyuncuyu; Genel o haftadaki bütün ligleri puan azalan, eşit puanda kullanıcı adı artan sırada gösterir. İlk 50 dışındaki kendi gerçek sıra satırı ayrıca alınır. Yeni haftada yalnız o haftaya satırı açılmış oyuncular görünür; geçmiş haftalar veritabanında kalır.

Realtime INSERT/UPDATE/DELETE olayları açık tabloyu yaklaşık 300 ms birleştirme aralığıyla yeniler. Yeniden bağlanınca tam liste tekrar okunur. WebSocket veya tablo sorgusu çalışmazsa açık tablo 20 saniyelik yedek sorgu kullanır. Böylece SQL sonradan kurulsa da açık tablo tekrar denenir. Sekme/uygulama gizlenince abonelik kaldırılır. [Realtime belgesi](https://supabase.com/docs/guides/realtime/postgres-changes), [RLS belgesi](https://supabase.com/docs/guides/database/postgres/row-level-security).

## 5. Zero-asset medya

**[facts.js](facts.js)** başında gerçek CDN URL'si, sanatçı ve lisans içeren Mariana örneği vardır. Diğer içerikler kart kimliği, konu başlığı, konu odağı ve varsa mevcut dosya/kaynak adresiyle **[media-catalog.js](media-catalog.js)** içinde tanımlanır. Hiçbir yerel medya yolu oluşturulmaz.

**[media-sources.js](media-sources.js)** görünür/yakın kart için şu sırayı kullanır:

1. Elle eşlenmiş, kaynak/lisansı belirtilen CDN adresi.
2. Kartın mevcut Wikimedia dosyasının güncel thumbnail adresi ve açık lisansı.
3. Konunun tam Wikipedia maddesinin görsel dosyası; ilgili İngilizce kavram eşlemesi varsa o madde de sorgulanır.
4. Commons dosya başlığında aynı kavramı içeren, açık lisanslı sonuç.
5. Uygun kayıt bulunamazsa dersin CSS teması.

Genel/rastgele fotoğraf havuzu yoktur. Sadece sayısal cevap veya genel ders adına arama yapılmaz. Belirsiz anlam ayrımı sayfaları, adil kullanım dosyaları ve doğrulanamayan lisanslar seçilmez. CC BY/CC BY-SA için yazar bilgisi de aranır. Kaynak hizmeti tam konu eşlemesini her durumda garanti etmez; yanlış görsel görüldüğünde ilgili kartı elle eşlemek gerekir.

Başarılı URL/atıf kaydı cihazda yedi gün saklanır; aynı Wikimedia dosyasının farklı boyutları başka karta tekrar atanmaz. İki eşzamanlı çözümleme ve aktif kart önceliği kullanılır. Medya çözümleme başarısızlığı kısa süreli geri çekilir; online olunca tekrar denenir. Ağdan fotoğraf indirip depoya ekleyen bir araç veya klasör yoktur.

**Her 745 kart için doğrulanmış, farklı gerçek fotoğraf sağlandığı iddia edilmez.** Sayısal/soyut kavramlarda, lisans/yazar eksikliğinde veya kaynak API erişilemediğinde gradient kalabilir. Fotoğraf mevcut değilken başka konunun fotoğrafıyla doldurulmaz.

### Görsel yükleme ve hata yönetimi

**[media-engine.js](media-engine.js)** CSS temasını mount sırasında hemen gösterir. Fotoğraf ayrı ve başlangıçta `opacity:0` olan katmana `loading="lazy"` ile yüklenir. Başarılı decode sonrasında yumuşak fade-in olur. Error/404/engelleme veya fotoğrafın 8 saniyede yüklenememesi halinde katman gizlenir ve `src` kaldırılır. Altındaki gradient her zaman vardır; bozuk ikon görünür bir katmanda bırakılmaz.

Commons API sorgusunda `origin=*` ve `credentials:'omit'` kullanılır. Fotoğrafı yalnız görüntülemek için gereksiz `crossOrigin` zorlaması yapılmaz. API/fotoğraf erişimi engellendiğinde sessizce tema kullanılır. Harici sunucuların hiç hata vermesi garanti edilemez. [MediaWiki CORS](https://www.mediawiki.org/wiki/API:Cross-site_requests), [Imageinfo](https://www.mediawiki.org/wiki/API:Imageinfo), [PageImages](https://www.mediawiki.org/wiki/Extension:PageImages).

Reels'te fotoğraflar dikey ekrana `cover` ile, çizimler/haritalar `contain` ile yerleşir; orijinal dosyanın mutlaka 9:16 olması garanti edilmez. Önceki Ken Burns/video desteği korunur. Test sorusunda görseldeki yazı cevabı açığa çıkarabileceği için cevap verilene kadar renk teması; yanıt sonrası ilgili fotoğraf gösterilir. `app.js` ve `cloze.js` mevcut `StudyPhotos.mount/reveal` arayüzünü kullanır.

ⓘ rozeti gerçek görünen medyanın yazar/kaynak/lisans bilgisini açar. Görsel yoksa CSS ders teması etiketi gösterilir. Ham HTML veya otomatik “No machine-readable…” metinleri gösterilmez. [Mariana örneğinin gerçek dosya/lisans sayfası](https://commons.wikimedia.org/wiki/File:Mariana_trench.png).

## 6. Dosyalar ve yayın

| Dosya | Değişiklik |
| --- | --- |
| `supabase-online.sql` | Tam şema migration'ı, RLS, haftalık indeksler, RPC ve Realtime. |
| `supabase.js` | Ligden bağımsız Auth, anonim/misafir giriş, haftalık sorgular ve sessiz kuyruk. |
| `backend-league.js` | Yeni bulut fonksiyonlarını dışarı açan adaptör. |
| `league.js`, `league.css` | Haftalık gerçek tablo, cache/bağlantı durumları ve misafir düğmesi stili. |
| `facts.js` | v10, CDN örneği ve kart bazında medya seçenekleri; soru metinleri aynı. |
| `media-catalog.js` | Hafif konu descriptor'ları; yerel dosya yolları yok. |
| `media-sources.js` | Yeni: konu/CDN/lisans çözümleme ve URL cache. |
| `media-engine.js`, `media.css` | Yerel SVG katmanı yerine her zaman hazır CSS tema; lazy/fade/error yönetimi. |
| `app.js` | Misafir geçişi, Auth/lig ayrımı ve kuyruk tetikleme. |
| `cloze.js` | Backend adaptörü ve haftalık sonuç etiketi; sorular/ses/maskot aynı. |
| `index.html` | Yeni servis sırası; kaldırılan SVG motorlarına istek yapılmaz. |
| `sw.js` | v19 shell listesi; eski fetch/install/activate politikası korunur. |
| `README.md` | Bu sürümün kurulum açıklaması. |

ZIP'teki `dersreels` klasörünün **bütün içeriğini** statik sitenize yükleyin. Yeni sürümde `assets/media`, `visuals.js`, `visual-scenes.js` ve eski SVG yazım aracı kullanılmaz/yüklenmez. GitHub'daki eski medya dosyalarını kaldırabilirsiniz; bu paket için yeniden göndermeniz gerekmez. SQL Editor adımı statik yayınlamadan ayrı yapılır.

`config.js` public anahtarı hazırdır; `manifest.json`, uygulama ikonları, ses sentezi, üç ek içerik dosyası, `content-engine.js`, filtreler, `responsive.css` ve `viewport.js` korunur. PWA önceden internetle yüklendiyse çevrimdışı ders/gradient kullanılabilir. Fotoğraflar internet/tarayıcı cache'ine bağlıdır; ilk defa internetsiz açılan cihazın kabuğu kendiliğinden kurulamaz. Service Worker dış CDN/Supabase isteklerini önbelleğe almaz.

## İnceleme sınırı

Bu teslimde kaynak dosyaları incelendi ve paket oluşturuldu. SQL uzaktaki projede çalıştırılmadı; Auth/puan yazımı/Realtime ve gerçek cihaz etkileşim testi yapılmadı. Dinamik görsellerin tamamı canlı doğrulanmadı. Kurulumu devreye almak için SQL ve Auth panel adımları gerekir.
