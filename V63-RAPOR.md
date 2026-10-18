# Lessogro V63 — Ders ve test genişletmesi

19 Ekim 2026. Kaynak uygulama: V62; GitHub main dosya karşılaştırmasında uygulama/veri dosyaları eşleşti. Main üzerindeki Vercel dal dağıtım kuralı farklı olduğundan bu güncelleme paketine vercel.json alınmadı.

## Eklenen içerik

18 aktif kursun her birine 8 Keşfet ders kartı ve 4 adlandırılmış beş soruluk test: **144 kart, 72 test, 360 soru**. 72 konu biriminin her biri 2 ayrı anlatım kartı ve 5 soru içerir. Soruların üçü yalnız test havuzundadır; kartların sürekli aynı konu varyantlarıyla dolmaması için feedHidden mevcut mekanizması kullanılır. Toplam aktif akış kartı 1561, soru 2525, adlandırılmış test 475 oldu.

| Kurs | Yeni kart | Yeni test | Yeni soru | Gerçek görsel | Özgün şema |
|---|---:|---:|---:|---:|---:|
| Tarih | 8 | 4 | 20 | 8 | 0 |
| Coğrafya | 8 | 4 | 20 | 4 | 4 |
| Vatandaşlık | 8 | 4 | 20 | 0 | 8 |
| Müzecilik | 8 | 4 | 20 | 8 | 0 |
| Edebiyat | 8 | 4 | 20 | 0 | 8 |
| Psikoloji | 8 | 4 | 20 | 0 | 8 |
| Astronomi | 8 | 4 | 20 | 0 | 8 |
| Biyoloji | 8 | 4 | 20 | 1 | 7 |
| Sanat | 8 | 4 | 20 | 6 | 2 |
| Felsefe | 8 | 4 | 20 | 0 | 8 |
| Fizik | 8 | 4 | 20 | 0 | 8 |
| Kimya | 8 | 4 | 20 | 0 | 8 |
| Matematik | 8 | 4 | 20 | 0 | 8 |
| Tıp | 8 | 4 | 20 | 0 | 8 |
| Müzik | 8 | 4 | 20 | 0 | 8 |
| Mimari | 8 | 4 | 20 | 2 | 6 |
| Teknoloji | 8 | 4 | 20 | 0 | 8 |
| İngilizce | 8 | 4 | 20 | 0 | 8 |
| **Toplam** | **144** | **72** | **360** | **29** | **115** |

### Yeni test konuları

- **Tarih:** Antik ağırlıkta yazı ile ölçümün karşılaştırılması; Hatshepsut heykellerinde hükümdarlık temsili; Mühür ve silahın buluntu bağlamı; Sanayileşmenin toplumsal izlerini resimden okumak.
- **Coğrafya:** Buzul arazisinde aşındırma ile biriktirme; Yükselen havada soğuma ve yoğunlaşma; Deniz suyunda yoğunluk ve derin dolaşım; Nüfus bilançosunda sayı, oran ve göç.
- **Vatandaşlık:** Seçimde gizli oy ve açık sayımın farklı işlevleri; İdarenin bütünlüğünde hiyerarşi ve vesayet; Sosyal devlet ve biçimsel eşitlik ayrımı; Yargı bağımsızlığında hukukla bağlılık.
- **Müzecilik:** Koleksiyonda bağıl nem ve karma malzeme; Bütünleşik zararlı yönetiminde iz ve kanıt; Edinimde köken zinciri ve özen yükümlülüğü; Nesne tanımı ile sergileme yorumunu ayırmak.
- **Edebiyat:** Anlatıda ses ile bakış açısını ayırmak; Anlatıda süre, sıra ve sıklık; Şiir yorumunda imge ile metin kanıtı; Paragrafta iddia, dayanak ve açıklama bağı.
- **Psikoloji:** Algısal örgütlemede gruplaşma ipuçları; Uyku evrelerinde kayıt ve yanlış genellemeler; Atfetmede kişi ve durum bilgisini tartmak; Sinyal algılamada duyarlık ve karar ölçütü.
- **Astronomi:** Geçiş sinyalinde zamanlama ve karışan ışık; Radyo girişimölçerinde baz uzunluğu ve duyarlık; Yıldız sayımında yakın örneklem ve parlak örneklem; Yıldız ışığında ters kare yasası ve toplam akı.
- **Biyoloji:** Bağlı genlerde rekombinasyon ve harita uzaklığı; Alel sayımı ve gözlenen–beklenen genotip ayrımı; Hücre döngüsünde kontrol ve kanserleşme; Çiçekte çift döllenme ve yapıların kökeni.
- **Sanat:** İzlenimcilikte gündelik sahne ve değişen bakış; Portrede temsil, özne ve gözlem sınırları; Resim tekniğinde pigment ve bağlayıcı; Baskıda yüksek ve çukur yüzey mantığı.
- **Felsefe:** Erdem etiğinde alışkanlık ve pratik bilgelik; Ödev etiğinde araç, amaç ve eylem sınırları; Tümevarımda geçmiş başarı ve döngüsellik; Doğru inanç, gerekçe ve epistemik şans.
- **Fizik:** Hidrostatikte kap biçimi ve basınç farkı; Direnç devrelerinde güç ve enerji ayrımı; Hava sütunlarında sınır koşulları ve harmonikler; Yatay ve düşey hareketin bağımsızlığı.
- **Kimya:** Sınırlayıcı reaktiften kuramsal verime; Dengede miktar değişimi ile sabit değişimini ayırmak; Elektron diziliminden iyon ve eşleşme yorumu; Çözünürlükte sıcaklık, basınç ve doymuşluk.
- **Matematik:** Trigonometrik grafikte periyot ve orta çizgi; Matrislerde boyut ve işlem sırası; Aritmetik dizide aralık sayısını doğru saymak; Binomda terim, katsayı ve sabit terim.
- **Tıp:** Solunumda hacim ile etkin havalanmayı ayırmak; Asit–baz dengesinde tampon ve organ yanıtı; Aksiyon potansiyelinde eşik ve refrakter dönem; Yutma ve sindirimde mekanik–kimyasal ayrımı.
- **Müzik:** Bileşik ölçüde alt bölünme ve ana vuruş; AABA biçiminde tekrar ve karşıt bölüm; Kısa tonikleştirme ile modülasyon ayrımı; Ses perdesinde frekans ve dalga boyu oranı.
- **Mimari:** Çerçevede geometrik kararlılık ve çapraz; Basit kirişte yük yeri ve mesnet tepkisi; Doğal havalandırmada rüzgâr ve baca etkisi; Mekânda simge ve yanılsamanın mimari işlevi.
- **Teknoloji:** Veri tabanında anahtar ve referans bütünlüğü; HTTP önbelleğinde tazelik ve yeniden doğrulama; Algoritmada büyüme hızı ve ön koşullar; Unicode’da karakter, kod noktası ve bayt.
- **İngilizce:** B2/C1 · Karışık koşullarda zaman ilişkisi; B2 · Geçmiş olaylar hakkında çıkarım; C1 · Aktarılan bilgide edilgen raporlama; B2 · Nicelik sözcüklerinde sayı ve anlam.

Metinler ve soru senaryoları özgün yazıldı; kaynakların metinleri/soruları kopyalanmadı. Lise/TYT/AYT/KPSS etiketleri mevcut kursun konu kapsamına göre verildi; mimari, müzecilik, tıp, astronomi vb. konular sırf sınav etiketi eklemek için TYT/AYT/KPSS olarak işaretlenmedi. Matrisler Lise olarak tutuldu. Kaynak bağlantıları her yeni soruda ve ders kartında bulunur. Kaynak listesi: V63-BILGI-KAYNAKLARI.json.

## Uygulamadaki bağlantı

- extra-facts-v63.js mevcut StudyBank veri hattına index.html üzerinden eklenir. 144 feedCard Keşfet'in mevcut createReelElement/medya hattında gösterilir. Kullanılmayan ayrı bir katalog değildir.
- 72 expansionUnit mevcut learning-path.js ile beş soruluk setlere dönüşür. Yeni testler eski testlerin sonuna eklenir; eski sıra/kimlik korunur. Normal kilit kuralları gereği kullanıcı önceki dersleri tamamladıkça ulaşır.
- unique-media-v63.js eski medya kaydını genişletir. Her görsel tek kart anahtarına, ders kimliğine, kursuna ve anlatımına bağlanır. Dosya, kaynak kimliği ve SHA-256 tekrarları reddedilir.
- sw.js önbellek adı v63 ve yeni veri/medya kayıtları için güncellendi. Görsel dosyaları mevcut yükleme/önbellek hattını kullanır.
- Mevcut sayfa tasarımı, dikey akış, kaydırma, metin açma, beğeni/yorum/kaydet/paylaş, reklam, sikke, mürekkep ve lig kodları değiştirilmedi.

## Görseller ve hak kayıtları

**144/144 kartın görseli yerel gerçek uygulama render bileşeninde çözümlenip görünür bulundu; eksik kart ve yer tutucu 0.** 29 gerçek görsel + 115 bağımsız, konuya özel SVG çizimi vardır. Matematiksel/fizyolojik/soyut ilişkiler için fotoğraf gibi sunulmayan öğretici şemalar kullanıldı. Aynı görselin kırpılmış/renklendirilmiş sürümü yeni görsel sayılmadı; yeni dosya/kaynak/hash ve çizim geometrisi tekrar kontrolleri geçti.

- 24 Met Open Access eser fotoğrafı: ilgili eser API kaydı isPublicDomain=true; CC0. Ticari barındırma/dağıtım kapsamında dosyalar yerel JPEG olarak eklenir. Kurum/eser/yazar kaydı korunur. Politika: https://www.metmuseum.org/hubs/open-access
- 3 Wikimedia/NPS görseli: dosya sayfasındaki ABD federal kamu malı dayanağı ve metadata kontrol edildi.
- 1 Wikimedia gök gürültülü bulut fotoğrafı: dosya bazında CC0.
- 1 Wikimedia Hibiscus üreme yapıları fotoğrafı: CC BY 3.0; eser sahibi, kaynak, lisans bağlantısı ve değişiklik bildirimi korunur.
- 115 SVG: bu görevde yapay zekâ desteğiyle sıfırdan kodlanan özgün çizimler. Dış fotoğraf/font/eser kopyası içermez; gerçek fotoğraf veya deney kaydı diye sunulmaz. LicenseRef-Lessogro-Original beyanı ORIGINAL-DIAGRAMS-V63.html içindedir; sahte CC0 veya evrensel telif tescili iddiası değildir.
- Dış görseller oranı korunarak küçültüldü; kırpma ve kompozisyon/renk değişikliği yok. Uygulama contain gösterimini kullanır.
- Hak dayanağı doğrulanamayan Stamens-and-pistil.jpg adayı kullanılmadı; yerine derse özel çift döllenme şeması çizildi. Görseli çözülemeyen ders kalmadı.

**Her dersin dosya ve hak kaydı:** V63-DERS-GORSEL-LISTESI.csv (144 satır), gorsel-lisanslari-v63.html (görselli erişilebilir liste), media-license-inventory-v63.json (kaynak, yazar, lisans URL, atıf, değişiklik, erişim/eklenme tarihi, hash). 29 dış dosyanın kanıtı media-evidence-v63/ içindedir. Ders üzerindeki ⓘ, kaynak ve lisans bağlantılarını açar; Ayarlar'daki lisans bağlantısı yeni listeye gider. Önceki envanterlere bağlantı korunur.

Bu görev eski medyanın tamamını yeniden lisans denetiminden geçirmez; eski kayıtlar değiştirilmedi. Hiçbir dosya için sınırsız bütün ülkelerde risksizlik garantisi verilmez; rapor doğrulanan dosya hak dayanağını ve uygulanan koşulları kaydeder.

## Başarı ve ilerleme

Mevcut kural zaten istemci ve sunucuda en az 3/5 idi; gereksiz puan/ilerleme değişikliği yapılmadı. learning-path.js StudyLessons.passes toplam 5, yanıtlanmış 5 ve first+retryOk>=3 denetler. Mevcut soru içi düzeltme hakkının sayımı korunur. cloze.js finishLesson başarısız sonucu “Başarısız — tekrar dene” ve kırmızı durumla gösterir; ileri düğmesi üretmez, yeniden deneme start(aynı lesson) ile aynı beş soruya döner. pendingFailure kaydı ile sonraki test ve yenileme sonrası geçiş kilidi korunur. Sunucuda league_finish_validated_v53 ve V53_SUCCESS_OPERATION akışı mevcut başarı kontrolünü uygular.

0–5 doğru sınırları, first/retryOk'nin 21 geçerli birleşimi, eksik oturumun reddi ve 18 kursta başarısızlık kaydını JSON üzerinden yeniden yükledikten sonra kilit/nextLesson davranışı kontrol edildi. Eski tamamlanmış kayıtlar geriye dönük silinmedi veya değiştirilmedi. Eski 2165 soru ve eski test tanımları alan/sıra bazında eşleşti; eski dosyalardan yalnız index.html ve sw.js değişti, eski dosya silinmedi.

## Supabase — gerçekten uygulanan işlem

Doğru proje config ile eşleştirildi: **Lessogro / dodrflkwjekldjipgbqd**. V63-ICERIK-KATALOG.sql bir transaction içinde başarıyla çalıştı. Yalnız account_questions, account_lessons, lessogro_test_catalog ve migration sürüm işaretlerine INSERT yapar; kullanıcı hesapları/puanları/ilerlemesi, şema, RLS ve işlev gövdeleri değiştirilmez.

Mevcut uygulamadaki V61 soruları sunucu kataloğunda yoktu. Aynı transaction önce bu eksik **360 eski V61 soru + 72 eski V61 testin** katalog kaydını, ardından **360 yeni V63 soru + 72 yeni V63 testi** ekledi. V61 uygulama içeriği yeniden yazılmadı. Her paket ayrıca mevcut hızlı test sistemi için 360 quick kimliği ekler; bunlar 72 yeni beş soruluk teste ilave 360 ders diye sayılmaz.

Son salt okuma doğrulaması: 2525 account_questions, 475 account_lessons, 3000 teknik test kimliği; V63 360 soru/72 ders. İstemci manifestine karşı soru/test/ders farkı 0; yinelenen soru kimliği ve ders sıra numarası 0. İşlem öncesinde mevcut olan katalog satırlarının hashleri işlem sonrasında aynı: test 61a251b0c502332e3dbca5ecd0fccb81, ders 63aaff76de4d902160cc70b53f67e9d9, soru 473e1359ec005baa0979933b6fd590a9.

SQL mevcut kimlikte farklı veri görürse hata verir; aynı içerikte ON CONFLICT DO NOTHING kullanır. İkinci yazma çalıştırması otomatik onay denetimince reddedildi, dolayısıyla iki kez fiilen çalıştırıldı iddiası yoktur. Son kullanıcı izniyle yalnız okuma doğrulaması yapıldı. Son taslak soru metni iyileştirmeleri sunucu katalog alanlarını değiştirmedi; teslim SQL'i uygulanmış SQL ile birebir eşit. Tekrar SQL çalıştırmanız gerekmiyor. Kanıtlar kontroller-v63/v63-db-*.json dosyalarındadır.

## Kontroller ve sınırlar

- Veri/kimlik/soru şeması: PASS; 360 doğru cevap kabul, 1080 tanımlı yanlış seçenek ret.
- 144 görsel: dosya decode + gerçek akış render'ında görünürlük PASS; yer tutucu 0.
- 115 SVG: metin sınırı/çakışma uyarısı 0; küçük önizleme sayfaları ayrıca görsel olarak incelendi.
- 320×740, 390×844, 508×1016 Chrome mobil boyutlarında 18 kursun örnek kartları: sağda dört etkileşim düğmesi, yatay taşma yok, metin aç/kapat PASS. Birden fazla kart kaydırma PASS.
- 29 gerçek görselin kaynak penceresinde yazar/lisans/kaynak bağlantıları PASS. 18 kursun dörder yeni testinin öğrenme yolunda görünmesi ve ilk yeni testin doğru seti açması PASS; önceki testler yalnız doğrulama belleğinde tamamlandı olarak işaretlendi, gerçek hesap değiştirilmedi.
- Bu yerel kontrollerde JavaScript hatası 0, harici ağ isteği 0; gerçek reklam veya sahte ödül oluşturulmadı.
- Canlı site dağıtılmadı; gerçek kullanıcıyla üretim test oturumu ve fiziksel telefonda kontrol yapılmadı. Doğrulama yerel gerçek renderer/öğrenme yolu ve Supabase katalog okumaları kapsamındadır.
- Kaynakların bir bölümünde doğrudan HTTP erişimi engellendi; kurum API/web okuması/resmî arama sonucu doğrulamaları kullanıldı. Her URL için HTTP 200 veya erişim garantisi iddia edilmez.

## Teslim ve yayınlama

Lessogro-v63-guncelleme.zip yalnız eklenen/değişen dosyaları içerir; kök dizin yapısı korunur. Önce mevcut repoyu yedekleyip ZIP içeriğini repo köküne birleştirin. Eski dosyaları topluca silmeyin. Güncellenmiş dosyaları GitHub'a siz aktarıp Vercel dağıtımı tamamlandıktan sonra üretim kullanıcıları yeni kartları görebilir. Güncel Vercel yapılandırmanız korunur; pakette vercel.json yoktur. Android AAB oluşturulmadı, GitHub'a push ve dağıtım yapılmadı.

Değişen dosyaların tam listesi ve SHA-256: V63-DEGISEN-DOSYALAR.json. Ana mevcut dosyalar index.html ve sw.js; yeni çalışma dosyaları extra-facts-v63.js, unique-media-v63.js, content-v63-*.json, medya/lisans dosyaları ve uygulanmış SQL kaydıdır.
