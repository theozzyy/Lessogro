# Lessogro — Supabase canlı lig, medya motoru ve ders akışı

Uygulamanızın güncellenmiş tam kopyasıdır. Masaüstündeki orijinal klasör değiştirilmedi.

Son medya motorunun tamamı üzerine Supabase bulut ligi eklendi. Publishable anahtarı config.js içinde hazır. Tur puanları veritabanında atomik olarak eklenir; ligde ilk 50 ve bütün liglerin genel sıralaması gerçek oyuncularla gösterilir. Realtime değişiklikleri açık tabloya yansır. Giriş/kayıt artık Supabase Auth üzerinden e-posta/şifreyle yapılır.

## Supabase'i etkinleştirme

1. **supabase-setup.sql** dosyasının tamamını Supabase SQL Editor'da çalıştırın. Mevcut leaderboard satırları korunur; sahiplik alanı, RLS, tur makbuzları ve Realtime eklenir.
2. Authentication'da Email kaydını etkinleştirin; URL Configuration'a site/redirect adreslerini ekleyin. Eski yerel hesaplar için bir kez bulut hesabı oluşturun.
3. Klasörün tamamını, assets/media dahil, mevcut HTTPS sitenize yükleyin. Eski paylaşılan secret anahtarını iptal edin; istemcide publishable kullanılır.

**Adım adım kurulum ve değişen dosyalar: [SUPABASE-KURULUM.md](SUPABASE-KURULUM.md).** Medya açıklaması: [MEDYA-MOTORU.md](MEDYA-MOTORU.md).

Bu teslimde SQL uzaktaki projede uygulanmadı. Veritabanı adımı tamamlanmadan bulut puan yazımı çalışmaz.

## Telefon ekranları ve Test/Lig düğmeleri

Son teslimdeki 745 kartlık sürüm temel alınarak ekran yerleşimi güncellendi.

- Test/Lig sekmeleri içerikten ayrı bir üst katmanda bulunur. Dokunma alanları normal ekranda en az 48, kısa ekranda en az 44 piksel yüksekliğindedir.
- Doğru/yanlış cevap açıklaması artık test başlığının üzerine taşan mutlak konumlu bir panel değildir. Kalan alanın en fazla %55'ini kullanır; uzun açıklama kendi içinde kaydırılır. Soru alanı da ayrı kaydırılabilir.
- Lig tablosu sekmelerin altındaki alanda kaydırılır. Dar ekranlarda isim ve puan sütunları ekran genişliğine sığacak şekilde düzenlendi.
- Uygulama yüksekliği adres çubuğu ve klavye değişikliklerinde görünen ekran alanına göre ayarlanır. `visualViewport` bulunmayan tarayıcılar için `innerHeight`, CSS için `vh`/`dvh` desteği kullanılır.
- Çentik ve alt hareket çubuğu payları hesaba katılır. Alt gezinme, içerikten ayrı bir satırda kalır; kısa ekranlarda aralıklar azaltılır.
- Giriş, yorum ve ayar alanlarının taşan içeriği kaydırılabilir. Yükleme önerisi Test/Lig ekranında görünmez. Sayfa yakınlaştırmasına izin verilir.
- Test/Lig sekmeleri ekran okuyucu etiketleri ve klavye yön tuşlarıyla da kullanılabilir; test kısayolları odaktaki düğmenin çalışmasını engellemez.

Telefon uyumu için **responsive.css** ve **viewport.js**, medya için **media-catalog.js**, **media-engine.js**, **media.css** ve **photos.js**, yerel yedekler için **visuals.js**, **visual-scenes.js** ve **assets/media/** gerekir. Güncel **index.html**, **app.js**, **cloze.js**, **league.js**, **supabase.js**, **config.js** ve **sw.js** ile birlikte tam klasörü GitHub'a aktarın.

Bu düzenlemeler kod incelemesine dayanır. Gerçek telefonda veya tarayıcı etkileşiminde test yapılmadı; bütün telefon modellerinde doğrulandığı iddia edilmez. Lig sunucusunun kurulumu aşağıdaki bölümde açıklanmıştır.

## İçerik

- **17 derste 745 bilgi kartı:** mevcut 165 karta 580 yeni içerik eklendi.
- **745 test konusu:** aynı kaynak havuzu boşluk doldurma, dört şıklı test ve ana sayfadaki hızlı doğru/yanlış kartlarında kullanılır.
- Yeni konular eski havuzla ve diğer derslerle karşılaştırılarak belirgin tekrarlar değiştirildi. Aynı metnin ikinci kopyası bulunmuyor.
- Eski 46 kartta hatalı veya fazla kesin ifadeler düzeltildi; eski kart sırası ve kimlikleri korundu.
- Ders başına sayılar ve bütün konu başlıkları **HAVUZ-OZETI.md** dosyasında.

## Tekrarların yönetimi

Ana sayfa, hızlı test ve test sekmesi konuların kimliklerini hesap bazında cihazda saklar. Aynı modda seçili ders havuzu tüketilene kadar aynı konu tekrar seçilmez. Yenileme, yeniden giriş ve filtre değişimi geçmişi silmez. Modlar arasında henüz karşılaşılmamış konulara da öncelik verilir.

Bir dersin havuzu bitince yeni bir karışık tur başlar. Testte yanlış yapılan soru, öğrenme amacıyla **aynı turda bir kez** yeniden sorulabilir. Tur yarıda bırakıldığında seçilmiş sorular da geçmişte tutulur. Tarayıcı verilerini silmek geçmişi sıfırlar; konu geçmişi cihazlar arasında eşitlenmez.

Seçilen derste test çözülürken başka derslerden soru eklenmez. Çok kelimeli, noktalama içeren veya uzun cevaplar dört şıklı modda gösterilir.

## Görseller

**745 kart, 745 sabit bg eşlemesi:** 101 ayrı harici kaynak adresi ve 644 karta özel yerel birincil çizim. Harici kaynak adresleri mevcut Wikimedia görselleri ile yarım ses konusuna atanmış bir Unsplash piyano klavyesi fotoğrafından oluşur. Bütün kartların kendi SVG yedeği bulunur. Tam boy, cevap etiketleri gizli soru ve yatay soru varyantlarıyla 2.235 SVG dosyası pakete eklenmiştir. Aynı kart tekrar gösterildiğinde kendi medyasını korur.

Wikipedia maddelerinden kullanım sırasında ana görsel seçilmez. Rastgele medya havuzu yoktur; katalogdaki adres doğrudan kullanılır. Aynı dosyanın farklı CDN boyutları ayrı görsel kabul edilmez. Ortak eski medya bir karta bırakılmış, diğer karta kendi çizimi atanmıştır.

CSS degrade teması ve inline konu çizimi, dış fotoğraf yüklenmeden hazırdır. Fotoğraf ayrı katmana yüklenir; başarıyla yüklenince yumuşak geçişle gösterilir. Hata veya 8 saniye gecikmede ilgili yedek görünür kalır. SVG de engellenirse tema kalır. Kullanıcıya yükleme hatası metni gösterilmez. Ağ sunucularının hiç hata vermesi garanti edilmez; bu hatalara karşı ekranda hazır bir yedek tutulur.

Aktif kartta hafif Ken Burns hareketi bulunur. Kartın videoUrl alanı tanımlıysa sessiz döngü desteklenir; görünür tek video oynar, görünmeyen veya duraklatılan kart ve gizli sekme video oynatmaz. Veri tasarrufu ve hareketi azaltma tercihlerinde statik medya kullanılır. Bu pakette MP4/WebM klip eklenmemiştir; isteğe bağlı video bağlama adımları MEDYA-MOTORU.md içindedir.

Kaynak bilgisi sol alttaki küçük ⓘ rozetiyle açılır. Ham Wikimedia HTML/otomatik yazar metinleri temizlenir. Metaveri gelmezse sanatçı veya CC lisansı uydurulmaz; dosyanın kaynak/lisans sayfası erişilebilir kalır. Yedek çizim gösterildiğinde rozet Lessogro çizimini belirtir.

Testte cevap etiketlerini gizleyen konu varyantı kullanılır. Yanıt sonrası ilgili normal medya gösterilir. Boşluk doldurma, dört şıklı soru, puan formülü ve 6 soruluk tur korunur; lig puanı artık Supabase'e gönderilir.

**101 adresin tamamı canlı olarak doğrulanmış değildir; 745 farklı gerçek fotoğraf indirildiği iddia edilmez.** Ayrı fotoğrafı olmayan kartların konusu, çizim türü ve kavramlarıyla ayrı yerel dosyaları yazılmıştır. Bu ortamdan Wikipedia API alan adına DNS erişimi sağlanamadığı için yeni fotoğraf adresleri çıkarılamadı.

Yayınlanan kabuk/motor önbelleğe alındığında inline SVG yedekleri çevrimdışı da üretilebilir. Harici fotoğraf/video dosyaları internet gerektirir. Service Worker'ın medya isteklerini atlayan politikası korunmuştur.

Medya kataloğunu değiştirmek için **media-overrides.json**, ardından **node tools/build-media.cjs** kullanın. Dosya tablosu, alan açıklamaları ve bütün yayınlama adımları **MEDYA-MOTORU.md** içindedir.

Teknik kaynaklar: [MediaWiki Imageinfo](https://www.mediawiki.org/wiki/API:Imageinfo), [MDN video](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video), [Mariana kaynak/lisans sayfası](https://commons.wikimedia.org/wiki/File:Mariana_trench.png), [piyano fotoğrafının kaynak/lisans sayfası](https://unsplash.com/photos/a-close-up-of-a-piano-with-a-person-in-the-background-8QrPJ3Kfie4).

## Lig ve bağlantı

Supabase asıl puan kaynağıdır. Bir tur clientId ile kaydedilir; yeniden gönderilirse bir kez sayılır. Aynı hesaptan iki cihazın puanı satır kilidiyle eklenir; toplam cihazdan okunup overwrite edilmez. Bağlantı yoksa tur kuyrukta kalır. Gerçek önceki tablo varsa son alınan sıralama olarak gösterilir; sahte oyuncu veya tahmini sıra oluşturulmaz.

**Ligim** aynı ligde puanı azalan ilk 50 oyuncuyu, **Genel** bütün liglerin sıralamasını gösterir. İlk 50 dışında kalan oyuncunun gerçek sırası ayrı bir satırdadır. Ekleme/güncelleme/silme ve yeniden bağlantı sonrası açık tablo otomatik sorgulanır. Ekrandan çıkınca Realtime aboneliği kaldırılır.

Mevcut beş sütunlu tablo sezon bilgisi taşımadığı için puanlar biriken toplamdır. Haftalık reset veya otomatik yükseltme yapılmaz. Yeni oyuncu Tahta liginde başlar; eski bulut satırlarının ligi korunur. Quiz altı soru ve 100 puanlık mevcut formülle devam eder.

Önceki Base44 API yolu kullanılmaz. backend-league.js eski referans olarak pakette durur; yeni sunucu tarafı kurallar supabase-setup.sql içindedir.

## Dosyaları kullanma

ZIP'i açıp klasördeki **bütün uygulama dosyalarını birlikte** mevcut statik uygulamanıza aktarın. Yalnız `app.js` veya `facts.js` kopyalamak yeterli değildir; yeni içerik ve görsel dosyaları da `index.html` tarafından yüklenir. `backend-league.js` tarayıcı tarafından yüklenmez; sunucu uyarlaması içindir.

Yerel kullanımda klasörü bir statik dosya sunucusuyla açın. PWA ve Service Worker için `localhost` veya HTTPS gerekir. Önbellek sürümü `lessogro-v18` olarak yükseltildi; Supabase servis dosyası uygulama kabuğuna eklendi. Medya/API istekleri için mevcut fetch politikası korundu. Yayın sonrasında uygulamayı internet bağlantısıyla yeniden açın. Beğeniler, kaydedilen eski kartlar, yorumlar ve kullanıcı gönderileri sürüm geçişinde korunur.

Medya güncellemesinde kaynak kodu ve medya yazım kayıtları incelendi. Tarayıcı etkileşim, gerçek telefon veya canlı Base44 sunucu testi çalıştırılmadı. Harici medya erişimi kullanıcı bağlantısına bağlıdır.

Supabase tablosuna publishable anahtarla salt okunur erişim HTTP 200 döndürdü. SQL kurulumu, Auth/puan yazımı ve Realtime canlı uygulama testi yapılmadı; gerekli kurulum adımları SUPABASE-KURULUM.md içindedir.
