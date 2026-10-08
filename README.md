# Lessogro güncellenmiş uygulama

Bu klasör, gönderdiğiniz uygulamanın tam kopyası ve istenen düzenlemeleri içerir. Orijinal `Desktop\dersreels` klasörü değiştirilmedi.

## Yapılan düzenlemeler

- Test sekmesindeki **Lig** görünümü, aynı ligdeki bu haftanın bütün oyuncularını listeler. Satırlar en yüksek puandan en düşüğe sıralanır; eşit puanda sunucunun önce ulaşan oyuncu kuralı korunur.
- Lig tablosu görünen oyuncu sayısını ve herkesin haftalık toplam puanını gösterir.
- Ana akıştaki görseli olmayan bilgi ve hızlı test kartlarına konuya uygun kapak seçimi eklendi. Bir görsel açılamazsa dersin mevcut görsel havuzundan yedek seçilir.
- Güncellenen dosyaların çevrimdışı önbelleğe alınması için Service Worker sürümü yükseltildi.

## Sunucuya uygulama

`backend-league.js`, Base44 tarafındaki lig fonksiyonları için güncellenmiş referans kodudur; tek başına çalışan bir sunucu paketi değildir. Uygulama `cloze.js` içindeki mevcut Base44 API adresini kullanır. Tüm üyelerin görünmesi için bu dosyadaki `getLeague`, `rankOf` ve `rollover` değişikliklerini Base44'daki çalışan fonksiyonlara da uygulayıp yayınlamanız gerekir. Bu klasördeki arayüz kodu hazırdır; uzaktaki Base44 hizmetine buradan yayın yapılmadı.

Uygulamayı yerelde açmak için klasörü bir statik dosya sunucusuyla çalıştırın. PWA ve Service Worker davranışı için `localhost` veya HTTPS gerekir.
