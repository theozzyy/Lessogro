# v42 dosya ve durum yönetimi

## Değişen dosyalar

| Dosya | Değişiklik |
| --- | --- |
| index.html | Son sırada yeni stil dosyaları; alt gezinme etiketleri; mevcut profil sayaçları ve erişilebilir sekme düğmeleri. |
| app.js | Gezinme aktif durumunun aria-current ile eşleşmesi; profil sekmelerinin aria-selected durumu. Mevcut sayaç hesapları aynı. |
| cloze.js | Logo/kaynak başlığı ve kitap simgeli Öğren düğmesi; kullanıcıya göre kalıcı ders seçimi; eşleşen yarım testi sürdürme; eski sekmenin yeni taslağı ezmesini engelleme; bekleyen bitmiş sonuç için güvenli kurtarma düğmesi. |
| learning-path.js | Mevcut veri üretimi, kimlik, kilit ve tamamlamayı koruyan yeni görünüm; tek ana kart ve diğer derslerin tamamını içeren sade satırlar; selectionMatchesDraft. |
| learning-screen-v42.css | İnce ilerleme çubuğu; küçük maskot; tam genişlik ana eylem; sarılabilen ders/konu metinleri. |
| mobile-ui-v42.css | Ana sayfa, profil, öğrenme başlığı ve ortak alt gezinmenin yeni görsel dili; güvenli alanlar. |
| mascot-owl.png | Gönderilen 11 Ekim 16:59 görselinin değişmemiş kopyası. |
| sw.js | v42 önbellek adı ve iki yeni stil dosyasının çevrimdışı kabuğa eklenmesi. |

## Stil sırası

Mevcut bileşen stillerinden sonra learning-screen-v42.css, ardından mobile-ui-v42.css yüklenir. Eski dosyaları silmeyin; test sorusu, mürekkep, lig ve diğer ekranların stilleri hâlâ kullanılır. Yeni kurallar kapsamlı ekran seçicileriyle yalnız bu üç ekranı ve ortak gezinmeyi düzenler.

## Gerçek veriler

Profil sayıları mevcut updateProfileUI / updateQuizStatUI hesaplarını kullanır. Test istatistiği mevcut doğru / toplam cevap sayacı anlamını korur. Sikke, mürekkep ve yenilenme bilgisi mevcut kaynak panelinden gelir. Ders yolu StudyLessons ve kullanıcı ilerlemesinden hesaplanır. Ünite ve tüm konu açıklamaları her ders satırında tam metin olarak korunur; kilitli dersin ön koşulu görünür.

## Yarım test ve seçim

- Tek puanlı taslak: Lessogro_LessonDraft_v1::[economyOwner].
- Ders/ünite/konu/düzey tercihi: Lessogro_LessonSelection_v1::[economyOwner].
- Ders tamamlama kayıtları ve pratik taslak anahtarları değiştirilmedi.
- Konu eşleşmesi boş Tüm konular ile belirli konu arasında örtük geçiş yapmaz. Aynı dersin başka konusu da eski yarım test kartını göstermez.
- Tüm dersler görünümü gerçek dersleri gösterir; yarım test kartı için kaydedildiği ders ve seçim kullanılmalıdır.
- Bir başka testi başlatma, mevcut onay akışı ardından yalnız eski yarım taslağı değiştirir. Test girişinde ödeme yoktur.
- Başka sekmede bir yeni oturum kaydedildiyse eski sekme bu yeni kaydı kendi eski oturumuyla ezmez.
- Tamamlanmış, fakat puan kuyruğu/Sikke işlemi bekleyen taslak v41 dayanıklı kayıt güvencelerini korur. Sonuç kurtarma düğmesi ilgili kaydedilmiş seçime açıkça geçer.

## Dağıtım

Bu sürüm ön yüz güncellemesidir; v41 kurulu backend için yeni SQL yoktur. Eski cihaz depolamasını, kullanıcı bakiyelerini veya ilerlemeyi sıfırlamayın. Yeni maskot dosyasını JavaScript ve CSS ile birlikte yükleyin. Bu çalışma canlı yayına aktarılmadı.
