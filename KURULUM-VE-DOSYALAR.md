# Lessogro v22 — Puan yazımı ve beş kart ön yükleme

## Yapılacaklar

1. Supabase **SQL Editor**'da bu paketin **`supabase-online.sql` dosyasının tamamını** bir kez çalıştırın. Yalnız en sondaki yeni fonksiyonu çalıştırmak yeterli değildir: canlı tabloda `user_id` yok ve eski puan fonksiyonları kurulu değil. Betik eksik alanları, kendi satırına yazma yetkilerini, haftalık benzersizliği, makbuz tablosunu ve puan fonksiyonlarını birlikte kurar. Mevcut satırlar silinmez.
2. Rumuzla giriş yapan misafirlerin de puan yazması için Supabase **Authentication → Sign In / Providers → Anonymous Sign-Ins** ayarını etkinleştirin. E-posta/şifreyle giriş yapan kullanıcılar mevcut Auth oturumunu kullanır. Anonim giriş, publishable anahtardan ayrı bir oyuncu kimliği oluşturur: [Supabase açıklaması](https://supabase.com/docs/guides/auth/auth-anonymous).
3. ZIP'teki `dersreels` klasörünün bütün dosyalarını proje köküne birlikte yükleyin. `index.html` kökte kalmalı. Vercel yayını bitince PWA'yı kapatıp açın veya sayfayı yeniden yükleyin. Kabuk sürümü `lessogro-v22`.

SQL bu çalışma sırasında canlı veritabanında çalıştırılmadı. Erişilen salt okunur uçlar `leaderboard.user_id` için **42703**, `lessogro_current_week` için **PGRST202** döndürdü. Liste okumasının çalışması, puan yazma altyapısının kurulu olduğu anlamına gelmiyor.

## Skor köprüsü

`backend-league.js` artık `window.backendLeague` ve geriye uyumluluk için `window.LeagueBackend` olarak aynı servisi sunar:

```js
const result = await backendLeague.saveScore(75, {
    username: backendLeague.getUsername(),
    clientId: crypto.randomUUID(),
    round: { first: 4, retry: 1, total: 6 }
});
// round verilirse gerçek puan sunucuda mevcut formülle hesaplanır.
// 4 doğru + 1 tekrar doğru, 6 soru: yaklaşık 75 puan.
```

- `saveScore(points, options)` **kazanılan puanı** alır; toplam skoru almaz. Tek işlem 0–100 puan aralığındadır. `round` verildiğinde istemcinin puanı yerine mevcut quiz formülü sunucuda hesaplanır: tur en çok 100, ilk doğru tam, tekrar doğru 0,48 ağırlık.
- Var olan cihaz/profil rumuzu kullanılır. Hiçbiri yoksa localStorage'a `Kullanıcı_1234` biçiminde dört haneli rumuz kaydedilir. Mevcut kullanıcı adı kuralları gereği bulut anahtarı ASCII/küçük harf biçiminde `kullanici_1234` olur. Bu rumuz her soruda yeniden üretilmez.
- Auth oturumu yoksa anonim Supabase oturumu açılır. Başka bir kullanıcıya ait satır salt isim eşleşmesiyle devralınmaz. Üretilen rumuz çakışırsa yeni dört haneli rumuz denenir.
- `lessogro_save_score` SQL fonksiyonu kendi oyuncu satırına **`ON CONFLICT(id) DO UPDATE`** ile mevcut puan + kazanılan puan yazar. Güncelleme veritabanında tek işlem olduğu için eşzamanlı iki cihazın puanı birbirini ezmez. Kullanıcının ligi korunur; yeni oyuncu Tahta'da başlar.
- Her turun `clientId` değeri tur başında bir kez oluşturulur. Aynı makbuz yeniden gelirse puan ikinci kez eklenmez. Eski bekleyen tur kuyruğu aynı `Lessogro_ScorePending_v1` anahtarında devralınır.
- Çevrimdışı veya kurulum eksikse kayıt kuyrukta kalır. Bağlantı geldiğinde, hesaba giriş yapıldığında ve Lig sekmesi açıldığında tekrar gönderilir. Depolama engellenmişse yalnız açık oturumun bellek yedeği kullanılabilir.
- Önceki haftaya ait yeni gönderimler güncel haftaya taşınmaz. Süresi geçmiş kuyruk kayıtları korunur ve yeni turların gönderimini engellemez.
- Başarılı yazı `lessogro:score-saved` olayını üretir. Sonuç ekranı sunucunun puan/sırasını gösterir; sıralama okuyucusu yeniden sorgulanır. `lessogro:leaderboard-refreshed` ile açık Lig listesi yenilenir. Mevcut Realtime aboneliği korunur.

### Eski kimliksiz satırlar

Mevcut beş sütunlu tablonun `user_id` içermeyen eski satırlarını bir cihazdaki rumuzla güvenli biçimde ilişkilendirmek mümkün değildir. SQL bunları silmez veya rastgele Auth hesaplarına devretmez. Aynı rumuz eski kimliksiz satırda varsa o satırın sahibinin Auth UUID'si yönetici tarafından doğrulanıp bağlanmalıdır; başka bir gerçek kullanıcının puanını güncelleme izni verilmez.

## Test bitişi

- `cloze.js`: Tur başında kalıcı `clientId`; `finish()` içinde `backendLeague.saveScore(...)`; iki kez bitiş tetiklenmesine karşı koruma. Mevcut boşluk doldurma/çoktan seçmeli soru akışı, sesler, maskotlar ve puan formülü korunur.
- `app.js`: Hızlı Test kartında doğru cevap +10 puan gönderir; yanlış cevap puan eklemez. Aynı kart yeniden cevaplanamaz. Normal bilgi kartını yalnız görüntülemek puan kazandırmaz.
- Eski `cloze.js` puan kuyruğunu ayrıca bırakmayın. Tam güncellenmiş dosyada tek kuyruk backend'e taşındı; paralel iki kayıt köprüsü çalıştırılmaz.

## Görseller

- Görselin temiz yedeğe dönme eşiği **5 saniye** oldu. Kaynak API çözümünün üst sınırı 20 saniye, resmin gerçek indirme üst sınırı 12 saniye olarak korunuyor. Görsel gerçekten hazırsa beş saniyeden sonra da gösterilebilir.
- Aktif karttan sonraki **5 kartın** kaynak çözümü ve gerçek bitmap indirmesi önceden başlatılır. Bunlar ekranda görünmeden oynatılmaz.
- Aktif/görünür kartlar kuyrukta önce gelir. İki eşzamanlı kaynak çözümüyle API istekleri sınırlandırılır. DOM'dan kaldırılan kartların bekleyen araması sırada kaynak tüketmez.
- Veri tasarrufu açıkken ekran dışı ön yükleme yapılmaz. Harici CDN'nin veya Wikipedia API'sinin erişilemez olduğu durumda konu şeması yedeği devam eder; yalnız süre artırımı tüm ağ hatalarını ortadan kaldıramaz.

## Dosyalar

| Dosya | Değişiklik |
| --- | --- |
| `backend-league.js` | Tam `saveScore` servisi, username/Anon Auth, ortak kuyruk, tekrar gönderim ve olaylar. |
| `cloze.js` | Bitiş tetikleyicisi, tur makbuzu, sonuç/lig yenileme ve tek kuyruk bağlantısı. |
| `app.js` | Beş gelecek kartın ön yüklemesi ve Hızlı Test puanı. |
| `media-engine.js` | 5 saniye, görünmeden kaynak/bitmap ön yükleme, kaldırılmış kartın düşük önceliği. |
| `media-sources.js` | Kartların kaynak önceliklerini birleştirme; kaldırılan kartların aramalarını sıradan çıkarma. |
| `leaderboard-reader.js` | Başarılı puan yazımı sonrası yeni sorgu için `refresh()`. |
| `supabase-online.sql` | Eksiksiz kurulum + `lessogro_save_score` atomik puan UPSERT'i. |
| `sw.js` | Kabuk sürümü v22. |

Önceki görsel/depolama düzeltmesi korunmuştur. Bu teslim canlı Vercel'e yayınlanmadı, Supabase'de yazma işlemi yapılmadı; uygulama/telefon testi çalıştırılmadı.

Tam `backend-league.js` ve `cloze.js` kod blokları paket içindeki `KOPYALA-YAPISTIR.md` dosyasında bulunur. Aynı kodlar ayrı JS dosyalarında da hazırdır. Önce SQL adımını tamamlayın, ardından dosyaları birlikte güncelleyin.

Kaynaklar: [Supabase UPSERT](https://supabase.com/docs/reference/javascript/upsert), [SQL fonksiyonları](https://supabase.com/docs/guides/database/functions), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).
