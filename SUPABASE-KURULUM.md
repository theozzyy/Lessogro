# Lessogro — Supabase canlı lig kurulumu

Bu paket son medya motoru sürümünün tamamını içerir. Bulut istemcisi, kayıt/giriş, gerçek lig/genel sıralama, canlı güncelleme ve tur gönderimi eklenmiştir. Veritabanı kurulumu aşağıdaki adımla tamamlanır.

## 1. Supabase SQL Editor

**`supabase-setup.sql` dosyasının tamamını SQL Editor'a yapıştırıp çalıştırın.** Bu dosya:

- Mevcut `leaderboard (id, username, score, league, updated_at)` tablosunu kullanır; satırları silmez.
- `owner_id` alanını ekleyerek her oyuncuyu Supabase Auth hesabına bağlar.
- Kullanıcı adı ve hesap sahibine benzersiz indeks koyar. Aynı kullanıcı adı birden çok satırda varsa işlem durur; otomatik veri silinmez. Tekrarlı kayıtları önce inceleyip birleştirmeniz gerekir.
- UUID, metin veya tamsayı `id` alanının eksik varsayılanını, tipini değiştirmeden tamamlar.
- Mevcut `leaderboard` RLS politikalarını değiştirir: herkes gerçek tabloyu okuyabilir, yalnız giriş yapmış oyuncu kendi satırını ekleyebilir/güncelleyebilir. İstemcilere silme izni verilmez.
- `leaderboard_rounds` tablosunu ve atomik tur gönderme fonksiyonunu ekler. Tur kimliğiyle tekrar gönderim engellenir.
- Genel sıralamayı tutarlı tek veritabanı görünümünden okuyan fonksiyonu ekler.
- `leaderboard` tablosunu `supabase_realtime` publication'ına ekler.

SQL işlemi bir transaction içinde çalışır. Mevcut tablo üzerinde farklı bir uygulama da yazma yapıyorsa yeni sahiplik politikalarını o uygulamaya da uyarlayın. `leaderboard_rounds` uygulamanın puan makbuzlarıdır; silinirse eski turların tekrar gönderim koruması kaybolur.

### Önceden mevcut oyuncuları bağlama

Eski tablodaki `owner_id=NULL` satırları korunur ve listede görünür. Böyle bir satır ilk gelen kişiye otomatik verilmez; kullanıcı adını bilmek hesabın sahibi olduğunu kanıtlamaz.

Oyuncu Supabase Auth hesabı oluşturduktan sonra, kimliğini doğrulayıp Authentication → Users bölümündeki UUID ile mevcut satırını bağlayın. Örnek **yönetici şablonu**:

```sql
update public.leaderboard
set owner_id = 'DOGRULANMIS_AUTH_KULLANICISININ_UUIDSI'
where username = 'dogrulanmis_kullanici' and owner_id is null;
```

Şablondaki UUID/kullanıcı adını gerçek değerlerle değiştirin. Uygulama kullanıcı adlarını küçük harf, `a-z`, `0-9`, `_` ve 3–20 karakter olarak kabul eder; eski kayıtları bağlarken bu biçimi ve isim çakışmalarını kontrol edin. Eski satırın puanı ve ligi korunur.

## 2. Supabase Auth

Authentication bölümünde **Email** sağlayıcısını ve yeni hesap kaydını etkinleştirin. URL Configuration'da gerçek HTTPS site adresinizi ve kullanılan redirect adreslerini ekleyin. Yerel kullanım için kullandığınız localhost adresini de ekleyebilirsiniz.

Uygulama kayıt sırasında **kullanıcı adı + e-posta + şifre**, giriş sırasında **e-posta + şifre** ister. Şifre tarayıcının yerel kullanıcı listesine yazılmaz; Supabase Auth'a gönderilir. Aynı e-posta hesabıyla başka cihazdan giriş yapan oyuncu aynı `owner_id` ve bulut puanını kullanır.

Confirm email açıksa kayıt sonrası e-postadaki bağlantı açılmalıdır. Ardından e-posta/şifreyle giriş yapılır. Kullanıcı adı ilk doğrulanmış girişte alınır. İsim bu sırada başka hesap tarafından alınmışsa giriş ekranı yeni bir kullanıcı adı seçme alanını açar.

**Önceki cihazdaki yerel kullanıcı/şifre kayıtları Supabase hesabı değildir.** Bir kez bulut hesabı oluşturun. Aynı kullanıcı adı korunursa o cihazdaki beğeniler/kayıtlar ve konu geçmişi eski anahtarlarından okunmaya devam eder. Önceki yerel şifreler otomatik yüklenmez. Daha önce gönderilememiş, geçerli tur kayıtları yeni hesabın kendi kullanıcı adıyla eşleştiğinde gönderilebilir. Eski yerel haftalık toplam, doğrulanmış tur kaydı olmadan bulut skoruna eklenmez.

## 3. İstemci anahtarı ve yayın

`config.js` içinde verdiğiniz proje adresi ve **publishable** anahtarı hazırdır:

```js
window.LessogroConfig = Object.freeze({
    supabaseUrl: 'https://dodrflkwjekldjipgbqd.supabase.co',
    supabasePublishableKey: 'PUBLISHABLE_ANAHTARINIZ'
});
```

Paketin gerçek config dosyasında anahtar yazılmıştır; yukarıdaki satır yalnız alan adlarını gösterir. **Secret/service_role anahtarını config'e eklemeyin.** Daha önce sohbet içinde paylaşılan secret anahtarını Supabase panelinden iptal edin. Secret anahtar RLS'yi aşar ve sunucu içindir; publishable anahtarı istemciye gönderilebilir. [Supabase anahtar belgesi](https://supabase.com/docs/guides/getting-started/api-keys).

ZIP'teki **dersreels klasörünün bütün içeriğini**, `assets/media/` dahil, aynı statik siteye aktarın. `supabase-setup.sql` tarayıcıda çalışmaz; SQL Editor adımı ayrıca gerekir. README, bu belge ve SQL dosyasını depoda tutabilirsiniz; yalnız istemci dosyalarıyla veritabanı şeması kurulmaz.

`index.html`, istenen CDN'yi bir kez ve asenkron yükler:

```html
<script id="supabase-sdk" async src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
```

`supabase.js` SDK hazır olunca tek istemci oluşturur. SDK'nın gelmesini beklerken dersler/PWA açılabilsin diye başlangıç `DOMContentLoaded` üzerinden yapılır. CDN yüklenmezse bulut çağrıları hata yakalamaya geçer; cihazdaki ders/soru akışı devam edebilir. Bağlantı geri geldiğinde veya sonraki bulut isteğinde başarısız CDN isteği aynı script etiketi üzerinden yeniden denenir.

Service Worker sürümü **lessogro-v18** olur. Yalnız yeni servis dosyası uygulama kabuğuna eklendi; eski ağ/önbellek politikası korundu. Supabase HTTP/WebSocket trafiği önbelleğe alınmaz. Yayın sonrasında uygulamayı internetle yeniden açın. İlk kez çevrimdışı açılan cihazın önce uygulama kabuğunu yüklemiş olması gerekir.

## Dosya haritası

| Dosya | Durum ve görev |
| --- | --- |
| `supabase.js` | **Yeni:** tek istemci, Auth, score upsert, lig/genel sorguları, atomik tur gönderimi ve Realtime. |
| `supabase-setup.sql` | **Yeni:** sahiplik, indeksler, RLS, tur makbuzları, RPC fonksiyonları ve Realtime publication. |
| `SUPABASE-KURULUM.md` | **Yeni:** kurulum, eski hesaplar ve servis sözleşmesi. |
| `config.js` | Base44 adresi yerine Supabase URL ve publishable anahtarı. |
| `index.html` | Supabase v2 CDN/servis yükleme sırası ve Auth e-posta alanı. |
| `app.js` | Giriş/kayıt/çıkış Supabase Auth'a bağlanır; oturum açılışta geri yüklenir. Reels/Web Audio kodu korunur. |
| `cloze.js` | Tur sonu gerçek bulut gönderimi, kalıcı tur kimliği ve çevrimdışı kuyruk; lig sekmesinde canlı abonelik. Soru/puan formülü korunur. |
| `league.js` | Gerçek oyuncu satırları, ligde ilk 50, ayrı kendi sıra satırı ve bütün liglerin genel sıralaması. |
| `league.css` | Ligim/Genel düğmeleri ve canlı bağlantı göstergesi. |
| `sw.js` | v18 kabuk listesine `supabase.js` eklenir; fetch/install/activate davranışı aynı kalır. |
| `README.md`, `MEDYA-MOTORU.md` | Güncel sürüme yönlendirmeler. |

`facts.js`, üç ek içerik dosyası, `content-engine.js`, medya motoru/kataloğu, SVG sahneleri, ikonlar, maskot işaretlemesi, Web Audio sesleri, ders filtreleri, `responsive.css`, `viewport.js` ve PWA manifesti korunmuştur. `backend-league.js` önceki Base44 referansı olarak pakette durur; yeni uygulama onu kullanmaz.

## Servis fonksiyonları

Servise **`SupabaseLeague`** üzerinden erişilir:

### `submitScore(username, score, league)`

Giriş yapan hesabın kendi kullanıcı adına toplam skoru yazar. `leaderboard` için `upsert(..., {onConflict:'username'})` kullanır. Ad varsa satırı günceller; yoksa profil kurulumu ve upsert yeni satırı oluşturur. `owner_id` Auth oturumundan alınır. Sonuç `id, username, score, league, updated_at` alanlarını içerir.

**`score` ek puan değil, yeni toplam skordur.** Test turlarında mevcut toplamı cihazda okuyup üzerine yazmak iki cihazın puanını kaybettirebilir. Bu yüzden quiz akışı aşağıdaki `submitRound` işlemini kullanır.

### `getLeague(leagueName)`

`league` eşitliğiyle filtreler; `score DESC`, eşit puanda `username ASC` sıralar; **ilk 50** satırı ve gerçek oyuncu sayısını döndürür:

```js
const { rows, players, league } = await SupabaseLeague.getLeague('Tahta');
```

`Bronz` gibi başka bir lig adı da sorgulanabilir. Uygulamanın önceki dokuz lig adı korunur; mevcut veritabanında farklı adı olan oyuncu kendi gerçek lig başlığını görür. Yeni hesap `Tahta` liginde başlar.

### `getLeaderboard()`

Bütün liglerden oyuncuları yüksek puandan düşüğe getirir. `lessogro_global_board` SQL fonksiyonu tek veritabanı görünümünden sıralar; yoğun canlı değişim sırasında sayfalama yüzünden oyuncu atlanmaz veya iki kez görünmez. Sonuç `{rows, players}` biçimindedir.

### `submitRound(entry)`

Quiz için kullanılan ek işlevdir. `username, first, retry, total, clientId, ownerId` kaydını `lessogro_submit_round` RPC'sine gönderir. SQL tarafında:

1. JWT üzerinden gerçek hesap sahibi doğrulanır.
2. Satır kilitlenir; bildirilen doğru/tekrar sayılarından mevcut 100 puanlık formülle tur puanı hesaplanır.
3. `(owner_id, clientId)` daha önce kaydedilmemişse puan bir kez eklenir.
4. Gerçek toplam ve lig sırası döndürülür.

Sunucu yanıtı kaybolup istemci yeniden gönderse de aynı tur tekrar puan kazandırmaz. İki cihaz aynı anda tur tamamladığında toplamlardan biri diğerinin üstüne yazılmaz. Sunucu doğru cevapların kendisini doğrulamaz; mevcut istemci quizinden bildirilen sayaçları doğrular ve puanı hesaplar. Bu güncelleme sunucuda soru doğrulayan bir antihile sistemi içermez.

`cloze.js` turlar için `submitScore` adlı eski API etiketini servisin **atomik `submitRound`** fonksiyonuna yönlendirir; toplamı overwrite eden public `submitScore` ile karıştırılmaz.

## Realtime ve kopma davranışı

Tek kanal kullanılır:

```js
client.channel('public:leaderboard')
  .on('postgres_changes', {event:'*', schema:'public', table:'leaderboard'}, onChange)
  .subscribe(onStatus);
```

Ekleme, güncelleme ve silme sonrası açık tablo yaklaşık 300 ms birleştirme aralığıyla yeniden sorgulanır. Payload doğrudan tabloya eklenmez; sıralama ve filtreler veritabanından alınır. Yeniden bağlantı kurulunca tam liste tekrar alınır. Tablo ilk açıldığında da gerçek veriler sorgulanır.

Test/Lig sekmesinden çıkıldığında, başka ana sekmeye geçildiğinde veya uygulama gizlendiğinde abonelik kaldırılır. Tekrar açıldığında abonelik yeniden kurulur. WebSocket engellendiyse yalnız açık tablo için 20 saniyelik kontrollü yedek sorgu kullanılır. Bekleyen cevaplar başka hesaba veya başka kapsamın ekranına yazılmaz.

İnternet kopunca quiz kilitlenmez. Gönderilemeyen tur kendi hesap/tur kimliğiyle cihazda kalır; bağlantı geri geldiğinde veya hesap açıldığında tekrar gönderilir. Kuyruk puanın asıl kaynağı değildir; asıl toplam Supabase'tedir. Cihaz verisi silinirse henüz gönderilmemiş turlar kaybolabilir; daha önce buluta yazılan skor kalır. Gönderim yapılmış tur makbuzları buluttadır.

Önceden alınmış gerçek bir sıralama varsa bağlantı sorunu sırasında **Son alınan sıralama** etiketiyle gösterilir. Sahte oyuncu, yerel skorla üretilmiş sıra veya tahmini rakip puanı eklenmez. “Canlı” işareti yalnız kanal aboneliği kurulmuşken gösterilir.

## Puan ve lig anlamı

Mevcut tablo sezon/hafta sütunu içermediği için bu sürüm **biriken toplam test puanını** kullanır. Cihazlar haftayı ayrı ayrı sıfırlamaz; geçmiş haftalık yerel toplam bulut skoru diye gösterilmez. Eski haftalık sezon sayacı ve otomatik yükselme iddiası arayüzden kaldırılmıştır. Sezon reseti/yükseltme bu güncellemede tanımlanmamıştır; lig alanı mevcut bulut değerini kullanır ve yetkili yönetim veya kendi hesabın için `submitScore` parametresiyle değişebilir.

Quiz turu **6 soru ve en fazla 100 puan** olarak devam eder. İlk doğru ve tekrar doğru ağırlığı değişmez. Reels hızlı doğru/yanlış kartının mevcut davranışı korunur; lig puanı test sekmesindeki tamamlanan turdan gelir.

## Bu teslimde yapılan inceleme

Supabase REST'teki `leaderboard` adresine publishable anahtarla yapılan **salt okunur istek HTTP 200** döndürdü. Yanıt boş diziydi; bu sonuç tablonun gerçekten boş olduğunu veya RLS/Realtime/RPC kurulumunun tamamlandığını kanıtlamaz. SQL dosyası uzaktaki projede çalıştırılmadı; bulut hesabı oluşturma, puan yazma ve Realtime davranışı canlı olarak denenmedi. Tarayıcı/gerçek telefon uygulama testi çalıştırılmadı.

Kaynaklar: [Supabase v2 kurulumu](https://supabase.com/docs/reference/javascript/installing), [upsert](https://supabase.com/docs/reference/javascript/upsert), [Postgres Changes](https://supabase.com/docs/guides/realtime/postgres-changes), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Auth kayıt](https://supabase.com/docs/reference/javascript/auth-signup).
