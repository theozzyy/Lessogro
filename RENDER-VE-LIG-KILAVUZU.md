# Lessogro v20 — görsel render ve lig düzeltmesi

## Kullanım

ZIP içindeki `dersreels` klasörünün dosyalarını projenin köküne birlikte yükleyin. Vercel giriş dosyası `index.html` olmalı. Yeni `leaderboard-reader.js` dosyasını da ekleyin. Yayın sonrasında sayfayı yeniden yükleyin; telefonda açık PWA'yı kapatıp yeniden açın.

Canlı sürümün `config.js` dosyası korundu. Publishable anahtarın `0O0` dizisi ve mevcut yapılandırma alanları değişmedi.

## Görsel yükleme

- `facts.js`: 165 eski kartın gerçek konu adı açıkça tanımlandı. Sadece cevap sözcüğünü arayıp farklı bir konuya gitme sorunu giderildi. Mevcut 745 bilgi kartının ders metinleri, cevapları ve kimlikleri korundu.
- 72 farklı kart için sanatçı/kaynak/lisans bilgisiyle doğrudan CDN URL'si eklendi. Bu kartlarda fotoğrafı göstermek için Wikipedia API'si beklenmez.
- Diğer 673 kartın görseli kendi kavramı üzerinden çözümlenir. API hız sınırı, bağlantı hatası veya uygun kaynak bulunamaması halinde kategorinin renk teması gösterilir.
- Görsel yükleme için **toplam 3 saniye** ayrılır. Bu süre konu çözümlemesini ve resmin indirilmesini birlikte kapsar. Süre aşımında resim gizlenir, `src` kaldırılır ve tema görünür kalır. Geç gelen yanıt ekrandaki durumu değiştirmez.
- `onload` yanında `complete`, `naturalWidth` ve `naturalHeight` kontrol edilir. Önbellekten gelen görseller de açılır. `decode()` arayüzün görünmesini bekleten bir koşul değildir.
- Fotoğrafın hazır hali `filter:none` ve `opacity:1` ile gösterilir; geçiş süresi 280 ms'dir. Kırık resim simgesi gösterilmez.
- Kart seçimi IntersectionObserver ile geciktirilir. Seçilmiş kartın resmi `eager` indirilir; native lazy ikinci bir bekleme oluşturmaz. Akışta tek sonraki kartın gerçek resmi önceden indirilir. Veri tasarrufu açıkken ekran dışı ön yükleme yapılmaz.
- Harita/şemalarda `contain`, fotoğraflarda `cover` kullanılır. Şemalar büyütme animasyonundan çıkarıldı ve açık renk zeminle okunur tutuldu. Fotoğrafların mevcut yumuşak hareketi, sessiz video ve azaltılmış hareket tercihi korundu.
- Quiz görsellerinin cevap açıklanmadan önce gizlenmesi korundu; bitmap önceden hazırlanabilir.
- Kaynak rozeti kaynak/lisans bağlantılarını içerir. HTML, CSS ve ham makine mesajları sanatçı adı olarak gösterilmez.

### CDN formatları

Wikimedia'nın desteklediği 960 px thumbnail boyutu kullanılır. Commons görseline çalışmayan bir `.webp` uzantısı eklenmez; kaynağın JPEG/PNG biçimi korunur. Unsplash örneği `fm=webp&fit=crop&w=720&h=1280&q=62` kullanır. 720 × 1280, 9:16 oranındadır. Özgün harita ve şemalar kırpılmadan gösterilir.

Görsel `<img>` ile doğrudan yüklenir; `crossOrigin` zorlanmaz. Wikipedia metadata istekleri `origin=*` ve `credentials:omit` kullanır. API 429 verirse sorgular 60 saniye bekletilir; hazır CDN bağlantıları bundan etkilenmez.

Kaynaklar: [MediaWiki thumbnail boyutları](https://www.mediawiki.org/wiki/Common_thumbnail_sizes/en), [MDN complete kontrolü](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/complete), [Unsplash lisansı](https://unsplash.com/license).

## Lig neden görünmüyordu?

9 Ekim 2026 tarihinde paylaşılan Vercel kaynak dosyaları ve Supabase'in herkese açık okuma uçları incelendi:

- Anahtar geçerli; sıralama okuması HTTP 200 döndü.
- Canlı tablo `id, username, score, league, updated_at` alanlarını içeriyor. `user_id` ve `week` bulunmuyor.
- `lessogro_current_week` RPC'si PGRST202/404 döndürüyor.
- 6 satır, 3 farklı kullanıcıya ait tekrar kayıtlar içeriyor. Mevcut puanlar kullanıcı başına 120, 95 ve 80.

Önceki istemci bu eksik alanları ve RPC'yi liste okumak için zorunlu tutuyordu. Yeni `leaderboard-reader.js`, sıralamayı doğrudan herkese açık REST uç noktasından okur; Auth/SDK/RPC ve bekleyen puan gönderimleri listeyi açmayı engellemez.

Eski tablo **kayıtlı toplam puan** olarak gösterilir. `week` alanı olan şema otomatik algılanır ve güncel hafta filtrelenir. Eski kayıtlar haftalık puan diye etiketlenmez.

Her kullanıcı tek kez görünür. Tekrar kayıtlarda en yüksek puan; eşitse en güncel kayıt seçilir. Veritabanındaki satırlar silinmez veya birleştirilmez. Puanlar azalan sırada, eşit puanlar kullanıcı adına göre sıralanır. Genel listede tüm kullanıcılar; Ligim'de ilk 50 ve gerekiyorsa kullanıcının ayrıca kendi sırası gösterilir. Kayıtlar 500 satırlık sayfalarla okunur.

Realtime dinleyicisi korundu. Açık tablo, yayın ayarı eksik olsa bile 20 saniyede bir tekrar okunur. Bağlantı kesildiğinde son alınan gerçek liste, tarih bilgisiyle gösterilir.

### SQL ne zaman gerekli?

**Mevcut sıralamanın görünmesi için SQL'i yeniden çalıştırmak gerekmez.**

Hesaba bağlı haftalık puanların ve atomik quiz turu gönderiminin çalışması için `supabase-online.sql` dosyasının tamamını Supabase SQL Editor'da uygulayın. Canlı projede bu fonksiyonlar ve kimlik/hafta alanları henüz bulunmuyor. Kod, eksik olduklarında puan turunu cihazın gönderim kuyruğunda tutar.

Bu SQL dosyası `user_id`, `week`, tur makbuzları, RLS ve Realtime yayını dahil tam kurulumu içerir. Tekrar eklenmiş kimliksiz başlangıç satırlarını korur; gerçek hesaplar için ad/hafta benzersizliği uygular. Sunucu sıralamaları da kişi başına tek kayıt kullanır. SQL bu çalışma sırasında sunucuda çalıştırılmadı.

## Dosya değişiklikleri

| Dosya | Değişiklik |
|---|---|
| `leaderboard-reader.js` — yeni | Eski/yeni tabloyu okur, tekrarları ayıklar, sıralar, önbelleği yönetir. |
| `supabase.js` | Liste sorguları yeni okuyucuya bağlandı; Auth ve puan yazma fonksiyonları korundu. |
| `league.js` | Toplam/haftalık puan etiketi, açık bağlantı mesajı ve liste durumu. |
| `cloze.js` | Liste açılırken puan kuyruğu arka planda gönderilir; görünür tabloda yedek yenileme. |
| `facts.js` | Gerçek konu adları, 72 CDN eşlemesi, temiz kaynak bilgileri; veri sürümü 11. |
| `media-catalog.js` | Düzeltilmiş konu eşlemesi eski, alakasız görseli devralmaz. |
| `media-sources.js` | Hazır URL önceliği, standart thumbnail, WebP parametreleri, 429 beklemesi, URL önbelleği v3. |
| `media-engine.js` | 3 saniye, önbellek/load/error yönetimi, ön yükleme ve temiz attribution. |
| `media.css` | Kesin boyutlandırma, blur temizliği, fade, şemaların okunabilir zemini. |
| `cloze.css` | Lig alanının kalan yüksekliği doldurması ve kendi içinde kaydırılması. |
| `app.js` | Sonraki kartı ön yükleme çağrısı. |
| `index.html` | Yeni okuyucunun yüklenme sırası. |
| `sw.js` | Yalnız kabuk listesi/cache adı v20; PWA olay işleyicileri korundu. |
| `supabase-online.sql` | Başlangıç kayıtlarının tekrarlarıyla uyumlu benzersizlik ve sıralama. |

## Yapılan kontroller

72 doğrudan görsel URL'sinin tamamı HTTP HEAD ile **200** döndü; WebP örneğinin içerik tipi `image/webp`. Resim dosyası indirilmedi. Supabase sorgularında alanlar, kayıt sayısı, kullanıcı tekrarları ve puan sırası okundu.

Kaynak karşılaştırmasında 14 korunan dosya aynı kaldı. Quiz/ses/maskot bölümü, ana ses motoru, temel bilgi dizisi ve service worker olay işleyicileri değişmedi. Tarayıcı veya telefon üzerinde uygulama testi çalıştırılmadı; canlı Vercel yayını değiştirilmedi.
