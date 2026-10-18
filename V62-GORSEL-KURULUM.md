# V62 — Eksik Keşfet görsellerinin tamamlanması

## Sonuç

- Güncel GitHub ana dalındaki V61 devamı temel alındı: `00a0e448fd791b12a71c41de443332e8c4d3c33d`.
- Başlangıçta 1.417 hazır ders kartının 331'i görselli, 1.086'sı eksikti.
- **1.086 kartın görseli tamamlandı. Son durum: 1.417 / 1.417; eksik hazır ders kartı: 0.**
- Yeni dosyalar: 1.057 derse özel, düzenlenebilir özgün SVG konu şeması ve 29 doğrulanmış dış kaynak görüntü. Gerçekçi yapay zekâ fotoğrafı üretilmedi.
- Ekran görüntüsündeki `v53-vatandaslik-cbk-kanun-siniri-q1` kartına kanun–CBK sınırını açıklayan özgün çizim bağlandı.

## Neden yer tutucu görünüyordu?

V60/V61 medya kaydı, konuya ve tek bir karta doğrulanmış olarak bağlanmayan eski şablonları kabul etmiyordu. V61'de tamamlanan kartlara rağmen 1.086 eski kartın onaylı tekil dosyası yoktu. Bu yüzden gerçek akış bileşeni görsel yerine eksik görsel metnine düşüyordu. Yer tutucu yazısı veya dersler silinmedi; eksik dosyalar üretildi/edinildi ve doğru kimliklere bağlandı. Eski yinelenen şablonlar yeniden etkinleştirilmedi.

## Kurulum

1. Güncelleme ZIP'indeki dosyaları mevcut **güncel V61** proje köküne, klasör yollarını koruyarak birleştir. Yalnız aynı adlı iki uygulama dosyası (`index.html`, `sw.js`) yenilenir; yeni medya ve kaynak dosyaları eklenir.
2. Alternatif olarak tam kaynak ZIP'indeki `dersreels` klasörü bu sürümün bütün dosyalarını içerir.
3. `assets/diagrams-v62`, `assets/licensed-v62`, `unique-media-v62.js`, kaynak/lisans sayfaları ve envanter JSON dosyaları birlikte aktarılmalıdır. Yalnız HTML dosyasını aktarmak yeterli değildir.
4. **SQL/migration gerekmez.** Supabase şeması, hesaplar, ilerleme ve test kayıtları değiştirilmedi. Bu çalışma sırasında dağıtım veya hesap ayarı değişikliği yapılmadı.
5. Service Worker önbellek adı `lessogro-v62` oldu. Yeni kayıt dosyası ve mevcut V61 bağımlılıkları uygulama kabuğuna eklendi. Binlerce görsel başlangıçta topluca indirilmez. Kullanıcıların yerel depolama veya hesap verilerini temizlemeleri gerekmez.

## Değişen uygulama dosyaları

- `index.html`: V61 kaydından sonra V62 medya kaydı bir kez yüklenir; mevcut “Görsel kaynakları ve lisanslar” bağlantısı güncel envanteri açar.
- `sw.js`: sürüm ve kabuk önbelleği, lisans sayfalarının çevrimdışı eşleşmesi.
- `unique-media-v62.js`: eski 331 medya sahibini koruyan ek kayıt; kart kimliği/ders/metin eşleşmesi, dosya özeti ve kaynak tekilliği korunur.
- `assets/diagrams-v62/*.svg`: 1.057 ayrı özgün çizim; her SVG kendi düzenlenebilir kaynak kodudur.
- `assets/licensed-v62/*.jpg`: 29 ayrı görüntü; orantılı ölçeklenir, yeni görüntülere uygulamada kırpma uygulanmaz.
- `media-additions-v62.json`: her yeni kartın dosyası, eser adı, üretici, kaynak ve lisans URL'si, değişiklik, erişim tarihi, SHA-256 ve bilgi kaynağı.
- `original-diagrams-v62.json`, `ORIGINAL-DIAGRAMS-V62.html`: özgün çizim envanteri ve üretim/kullanım beyanı.
- `gorsel-lisanslari-v62.html`: dosya bazında kullanıcıya açık atıflar; her yeni kartın mevcut ⓘ düğmesinden de erişilir.
- `media-evidence-v62`: dosya bazında alınan kurum/lisans metadata kayıtları ve hak değerlendirmesi.

## Tamamlanan kartların dağılımı

| Ders | Tamamlanan | Özgün şema | Dış kaynak |
|---|---:|---:|---:|
| İngilizce | 146 | 146 | 0 |
| Vatandaşlık | 65 | 65 | 0 |
| Edebiyat | 65 | 65 | 0 |
| Müzecilik | 64 | 64 | 0 |
| Müzik | 62 | 62 | 0 |
| Teknoloji | 60 | 60 | 0 |
| Felsefe | 60 | 60 | 0 |
| Psikoloji | 59 | 59 | 0 |
| Mimari | 58 | 58 | 0 |
| Sanat | 57 | 46 | 11 |
| Coğrafya | 56 | 56 | 0 |
| Tarih | 55 | 53 | 2 |
| Tıp | 54 | 50 | 4 |
| Kimya | 51 | 47 | 4 |
| Biyoloji | 45 | 41 | 4 |
| Matematik | 45 | 43 | 2 |
| Fizik | 43 | 43 | 0 |
| Astronomi | 41 | 39 | 2 |
| **Toplam** | **1.086** | **1.057** | **29** |

## Lisans ve kaynak durumu

Dosya bazında tam liste: **[Görsel envanteri](gorsel-lisanslari-v62.html)** ve **[JSON kayıtları](media-additions-v62.json)**.

- 12 görüntü The Metropolitan Museum of Art'ın kendi nesne API'sindeki `isPublicDomain: true` kaydı ve [Open Access / CC0 politikası](https://www.metmuseum.org/hubs/open-access) birlikte kontrol edilerek alındı. Kamu malı işaretlenmeyen veya kendi görüntüsü bulunmayan sonuçlar kullanılmadı.
- 17 Commons dosyasının kendi dosya/izin kaydı incelendi: 7 kamu malı, 4 CC0, 4 CC BY 4.0, 2 CC BY 3.0. Commons'ta bulunmak tek başına izin kabul edilmedi. CC BY yazar, eser, kaynak, lisans ve değişiklik bilgileri korunur.
- Yeni 29 dış görüntünün arasında NC, ND veya ShareAlike yükümlülüğü belirsiz dosya yoktur. Önceki 331 kaydın mevcut atıf/lisans koşulları korunur; hepsinin lisansı bu çalışmada yeniden verilmiş sayılmaz.
- 1.057 özgün çizim kodla bu görevde oluşturuldu. Başka dersin dosyası, kırpımı veya yalnız renk değişikliği kullanılmadı. Gerçek fotoğraf/arşiv belgesi gibi etiketlenmez. Ticari Lessogro içinde barındırma, dağıtma ve düzenleme amacıyla teslim edildi; üçüncü tarafın CC0 beyanı veya evrensel telif tescili uydurulmadı.
- Kaynak araştırmasında bulunan ama derse uymayan eski Kuiper Kuşağı şeması ve dolaylı ısı iletimi grafiği elendi. İndüksiyon dosyasının yalnız ABD'ye dayalı kamu malı kaydı ile osmoz dosyasındaki bilimsel doğruluk uyarısı da kabul edilmedi; bu dört kart özgün çizimle tamamlandı. Üreticisi eksik veya indirilemeyen diğer adaylar da kullanılmadı. Bunlar aktif medya dosyaları arasında değildir.
- NASA/Webb ve diğer kurum görselleri kurumun Lessogro'yu onayladığı anlamında sunulmaz. Erişim tarihi: 18 Ekim 2026.

## Doğrulama

- Güncel soru/ders bankasıyla medya dosyaları karşılaştırıldı: **1.417 aktif hazır ders kartı, 1.417 dosya eşleşmesi, 0 eksik**.
- Gerçek `createReelElement`, medya motoru ve mevcut CSS ile yerel Chrome'da **1.417 kart tek tek oluşturuldu**; her dosyanın yüklenmesi/çözümlenmesi, doğru URL, görünür boyut ve yer tutucu yokluğu kontrol edildi. Son düzeltilen iki astronomi çizimi ayrıca yeniden açıldı.
- 320×740, 390×844 ve 508×1016 mobil boyutlarında örnek özgün ve dış kaynak kartları açıldı. 29 dış kaynak için gerçek ⓘ penceresinde yazar, kaynak ve lisans bağlantıları kontrol edildi. Uzun metni açma/kapama ve akışta kaydırma kontrolü geçti.
- Bütün dosyaların SHA-256 değerleri eşleşti. Aynı dosya, aynı kayıt yolu veya aynı kaynak kimliği bulunmadı. Metin/renk kaldırılarak karşılaştırılan SVG geometrilerinde eş kopya bulunmadı. 177 etkin raster dosyanın tam ve merkez kesitleri üzerinde yeniden kullanılan/kırpılan görüntü taramasında yeni dosyalarla yakın eşleşme bulunmadı. Bu tarama konu veya telif değerlendirmesinin yerine geçmez.
- 1.057 yeni SVG'nin yazı sınırları ve yazı-yazı çakışmaları tarandı; uyarı kalmadı. Çizimler için karşılaştırma sayfaları oluşturulup bilimsel/matematiksel yönler ve seçilen dış görüntüler görsel olarak incelendi.
- Kaynak karşılaştırmasında mevcut **2.568 dosyanın hiçbiri silinmedi**. Eski dosyalardan yalnız `index.html` ve `sw.js` değişti. `app.js`, medya motoru, tüm CSS, akış/metin/social işlevleri, soru/cevap dosyaları ve ilerleme kuralları aynı dosya özetlerini korudu.
- Gerçek reklam isteği veya canlı hesap/veritabanı yazması yapılmadı. Kontroller yerel, hesap/ses/reklam tarafı yalıtılmış gerçek akış bileşeninde yapıldı. Canlı siteye dağıtım, fiziksel Android cihaz ve özel kullanıcı yüklemeleri bu kontrolün kapsamı değildir.

**Tamamlanmamış hazır ders kartı yoktur.** ZIP'in yayımlanmamış olması, canlı sitedeki eski sürümü kendiliğinden değiştirmez.
