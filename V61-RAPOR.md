# Lessogro V61 devam çalışması — KISMİ GÖRSEL TAMAMLAMA

Bu teslim, birleştirilmiş PR #6/V60 üzerine yalnız yeni içerik ve görsel ekler. Görsel talebinin tamamı henüz karşılanmamıştır. GitHub hedefi aynı `codex/v60-benzersiz-gorseller` dalından yeni devam PR’ıdır; PR taslak olarak tutulur. Birleştirme veya canlı dağıtım yapılmadı.

| Ölçüm | Sonuç |
|---|---:|
| V60’ta eksik görsel | 1161 |
| Bu pakette tamamlanan eski eksik kart | 75 |
| Kalan eski eksik kart | **1086** |
| Korunan eski görsel | 112 |
| Yeni ders kartı | 144 |
| Yeni beş sorulu ders testi | 72 |
| Yeni soru, doğru yanıt ve açıklama | 360 |
| Görselli yeni ders kartı | 144 |
| Yeni dış kaynak görsel | 87 |
| Konuya özel özgün SVG | 132 |
| Toplam etkin tekil görsel / görünür kart | 331 / 1417 |

## İçerik sayımı

| Aktif kurs | Yeni ders kartı | Yeni test | Yeni soru |
|---|---:|---:|---:|
| Tarih | 8 | 4 | 20 |
| Coğrafya | 8 | 4 | 20 |
| Vatandaşlık | 8 | 4 | 20 |
| Müzecilik | 8 | 4 | 20 |
| Edebiyat | 8 | 4 | 20 |
| Psikoloji | 8 | 4 | 20 |
| Astronomi | 8 | 4 | 20 |
| Biyoloji | 8 | 4 | 20 |
| Sanat | 8 | 4 | 20 |
| Felsefe | 8 | 4 | 20 |
| Fizik | 8 | 4 | 20 |
| Kimya | 8 | 4 | 20 |
| Matematik | 8 | 4 | 20 |
| Tıp | 8 | 4 | 20 |
| Müzik | 8 | 4 | 20 |
| Mimari | 8 | 4 | 20 |
| Teknoloji | 8 | 4 | 20 |
| İngilizce | 8 | 4 | 20 |

Uygulamanın mevcut V57 içerik modeli izlenir: her yeni konu/test grubunun iki görünür öğretici ders kartı ve toplam beş soru kaydı bulunur. Kurs başına sekiz akış kartı, dört adet beş sorulu öğrenme yolu testi vardır. 144 ayrı öğrenme yolu test seti eklendiği iddia edilmez. Otomatik katalog ayrıca mevcut modeldeki 360 tek soruluk hızlı test girdisini içerir; bunlar 72 beş sorulu teste ek 360 tam test olarak sayılmaz.

Soruların doğru yanıtı, üç çeldiricisi, açıklaması ve konu kaynağı kayıtlıdır. Yeni içerik, konusuna göre lise/TYT/AYT/KPSS ve İngilizce B2/C1/YDT çalışmasına yöneliktir; tüm kurslar için resmî sınav kapsamı onayı iddia edilmez. Sayısal uygulamalar, karşılaştırma, kaynak değerlendirme ve kavram yanılgıları kullanılır. Mevcut 1.805 banka kaydı korunmuştur.

## Görseller, lisans ve eksiklerin durumu

İlk olarak mevcut 1.765 statik görsel dosyası ve V60 eşleşmeleri denetlendi. Yeni görseller eski dosyaları kopyalayarak doldurulmadı. Eski 112 etkin görsel ve V60 kaydı değişmedi. Yeni görsellerin her biri tek kart sahibine atanır.

Yeni 87 dış kaynak dosyanın hepsi fotoğraf değildir: gerçek fotoğraf, mikrograf, tarihî belge/eser reprodüksiyonu ve gözlemsel veri türleri ayrı kaydedilir. Özgün 132 SVG, her konu için ayrı geometriyle kodlanmıştır ve yapay zekâ desteğiyle hazırlanmış çizim olarak belirtilir. Aynı şablonun yalnız renk/yazı değişikliği kullanılmadı. Fotoğraf diye sunulmaz. Lisans kaydı `LicenseRef-Lessogro-Original` ve kullanım açıklaması `ORIGINAL-DIAGRAMS-V61.html` içindedir.

Commons dosyalarının kendi eser/üreten/lisans kayıtları ve kalıcı dosya sayfası sürümleri saklandı. CC BY/CC BY-SA atıfları, lisans bağlantıları ve yapılan ölçekleme/JPEG dönüşümleri kayıtlıdır; BY-SA uyarlamaları dosyanın lisansıyla dağıtılır. Kamu malı/CC0 kaynakları da gösterilir. Bilimsel kitaplardan bilgi kaynağı göstermek, kitaptaki görselleri kopyalama izni olarak kullanılmadı.

Kalan 1086 kart içinde 216 kartta başarılı bir aday araması kaydı vardır ancak hiçbir uygun dosya onaylanmamıştır; 870 kartın araştırması tamamlanmamıştır. Başarısız/429 istekler başarılı arama sayılmadı. Bu iki grup “ticari lisansı hiçbir yerde bulunamıyor” anlamına gelmez. İncelenen ama dışlanan 12 kaynak dosya `media-exclusions-v61.json` içinde gerekçeleriyle kaydedilir; bazı kartlara farklı onaylı alternatif bulunduğundan dışlanan dosya sayısı eksik kart sayısı değildir. 1086 kartın boş kalmasının tek nedeni lisans sorunuymuş gibi raporlanmaz.

SHA-256, kaynak URL kimliği, metin/renkten arındırılmış SVG gövdesi ve tam/merkez pHash karşılaştırıldı. Etkin dosyalarda aynı dosya/kaynak/SVG gövdesi tekrarı sıfır. pHash eşiği 12/63 bit altında kalan adaylar somut görsel incelemeyle ayrıldı; benzerlik taraması matematiksel benzersizlik kanıtı sayılmaz. Yeni 219 dosya eski 1.765 dosyayla da karşılaştırıldı. Önceden arşivlenmiş etkin olmayan eski dosyalar silinmedi.

Her kart kimliği ve benzersiz dosya eşleşmesi, eser, kaynak URL, hak sahibi, lisans/URL, erişim tarihi, değişiklik, atıf gereği ve metni: **V61-DERS-GORSEL-LISTESI.html** ve **V61-DERS-GORSEL-ESLESTIRMESI.json**. Uygulamanın mevcut bilgi düğmesi kaynak/lisans/atıf envanterini gösterir.

## Doğrulama ve kapsam

- 360 yeni sorunun yanıtı/alternatif kabulü ve çeldiricileri denetlendi; eski soru kayıtları ve ders sıraları korundu.
- 72 testte 0–5 doğru için 432 eşik denemesi: en az üç doğru başarılıdır. 72 başarısız test kilidi denetlendi; tekrar denemeden başka tamamlanmamış teste geçiş açılmadı. Önceden bitirilmiş testlerin mevcut durumu korunur.
- Yeni görseller gerçek uygulama kart bileşeni, CSS ve medya motoruyla yerel Chrome’da yüklendi; atıf paneli ve 320×568, 390×844, 844×390 örnekleri kontrol edildi. Bu bir canlı hesap/veritabanı uçtan uca kurulumu değildir.
- Özgün SVG metinlerinin görünür alan sınırları denetlendi. JSON kanıtlar: `verification-v61-content.json`, `verification-v61-diagram-bounds.json`, `verification-v61/test-results.json` ve `media-audit-v61.json`.
- Yeni sorular eski banka ile metin/üçlü karakter benzerliği açısından tarandı; yakın adayların konu ve çözüm farkları incelendi. Otomatik benzerlik puanı tek başına anlamsal tekillik kanıtı sayılmaz.
- 65 farklı öğretim kaynağı URL’sinin erişimi kaydedildi. AYM bağlantısında ağ hatası, Met bağlantısında 429 alınmıştır; ayrıca resmî sayfa içeriği web okuyucuyla kontrol edilmiştir. Bu erişim sorunları saklanır, hepsi HTTP 200 diye gösterilmez.

Eski dosyalardan yalnız `index.html` değişir: yeni içerik betiği, yeni lisanslı görsel veri betiği ve mevcut atıf envanteri bağlantısı. Tema, kaydırma, video, reklam, hesap, ilerleme motoru veya test başarı kuralının kodu değişmedi. Ayrıntılı eklenen/değişen dosyalar `V61-DEGISEN-DOSYALAR.json` dosyasındadır.

## Supabase ve kurulum

Kullanıcının açık onayıyla yalnız SELECT çalıştırıldı. 360 soru, 72 ders/test seti ve 360 hızlı katalog girdisinin kimlik/sıra/test çakışması sıfır; bu içerik önceden kurulu değil. Sonuç `verification-v61-server-readonly.json` içinde saklanır. Veritabanına yazma yapılmadı.

`V61-ICERIK-KATALOG.sql` yalnız mevcut kataloglara INSERT ekler; gerekli eski içerik sürümlerini kontrol eder. DDL, RLS, fonksiyon veya kullanıcı kaydı değişikliği yoktur. Bu SQL canlı projeye **uygulanmadı**; sunucu kataloğuna bağlı akışlar SQL uygulanıncaya kadar yeni katalog kayıtlarını görmeyebilir. Kaynak ZIP’in GitHub’a eklenmesi veritabanı kurulumu anlamına gelmez.

Tam kaynak arşivi uygulama klasörünü içerir. Güncelleme arşivi V60 üzerine yalnız eklenen dosyaları ve üç ek satırı olan index dosyasını içerir; silme gerektirmez. ZIP özetleri ve yeniden birleştirme doğrulaması ayrıca teslim edilir. Çalışma tüm 1.161 görsel hedefi bitmeden tam sürüm olarak onaylanmış sayılmaz.
