# KonuPik V71 · Keşfet içerik grubu

21 Ekim 2026. Kaynak temel: GitHub main `b26ec4a45aac0c52f61f4213003eff8b92f9df29` (V70 birleştirmesi). GitHub'a aktarım, dağıtım, AAB veya canlı SQL uygulanmadı.

## Tamamlananlar

- 18 mevcut ders alanına birer yeni, özgün ve kaynakları incelenmiş kart: **18 yeni kart**. Aktif Keşfet havuzu **1.585 → 1.603**. 10.000 ürün hedefine **8.397** kart kalır; bu hedef Play yayın şartı değildir.
- Görseller: **7 gerçek fotoğraf/tarihî eser görüntüsü, 1 yalancı renkli uydu görüntüsü, 10 özgün SVG kod çizimi**. AI fotoğrafı üretilmedi veya eklenmedi. Her görsel ayrı dosya ve kaynak kimliğiyle yalnız kendi kartına bağlıdır.
- Eski 1.585 kartın kayıt eşleşmesi, dosya varlığı, SVG ayrıştırması/fotoğraf okunabilirliği incelendi; **eksik/bozuk dosya ve yer tutucu bulunmadı**. Bu nedenle eski kartlarda tamamlanan eksik görsel sayısı **0**; eski dosyalar değiştirilmedi. Bu sonuç bütün tarihsel görsellerin haklarının ve bilimsel bağlamının bağımsız onayı değildir.
- 2.585 eski soru kaydı, bunlardan türeyen 487 testin bütün soru listeleri ve sıraları aynı kaldı. Yeni 18 kaydın tümü feedOnly; soru/quiz/test sayısı artmadı.
- Uygulamanın mevcut JS veri zinciri ve tek sahipli medya kaydı kullanıldı. `index.html` yeni modülleri birer kez yükler; `loadDatabase()` eski kullanıcı yorumlarını yeni hazır içerikle birleştirdiği için kullanıcı kayıtlarını sıfırlamak gerekmez. Yeni bir backend veya ikinci veri sistemi yoktur.
- `app.js`, `feed-reading.js/css`, stil, test, lig, hesap eşitleme ve puanlama dosyaları değişmedi. “Daha fazla göster” aynı ortak bileşendedir; yeni sayfa, ek kart, metin içi kaydırıcı veya yeni açma yolu eklenmedi. Yeni metinler kısa iki paragraftır.
- Yeni yerel görseller ve modüller PWA önbelleğine eklendi. Yalnız `assets/lessons-v71/` için yerel önbellek yolu eklendi; eski uzak medya davranışı değişmedi. Android'in mevcut hazırlayıcısı kök modülleri ve assets altını zaten alır; bu görevde Android paketi üretilmedi.

## Kartlar ve görseller

| Ders alanı | Yeni konu | Dosya | Hak kaydı |
|---|---|---|---|
| Tarih | Çömlek parçası da mektup taşıyabilir | `assets/lessons-v71/tarih-ostrakon-mektup.webp` | CC0 1.0 / Public Domain · Coptic; dijital görüntü: The Metropolitan Museum of Art |
| Coğrafya | Deltada akarsu ağı kollara ayrılabilir | `assets/lessons-v71/cografya-dagitici-kollar.webp` | Public domain (USGS / U.S. government) · USGS EROS Data Center Satellite Systems Branch |
| Vatandaşlık | Sorumsuzluk ile dokunulmazlık aynı güvence değildir | `assets/lessons-v71/vatandaslik-yasama-guvenceleri.svg` | LicenseRef-KonuPik-Original · KonuPik için bu görevde özgün SVG koduyla çizildi |
| Müzecilik | Ekrandaki güzel renk, doğru kayıt demek değildir | `assets/lessons-v71/muzecilik-renk-hedefi.svg` | LicenseRef-KonuPik-Original · KonuPik için bu görevde özgün SVG koduyla çizildi |
| Edebiyat | Nüshayı yazan kişi, eserin yazarı olmayabilir | `assets/lessons-v71/edebiyat-kolofon-mustensih.webp` | CC0 1.0 / Public Domain · Abu Turab Mun'im al-Din; dijital görüntü: The Metropolitan Museum of Art |
| Psikoloji | Geçmiş emek, gelecekteki seçimi tek başına haklı çıkarmaz | `assets/lessons-v71/psikoloji-batik-maliyet.svg` | LicenseRef-KonuPik-Original · KonuPik için bu görevde özgün SVG koduyla çizildi |
| Astronomi | Ay’daki her kıvrımlı kanal bir nehir yatağı değildir | `assets/lessons-v71/astronomi-hadley-lav-kanali.svg` | LicenseRef-KonuPik-Original · KonuPik için bu görevde özgün SVG koduyla çizildi |
| Biyoloji | Yukarı uzanan kökler oksijen alımına yardım eder | `assets/lessons-v71/biyoloji-pnomatofor.webp` | CC BY 2.0 · Katja Schulz from Washington, D. C., USA |
| Sanat | Üç ton, birden fazla baskı kalıbından gelebilir | `assets/lessons-v71/sanat-cok-kalipli-agac-baski.webp` | CC0 1.0 / Public Domain · Hendrick Goltzius; dijital görüntü: The Metropolitan Museum of Art |
| Felsefe | Olanı anlatmak, olması gerekeni tek başına kanıtlamaz | `assets/lessons-v71/felsefe-olan-olmasi-gereken.svg` | LicenseRef-KonuPik-Original · KonuPik için bu görevde özgün SVG koduyla çizildi |
| Fizik | Sabun filmindeki renklerin nedeni yalnız boya değildir | `assets/lessons-v71/fizik-ince-film-renkleri.webp` | CC BY 4.0 · KarlGaff |
| Kimya | Yüzeyde tutulma ile hacme alınma farklıdır | `assets/lessons-v71/kimya-adsorpsiyon-yuzey.svg` | LicenseRef-KonuPik-Original · KonuPik için bu görevde özgün SVG koduyla çizildi |
| Matematik | Eşit yolların hızları neden doğrudan ortalanmaz? | `assets/lessons-v71/matematik-esit-yol-ortalama.svg` | LicenseRef-KonuPik-Original · KonuPik için bu görevde özgün SVG koduyla çizildi |
| Tıp | Dolu bağlanma oranı, toplam taşıma miktarı değildir | `assets/lessons-v71/tip-saturasyon-kapasite.svg` | LicenseRef-KonuPik-Original · KonuPik için bu görevde özgün SVG koduyla çizildi |
| Müzik | Bir çalgı ailesinin her örneği aynı tel düzeninde değildir | `assets/lessons-v71/muzik-sarangi-ornek-istisna.webp` | CC0 1.0 / Public Domain · Indian (Gujarat); dijital görüntü: The Metropolitan Museum of Art |
| Mimari | Duvarın açıklıkları da mekânı biçimlendirir | `assets/lessons-v71/mimari-jali-gecirgen-yuzey.webp` | CC0 1.0 / Public Domain · Üretici kayıtta belirtilmemiş; dijital görüntü: The Metropolitan Museum of Art |
| Teknoloji | Bir bit hatasını düzeltmek için kodlar arasında boşluk gerekir | `assets/lessons-v71/teknoloji-hamming-uzakligi.svg` | LicenseRef-KonuPik-Original · KonuPik için bu görevde özgün SVG koduyla çizildi |
| İngilizce | Even if: olasılık; even though: kabul edilen durum | `assets/lessons-v71/ingilizce-even-if-though.svg` | LicenseRef-KonuPik-Original · KonuPik için bu görevde özgün SVG koduyla çizildi |

## Lisans ve bilgi kayıtları

- `media-license-inventory-v71.json`: her dosyanın eser/yazar/kaynak/lisans/koşul/değişiklik/tarih/SHA-256 eşleşmesi. Aynı kaydın yan dosyası görselin yanında `.webp.json` veya `.svg.json` olarak bulunur.
- `gorsel-lisanslari-v71.html`: kullanıcıların okuyabileceği envanter. Her yeni karttaki ⓘ düğmesi kaynak/lisans ve bu envantere bağlantı verir. Giriş veya reklam içermez.
- `information-source-review-v71.json`: bilgi iddiaları, resmî/akademik URL'ler, eski içerikten farkı ve erişim sınırlamaları. `media-evidence-v71/` altında beş Met nesne API kaydı, iki Commons dosya kaydı ve indirme/çizim kayıtları bulunur.
- Beş Met görüntüsünde dosyanın kendi Public Domain etiketi ile resmî API'nin isPublicDomain=true alanı ve Met CC0 şartları birlikte incelendi.
- Katja Schulz mangrov fotoğrafı CC BY 2.0, KarlGaff sabun filmi fotoğrafı CC BY 4.0'dır. İkisinde de tam yazar, kaynak, lisans ve WebP/ölçekleme değişikliği açıklanır; ek hak/DRM kısıtlaması uygulanmaz.
- Lena dosyasında kaynak açıkça USGS EROS'tur; kamu malı bilgi/görsel ve NASA editoryal kullanım koşulları incelendi. Yalancı renkli veri, doğal renkli fotoğraf olarak sunulmadı.
- İki Apollo görseli Commons'ta PD-NASA etiketine rağmen işlenmiş ASU taramalarına bağlı ve ticari kullanım koşulları kısıtlı olduğu için **eklenmedi**. Astronomi için konuya özel özgün şema üretildi.
- Özgün kod çizimleri fotoğraf veya ölçülmüş veri diye sunulmaz. Özgün çizim kullanım kaydı `ORIGINAL-DIAGRAMS-V71.html` içindedir.

## Denetimler ve sınırlar

- Mevcut içerik denetimi: 1.603 aktif kart, 1.603 tekil dosya/hash, eksik medya 0, eksik atıf alanı 0, hash uyuşmazlığı 0, birebir tekrar 0.
- 216 eski fotoğraf ile 8 yeni raster görsel, tam görüntü ve %90/%80/%70 merkez kırpımlarında dHash ile karşılaştırıldı: yakın tekrar adayı 0. Sekiz yeni görselin kontakt tabakası görsel olarak da incelendi. Bu yöntem tüm olası kırpmaları veya anlamsal tekrarları kanıtlamaz. 10 SVG farklı konu geometrisiyle sıfırdan kodlandı; ortak renk dili tekrar sayılmadı.
- Eski 2.585 kayıt ve her kurstaki ünite/test listesi veri düzeyinde birebir karşılaştırıldı. Kimlik/sıra/cevap değişimi yok. Yeni kayıtların `StudyBank.valid` sonucu false; mevcut 2.585 soruluk quiz havuzu aynıdır.
- Yeni modüller ve Service Worker için `node --check` çalıştırıldı. Yeni UI test takımı veya mobil etkileşim testi çalıştırılmadı. Kaydırmanın ortak kodu hash karşılaştırmasıyla aynı; canlı site veya fiziksel Android cihaz testi yapılmış sayılmaz.
- Resmî kaynakların bazıları araçtan doğrudan 403/zaman aşımı döndürdü; bu kaynakların okunabilen resmî indekslenmiş metni kullanıldı ve erişim notları kaydedildi. Yanlış HTTP 200/erişim iddiası yoktur. Cambridge Even için araç indeksinin yanlış /comparatives yoluna bağladığı kayıt kullanılmadı; gerçek /even adresi saklandı.
- Önceki 613 kartta bilgi kaynağı URL'si eksikliği sürüyor. Bu grubun 18 kartında kaynak vardır. Eski içerikleri değiştirmeme sınırı nedeniyle o metinlerin ve tarihsel lisansların tümünü tamamladığımız iddia edilmez.

## Supabase: uygulanmadan bırakılan veri dosyası

`V71-KESFET-KATALOG.sql` yalnız hazırlandı. Salt okunur incelemede doğru Lessogro projesi `dodrflkwjekldjipgbqd` doğrulandı; mevcut katalogda 2.585 kayıt, V71 önekiyle 0 kayıt vardı. Kataloğun boş cevap dizisine izin verdiği kısıt ve güncel activity doğrulaması okundu. Hesap/oturum/bakiye verileri değiştirilmedi; RPC ile aktivite veya ödül üretilmedi.

Yeni kartlar JavaScript'ten doğrudan Keşfet'e girer. Ancak sunucudaki içerik bildirimi **ve günlük seri için görüntülenme etkinliği**, bu mevcut özel katalogda kayıt arar. Hazırlanan dosya 18 yalnız-Keşfet kimliğini boş accepted_answers ile ekler; **soru, beş soruluk test, ödül veya ilerleme kataloğu açmaz**. Çakışan eski içeriği değiştirmez, bütün işlemi durdurur; tekrar çalıştırma kopya üretmez. Şema, RLS ve işlev değiştirmez.

Üretime içerik aktarılmadan önce bu dosya doğru Supabase projesinde ayrıca incelenip kullanıcı tarafından uygulanmalıdır. Bu görevde çalıştırılmadı. Uygulanmadan yeni kartlarda sunucuya bağlı bildirim/seri işlemlerinin tamamlandığı söylenemez. Eski SQL'leri veya göçleri topluca tekrar çalıştırmayın.

## Güncelleme paketi

`KonuPik-v71-guncelleme.zip`, yalnız değişen dört eski dosyayı ve yeni V71 dosyalarını içerir. İçindeki `dersreels/` içeriği mevcut proje köküne karşılık gelir. Eski assets veya içerik klasörünü silmeyin. Vercel/GitHub ayarları, sırlar, imza dosyaları, AAB, node_modules ve derleme önbelleği pakette yoktur.

Başlıca dosyalar: `index.html`, `sw.js`, `AGENTS.md`, `tools/audit-content.cjs`; yeni `extra-facts-v71.js`, `unique-media-v71.js`, `tools/build-feed-batch.cjs`, içerik/hak kayıtları ve `assets/lessons-v71/`. Gelecek grupların kuralları: `KESFET-ICERIK-SOZLESMESI.md`.
