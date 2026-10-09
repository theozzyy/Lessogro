# Lessogro v32 — Güncelleme kılavuzu

## Kurulum

ZIP içindeki **dersreels** klasörünün tüm içeriğini proje köküne yükleyin. Eski kodun sonuna ikinci kopya eklemeyin; dosyaları bütünüyle değiştirin. Yeni `extra-facts-english.js` ve `mascot-owl.png` de aynı kökte bulunmalı. `index.html` dosyası betik sırasını zaten içerir.

HTTP/HTTPS üzerinden açın. `image-loader.js` mevcut medya motorunun dinamik yüklediği ES module'dür; ayrı bir klasik script etiketi eklemeyin. PWA kabuğunun önbellek sürümü `lessogro-v32` oldu. Yayından sonra açık sekmeleri yenileyip PWA'yı yeniden açın.

Yeni SQL adımı yoktur. Supabase Auth, lig kayıt köprüsü ve mevcut SMTP ayarları bu güncellemenin dışındadır.

## Değişen dosyalar

| Dosya | Değişiklik |
| --- | --- |
| **Yeni `extra-facts-english.js`** | Mevcut `baseFacts` modeline 120 İngilizce içerik, ünite/seviye bilgisi, örnek, çeviri, açıklama ve kaynak ekler. |
| **Yeni `mascot-owl.png`** | Kullanıcının sağladığı baykuş görselinin değiştirilmemiş, şeffaf PNG kopyası. |
| `facts.js` | İçerik önbellek sürümü `FACTS_VERSION = 13`; mevcut ders kartlarının verisi korunur. |
| `index.html` | İngilizce gezinme filtresi ve içerik betiği; yalnız ses efektlerini anlatan ayar metinleri. |
| `app.js` | İngilizce ders listesi, görsel teması ve kart metaverilerinin korunması; animasyonların ses ayarından ayrılması. |
| `content-engine.js` | İngilizce/Türkçe harf normalizasyonu ve mevcut soru doğrulama/kelime bulma modelinin dil desteği. |
| `cloze.js` | Baykuş, Test konu/ünite/seviye seçimi, ders bazında ilerleme ve cevap açıklamaları; İngilizce harf bankası. |
| `cloze.css` | Baykuşun tam oranla görünümü, nefes/başarı/yanlış cevap animasyonları ve Test seçim stilleri. |
| `fallback-visuals.js` | İngilizce kartın kendi örneğini, kuralını ve çevirisini gösteren ders şeması. |
| `media-catalog.js` | İngilizce ders şemalarının `localOnly` eşlemesi. |
| `media-sources.js`, `media-engine.js` | `localOnly` kartlarda ilgisiz dış fotoğraf araması yapılmaz; diğer kartların fotoğraf kuyruğu korunur. Video hareketi ses/performans tercihinden ayrılır. |
| `preferences.js`, `preferences.css` | Performans modu yalnız SFX; kalıcı tema/ses tercihi, yeni Test kontrollerinin tema renkleri. |
| `style.css`, `media.css`, `responsive.css`, `password-reset.css` | Animasyonları optimizasyon tercihlerine göre azaltan kurallar kaldırılır; mevcut animasyon süreleri korunur. |
| `sw.js` | v32 önbelleği; İngilizce veri dosyası ve baykuş PWA kabuğunda çevrimdışı erişime dahildir. |

Tam metin dosyaları **KOPYALA-YAPISTIR.md** içindedir. PNG ikili dosya olduğundan kod bloğu olarak yapıştırılmaz; ZIP içindeki `mascot-owl.png` kopyalanır.

## Animasyon ve ses kuralları

**Profil > Ayarlar > Performans modu** yalnızca ses efektlerini yönetir. Açık olduğunda ses efektleri kapalıdır. Kapalı olduğunda ses efektleri kullanılabilir. Müzik tercihi bağımsızdır.

`Lessogro_Preferences_v1` kaydı `{ "theme": "dark", "effects": false }` biçimini korur. Buradaki `effects` yalnız ses efektlerini belirtir. Varsayılan `false`, animasyonların kapalı olduğu anlamına gelmez. Müzik tercihi kendi mevcut `Lessogro_AudioPrefs_v1` kaydında kalır. Tema ve ses tercihi yeniden açılışta ve sekmeler arasında eşitlenir.

Azaltılmış hareket, veri tasarrufu veya düşük cihaz gücü gerekçesiyle animasyonlara ayrı kapatma/kısaltma kuralı uygulanmaz. Baykuş, kalp, konfeti, kart geçişleri ve mevcut arayüz animasyonları kendi tasarlanmış zamanlamasını korur. Ağ kuyruğundaki veri tasarrufu tercihi yalnız arka plan indirmelerini etkiler.

Kullanıcının videoyu gerçekten duraklatması, kartın ekrandan çıkması veya uygulamanın arka plana alınması için mevcut duraklatma ve ses susturma yaşam döngüsü sürer. Başlangıçtan beri sabit gösterilen ders şemaları aynı şekilde sabit kalır.

## Test baykuşu

`mascot-owl.png`, sağlanan çizimin tam kopyasıdır. Arka plan şeffaftır; görüntü kırpılmaz veya esnetilmez. `object-fit: contain` tüm ayrıntıları korur. Test ekranındaki mevcut maskot alanında kullanılır; sonuç panelinin mevcut düzeni korunur. Başka bölümlerin görselleri değiştirilmez.

Maskotun nefes hareketi 3 saniye, başarı hareketi 0,8 saniye, yanlış cevap hareketi 0,6 saniyedir. Ölçek değişimleri her iki eksende eşit uygulanır.

## İngilizce içerik modeli

120 özgün kart, mevcut içeriklerin yanında **İngilizce** dersi olarak eklenir. Seviye dağılımı **A1: 40, A2: 68, B1: 12**. Her kart mevcut `key`, `course`, `text`, `blank`, `wrong`, `source` alanlarını kullanır; ayrıca `language`, `level`, `unit`, `unitTitle`, `topic`, `example`, `translation`, `explanation` ve `visual` taşır.

| Ünite | Konu | Kart sayısı |
| --- | --- | ---: |
| 1 | Selamlaşma ve zamirler | 10 |
| 2 | To be ve iyelik | 10 |
| 3 | Artikeller ve çoğullar | 10 |
| 4 | Present simple | 10 |
| 5 | Present continuous | 10 |
| 6 | Past simple | 10 |
| 7 | Gelecek planları | 10 |
| 8 | Modal fiiller | 10 |
| 9 | Yer ve zaman edatları | 10 |
| 10 | Karşılaştırmalar | 10 |
| 11 | Günlük kelimeler | 10 |
| 12 | B1 cümle bağlantıları | 10 |

Örnekler ve açıklamalar uygulama için yazılmıştır. Kartların `source` alanları ilgili British Council dilbilgisi veya Cambridge sözlük/dilbilgisi sayfasına yönlendirir.

İngilizce kartının görseli kendi örnek cümlesi, kuralı ve Türkçe çevirisini gösteren bir SVG ders şemasıdır. Bu kartlar `localOnly` olarak işaretlidir; rastgele veya ilgisiz fotoğraf aranmaz. Diğer derslerin orijinal fotoğraf ve yedek şema yükleme yapısı devam eder. Test görselinde cevabı erkenden gösteren şema mevcut gizleme kuralına uyar.

## Test, ilerleme ve ödüller

Test girişindeki **Test konusu** bölümünden ders seçilir. İngilizcede ünite, konu ve seviye filtreleri kullanılabilir. Test seçimi ana akış filtresinden bağımsız tutulur. Diğer dersler de aynı seçim yapısıyla çalışır.

Mevcut altı soruluk, boşluk doldurma / dört şıklı soru yapısı korunur. İngilizce için İngilizce harf bankası ve `I/i` dönüşümü; Türkçe sorular için Türkçe harf davranışı kullanılır. Yanıt sonrasında kartın açıklaması mevcut cevap çekmecesinde görünür.

Ders bazında tamamlanan turlar ve başarı, mevcut `Lessogro_ClozeProg_v1::[kullanıcı]` kaydının `courses` alanında tutulur. Önceki genel ilerleme kaydı korunur. İngilizce testleri mevcut skor kayıt köprüsü ve lig güncelleme akışından geçer.

Sikke tutarları değişmez: başlangıç 50, ipucu 10; günlük giriş +3; test başarısına göre +0/+1/+2 ve günlük test ödülü tavanı 10. Mevcut Web Locks güvenceli cüzdan akışı kullanılır.

## Yapılan kontroller

- JavaScript dosyalarının sözdizimi kontrolü geçti.
- 120 İngilizce kartın mevcut soru modeliyle geçerli olduğu; 12 ünitede onar kart bulunduğu, anahtar/metin tekrarının olmadığı, hedef boşluğun bir kez geçtiği ve üç farklı yanlış cevap taşıdığı doğrulandı. Önceki derslerin içerik verisi değişmedi.
- Yerel Chrome tarayıcısında altı ekran boyutu (**320×568, 360×640, 390×844, 430×932, 768×1024, 1280×900**), iki tema, iki ses efekti tercihi, azaltılmış hareket açık/kapalı ve veri tasarrufu açık/kapalı olmak üzere **96 birleşim** kontrol edildi. Baykuş nefes/başarı/yanlış cevap, cevap çekmecesi, fotoğraf Ken Burns ve kalp animasyonlarının adları ve tasarlanmış süreleri aynı kaldı.
- İngilizce Test turunda boşluk doldurma ve dört şıklı sorular çözüldü: altı doğru cevap, 100 puan, ders ilerlemesinde bir tamamlanan tur/altı cevap ve **53 → 55 Sikke** sonucu doğrulandı.
- Test bitişinde `saveScore` çağrısı test servis taklidiyle doğrulandı; gerçek Supabase tablosuna test kaydı yazılmadı.
- Ses efektleri kapalı/açıkken müzik tercihinin bağımsızlığı, Test/Lig/Profil'e geçildiğinde ana akış sesinin durması ve yeniden açılışta tema tercihinin korunması kontrol edildi. Tarayıcıda işlenmeyen sayfa hatası görülmedi.
- Baykuş kaynak dosyası ile kopyanın SHA-256 eşleşmesi ve şeffaf alfa kanalı doğrulandı.
- PWA kabuğu `lessogro-v32` önbelleğine alındıktan sonra ağ kapatılıp sayfa yeniden yüklendi. 120 İngilizce içerik ve 1254×1254 baykuş çevrimdışı önbellekten geldi; sayfa JavaScript hatası görülmedi.

Bu kontroller tarayıcı benzetimleridir. Gerçek telefonlarda kare hızı, pil ve performans ölçümü yapılmadı.

## Yayın kapsamı

Bu paket dosya güncellemesidir; canlı Vercel yayınını, Supabase veritabanını veya SMTP hesabını değiştirmez. Gerçek telefonlarda kare hızı ve performans ölçümü ayrıca cihaz üzerinde değerlendirilmelidir. Güncelleme kapsamı, mevcut düzen ve mimariyi koruyarak yukarıdaki alanlarla sınırlıdır.
