# Lessogro v46 — Haftalık lig, aylık Genel ve ödüller

Bu klasör uygulamanın web köküdür. SQL dosyaları tam paketin bir üst klasöründedir. Bu sürüm düzeltilmiş v45 üzerine hazırlanmıştır. Mevcut içerikler, test kimlikleri, öğrenme ilerlemesi, testin en iyi puanı, sikke ve mürekkep kuralları korunur.

## Kurulum

1. **v45 zaten kuruluysa önceki SQL dosyalarını yeniden çalıştırma.** Supabase SQL Editor'da `LIG-DONEM-ODUL-GOCU.sql` dosyasının tamamını çalıştır.
2. Supabase Dashboard'da **Integrations > Cron** bölümünden Cron'u etkinleştir. Ardından `LIG-CRON-KURULUM.sql` dosyasını çalıştır. İki isimli görev her dakika, birbirinden ayrı işlemler olarak çalışır. Aynı kurulum dosyasını tekrar çalıştırmak aynı görev adlarını günceller. [Supabase Cron kurulumu](https://supabase.com/docs/guides/cron/quickstart).
3. Web sitenin dosyalarını paketteki `dersreels` klasörüyle güncelle. Yalnız değişen dosyaları isteyenler güncelleme ZIP'ini kullanabilir. Uygulama önbellek sürümü v46'dır.

Önceki kurulum yoksa mevcut temel `dersreels/supabase-online.sql`, `TEST-PUAN-GOCU.sql`, düzeltilmiş `HESAP-ESITLEME.sql`, `CEVAP-ICERIK-GOCU.sql` sırasını tamamla; **v46 migration'ını en son** çalıştır. Eski SQL dosyaları v46'dan sonra çalıştırılırsa puan fonksiyonlarını önceki sürüme döndürebilir; bu durumda v46 migration'ını tekrar uygula.

SQL ve Cron canlı Supabase projesinde çalıştırılmadı. Kaynak incelemesi ve JavaScript sözdizimi kontrolü yapıldı; tarayıcı veya veritabanı davranış testi çalıştırılmadı. Cron görevlerinin son çalışma/hata durumunu Dashboard'daki Jobs / Job runs bölümünden kontrol et.

## Dönemler ve puanlar

- **Ligim:** Sunucunun `Europe/Istanbul` saat diliminde pazartesi 00.00'dan sonraki pazartesi 00.00'a kadar yedi günlük dönem. Kullanıcının mevcut ligindeki haftalık puanı gösterir.
- **Genel:** Aynı sunucu saat diliminde ayın ilk günü 00.00'dan sonraki ayın ilk günü 00.00'a kadar takvim ayı. Tüm hesapları kapsar.
- Her testin sunucuda kesinleşen **puan farkı** hem kendi haftalık hem aylık dönemine bir kez yazılır. Aynı `ownerId + clientId` tekrar gönderildiğinde iki dönemde de ikinci katkı oluşmaz.
- Yeni dönem ayrı kimlikle açılır: `week:YYYY-MM-DD` ve `month:YYYY-MM`. Eski puanlar silinerek sıfırlama yapılmaz. Önceki dönemler kalıcı arşiv tablolarında kalır; Genel ekranındaki dönem seçimi önceki aylara erişir.
- Telefonun tarihi, saat dilimi veya istek içindeki hafta bilgisi dönem seçmez. Çevrimdışı tamamlanan yeni bir işlem sunucuya ilk kabul edildiği döneme kaydedilir; önceden kabul edilen makbuz yeniden gönderilirse kendi eski döneminde kalır.
- Aynı testin önceki en iyi puanı dönem değişince sıfırlanmaz. Mevcut `max(0, yeni puan - önceki en iyi puan)` kuralı ve testin 100 puanlık tavanı devam eder.
- Eşit puanda o toplam puana daha önce ulaşan hesap öndedir. Bu zaman da aynıysa değişmez hesap kimliğinin sırası kullanılır. Sonuç ve lig ekranları aynı sunucu sıralamasını kullanır.

Tarih aralığı ve yenilenme sayacı sunucunun dönem bilgisinden gelir. Sayaç yalnız son sunucu yanıtından beri geçen süreyi ölçer; telefonda yeni sıralama veya ödül hesaplanmaz. [PostgreSQL tarih/saat işlemleri](https://www.postgresql.org/docs/current/functions-datetime.html).

## Aylık kapanış ve cüzdan

| Kesin derece | Sikke | Kalıcı profil çerçevesi |
| --- | ---: | --- |
| 1. | 500 | Altın, 1. sıra |
| 2. | 400 | Gümüş, 2. sıra |
| 3. | 300 | Bronz, 3. sıra |

Ay sürerken ilk üç kullanıcının satırında puanın yanında **500 / 400 / 300 sikke ödülü** gösterilir. Bu değer mevcut sıraya göre tahminidir. Diğer satırlarda sikke ödülü yazmaz. Kullanıcının kendi bölümünde sırası ve ilk üçe girmek için gereken ek puan gösterilir.

Ay sınırında ilk sunucu görevi sıralamayı dondurur ve ilk üç için tekil ödül kayıtları oluşturur. İkinci görev, ayrı bir işlemde mevcut hesap cüzdanını artırır, `account_operations` işlem geçmişine yazar ve çerçeveyi verir. Cüzdan, işlem kaydı, çerçeve ve ödülün verilmiş işareti aynı atomik işlemde kaydedilir. Tekil dönem/hesap ve işlem kimlikleri ikinci ödemeyi engeller.

Kapanış tamamlanana kadar ekranda kesinleşme durumu, ödül kuyruğu işlenirken ödül işleniyor durumu görünür. Cron geçici olarak kapalıysa kayıtlar kaybolmaz; görevler yeniden çalıştığında bekleyen dönem ve ödülleri tamamlar. Cron kurulmadan otomatik ay sonu ödülü dağıtılmaz. Uygulama hiç açılmasa da sunucu görevleri yeni dönemleri oluşturur.

Ödül kazanmış hesabın eski cihaz verileri henüz sunucu cüzdanına aktarılmamışsa ödül bekler. Mevcut v44 hesap açılışı/taşıması tamamlandıktan sonra Cron aynı ödülü hesap cüzdanına ekler; ikinci bir başlangıç bakiyesi oluşturmaz. Hesap eşitlemesi ve mevcut güncelleme bildirimleri bakiyeyi diğer cihazlara taşır.

## Profil çerçeveleri

Profilde **Profil çerçeveleri** kontrolü kazanılan aylara ve derecelere göre envanteri açar. Kullanıcı bir çerçeveyi takabilir veya çıkarabilir. Sahiplik ve takılı çerçeve sunucuda, doğrulanmış hesap kimliğine bağlıdır; başka telefonda oturum açıldığında aynı seçim yüklenir. Başka hesaba ait çerçeve takılamaz. Üç SVG aynı tasarım ailesini, altın/gümüş/bronz rengi ve derece işaretini kullanır; avatar ve mevcut fotoğraf düzenleme kontrolü korunur.

## Mevcut verilerin taşınması

Migration, sunucudaki kullanıcı kimliği ve zaman damgası olan mevcut test makbuzlarını kendi dönemlerine tekilleştirerek ekler. Aynı migration tekrar çalıştırıldığında bu makbuzlar yeniden puan üretmez. Önceki kapalı dönemler arşivlenir; yeni aylık sikke/çerçeve ödülü politikası kurulumun yapıldığı takvim ayından itibaren uygulanır. Daha eski aylara geriye dönük yeni sikke verilmez.

Yalnız toplam puan içeren, hangi tarihte/hangi hesaba ait makbuzdan geldiği belirlenemeyen eski kayıtlar tahminle aylara bölünmez. Bu kayıtlar yerinde korunur; dönem ekranı güvenilir dönem kayıtlarını kullanır. Sıfır puanlı hesapların katılım zamanı ayrıca kalıcı tutulur; sonraki profil güncellemeleri geçmiş ayın katılımcılarını değiştirmez. Kurulumdaki eski profiller için eldeki en eski sunucu kayıt zamanı kullanılır; bulunmayan ilk katılım tarihi tahmin edilmez.

Yeni puanlar gerçek soru ve cevap verisiyle sunucuda doğrulanır. Eski, yalnız ham puan taşıyan gönderim yolu artık sadece önceden kaydedilmiş kendi makbuzunu okuyabilir. Cevap kanıtı bulunmayan eski bekleyen tur kayıtları silinmez; doğrulanmamış yeni lig puanı üretmeden cihaz kuyruğunda korunur. Güncel sürümde yeni deneme normal doğrulama akışını kullanır.

## Değişen dosyalar

- `league.js`, `leaderboard-reader.js`, `league.css`: Haftalık/aylık sıralama, dönemler, arşivler, tahmini/kesin ödül bilgisi ve hata/yükleme durumları.
- `profile-frames.js`, `profile-frames.css`, `assets/frames/*.svg`: Hesaba bağlı envanter, seçim ve avatar çevresindeki çerçeveler.
- `backend-league.js`, `app.js`, `cloze.js`, `account-sync.js`: Gerçek cevapların mevcut puan gönderim/kuyruk yollarına taşınması ve eski doğrulanmamış kayıtların kontrollü korunması. Puan formülü değiştirilmez.
- `index.html`, `sw.js`: Yeni bileşenlerin yüklenmesi ve PWA önbellek güncellemesi.
- `LIG-DONEM-ODUL-GOCU.sql`, `LIG-CRON-KURULUM.sql`: Sunucu dönemleri, arşiv, güvenli puan doğrulaması, aylık ödeme ve çerçeve yetkileri.

Yeni tablolar istemciden yazmaya kapalıdır. Dönem kapatma ve ödül dağıtma yalnız sunucu görevleri içindir. Profil seçiminde sahiplik `auth.uid()` ile doğrulanır. Parola veya gizli sunucu anahtarı uygulamaya eklenmez.

Ayrıntılı sunucu kurulumu, taşıma sınırlamaları ve görevlerin çalışma sırası `LIG-KURULUM-NOTLARI.md` dosyasındadır.
