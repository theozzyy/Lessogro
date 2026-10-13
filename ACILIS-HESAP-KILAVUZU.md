# Lessogro v44 — Açılış ve hesap verileri

## İncelemede bulunan nedenler

Proje HTML, CSS ve Vanilla JavaScript kullanan bir web/PWA uygulamasıdır. Ayrı bir yerel Android/iOS projesi yoktur. Mevcut Supabase istemcisi Auth ve lig için kullanılıyordu; test ilerlemesi, Sikke ve günlük seri ise büyük ölçüde kullanıcı adına bağlı cihaz depolamasında tutuluyordu. Yeni telefonda aynı hesabın bu yerel kayıtları bulunmadığı için başlangıç değerleri görünüyordu.

Açılışta ilk koyu görünüm harici stillere bağlıydı; depolama/tercih betikleri ilk çizimi bekletiyordu. Oturum ve hesap verisi yüklemesi arayüz açıldıktan sonra başlıyordu. Ayrıca servis çalışanının açılış sayfası için ağ beklemesinde süre sınırı yoktu. Bunlar beyaz/boş beklemeye yol açabilecek somut kaynak noktalarıdır; canlı cihazda hangi durumun oluştuğu bu çalışma içinde ölçülmedi.

## Açılış akışı

`index.html`, ilk çizim için gerekli koyu zemin ve açılış bileşenlerini doğrudan içerir. Yerel betikler sıralı `defer` yüklenir; uygulama stilleri hazır olana kadar başlangıç kapısı açık kalır. Görsel bir storyboard arka planı kullanılmaz.

Mevcut `mascot-owl.png`, CSS uçuş hareketi ve ayrı SVG kanat katmanlarıyla kitaba yaklaşır. SVG kitap kapağı açılır; sayfalarda kısa bir altın parıltısı ve Lessogro yazısı belirir. Normal açılış animasyonu yaklaşık 2,1 saniyedir; başlangıç işlemleri uzarsa bekleme noktaları, okunaklı durum mesajı ve yeniden deneme görünür. Animasyon sekme geçişlerinde yeniden oluşturulmaz.

Ana arayüz, oturum kontrolü ve hesaba ait sunucu verisi hazır olduğunda açılır. Aynı UID'ye ait daha önce eşitlenmiş kayıt varsa bağlantı sorununda bunun salt okunur görünümü kullanılabilir. Yeni cihazda veri yüklenemezse sıfır bakiye/boş geçmiş gösterilmez; açılış hata ve tekrar deneme durumunda kalır. Hesap değiştirme sırasında eski hesabın görünümü ve ücretli işlemleri engellenir.

Servis çalışanı açılış HTML isteğinde 4,5 saniye sonra mevcut uygulama önbelleğine döner. Önbellekte HTML de yoksa koyu bir bağlantı/yeniden deneme sayfası verir. Auth oturum okuması ve mevcut ağ istemcisi de süre sınırları kullanır.

Sistemin azaltılmış hareket tercihi yalnız yeni açılış animasyonunda sabit sürümü seçer. Test ve akış animasyonlarının görünümü/süresi değiştirilmedi. Performans tercihi mevcut biçimde yalnız efekt seslerine bağlıdır. İşletim sisteminin HTML yüklenmeden önce gösterdiği yerel PWA başlatma ekranı bu web animasyonuyla aynı ekran değildir; mevcut koyu manifest ve durum çubuğu tanımları korunur.

## Aynı hesabın cihazlar arasında eşitlenmesi

Mevcut Supabase içinde hesap verisi Auth kullanıcısının değişmeyen `auth.uid()` kimliğine bağlanır. Kullanıcı adı yalnız görüntüleme ve eski yerel anahtarın bir kez eşleştirilmesi için kullanılır. İstemciden başka bir UID adına yazma kabul edilmez.

- Tamamlanan beş soruluk ders testleri, hızlı test sonuçları, ders ilerlemesi ve mevcut cevap ayrıntıları hesapta saklanır. Profildeki **Test** istatistiğine dokunarak geçmiş açılır; daha eski kayıtlar sayfalanabilir.
- Sikke bakiyesi ve günlük ödül kayıtları sunucu kaynaklıdır. Genel bir istemci `delta` veya toplam bakiye yazma yolu bulunmaz. İpucu, giriş/test ödülü ve mürekkep satın alma ayrı, tanımlı işlemler olarak gönderilir. v52'de reklam demosu kaldırıldı; +5 Ad Manager hazırlığı kapalıdır ve eski reklam başlangıç/ödül işlemleri istemciden gönderilmez. Sunucu sınırı `V52-ODULLU-REKLAM.md` içinde belirtilir.
- Mürekkep de aynı hesapta saklanır. Beş kademe, her 30 dakikada bir yenilenme ve onaylı 30 Sikke karşılığında yalnız bir kademe kuralları korunur.
- İşlem kimliği ve doğal olay kimliği sunucuda tekilleştirilir; hesap satırı aynı işlem içinde kilitlenir. Aynı istek yeniden gönderildiğinde para veya test sonucu ikinci kez eklenmez. Mürekkep satın alma ücret düşümü ve bir kademe eklemesi aynı veritabanı işlemidir.
- Mevcut lig köprüsü, kararlı `testId`, deneme `clientId` ve en iyi puan farkı hesabı korunur. Bir testte 70'ten 100'e yükselme yalnız +30 lig puanıdır. Yeni tarihçe/ekonomi çağrısı aynı deneme makbuzunu kullanır; ikinci bir skor üretmez.
- Seri kuralı değişmez: bir günde beş ayrı bilgi kartını görüntüleme. Etkinlik günleri sunucuda kalıcı tutulur. Hesabın saat dilimi ilk kurulumda kaydedilir; başka telefonun saat dilimi bunu değiştirmez. Günlük ödül ve seri aynı hesap gün sınırını kullanır; mevcut lig haftası İstanbul kuralıyla devam eder.

Giriş, uygulamanın yeniden öne gelmesi ve ağın geri dönmesi eşitleme başlatır. Mevcut Supabase Realtime yayını varsa aynı hesabın değişiklikleri de eşitlemeyi tetikler. Çıkış hesabın uzak verisini silmez. Yerel önbellek ve bekleyen işlemler UID kapsamında ayrıdır.

## Çevrimdışı ve hata davranışı

Önceden eşitlenmiş hesap kaydı salt okunur gösterilebilir; ücretsiz alıştırma kullanılabilir. Yeni ücretli veya puanlı oturumlar, hesap verisi doğrulanana kadar başlatılmaz. Bağlantı kesilmeden başlanmış testin tamamlanma kaydı, hızlı test sonucu ve etkinlik kaydı kalıcı kuyruğa alınabilir. Daha önce kabul edilip yanıtı alınamayan ekonomik istek de değişmez kimliğiyle yeniden gönderilir.

Kuyruk kaydı kalıcı depolamaya yazılamıyorsa ücretli işlem başlatılmaz. Ücretsiz alıştırma puan, lig veya Sikke ödülü üretmez. Eski haftaya ait geç gönderilen testin kişisel sonucu/ilerlemesi korunur; mevcut hafta lig puanına ve yeni gün ödülüne aktarılmaz.

Yarım kalan test taslağı mevcut cihazda UID kapsamında korunur; bu güncelleme yarım oturumu iki telefon arasında canlı taşıma özelliği eklemez. Tamamlanan testler ve hesap kaynakları uzak kalıcıdır. Misafir kullanımı mevcut yerel davranışı sürdürür.

## Eski verinin güvenli aktarımı ve sınırları

**Önce mevcut verinin bulunduğu telefon, sonra yeni telefon:** Bu sürümün ilk başarılı hesap kurulumu, doğrulanan UID ve o profilin kullanıcı adıyla eşleşen mevcut yerel kayıtları bir kez alır. UID anahtarı varsa kullanıcı adı anahtarıyla toplanmaz. Sunucuda hesap zaten varsa yerel başlangıç verisi tekrar uygulanmaz. Eski yerel anahtarlar silinmez.

Eski Sikke kayıtları yalnız yerelde tutulduğu için geçmiş işlemler sunucuda kanıtlanamaz. Bir defalık başlangıç bakiyesi aktarımı bu sınırlamayla yapılır; farklı cihaz bakiyeleri rastgele toplanmaz. İlk eşitlemeyi boş yeni telefonda yapmak yeni başlangıç kaydı oluşturabilir. Sonradan otomatik bir üstüne yazma/ekleme yapılmaz; bu durumda eski cihazı ve kayıtlarını korumak gerekir.

Yerelde mevcut ders toplamları başlangıç olarak korunur; eski uzak makbuzlar bunların üzerine tekrar sayılmaz. Kararlı kimliği olan uzak test makbuzları geçmiş ve tamamlanma durumuna bağlanır. Kimliği olmayan eski kayıtlar genel eski test kaydı olarak korunur; hangi derse ait oldukları tahmin edilmez. Geçmiş puan toplamları değiştirilmez ve geçmiş testler için geriye dönük yeni Sikke üretilmez.

Eski cihazdaki mevcut skor kuyruğunda kimliği belirlenebilen bekleyen denemeler de başlangıç tekilleştirmesine dahil edilir. Hem kimliği hem de eski kuyruk kaydı kaybolmuş bir denemenin sonradan gelen isteği yeni denemeden güvenle ayırt edilemiyorsa tahminle toplam düzeltmesi yapılmaz. Daha önce yanlışlıkla artmış tarihî toplamlar da kanıt olmadan azaltılmaz.

Eski hızlı test yanlış cevapları ve ayrıntılı cevaplar uzakta hiç tutulmadıysa bunlar üretilemez. Yerel hızlı test sayacı varsa bir kez korunur; yoksa doğrulanmış eski doğru sonuçlar yeniden çıkarılabilir. Eski seri kayıtlarında tam etkinlik tarihleri yoksa mevcut son tarih/sayı bir başlangıç tabanıdır; sahte geçmiş günleri oluşturulmaz. Yeni etkinlikler gerçek gün kayıtlarından hesaplanır.

## Supabase kurulumu

1. Mevcut v41 puan altyapısı eksikse önce üst klasördeki `TEST-PUAN-GOCU.sql` dosyasını mevcut projenin SQL Editor'ünde çalıştır. Kuruluysa yeniden gerekmez.
2. Aynı projede `HESAP-ESITLEME.sql` çalıştır. Mevcut uygulama altyapısına hesap tablolarını, kısıtlı erişim politikalarını ve dört RPC'yi ekler:
   - `lessogro_account_bootstrap`
   - `lessogro_account_sync`
   - `lessogro_account_operation`
   - `lessogro_account_history`
3. Uygulama dosyalarını birlikte yayımla. `config.js` aynı Supabase projesinin mevcut yayınlanabilir anahtarını kullanmalı; servis/gizli anahtar tarayıcıya konulmaz.
4. İlk açılışı eski kayıtların bulunduğu telefonda, aynı hesapla ve çevrimiçi yap. Sonra diğer telefonda giriş yap.

SQL mevcut skor tablolarını silmez, hesapları yönetici yapmaz ve toplam puanları sıfırlamaz. Güvenlik yardımcıları özel şemadadır; istemci yalnız kendi Auth UID'si için tanımlı RPC'leri çağırır. Yeni bağımsız backend kurulmaz. Ders/soru kataloğu mevcut içerikten gelir; gelecekte ders havuzu değişirse SQL kataloğu da aynı kaynaklarla güncellenmelidir.

## Değişen dosyalar

| Dosya | Değişiklik |
| --- | --- |
| `index.html` | İlk çizim koyu açılış bileşeni, sıralı ertelenmiş betikler, stil hazırlık kapısı. |
| `boot-screen.js` / `boot-screen.css` | Gerçek açılış animasyonu, bekleme, hata, yeniden deneme ve azaltılmış hareket sürümü. Kritik CSS ayrıca HTML içine alınır. |
| `app.js` | Oturum/veri hazırlığı sonrası açılış, UID önbelleği, kalıcı etkinlik ve hızlı test kaydı, hesap geçişi/hata görünümü. |
| `account-sync.js` | Sunucu verisi yükleme, UID önbelleği, kalıcı işlem kuyruğu, tekrar gönderim ve eşitleme. |
| `account-history.js` / `account-sync.css` | Profil Test sayacından açılan gerçek geçmiş, sayfalama ve bağlantı durumu. |
| `cloze.js` | Mevcut ekonomi olaylarının sunucu işlemine bağlanması, UID kapsamı, tamamlanan testin hesap kaydı. |
| `supabase.js` | Mevcut tek Auth istemcisinde sınırlı başlangıç beklemesi ve salt okunur çevrimdışı kimlik desteği. |
| `test-scores.js` | Eski makbuz eşlemesinde UID kapsamı. |
| `sw.js` | v44 önbelleği ve açılış navigasyonunda süre sınırı/önbelleğe dönüş. |
| `HESAP-ESITLEME.sql` | Atomik hesap kaynakları, tekilleştirme, tarihçe, etkinlik günleri ve aktarım. |

## Çalışma kapsamı

Kaynaklar, dosya bağlantıları ve JavaScript sözdizimi incelendi. Tarayıcı/telefon davranış testi çalıştırılmadı; SQL canlı veritabanında çalıştırılmadı. Canlı Vercel/Supabase durumunun tamamlandığı iddia edilmez. Paketteki kurulum adımları uygulanmadan cihazlar arası hesap eşitlemesi etkinleşmez.
