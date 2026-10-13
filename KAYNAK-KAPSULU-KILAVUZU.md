# Lessogro v38 — Kaynak kapsülü ve yeni ders yolu

v37 üzerine, son gönderilen taslağın düzeni gerçek uygulama bileşenlerine uygulanmıştır. Taslak görsel uygulamaya arka plan veya tek parça ekran olarak eklenmez.

## Kurulum

Tam ZIP içindeki **dersreels** klasörünün içeriğini projenizin köküne aktarın. v37'den güncellerken aşağıdaki beş dosya yeterlidir:

| Dosya | İşlem | Değişiklik |
| --- | --- | --- |
| `cloze.js` | Değiştir | Kaynak kapsülü/paneli, mevcut kontrollerin taşınması, gerçek bakiye bağlantısı ve ders kartına devam kaydının aktarılması |
| `learning-path.js` | Değiştir | Etkileşimsiz durum simgesi, tek ders eylemi, kart içinde devam bilgisi ve sade satır bileşenleri |
| `path-screen.css` | Ekle | Yeni ders yolu ve kaynak panelinin mobil görünümü |
| `index.html` | Değiştir | Yeni stil bağlantısı |
| `sw.js` | Değiştir | lessogro-v38 önbellek sürümü ve yeni stilin çevrimdışı erişimi |

`KOPYALA-YAPISTIR.md` bu beş dosyanın eksiksiz kodlarını içerir. Yeni dosyayı ekleyin; diğer dosyaları bütünüyle değiştirin. Yeni SQL, Supabase ayarı veya bağımlılık kurulumu gerekmez. Canlı site ayrıca yayımlanmalıdır; bu paket kendiliğinden yayın yapmaz.

## Ekran düzeni

- Test/Lig sekmeleri ve gerçek Sikke/Mürekkep değerleri aynı üst alandadır. Dar ekranda veya uzun bakiye nedeniyle gerekirse satır sarılır; kontroller kırpılmaz.
- Kaynak kapsülü dokunulabilir. Mevcut Sikke bakiyesi, beş damla, yenilenme sayacı, +1 Mürekkep satın alma ve ücretsiz alıştırma küçük bir alt panelden erişilir. +5 ödüllü reklam hazırlığı v52'de kapalıdır; düğme yalnız Ad Manager yapılandırması açıklamasını gösterir.
- Ders seçicisinin kapalı görünümü yalnız gerçek ders adını gösterir. Açıldığında mevcut ders, ünite, konu ve İngilizce düzey filtrelerinin tamamı kullanılabilir.
- Baykuş ile ders başlığı aynı alandadır. Maskot mevcut şeffaf görseli kullanır; object-fit: contain ile ayrıntıları korunur.
- Tamamlanan/gerçek toplam ders sayısı ve ince ilerleme çubuğu ayrı büyük kart olmadan gösterilir.
- Üniteler gerçek ilerlemeleriyle sade açılır satırlardır. Manuel aç/kapat tercihi mevcut görünüm haritasında korunur.
- Aktif ders yeşil vurgulu bir karttır. Ders adı, numarası, bütün konu özeti, soru sayısı, seviye ve varsa yarım kalan soru bilgisi kartın içindedir.
- Dairesel simge yalnız görsel durum göstergesidir. Etkileşimli eylem ayrı ve tek düğmedir: **Devam et**. Tamamlanmış derslerde **Yeniden çöz**, uygun diğer derslerde **Başla**, bekleyen tamamlanmış sonuçta **Sonucu getir** kullanılır.
- Yarım kalan teste ait ayrı banner kaldırılmıştır. Farklı ders/konu/düzey filtresi bu testi dışarıda bırakırsa, aynı gerçek test bir kez kendi ders kartında gösterilir; kayıt kaybolmaz.
- Sonraki derslerde kilit, tamamlanma, konu özeti ve gerçek ön koşul bilgileri okunabilir sade satırlardadır. Bütün içerik kaydırılabilir; metinler kırpılmaz.
- Alt gezinme mevcut bileşendir ve Test bölümü nav-cloze ile aktif olur. Taslaktaki başka bir gezinme simgesinin örnek aktif görünümü kopyalanmaz.

## Mevcut sistemlerle bağlantı

**Kaynak değerleri:** refreshWallet() mevcut cüzdanı okur ve kapsül sayacını da günceller. refreshInk() mevcut StudyInk.state(...) sonucunu kapsüle ve mürekkep panellerine yansıtır. Yeni bir bakiye veya mürekkep kaydı oluşturulmaz.

**Kaynak paneli:** Mevcut cz-economy düğümü panel açılırken taşınır, kapanırken eski yerine döner. cz-balance, cz-watch-ad ve olay bağları çoğaltılmaz. Ders yolunda büyük kaynak kartları görünmez; test soru ekranına girildiğinde mevcut cüzdan/reklam alanı aynı konumuna döner. cz-ink-path mevcut satın alma/alıştırma kontrolleriyle alt panelde kullanılır.

**Satın alma:** Aynı buyInk() → changeWallet() → StudyInk.purchase() zinciri çağrılır. Onay, işlem kimliği ve Web Locks korunur. **30 Sikke yalnız +1 kademe** ekler. Seviye **5/5** üstüne çıkmaz. Mevcut yenilenme süresi satın almayla sıfırlanmaz; doluyken sayaç durur. Test girişleri ücretsizdir.

**Mürekkep zamanı:** ink-engine.js değiştirilmemiştir. Mevcut **30 dakikada +1** yenilenme, kalıcı zaman damgası ve uygulama kapalıyken geçen süre aynı yöntemle hesaplanır.

**Reklam ve alıştırma:** Panelden openAd() yalnız kapalı +5 Ad Manager hazırlığının açıklamasını açar; reklam veya ödül üretmez. startPractice(), ipucu maliyeti ve ücretsiz karma beş soruluk alıştırmanın puan/ödül üretmeme kuralları korunur. AdSense In-feed ayrı ve ödülsüzdür. Kaynak paneli diğer modalı açmadan kapanır; odak kapsüle döner, üst üste odak tuzakları oluşmaz.

**İlerleme ve test devamı:** prog() ve doğrulanmış readDraft() sonucu StudyLessons.render() içine aktarılır. Karttaki devam düğmesi resumeDraft() çağırır; yeni tur açıp mevcut cevapları silmez. Yeni ders düğmeleri mevcut start(lesson) fonksiyonunu kullanır. Geçerli bir kayıt varsa ilk ders seçimi bu kaydın dersini gösterebilir.

**Korunan kurallar:** Soru havuzları, ders/ünite oluşturma, kilit hesaplama, StudyLessons.complete, her derste beş soru ve iki soru türü, cevap değerlendirme, finish, puan/lig gönderimi, test/giriş Sikke ödülleri, ipucu ve pratik/puanlı ayrımı değiştirilmemiştir. Ödüllü reklamın v52 +5 hazırlığı kapalıdır ve simülasyon kaldırılmıştır. Ana akış, arama, müzik, medya ve içerik etkileşimleri v37 ile aynıdır.

## Mobil ve erişilebilirlik

- Ders yolu tek kaydırma alanını kullanır. Alt gezinmenin uygulama gridindeki ayrı satırı korunur.
- Kaynak paneli görünür viewport ve güvenli alan değişkenlerini kullanır; kısa ekranda kendi içinde kaydırılabilir.
- Dokunma hedefleri en az 44 pikseldir; uzun başlıklar ve konular satıra sarılır.
- Kapsülün erişilebilir etiketi sayısal bakiye ve mürekkep seviyesini belirtir. Yenilenme zamanı panelde gösterilir.
- Panel Escape, kapatma veya dış alana dokunma ile kapanır. Açıkken arka plan kontrolleri inert olur; Tab odağı panel içinde tutulur.
- Lig'e/başka sayfaya geçerken, kullanıcı değişiminde ve uygulama arka plana giderken panel kapanır.
- Baykuş, yol simgesi, ilerleme ve mürekkep kaybı animasyonlarının mevcut süreleri korunur. Yeni panel mevcut açılış animasyonunu kullanır. Ses/performans tercihi animasyonları değiştirmez.

## Kontrol kapsamı

31 JavaScript dosyasının sözdizimi ve yerel HTML/servis çalışanı dosya bağlantıları kontrol edilmiştir. Kaynak ve ders yolu kodları v37 ile karşılaştırılmıştır; ders modeli, kilit/tamamlama kuralları ve ekonomi hesaplama kodları korunmuştur. Tarayıcı/telefon üzerinde görsel veya etkileşim testi çalıştırılmamıştır.

Yayın sonrası PWA/sekmesini kapatıp yeniden açın. Kullanıcı ilerlemesi ve kaynak kayıtlarını korumak için tarayıcı verilerini silmeyin.
