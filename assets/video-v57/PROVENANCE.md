# Lessogro V57 — Türkçe anlatımlı ders videoları

Üretim ve kaynak inceleme tarihi: **17 Ekim 2026**.

Bu klasördeki üç MP4 gerçekten kodlanmış görüntü ve ses içerir; yer tutucu veya tarayıcıda sonradan oluşturulacak bir video değildir. Teknik özellikleri H.264, AAC, 540 × 960 piksel ve 24 kare/saniyedir. MP4 dosyalarında Türkçe yapay ses gömülüdür. Metin dökümleri, kısa WebVTT altyazıları, posterler ve sahne zamanlamaları ayrıca bulunur.

| Video | Süre | Mevcut içerik bağlantısı | Bilgi denetimi kaynağı |
|---|---:|---|---|
| `pisagor.mp4` | 53,082 sn | `legacy-10137` | [OpenStax, dik üçgen ve Pisagor bağıntısı](https://openstax.org/books/elementary-algebra-2e/pages/3-4-solve-geometry-applications-triangles-rectangles-and-the-pythagorean-theorem) |
| `ohm.mp4` | 55,478 sn | `science-fizik-ohm` | [OpenStax, Ohm yasası](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits) |
| `transkripsiyon.mp4` | 55,526 sn | `science-biyoloji-transkripsiyon` | [OpenStax, transkripsiyon](https://openstax.org/books/biology-2e/pages/15-2-prokaryotic-transcription) |

## Metin ve görüntüler

Anlatım metinleri Lessogro için bu çalışma sırasında özgün Türkçe cümlelerle yazıldı. Kaynak kitaplardaki soru, paragraf, şekil veya fotoğraflar kopyalanmadı. Görüntüler temel çizgi, şekil, metin ve bunların hareketlerinden oluşan özgün ders şemalarıdır. Gerçek fotoğraf, arşiv kaydı, stok video, üçüncü taraf çizim, müzik, marka logosu veya yapay zekâ ile üretilmiş gerçekçi görüntü kullanılmadı. Şemalar molekül fotoğrafı ya da ölçekli fiziksel ölçüm olarak sunulmaz.

Bu dosyalar Lessogro uygulamasında kullanılmak üzere oluşturulmuş proje çıktılarıdır. Bu belge, projeye ait özgün metin ve çizimleri üçüncü kişilere yeni bir açık lisansla dağıtma taahhüdü içermez. Bilgi kaynağına bağlantı verilmesi, kaynaktaki görsellerin veya anlatım metninin kopyalanmasına izin olarak yorumlanmamalıdır.

Yazılar Windows Arial ile rasterleştirildi; font dosyası dağıtılmaz. [Microsoft font çıktı kullanım açıklaması](https://learn.microsoft.com/en-us/typography/fonts/font-faq).

## Türkçe yapay ses

- Çalıştırılan model: **Coqui `tts_models/tr/common-voice/glow-tts`**.
- Vocoder: **Coqui `vocoder_models/tr/common-voice/hifigan`**.
- Resmî model listesindeki yazar: **Fatih Akademi**; iki modelin lisans kaydı **MIT**.
- Model kanıtı: [Coqui resmî model listesi](https://github.com/coqui-ai/TTS/blob/dev/TTS/.models.json). İncelenen liste kayıtları ve SHA-256 değeri `model-license-evidence.json` dosyasında saklanır.
- Eğitim ses kaynağı: **Mozilla Common Voice**; [katılım koşullarındaki CC0 açıklaması](https://commonvoice.mozilla.org/dav/terms), [CC0 şartları](https://creativecommons.org/publicdomain/zero/1.0/).
- Model, anonim Common Voice konuşmacısı olarak tanımlanır. Belirli bir kişi hedeflenmedi; ses referansı, ses klonlama veya bir kişinin bu dersleri anlattığı iddiası kullanılmadı. Videoda **“Türkçe yapay ses”** etiketi görünür.
- Çalıştırıcı kodunun lisansı MPL-2.0'dır. Çalıştırıcı, model ağırlıkları, Python paketleri veya font dosyaları uygulama paketinde dağıtılmaz. Yalnız üretilmiş ses MP4'te bulunur. Kayıpsız WAV asılları uygulama dışında yerel çalışma arşivinde tutulur.

MIT ve CC0 ticari kullanıma kapalı lisanslar değildir. Buradaki kayıt, incelenen model/veri kaynağı şartlarını gösterir; her türlü kişilik hakkına ilişkin sınırsız bir garanti değildir. Bu kullanımda kişi taklidi, isimle kişiye atıf veya reklamveren destek iddiası bulunmaz.

Ticari kullanıma kapalı Piper DFKI modeli, katkıcı isteğiyle kaldırılmış eski Piper sesleri, CPML/NC-ND modelleri ve yetkisi doğrulanmamış çevrimiçi TTS hizmetleri kullanılmadı.

## Altyazı ve erişilebilirlik

Videoların altında kısa anlatım parçaları görünür. Ek `.tr.vtt` dosyaları, kullanıcı tercihine bağlı erişilebilir altyazı için bulunur; iki ayrı altyazı katmanının üst üste gelmesini önlemek için ek native altyazı otomatik açılmamalıdır. Her VTT parçası en fazla iki satır ve satır başına 39 karakter içerir. Kısa parçalar cümle zaman aralıklarında sözcük sayısına göre bölündü; sözcük düzeyinde otomatik hizalama yapıldığı iddia edilmez. Tam anlatım metni `.txt` dökümlerindedir.

## Gerçek dosya kontrolleri

Üç MP4 baştan sona FFmpeg ile hatasız decode edildi. Üç farklı zamandaki kareler ve aynı sahne içindeki farklı zamanlar karşılaştırıldı; videoların hareket içerdiği doğrulandı. Boyutlar 540 × 960 olarak doğrulandı. Sesler 22.050 Hz kaynak sesten üretildi; sayısal taşma/kırpılma örneği bulunmadı. VTT metninin özgün anlatım dökümüyle birebir aynı sözcük sırasını koruduğu doğrulandı. Dosya başına boyut ve SHA-256 değerleri `inventory.json` içindedir.

Bağımsız insan dinlemesiyle bütün Türkçe telaffuzların denetimi bu çalışma ortamında yapılamadı. Bu sınırlama teknik decode ve ses bulunurluğu kontrollerinden ayrıdır; dinlenmiş olduğu iddia edilmez. Yayın öncesi editoryal dinleme önerilir.
