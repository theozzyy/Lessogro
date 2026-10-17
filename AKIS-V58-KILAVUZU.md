# Lessogro V58 — tam ekran Keşfet akışı

17 Ekim 2026. Temel: yerel V57 kaynakları. Kullanıcının son Eyfel Kulesi ekran görüntüsü yerleşim referansıdır; ekran görüntüsü uygulama arka planı yapılmadı. Üst başlık, renk sistemi ve alt gezinme mevcut uygulamadan korunur.

## Kullanım ve aktarım

- `Lessogro-v58-guncelleme.zip`: V57 üzerine değişen/yeni dosyalar. ZIP içindeki `dersreels/` klasörünün **içeriğini** uygulamanın mevcut kök dosyalarıyla aynı yere aktar. İkinci bir iç içe uygulama klasörü oluşturma. V57’den daha eski sürüme tek başına uygulanacak paket değildir.
- `Lessogro-v58-kaynak-kod.zip`: tamamlanmış kaynak klasörü. Önceki sürümler ve çalışma dosyaları yerinde korundu.
- Görselleri ve lisans dosyalarını birlikte aktar; yalnız CSS/JS’yi kopyalamak yeterli değildir. `V58-DEGISEN-DOSYALAR.json` tam dosya listesini ve SHA-256 değerlerini içerir.
- **Yeni SQL, migration, Supabase işlemi veya bağımlılık kurulumu gerekmez.** ZIP’te yeni bir SQL yoktur. Tam kaynak içindeki eski SQL dosyaları bu düzeltme için yeniden çalıştırılmaz.
- GitHub/Supabase eklentileri kullanılmadı; commit/push, deployment ve Android paket üretimi yapılmadı. Yayına alma kullanıcıya aittir. Service Worker önbellek sürümü V58’dir; uygulama verilerini/yerel hesabı silerek güncelleme yapma.

## Görünümde geri gelen davranışlar

- Normal ders kartı bir akış panelini kaplar; medya kenarlı küçük kart içine sıkıştırılmaz. Fotoğraflar tam panel zemini, belge/çizimler oranı korunmuş medya olarak gösterilir. Kontrastı sağlayan alt geçiş korunur.
- Ders etiketi ve en fazla beş satırlık beyaz açıklama alt soldadır. Kapalı görünümde ayrıca büyük başlık ve sınav etiketi yığını gösterilmez; ayrıntıda erişilebilir kalır.
- Beğeni, yorum, kaydetme ve paylaşma sağda dikeydir. Düğmeler en az 44×44 px; açıklamanın sağında ayrı boşluk vardır. Mevcut işlevler korunur.
- Uzun metinde “Daha fazla göster / Daha az göster”, aria-expanded ve aria-controls kullanılır. Açılan metin dış akışta büyür; kart içinde ikinci metin kaydırıcısı yoktur. Bir seferde tek açıklama açık kalır.
- Mevcut üç ders videosu korunur. Oran bozulmaz, ses otomatik başlamaz; oynatma sırasında kart açıklaması videonun kendi altyazısını kapatmaz. Yerleşik video kontrolleri sağdaki sosyal düğmelerin alanına girmez. Bu işte yeni video üretilmedi.

## Kaydırma sorununun nedeni ve düzeltme

V57’de değişken yüksekliğe çıkan kartlara rağmen viewport kodu scrollTop / panelHeight ile kart numarası hesaplıyor ve ekran yüksekliği değişince index × yeniHeight konumuna gidiyordu. Açık uzun metin/reklam bulunan akışta bu değer gerçek kart konumuyla uyuşmuyordu. Yerel karşılaştırmada aynı kartın üst noktası **642.41 px** kaydı; V58’de **0.125 px** kaldı.

V58 gerçek görünen DOM kartını ve kart içi ofseti saklar. CSS svh yeniden düzenlemesi resize olayından önce olsa da son sakin kaydırma konumu korunur. Normal kartlar yeniden tek panel yüksekliğindedir. Açıklama açılırken yüksekliği değiştirmeden önce zorunlu snap kapatılır; kapatılırken aynı kartın başlangıcı dış kaydırıcıda korunur. Panelden uzun hızlı testlerde proximity snap kullanılır. Tüm DOM’u izleyip yorum/sayaç değişiminde her metni yeniden ölçen gözlemci kaldırıldı; metin genişliği değişince ölçüm yapılır. Dokunmatik pan-y ve yakınlaştırma korunur.

## Görseller ve lisanslar

**19 yeni yerel medya dosyası** eklendi. Bunlar yapay zekâ fotoğrafı değildir: gerçek çekim/mikrograf, tarihî belge reprodüksiyonu, kamu malı eser veya tarihî bilimsel çizimdir. Mikrografların renklendirmesi ve çizimlerin fotoğraf olmadığı kaynak alanında açıklanır. Rosetta fotoğrafında ziyaretçileri kullanmamak için yalnız yazıt ayrıntısı alındı. Eyfel’de gündüz çekimi seçildi; fazla gökyüzü ve ön plan kırpıldı. En-boy oranı esnetilmedi; değişiklikler kayıtlıdır.

| Yerel dosya | Dosya sayfasındaki hak durumu | Üretici / kaynak kredisi |
|---|---|---|
| [rosetta.jpg](assets/licensed-v58/rosetta.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | APK |
| [ecoli.jpg](assets/licensed-v58/ecoli.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | Photo by Eric Erbe, digital colorization by Christopher Pooley, both of USDA, ARS, EMU. |
| [hela.jpg](assets/licensed-v58/hela.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | National Institutes of Health (NIH) |
| [stomata.jpg](assets/licensed-v58/stomata.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | Andel |
| [canyon.jpg](assets/licensed-v58/canyon.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | Mgimelfarb |
| [kadesh.jpg](assets/licensed-v58/kadesh.jpg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | Iocanus ( talk ) |
| [folio.jpg](assets/licensed-v58/folio.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | Creator:Droeshout |
| [vermeer.jpg](assets/licensed-v58/vermeer.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | Johannes Vermeer |
| [aqueduct.jpg](assets/licensed-v58/aqueduct.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | PaestumPaestum |
| [finches.jpg](assets/licensed-v58/finches.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | John Gould (14.Sep.1804 - 3.Feb.1881) |
| [magna.jpg](assets/licensed-v58/magna.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | 1215 belgesi; dijital kaynak: British Library |
| [sivas.jpg](assets/licensed-v58/sivas.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | Unknown author Unknown author |
| [constitution.jpg](assets/licensed-v58/constitution.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | Published by Ahmed Kamil Printing House, Istanbul ( Ottoman Turkish : Matbaa-ı Ahmed Kamil) ( Turkish : Ahmed Kamil Matbaası) |
| [parliament.jpg](assets/licensed-v58/parliament.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | The Graphic |
| [lausanne.jpg](assets/licensed-v58/lausanne.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | Ministry of Foreign Affairs of Greece // Υπουργείο Εξωτερικών της Ελλάδας |
| [alphabet.jpg](assets/licensed-v58/alphabet.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | Presidency of the Republic of Turkey |
| [gutenberg.jpg](assets/licensed-v58/gutenberg.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | Jerome (* ca 347, † 420) (script), Johannes Gutenberg (* ca. 1400, † 1468) (printing), various employees (decorations) |
| [wilson.jpg](assets/licensed-v58/wilson.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | Woodrow Wilson |
| [eiffel.jpg](assets/licensed-v58/eiffel.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | Phivospharconides |

Her dosyanın eser adı, dosya/kaynak URL’si, üretici, lisans bağlantısı, erişim tarihi, değişiklik/koşul metni ve yerel SHA-256 değeri **media-license-inventory-v58.json** içindedir. **media-evidence-v58/** kaynak izin kayıtlarını içerir. **gorsel-lisanslari-v58.html** kullanıcıya açık kaynak/lisans sayfasıdır; akışın bilgi simgesindeki kaynak bağlantısından erişilir. Önceki lisans sayfası da yenisine bağlantı verir. Tam dosya yerine Commons’ın ürettiği önizleme indirilen kayıtlar ayrıca belirtilir; hepsinin tam özgün dosya SHA-1’inin doğrulandığı iddia edilmez. Yerel 19 dosyanın SHA-256 değerleri kontrol edildi.

Önceden denetlenmiş V56 görselleri silinmedi. Dünya, Göbeklitepe, Ayasofya ve piyano yalnız konu eşleşmesi olan ek kartlarda yeniden kullanıldı. Yeni 19 varlık ve bu yeniden kullanımlar 207 ek eşleme oluşturur; önceki 12 eşleme ile toplam **219 kart dış kaynak medyası**, **1.054 kart mevcut özgün şema** kullanır. Her konu için ayrı fotoğraf bulunmuş değildir; tüm şemaların fotoğrafla değiştirildiği iddia edilmez. Uygun dosyası doğrulanmayan konu için rastgele fotoğraf etkinleştirilmedi. Bir filtrede uygun fotoğraf yoksa mevcut şema görünür.

Fotoğraf/şema tercihi yalnız mevcut **görülmemiş** kartlar arasındadır: uygun aday varsa üç normal seçimden birinde dış kaynak görsel tercih edilir. Hiçbir ders havuzdan çıkarılmaz; aynı kartın fotoğraf tercihinden dolayı erken tekrarlanmadığı 1.273 kartın tamamında kontrol edildi. Belirsiz telifli Tanzimat görseli kullanılmadı; konu eşleşmesi bulunmayan diğer adaylar da pakete alınmadı. Gerekçeler **media-evidence-v58/NOT-USED.json** içindedir. Bu kayıtlar tüm dünyadaki bütün üçüncü taraf hakları için genel bir hukuki garanti değildir.

## Veri ve diğer özelliklerin korunması

V57 ile karşılaştırmada **1.805 içerik nesnesi** metin, kimlik, cevap, açıklama ve kaynaklarıyla aynıdır. **18 dersin ünite/test ağaçları** aynı sırayla korunur. Mevcut dosya silinmedi. Puanlama, 3/5 başarı kuralı, sikke, mürekkep, lig, kimlik doğrulama ve Supabase şeması değiştirilmedi. Gerçek kullanıcı hesabı veya sunucu verisine dokunulmadı.

AdSense/ödüllü reklam kodu bu iş için değiştirilmedi. Yerel gerileme kontrolünde 25 ekran durumu, 11 güvenlik durumu ve pencere açılınca ayrılmış reklam kartının kaldırılması kontrol edildi. Gerçek Google SDK’sı, reklam isteği, tıklama veya ödül üretilmedi.

## Değişen uygulama dosyaları

| Dosya | Amaç |
|---|---|
| feed-reading.css / feed-reading.js | Tam ekran panel, sağ dikey kontroller, kısa açıklama, dış akışta aç/kapa, uzun hızlı test desteği |
| viewport.js | Gerçek kart/ofset ile ekran yüksekliği değişimini yönetme |
| app.js / content-engine.js | Hızlı test boyut izleme ve mevcut tekrar önleme içinde medya çeşitliliği tercihi |
| feed-videos.css / feed-videos.js | Mevcut videoları tam ekran akışa uydurma, kontroller için sağ boşluk, oynarken açıklamayı gizleme |
| licensed-media-v58.js / media-v58-mapping.json | İncelenen yerel dosyaların kararlı içerik kimlikleriyle bağlanması |
| assets/licensed-v58/ / media-license-inventory-v58.json / media-evidence-v58/ | 19 dosya ve dosya bazında izin/atıf/değişiklik kayıtları |
| gorsel-lisanslari.html / gorsel-lisanslari-v58.html | Erişilebilir kaynak/lisans sayfası ve bağlantısı |
| index.html / sw.js | Yeni medya eşleme dosyasını yükleme ve V58 kabuk önbelleği; fotoğrafları açılışta topluca indirmez |
| tools/build-discover-media-v58.cjs | Mevcut içerikten yalnız medya eşlemesi ve kaynak sayfası üretme; dersleri yeniden yazmaz |

## Çalıştırılan kontroller ve sınırlar

- Headless Chrome’da 320×568, 390×844, 508×905 görünüm: her birinde dört dokunmatik kaydırma; beş satır, yatay taşma, sağ düğmelerin alanı, metin aç/kapa ve yeniden kaydırma geçti.
- Gerçek yerel bileşenlerden çıkarılan beğeni/kaydetme/yorum/paylaşma işleyicileri; hesap/kalıcılık çağrıları bellek taklitleriyle izole edilerek geçti. Kullanıcının hesabına sahte beğeni, yorum veya paylaşım gönderilmedi.
- Çok uzun hızlı test geri bildirimi yalnız test yerleşiminde oluşturuldu; dış akışta kaydırma ve kaldırılınca snap temizliği geçti. Üretim sorusu/ödülü değiştirilmedi.
- Üç mevcut MP4 gerçekten çözüldü; Türkçe VTT, sessiz başlangıç, play/pause, başka karta/sayfaya/pencereye geçince durma, arka plan olayı, video dokunuşunun beğeniye dönüşmemesi ve yerleşik kontrollerin erişimi geçti.
- Gerçek medya kuyruğunda yeni fotoğraf + eski lisanslı medya + özgün şema çözümleme, meta kimliği ve kaynak penceresi geçti. Bilinmeyen yükleme etkinleştirilmedi. 1.805 kayıtta yanıt öncesi görsel açıklaması denetimi ve Keşfet görselinin test alanına sızmaması geçti.
- Veri koruma, bütün katalogda tekrar önleme, 19 dosyanın SHA-256 değerleri ve sekiz değişen/yeni JS dosyasının sözdizimi kontrolü geçti.
- Kontrol sonuçları ve mobil önizlemeler **verification-v58/** içindedir. Bunlar **yerel bileşen kontrolleridir**; canlı site, gerçek telefon/işletim sistemi veya giriş yapılmış gerçek hesapta uçtan uca kontrol yapıldığı iddia edilmez. Harici reklam, Supabase veya GitHub isteği gönderilmedi. Fiziksel Android/iOS son kontrolü kullanıcı ortamında kalır.
