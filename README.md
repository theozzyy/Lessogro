# Lessogro v43 — Test çözme ekranı ve yeni uygulama simgesi

v42 üzerine dar kapsamlı güncelleme. Gönderilen test tasarımı gerçek, etkileşimli bileşenlerle uygulandı. Sorular, seçenekler, Sikke, Mürekkep ve ilerleme mevcut verilerden gelir. Taslak görsel arka plan olarak kullanılmaz.

## Yükleme

1. Tam ZIP içindeki **dersreels** klasörünün içeriğini uygulama köküne aktarın. v42 kuruluysa **Lessogro-v43-guncelleme.zip** yalnız değişen ve yeni dosyaları içerir; dosyaları aynı konumlara yerleştirin.
2. JavaScript, CSS, manifest ve bütün simge dosyalarını birlikte yükleyin. PNG/ICO dosyaları için ZIP'i kullanın; metin dosyalarının eksiksiz kodları **KOPYALA-YAPISTIR.md** içindedir.
3. Yayımdan sonra PWA'yı kapatıp açın. v43 servis çalışanı yeni stilleri ve simgeleri önbelleğe alır. Bakiyeleri veya ilerlemeyi korumak için tarayıcı depolamasını temizlemeyin.
4. **v43 için yeni SQL gerekmez.** Tam paketteki TEST-PUAN-GOCU.sql önceki v41 puan güncellemesini henüz kurmamış projeler içindir. v41/v42 backend kuruluysa yeniden çalıştırmanız gerekmez.

## Test ekranı

- Geri düğmesi, Test başlığı ve yan yana gerçek Sikke / Mürekkep sayaçları.
- İnce soru çubuğu ve ayrı gerçek soru sayacı.
- Küçük mevcut baykuş, gerçek ders/konu ve sınırlı yükseklikte mevcut soru görseli. Medya kaynağı olmayan soru boş görsel kutusu göstermez.
- Soru metni, cevap kutuları / metin alanı veya A–D seçenekleri, ortak **Kontrol et**, ikincil İpucu.
- Çoktan seçmeli şık önce seçilir; Kontrol et mevcut cevap değerlendirmesini çağırır. Seçilmemiş veya tamamlanmamış cevapta kontrol pasiftir.
- Reklam, Mürekkep yenilenmesi, isteğe bağlı satın alma ve ücretsiz alıştırma üst kaynak sayacından açılan mevcut panelde kalır. Yetersiz Sikke durumunda bu panele erişen küçük bağlantı gösterilir.

**Mevcut dolu/boş hokka ve tüy kalem görseli aynen korunur.** Referanstaki farklı Mürekkep simgesi kullanılmaz. Beş kademe, 30 dakikalık yenilenme, 30 Sikke karşılığında yalnız bir kademe ve onay/tekilleştirme kuralları değişmez.

## Uygulama simgesi

Sağlanan krem kitap/L ve altın tüy görseli değiştirilmeden kaynak olarak kullanılır. Eski mor L'nin yerini PWA simgeleri, maskable Android ana ekranı simgeleri, iPhone apple-touch-icon ve tarayıcı favicon dosyalarında alır. Kelime logosu değişmez.

Proje web/PWA'dır; yerel Android veya iOS proje dosyası yoktur. Android'in uyarlanabilir kırpımı manifestteki ayrı maskable dosyalarıyla desteklenir. Kare görsel esnetilmez/kırpılmaz; maskable sürümlerde güvenli koyu boşluk eklenir. İşletim sistemi kurulu PWA simgesini ayrı önbelleğe aldıysa simge güncellemesi platformun yenileme zamanına bağlı olabilir.

## Korunanlar

Beş soru, ders içeriği ve kilitler, yarım test, testId/clientId, 100 puanlık formül ve en iyi puan farkı, bulut lig/çevrimdışı kuyruk, Sikke/ipucu/reklam ödülleri, Mürekkep/pratik, ilerleme, animasyonlar, sesler ve ortak dört sekmeli alt gezinme korunur. Performans ayarı yalnız efekt sesleriyle ilgilidir.

Dosya ve entegrasyon ayrıntıları: **TEST-EKRANI-SIMGE-KILAVUZU.md**. Değişen metin dosyalarının tam kodu: **KOPYALA-YAPISTIR.md**.

Kaynak karşılaştırması, simge boyutu/referans denetimi ve JavaScript sözdizimi kontrolü yapıldı. Cihazda davranış testi çalıştırılmadı. Canlı site veya Supabase'e bu çalışma içinde değişiklik gönderilmedi.
