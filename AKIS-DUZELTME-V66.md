# KonuPik V66 — bildirme menüsü ve aynı kartta okuma

20 Ekim 2026. Bu dosya yalnız bu düzeltme partisinin durumudur; tüm Play hazırlığının tamamlandığı anlamına gelmez.

## Yapılanlar

- Üç nokta artık karta bağlı bir menü açar. Menü düğmenin yakınında, görünen ekran sınırları içinde konumlanır. Bildirim hedefi açılan karttan sabit olarak alınır; aktif kartın sonradan değişen kimliği kullanılmaz.
- Mobil bildirim formu ekranın en fazla %75 yüksekliğinde alt paneldir. Ders/konu başlığı görünür. Masaüstünde ortalanır. Escape, dışarı tıklama, klavye menü gezinmesi, odak dönüşü, ekran/akış değişince kapatma desteklenir. E-posta başvuru bağlantısı korunur.
- Uzun metin beş satır önizlemeden aynı karttaki tam metne geçer; metin kesilmez. Açık yazı 15–16 px ve 1,6 satır aralığıdır. Ayrı ders penceresi kaldırıldı. Metin kutusunda sabit yükseklik veya kendi dikey kaydırıcısı yoktur; ana akış kayar. Açarken kartın konumu, kapatırken gerektiğinde düğmenin konumu korunur.
- Açık metinde masaüstü ok tuşları artık tam bir sonraki karta atlamaz. Açık menü/form varken arka akışın klavye gezinmesi çalışmaz.
- Video metni açılırken video duraklatılır; oynatma görünürlüğü kuralı açık metni saklayamaz.
- Yeni menü açıkken mevcut reklam uygunluk kapısı kapanır. Reklam kimliği, sıklığı, CMP ve ödül ayarları değiştirilmez.
- Service Worker statik önbelleği `konupik-v66` oldu. Kullanıcı yerel kayıtları silinmez.

## Kök nedenler

`style.css` içindeki genel `* { margin:0 }` kuralı native dialog ortalamasını sıfırlıyordu. Önceki seçenek penceresi düğmeyle ilişkili bir açılır menü de değildi. Konumu artık açıkça belirlenir; seçenekler karta bağlı menüdür.

Eski okuma sürümlerinde sabit ekran yüksekliği, kırpılmış özet ve ayrı `Tam dersi oku` dialog yolu vardı. V65'te bunun bir kısmı devre dışı bırakılmış olsa da eski/yeni yükseklik stilleri birlikte kalmıştı. Eski `responsive.css`/`mobile-ui-v42.css` dosyaları ayrıca içerik için `max-height` ve `overflow-y:auto` tanımlıyordu. Açık okuma durumu artık tek, açık kuralla doğal yüksekliğe geçer. Global masaüstü ok tuşu işleyicisi de bütün ekran yüksekliğiyle kaydırıyor ve dialog/menü durumunu gözetmiyordu; bu davranış düzeltildi.

## Değişen çalışma dosyaları

`safety.js`, `safety.css`, `feed-reading.js`, `feed-reading.css`, `feed-videos.css`, `app.js` (yalnız klavye gezinmesi bloğu), `ads-screen.js` (yalnız yeni menüyü mevcut pencere engeline ekleme), `sw.js` (yalnız statik önbellek sürümü).

## Doğrulama

Gerçek kart oluşturma/okuma/bildirim bileşenleri ve mevcut stiller izole yerel tarayıcıda 320×740, 390×844 ve 1280×900 görünümde çalıştırıldı. Menü konumu, Escape/odak, doğru içerik hedefi, form payload sözleşmesi, 5 satır önizleme, aynı kartta eksiksiz aç/kapat, yatay taşmama, iç kaydırıcı oluşmaması, tekerlek ve mobil dokunmatik kaydırma kontrol edildi. Açılışta kartın konumu değişmedi. Metin büyüklüğü 320'de 16→15 px, 390'da 18,72→15,6 px, masaüstünde 20→16 px oldu. Mobil sürükleme ana akışı 465 ve 345 px kaydırdı. Beğeni/yorum/kaydet/paylaş kontrolleri çalıştırıldı. Bildirim API taşıma/payload/idempotency kodu önceki kaynakla aynı kaldı.

Bildirim RPC'si testte taklit edildi; canlı sunucuya deneme bildirimi yazılmadı. Bu, gerçek hesapla veya Android cihazda uçtan uca servis doğrulaması değildir. Sonuçlar `V66-DOGRULAMA.json` içinde.

## Canlı servis ve geniş Play işi: tamamlanmamış noktalar

Salt okunur kontrolde Lessogro Supabase projesinde bildirim (`lessogro_safety`) ve hesap silme (`lessogro_delete_my_account`) RPC'leri bulunmadı. Canlı `safety.js`, V65 kaynakla aynıydı. Form görünümünü düzeltmek bu sunucu eksikliğini çözmez; servis yokken mevcut hata/e-posta yolu kullanılır. Bu partide yeni API, tablo veya migration uygulanmadı. Önceki V64 içerik kataloğu aktarılmıştır: sunucuda 2.555 soru ve 481 beş soruluk ders/test vardır.

Kaynakta 1.573 kart vardır; 10.000 hedefine 8.427 kart eksiktir. Bu partide ders/soru metni veya görsel/lisans verisi değiştirilmedi. 622 eski kartın bilgi kaynağı URL'si ve önceki hak incelemesi eksikleri tamamlanmış sayılmaz. Sadece dosya/hash eşleşmesi bütün lisansların bağımsız doğrulaması değildir.

Supabase Backups ekranı bu kontrolde yeniden yüklemeden sonra da yükleme hatası gösterdi. Saklama/PITR/aktarım sözleşmeleri doğrulanamadı ve kullanıcıdan ayar/belge istendi. İmza anahtarı üretilmedi. Önceki imzasız V65 AAB bu V66 değişikliklerini içermez; gerçek cihaz ve yeni paket doğrulaması yapılmadan yayın hazır değildir. Main birleştirme, site/Play dağıtımı ve kapalı test yapılmaz.
