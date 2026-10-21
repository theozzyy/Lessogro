# KonuPik V75 — altı ekranın arayüz güncellemesi

22 Ekim 2026 (Türkiye). UI sürümü V75; ders/soru kataloğu V74 olarak korunmuştur.

## Yapılanlar

| Ekran / ortak bölüm | Düzenleme |
| --- | --- |
| Ana sayfa / Keşfet | Lacivert zemin, mevcut fotoğraf/şemayı koruyan karartma, kategori ve kaynak hiyerarşisi, mevcut altın vurgu. Ortak tek panel okuma ve sağ aksiyon sütununun konumu değiştirilmedi. |
| Öğren | KonuPik başlığı, gerçek ilerleme, belirgin “Sıradaki test”, mevcut üniteler için başlıklar ve kilit/tamamlanma durumlarına bağlı yol çizgisi. Yeni günlük hedef veya ödül eklenmedi. |
| Test | KonuPik başlığı, “Soru 1/5” ve mevcut 3 doğru eşiği, ortak seçenek/cevap alanları ve altın kontrol düğmesi. Görseli olmayan sorudaki boş dekoratif görsel kutusu kaldırıldı; gerçek soru görseli ve kaynak bağlantıları korundu. |
| Lig | Sunucudan gelen 1–3. sıralar için podyum; diğer gerçek kayıtlar için liste. Mevcut kullanıcının kendi sıra/puan satırı, yalnız lig listesi içinde altta görünür kalır. Haftalık/Genel dönemleri, yenileme, arşiv ve ödül verileri korunur. |
| Profil | KonuPik başlığı, erişilebilir fotoğraf değiştirme düğmesi, mevcut üç içerik sekmesi, gerçek hesap sayaçları ve Ekle’ye götüren boş durum düğmesi. Yalnız mevcut sunucu envanterindeki kazanılmış çerçeveler gösterilir; yeni rozet/kazanma kuralı üretilmedi. |
| Ayarlar | Görünüm, Ses ve performans, Hesap ve gizlilik, Yardım ve içerik, Yasal ve bilgi, Oturum grupları. Aynı 12 hedef/işleyici ve mevcut tema/efekt saklama sistemi. |
| Ortak tasarım | `design-system.css`: koyu/açık yüzey, metin, kenar, altın vurgu, boşluk, köşe, gölge ve tipografi değişkenleri. Sistem yazı tipi korunur. Yeni font, matematik kütüphanesi veya uygulama bağımlılığı yoktur. |

Marka “Konu” beyaz, “Pik” `#fbbf24`; açık temadaki başlıklarda beyaz yazının okunması için koyu küçük zemin kullanılır. Alt menü **Ana sayfa / Ekle / Öğren / Profil** olarak kalır. Lig, mevcut Test/Lig alanındadır.

## Korunan davranış ve veriler

- 1.793 aktif akış kartı, 3.398 içerik kaydı (3.190 soru dahil), 669 ders/test. Yeni eğitim veya kullanıcı verisi eklenmedi/silinmedi.
- Bütün içerik ve ders kayıtları V74 ile derin karşılaştırmada eşittir. Kimlikler, soru kökü/seçenek/cevap, ünite/ön koşul ve ilerleme işlevleri korunmuştur.
- Her puanlı oturum 5 soru seçer; 0–2 doğru başarısız, 3–5 doğru başarılıdır. Başarısız ders tamamlanmaz, sonraki ders açılmaz; aynı beş sorunun tekrar kaydı korunur.
- 61 eski ders havuzunda beşten fazla aday bulunur; bunlar beş soruluk oturuma seçim havuzlarıdır. Bu aday havuzları kesilmedi veya yeniden yazılmadı.
- Akışın ortak `feed-reading.js/css` ve video modülleri byte düzeyinde değişmedi. Metin aynı tek kartta ölçülerek küçülür; yeni sayfa, metin bölümü veya iç kaydırıcı oluşturulmaz. Aksiyonlar metinden bağımsız, kendi kartının alt kenarına bağlı kalır.
- Beğeni, yorum, kaydet, paylaş, bildirim hedefi, kaynak/lisans bağlantıları, ses/video kontrolleri, hesap ve reklam kodu korunmuştur.
- Profildeki eski “Test” sayacı aslında hızlı soruların doğru/toplam yanıt oranıdır. Yanıltıcı test sayısı üretmek yerine “Doğru / soru” olarak etiketlendi; sayı hesabı değişmedi.
- Yeni üçüncü taraf görsel veya eğitim diyagramı eklenmedi. Dört arayüz simgesi mevcut SVG ikon sisteminde özgün kod olarak çizildi. Mevcut ders medyası ve lisans envanteri değiştirilmedi; bu iş eski lisansların yeniden hukuki onayı değildir.

## Çalıştırılan kontroller ve kanıtlar

- `tools/check-ui-layout.cjs`: gerçek HTML, JS modülleri, stiller ve içerik yükleyicileri; 320×568, 360×800, 390×844, 430×932 boyutlarında koyu/açık tema, toplam 8 durum. Yatay sayfa/panel taşması veya kesilen alt menü etiketi saptanmadı. Ekle, üç profil sekmesi, ayar grupları, tema/efekt tercihi, Escape/odağın geri dönmesi, MC seçimi ve yazılı cevap girişi kontrol edildi. Küçük test ekranında ana soru alanı kaydırılarak kontrol düğmesine erişildi.
- Ayarlarda ve profil sınırlarında 320 px genişlikte %150 ve %200 kök yazı boyutu kontrolü; ayarlar yatay taşmadı, alt menü metinleri kesilmedi. Bu kontrol bütün işletim sistemi erişilebilirlik seçeneklerinin veya fiziksel cihazların onayı değildir.
- `tools/check-feed-reading.cjs`: her boyutta tüm 1.793 ders ve altı video eşlemesi; tam metin sığması, aynı panel yüksekliği, aç/kapat konumunun korunması, dört aksiyonun sabitliği, tekerlek/klavye ve mobil dokunmatik kaydırma, resize, doğru içerik bildirim hedefi. Sonuç: 8 boyutta geçiş. Mobil dokunma denetimi ilk 6 boyutta yapılır; yatay/masaüstü satırlarında fiziksel dokunma iddiası yoktur.
- `node tools/audit-content.cjs .`: mevcut dosya/hash/katalog eşleşmeleri; eksik medya, eksik envanter alanı veya byte hash uyumsuzluğu saptanmadı. Bu araç tarihî kaynakların telif/özgünlük güvencesi değildir.
- Değişen JS dosyaları için `node --check`; statik HTML kimlikleri, 12 ayar hedefi ve hizmet çalışanının yeni CSS önbelleği kontrol edildi.
- `preservation-check.json`: içerik/derslerin derin eşitliği, beş temel ilerleme işlevinin aynı kaldığı ve korunan modüllerin hash eşitliği.

### Tek panelde en küçük ölçülen açık metin boyutu

| Görünüm | Kontrol edilen ders | En küçük punto | Teknik sığma / konum |
| --- | ---: | ---: | --- |
| 320 × 568 | 1793 | 8.75 px | Geçti |
| 320 × 740 | 1793 | 11.75 px | Geçti |
| 360 × 800 | 1793 | 12 px | Geçti |
| 390 × 844 | 1793 | 12.25 px | Geçti |
| 508 × 907 | 1793 | 14 px | Geçti |
| 520 × 907 | 1793 | 14 px | Geçti |
| 844 × 390 | 1793 | 8.25 px | Geçti |
| 1280 × 900 | 1793 | 14 px | Geçti |

**Okunabilirlik sınırı:** 320×568’de 8,75 px ve yatay 844×390’da 8,25 px’ye inen eski uzun metinler vardır. İstenen tek ekran + eksiksiz metin kuralı korunmuştur; bu kadar küçük puntoyu her kullanıcı için rahat okunur saymıyorum. Metinleri değiştirmeden ve kartı uzatmadan her metin için büyük punto garantisi verilemez. Yakınlaştırma engellenmedi. Kuralı değiştirmeyi gerektiren bir sonraki çalışma kullanıcıya önceden açıklanmalıdır.

### Kontrolün kapsamı

Kontroller yerel, başsız Chrome’da ve dış ağ/gerçek oturum başlangıcı yalıtılarak yapılmıştır. Gerçek API’ye bildirim, puan veya kullanıcı verisi yazılmamıştır. Lig ve kazanılmış çerçeve ekran görüntüleri açıkça **kontrol fixture’ıdır**; bunların örnek isim/puanları üretim verisine eklenmez. Diğer ekranlarda mevcut ders/soru kaynakları ve yerel misafir görünümü kullanılır. Gerçek oturumla eşitleme, fiziksel Android cihazı, Play paketi ve canlı site bu işte kontrol edilmemiştir.

`verification-v75/feed/feed-reading-check.json` içindeki tarih eski aracın sabit UTC tarih alanıdır; bu çalıştırma 21 Ekim UTC / 22 Ekim Türkiye gecesinde yapılmıştır. Güncel UI koşusunun gerçek zamanı `ui-check.json` içinde `testedAtUTC` alanındadır.

## Değişen uygulama dosyaları

- `app.js`
- `cloze.js`
- `icons.js`
- `index.html`
- `league.js`
- `learning-path.js`
- `profile-frames.js`
- `sw.js`
- Yeni: `design-system.css`, `tools/check-ui-layout.cjs`.
- Teslim: bu kılavuz, `changed-files-v75.json`, `verification-v75/` kontrol raporları ve seçilmiş ekran görüntüleri.

## Uygulama / teslim

Tam güncel kaynak klasörü `outputs/KonuPik-ui-v75/dersreels` içindedir. `KonuPik-v75-arayuz-guncelleme.zip`, V74 kaynaklarının üzerine uygulanacak **yalnız değişen dosyalar paketidir**; tek başına tam uygulama değildir. Arşiv yolları proje köküne göredir. Kılavuz/raporlar uygulamanın çalışma verisi değildir.

SQL/migration, Supabase değişikliği, yeni içerik aktarımı veya hesap ayarı gerekmiyor. V75 için GitHub aktarımı, PR birleştirme, site dağıtımı ve Android AAB üretimi yapılmadı. Eski V67–V74 raporları tarihî kayıttır; bu UI işi onların açık yayın/telif konularını tamamlandı hâle getirmez.
