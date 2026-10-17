# V57 Türkçe video ve gerçek fotoğraf araştırması

Kontrol tarihi: 17 Ekim 2026. Bu kayıt, video üretim altgörevinin kaynak ve hak incelemesidir. Üretim durumu aşağıda güncellenecektir; bir modelin bulunması, videonun üretilmiş olduğunu göstermez.

## Ses modeli kararı

| Aday | Birincil kanıt | Karar |
|---|---|---|
| Piper `tr_TR/dfki/medium` | [Model kartı](https://huggingface.co/rhasspy/piper-voices/blob/main/tr/tr_TR/dfki/medium/MODEL_CARD), veri kümesi CC BY-NC-SA 4.0 | Ticari uygulama için kullanılmadı. Depo genelindeki MIT etiketi, model kartındaki veri kümesi şartını ortadan kaldırmaz. |
| Piper `fahrettin`, `fettah` | [Resmî kaldırma kaydı](https://huggingface.co/rhasspy/piper-voices/commit/b145f2ac26522d6a2ccde0164b7b0e48b1e3199c), 30 Aralık 2025 | Katkıcıların isteğiyle kaldırılmış. Eski revizyonlarda CC0 görünse de bu üretimde kullanılmadı ve indirilmedi. |
| Coqui `tts_models/tr/common-voice/glow-tts` | [Resmî model listesi](https://github.com/coqui-ai/TTS/blob/dev/TTS/.models.json), `tr/common-voice/glow-tts`: MIT; yazar Fatih Akademi; eğitim kaynağı Common Voice | Ticari kullanıma uygun aday. Kişiye benzetme, ses referansı veya ses klonlama kullanılmaz. |
| Coqui `vocoder_models/tr/common-voice/hifigan` | Aynı resmî listede MIT; yazar Fatih Akademi; Common Voice eğitim kaynağı | GlowTTS ile eşleşen aday vocoder. |
| Coqui XTTS / YourTTS | Resmî listede CPML / CC BY-NC-ND şartları | Kullanılmadı. |
| Edge resmî olmayan TTS servisleri | Proje için doğrulanmış servis yetkisi ve ticari kullanım sözleşmesi yok | Kullanılmadı. |

Common Voice, ses kayıtları dahil katkıların CC0 altında sunulduğunu [Mozilla'nın katılım koşullarında](https://commonvoice.mozilla.org/dav/terms) açıklar. [Mozilla'nın kendi açıklaması](https://www.mozilla.org/en-US/diversity/2021/beyond-our-products/) kayıtların uygulama, ürün ve hizmetlerin eğitimi için kullanılabildiğini belirtir. [CC0 şartları](https://creativecommons.org/publicdomain/zero/1.0/) ticari kopyalama ve uyarlamaya izin verir; kişilik/mahremiyet haklarını devretmez. Buradaki kullanım, genel öğretici anlatım ve açık yapay ses etiketiyle sınırlıdır. Model listesindeki anonim eğitim konuşmacısının kimliği araştırılmadı ve bir kişiyi konuşturma iddiası kurulmadı.

Coqui çalıştırıcısının kod lisansı MPL-2.0'dır; model MIT lisansından ayrıdır. Çalıştırıcı/model dosyaları uygulama paketine konulmaz. Paket ve model kurulumları `work/` altındadır. Özgün metin, hareketli şema, ses ve altyazı çıktıları ayrıca envanterlenir. [Güncel çalıştırıcı](https://github.com/idiap/coqui-ai-TTS) Python 3.10–3.14 ve Windows desteğini belirtir.

## Hazırlanan öğretici kapsam

| İçerik anahtarı | Konu | Görsel yöntemi | Bilgi denetimi kaynağı |
|---|---|---|---|
| `legacy-10137` | Pisagor; hipotenüsü bulma; 3–4–5 örneği | Özgün geometrik çizgi/kare animasyonu | [OpenStax Elementary Algebra 2e §3.4](https://openstax.org/books/elementary-algebra-2e/pages/3-4-solve-geometry-applications-triangles-rectangles-and-the-pythagorean-theorem) |
| `science-fizik-ohm` | Ohmik direnç; sabit sıcaklık; V=IR | Özgün devre sembolleri ve hareketli akım işaretleri | [OpenStax College Physics 2e §20.2](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits) |
| `science-biyoloji-transkripsiyon` | DNA kalıbından tamamlayıcı RNA; translasyondan farkı | Özgün, açıkça şema diye etiketli baz/enzim animasyonu | [OpenStax Biology 2e §15.2](https://openstax.org/books/biology-2e/pages/15-2-prokaryotic-transcription) |

Metinler bu çalışma için Türkçe olarak yazıldı; kaynak metin, fotoğraf veya kaynak çizim düzeni kopyalanmadı. Yeni videolarda AI ile üretilmiş gerçekçi görsel yoktur. Müzik ve üçüncü taraf kayıt yoktur. Windows Arial'ın yalnız rasterleştirilmiş yazıları kullanılır, font dosyası dağıtılmaz; Microsoft'un [font çıktı izinleri](https://learn.microsoft.com/en-us/typography/fonts/font-faq) video ve grafik çıktısını kapsar.

## 18 derste gerçek fotoğrafın sınırları

Aşağıdaki değerlendirme, kavramı açıklama bakımından editoryal karardır. Aday kurumun açık erişim politikası, kurumun her dosyasına genel izin sayılmaz. [Commons yeniden kullanım kılavuzu](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia), her dosyanın kendi lisansını, kaynak sahipliğini ve gerekli atıf/uyarlama şartlarını doğrulamayı ister. Envanterdeki 12 dosya kendi kanıtlarıyla korunur; yeni bulunmuş bir dosya lisansı doğrulanmadan uygulamaya eklenmez.

| Ders | Fotoğrafın öğretici olabildiği durum | Zor kavramsal konuda sınır / uygun çözüm |
|---|---|---|
| Matematik | Ölçülebilir nesne, üçgen çatı veya cetvel bağlamı | Fotoğraf, Pisagor ispatını veya fonksiyon dönüşümünü açıklamaz. Kenar/açı/grafik şeması gerekir. |
| Fizik | Gerçek deney düzeneği ve ölçü aleti | Fotoğraftan akım yönü, net kuvvet veya grafik eğimi çıkarılamaz. Nicelikleri etiketleyen özgün devre/vektör animasyonu gerekir. |
| Kimya | Kromatografi kolonu, gözlenebilir renk/değişim | Molekül, bağ ve dengeyi sıradan laboratuvar fotoğrafı göstermiyor. Deney koşulunu belirten şema gerekir; mevcut kolon fotoğrafı belirli analiti kanıtlamaz. |
| Biyoloji | Açıklamalı gerçek mikroskop/örnek fotoğrafı | İşleme, boya ve büyütme bilgisi gerekir. Organellerin bütün işleyişi tek fotoğrafta görünmez. Transkripsiyon, mitoz ve metabolizma için şema gerekir. |
| Tıp | Tarihî alet, tanısı iddia edilmeyen anatomik örnek | Hasta kimliği/mahremiyet, yanlış tanı çağrışımı ve görüntü işlemesi önemlidir. Tıbbi süreçler için hasta fotoğrafı yerine genel şema uygundur. |
| Astronomi | NASA uzay aracı veya teleskop gözlemi | Doğal renk/yalancı renk, veri bileşimi ve sanatçı çizimi ayrılmalı. Yörünge, ölçek ve iç yapı için özgün açıklamalı şema gerekir. |
| Coğrafya | Yer tanımlı arazi, uydu gözlemi | Projeksiyon, eş yükselti ve alan farkı fotoğrafla gösterilemez. Kaynağı açık harita veya özgün kesit gerekir. |
| Tarih | Gerçek arkeolojik alan, eser veya belgenin uygun haklı taraması | Bugünkü alan fotoğrafı tarihî görünümü kanıtlamaz. Yeniden canlandırma tarihî kayıt gibi sunulmaz. Zaman çizelgesi ve bağlam gerekir. |
| Vatandaşlık | Kurum binasının belgeli fotoğrafı | Bina görseli güncel hukuk kuralını kanıtlamaz. Mevzuat metnine bağlı yetki/süre şeması gerekir; resmî arma onay izlenimi vermemeli. |
| Felsefe | Kamu malı tarihî portre veya baskı | Portre; geçerlilik, tutarlılık, epistemoloji ilişkisini açıklamaz. Özgün argüman ve kavram haritası gerekir. |
| Psikoloji | Hakları açık tarihî deney aygıtı/portre | Kişi fotoğrafıyla duygu/bozukluk tanısı yapılmaz; koşullanma ve bellek için süreç şeması gerekir. |
| Edebiyat | Kamu malı baskı, yazar portresi | Yeni baskının kapak tasarımı ve çevirisi ayrı hak taşır. Anlatıcı/zaman/uyak kavramlarında özgün metin örneği gerekir. |
| İngilizce | Eylem ve nesne fotoğraflarıyla kelime bağlamı | Dil bilgisi ve anlam ayrımında fotoğraf tek başına yeterli değildir. Özgün cümleler, karşılaştırma ve işaretleme gerekir. |
| Müzecilik | Koleksiyon nesnesi veya sergi mekânı | Eser hakkı ile fotoğraf hakkı ayrıdır. Envanter, koruma ve sergileme ilkeleri için özgün süreç şeması gerekir. |
| Sanat | Kamu malı eserin kurumdan CC0 reprodüksiyonu | Modern eser/performans hakkı ayrıca doğrulanmalı. Renk/kompozisyon şeması fotoğrafın yeri ve niteliği belirtilerek kurulmalı. |
| Müzik | Enstrümanın gerçek fotoğrafı | Fotoğraf, telifli müzik kaydı veya nota izni sağlamaz; ses/frekans/ritim için özgün dalga ve ölçü şeması gerekir. |
| Mimari | Tarihî yapının bağlamı ve detay fotoğrafı | İç/dış mekân fotoğraf koşulları ve mimari eser hakkı ayrıdır. Taşıyıcı sistem, kesit ve yük aktarımı için özgün çizim gerekir. |
| Teknoloji | Açık haklı donanım ve tarihî aygıt | Şirket ekran görüntüsü, logo veya devre görseli otomatik açık lisanslı değildir. Ağ, algoritma ve veri akışı için özgün şema gerekir. |

### Araştırılan birincil koleksiyon yolları

- [NASA medya kullanım kuralları](https://www.nasa.gov/nasa-brand-center/images-and-media/): Seçili gözlemler eğitim/editoryal kullanım için güçlü adaydır; üçüncü taraf notu, insan/marka ve destek/ortaklık izlenimi kontrol edilir. Üründeki mevcut NASA dosyalarının ayrı envanteri kullanılır.
- [The Met açık erişim politikası](https://www.metmuseum.org/policies/image-resources): Yalnız OA/CC0 işaretli eser görselleri sınırsız kullanım adayıdır. Koleksiyon verisinin CC0 olması, tüm görsellerin CC0 olduğunu göstermez. Sanat, tarih, müzik aleti ve müzecilik için dosya düzeyinde seçim yapılabilir.
- [Smithsonian açık erişim koşulları](https://www.si.edu/termsofuse) ve [SSS](https://www.si.edu/openaccess/faq): CC0 işaretli dosyalar ticari kullanım adayıdır. “Usage conditions apply” dosyaları aynı kapsamda değildir; eser/kişi/marka hakları ayrıca incelenir. Donanım, tarihî alet ve doğa koleksiyonları için uygundur.
- Wellcome her dosyada aynı lisansı kullanmaz: [Rabbit cerebellum](https://wellcomecollection.org/works/u73qsgq2) CC BY 4.0 aday örneği; [Cell flakes](https://wellcomecollection.org/works/uqa5qrxw) CC BY-NC 4.0 olduğundan bu ticari ürün için elenir. Makale/kolaj/arka plan lisansı görüntüye otomatik taşınmaz.

## Üretim durumu

17 Ekim 2026: Türkçe metinler `work/v57-video-scripts.json` içinde hazır. GlowTTS resmî ZIP indirmesi ve ZIP CRC denetimi tamamlandı (`343617301` bayt; SHA-256 `bdd7d03f487d505ed10a2619a155f1a9a6dcdc7aff31abaffed1fd0c818caf0c`). PyTorch CPU ve Coqui kurulumu tamamlandı; üç anlatım gerçekten sentezlendi.

HiFiGAN resmî arşivi 1.016 GB eğitim checkpoint'i içeriyordu. Arşivin ZIP dizini ve kısıtlı tensor metadata okuyucusu üzerinden yalnız `model_g` için gereken 234 tensorun 55.744.520 bayt ham saklama verisi indirildi. Discriminator ve optimizer verileri alınmadı. Ham tensorların özgün ZIP CRC değerleri karşılaştırılır; tensor değerleri değiştirilmeden Coqui'nin generator checkpoint biçimine yazılır. Çıkarımın kaynak URL'si, her storage SHA-256 değeri ve sonuç checkpoint SHA-256 değeri `work/v57-media-evidence/hifigan-inference-extraction.json` içinde kayıtlıdır. Bu bir yeniden eğitim veya yeni ses kişiliği değildir.

Yalnız yerel değerlendirme için `work/v57-espeak-demo.wav` (16,44 sn) hazırlandı. Bu robotik, kural tabanlı ses üretim akışına veya uygulama paketine bağlanmadı; neural Coqui anlatımı yerine sunulmaz. eSpeak NG kod lisansı GPL-3.0, loader MIT; [GPL §2](https://github.com/espeak-ng/espeak-ng/blob/master/COPYING) programın çıktısının yalnız kapsam dahilindeki bir eser içeriyorsa GPL'ye tabi olduğunu belirtir. Bu örnekte metin özgündür.

Üç gerçek MP4 tamamlandı: Pisagor 53,082 saniye / 938.297 bayt; Ohm 55,478 saniye / 1.062.810 bayt; transkripsiyon 55,526 saniye / 1.121.440 bayt. Dosyalar `outputs/Lessogro-kesfet-v57/dersreels/assets/video-v57/` altında. Kayıpsız WAV asılları yalnız `work/v57-video-masters/` altında tutulur; uygulamada MP4'e gömülü AAC ses kullanılır.

Her MP4 baştan sona FFmpeg ile hatasız decode edildi; 540 × 960 boyutu, farklı kareler ve aynı sahne içi hareket doğrulandı. Kaynak seslerde sayısal clipping sayısı sıfır. VTT dosyaları 14, 14 ve 15 kısa cue içerir; en fazla iki satır / satır başına 39 karakter. Altyazı sözcükleri anlatım dökümünü eksiksiz korur. Kanıt: `work/v57-video-checks.json`; gerçek MP4'lerden çıkarılmış kareler: `work/v57-decoded-video-check.jpg`.

İnsan kulağıyla bağımsız Türkçe telaffuz kontrolü yapılamadı; ses dosyalarının varlığının ve teknik kalitesinin doğrulanması, telaffuzların dinlenerek onaylandığı anlamına gelmez. Uygulamaya konulan `assets/video-v57/PROVENANCE.md`, `model-license-evidence.json` ve `inventory.json` üretim, kaynak, lisans, atıf ve dosya karma değerlerini açıklar. Model ağırlıkları, kurulum paketleri, indirilen arşivler ve fontlar uygulamaya eklenmedi.
