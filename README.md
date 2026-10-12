# Lessogro v47 — Baykuş Rehberi ve sade Genel Lig

Bu klasör uygulamanın web köküdür. SQL dosyaları, kurulum açıklamaları ve kontrol raporları tam paketin bir üst klasöründedir. Bu sürüm mevcut v46 üzerine hazırlanmıştır. Baykuş görseli, testler, içerikler, puan farkı hesabı, haftalık lig, cüzdan, mürekkep ve mevcut ekranlar korunur.

## Mevcut v46 için kurulum

1. Supabase SQL Editor'da **REHBER-SEZON-GOCU.sql** dosyasının tamamını çalıştır. Yeni rehber tercihi ve sunucunun sezon adları bu dosyayla eklenir. Tek transaction kullanır; tekrar çalıştırıldığında puan, ödül veya tercih çoğaltmaz.
2. Web kökünü paketteki **dersreels** dosyalarıyla güncelle. Güncelleme ZIP'i yalnız v46'ya göre değişen dosyaları içerir. Service Worker önbelleği v47'ye yükseltilmiştir.
3. v46 Cron işleri zaten kuruluysa değiştirme veya yeniden oluşturma. Kurulu değilse Cron'u etkinleştirip aşağıdaki sırayı uygula.

**v47 için yalnız yeni SQL gerekir.** Önceki geçişlerin tamamını yeniden çalıştırma. Eski hesap/Lig fonksiyonları daha sonra yeniden kurulursa v47 SQL'ini en son tekrar uygula.

## İlk kez Supabase kuranlar için SQL sırası

1. `dersreels/supabase-online.sql` — mevcut temel şema.
2. `TEST-PUAN-GOCU.sql` — kararlı test kimliği ve en iyi puan farkı.
3. `HESAP-ESITLEME.sql` — mevcut hesap kalıcılığı ve cüzdan.
4. `CEVAP-ICERIK-GOCU.sql` — mevcut cevap politikası ve içerik kataloğu.
5. `LIG-DONEM-ODUL-GOCU.sql` — mevcut haftalık/aylık dönem, arşiv ve ödül altyapısı.
6. **`REHBER-SEZON-GOCU.sql`** — bu sürümün yeni geçişi.
7. Supabase Dashboard → **Integrations → Cron** etkinleştir; ardından `LIG-CRON-KURULUM.sql` dosyasını çalıştır. Cron etkin değilken bu dosya kurulum hatası verir. [Resmî Cron kurulumu](https://supabase.com/docs/guides/cron/quickstart).

Mevcut kurulumda yalnız eksik aşamaları uygula. Eski şema/geçiş dosyaları tam pakette ön koşul olarak bulunur; bunlar v47'nin yeni değişiklikleri değildir. Önceki SQL'deki `natural` değişken adı düzeltmesi korunur.

## Baykuş Rehberi

- İlk kullanılabilir açılışta kısa davet gösterilir: **“Merhaba! Lessogro’yu birlikte keşfedelim mi?”** Başlayalım veya Şimdi değil seçilebilir.
- Ana sayfa, Ekle, Öğren, Lig ve Profil mevcut yönlendirmeyle tanıtılır. Beş adım, Geri/Devam/Bitir, kapatma ve Escape desteği vardır.
- Küçük mevcut `mascot-owl.png`, konuşma alanında kullanılır. Rehber için ayrı kısa satır ayrılır; ana içerik ve alt gezinmenin üstünü örtmez. Kaynak ve üretici açıklamaları mevcut özelliklere bağlıdır.
- Otomatik gösterim tamamlanma/kapatma sonrasında yeniden açılmaz. **Profil → Ayarlar → Rehberi Başlat** manuel olarak sınırsız yeniden başlatır; tamamlanma tercihini sıfırlamaz.
- Hesaplarda mevcut `account_state.guide_completed_at` ve hesap snapshot'ı kullanılır. Sunucu beklenen UID'yi oturumun `auth.uid()` değeriyle karşılaştırıp yalnız eşleşen hesabın ilk tamamlanma zamanını yazar. İstek gönderimi sırasında hesap değişirse yazmadan reddeder. Misafirlerde mevcut `StudyStorage` kullanılır. Çevrimdışı kapanan rehber tercihi bağlantı gelince aynı UID için gönderilir.
- Başlangıç verisi yüklenirken, giriş/şifre kurtarma ekranında veya başka bir modal açıkken otomatik rehber açılmaz. Sunucuda rehber alanı yoksa tamamlanmamış sayılmaz; SQL kurulumu gerekir.
- Kullanıcı başka ekranı seçerse rehber kapanır ve seçilen ekranda kalır. Eksik hedef/bölüm genel açıklamayla geçilir. Hesap değişiminde eski rehber kapatılır; geç gelen yanıt yeni hesabı değiştirmez.
- Hareket azaltma tercihi yalnız yeni rehberin hafif belirme/kayma geçişini etkiler. Mevcut animasyon ve ses ayarları değiştirilmez.

## Genel Lig ve sezonlar

- Genel ekranında kompakt sezon başlığı ve sayaçtan hemen sonra sıralama gelir. İlk üç satırda sunucudan gelen **500/400/300 sikke** ödülü küçük biçimde puanın yanında görünür.
- **Puan durumum** ve **Önceki sezonlar** listenin altında açılır alanlardır. Diğer oyuncu satırları sade tutulur. Yenileme, haftalık Ligim, hata/yükleme ve arşiv davranışları korunur.
- Arayüzde Genel dönemleri **Sezon 1, Sezon 2…** olarak gösterilir. Sezon numarası sunucunun mevcut v46 ilk ödül ayından (`awards_from_month`) hesaplanır; cihaz saatinden hesaplanmaz.
- Sezon süresi mevcut takvim ayı altyapısıdır: sunucunun `Europe/Istanbul` saat diliminde ayın ilk günü 00.00'dan sonraki ayın ilk günü 00.00'a kadar. Yeni dönem ayrı kimlikle açılır. Haftalık Ligim pazartesi 00.00 sınırındaki yedi günlük düzeninde kalır.
- Makine kimlikleri (`month:YYYY-MM`), kapanış, puan, ödül ve çerçeve kayıtları korunur. Önceki ödül politikasından eski kayıtlar **Eski dönem arşivi** olarak adlandırılır; geriye dönük yeni ödül oluşmaz.
- Profil çerçevesi envanteri ve sıralamadaki derece açıklaması da sunucu sezon adını gösterir. Çerçeve sahipliği/seçimi değiştirilmez.
- Mevcut Cron işleri `lessogro-v46-period-close` ve `lessogro-v46-month-rewards` aynı kalır. İlki sıralamayı kesinleştirir, ikincisi mevcut tekil ödül/cüzdan işlemini yürütür. v47 yeni Cron işi eklemez. Sezon kapanmadan ödül tahminidir; ödül kaydı sunucuda kesinleşip işlendiğinde verildi görünür.

## Değişen dosyalar

| Dosyalar | Değişiklik |
| --- | --- |
| `owl-guide.js`, `owl-guide.css` | Yeni rehber, erişilebilir kontroller, hesap/misafir tercihleri ve yalnız rehbere ait animasyon |
| `index.html`, `app.js` | Rehberi yükleme ve Ayarlar'dan başlatma |
| `cloze.js` | Mevcut öğrenme görünümü değiştiğinde rehberin yanlış ekranda kalmasını önleyen iki olay bildirimi |
| `league.js`, `league.css` | Sıralamayı öne alan Genel görünümü ve küçük açılır özetler |
| `leaderboard-reader.js`, `profile-frames.js` | Sunucudan sezon alanlarını okuma; çerçevelerde sezon adı |
| `sw.js` | v47 önbelleği ve yeni rehber dosyaları |
| `REHBER-SEZON-GOCU.sql` | Mevcut hesap tablosuna tercih, tekil UID tamamlanma RPC'si ve mevcut lig RPC'lerine sezon metadata'sı |

Tam kodlar `dersreels/KOPYALA-YAPISTIR.md` dosyasında da bulunur. Aynı fonksiyonu eski kodun altına ikinci kez ekleme; belirtilen dosyayı bütünüyle değiştir.

## Yapılan kontroller ve sınırı

JavaScript sözdizimi, HTML içindeki scriptler, yerel varlık bağlantıları, başlangıç CSS eşleşmesi ve korunacak dosya özetleri kontrol edildi. Yerel gerçek web dosyaları Chrome'da, dış ağ bağlantıları kapalı ve Supabase yanıtları test fixture'larıyla kontrol edildi:

- Beş gerçek bölümde ileri/geri gezinme, kapatma, dış gezinme, misafir tercihi ve yeniden yükleme.
- 320/390/768 px Genel ekranında yatay taşma, sıralamanın önde olması, ilk üç ödülü, sezon arşivi ve haftalık görünüm.
- Hesap tercihi, manuel yeniden başlatma, eksik tercih/bölüm, hareket azaltma ve hesap değişiminden sonra geç yanıtın ayrılması.

Raporlar `kontroller` klasöründedir. **Canlı Supabase'e erişilmedi; migration/Cron veritabanında çalıştırılmadı.** Bu kontroller gerçek cihazlar arası sunucu eşitlemesinin veya ödül dağıtımının yapılmış olduğu anlamına gelmez. SQL kaynak yapısı, mevcut alanların korunması, kilit/UID/izin düzeni ve tekrar çağrı davranışı incelendi. Sunucu kurulumu sonrası Jobs/Job runs hata durumu ve aynı hesapla ikinci cihaz tercihi ayrıca doğrulanmalıdır.

Ayrıntılı yeni SQL açıklaması `REHBER-SEZON-KURULUM.md`; önceki ödül altyapısının açıklaması `LIG-KURULUM-NOTLARI.md` dosyasındadır.
