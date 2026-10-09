> **Önceki sürümün referans belgesi.** V28 kurulumu ve güncel Sikke kayıtları için `GUNLUK-SIKKE-KILAVUZU.md` dosyasını okuyun.

# Lessogro v27 — Yalnız ana akışta bağımsız kart müziği

## Kurulum ve tam kodlar

Tam ZIP içindeki `dersreels` klasörünün dosyalarını mevcut projenizin köküne birlikte yükleyin. `index.html` kökte kalır.

V26 üzerine yalnız bu güncellemeyi uygulamak için aşağıdaki dört dosyayı **tamamen değiştirin**:

1. `app.js`: ana akış izni, görünür kart seçimi ve doğrudan kart değişimi köprüsü.
2. `cloze.js`: mevcut ortak ses motorunda tek kart katmanı, anında durdurma ve Test müziğinin kaldırılması.
3. `audio-dna.js`: içerik + ziyaret varyasyonundan geniş akustik parametreler.
4. `sw.js`: PWA önbellek sürümü `lessogro-v27`.

Eksiksiz kod blokları `KOPYALA-YAPISTIR.md` içinde bulunur. Eski dosyaların altına ikinci bir motor eklemeyin. HTML/CSS değişikliği, npm paketi, yeni Supabase SQL veya harici ses dosyası gerekmez.

Yükleme sonrası sayfayı yeniden yükleyin veya PWA'yı kapatıp açın. Kullanıcı verilerini silmek gerekmez.

## 1. Ana akış izni

Arka plan müziği ancak şu koşullar birlikte sağlanırsa çalışır:

- `reels-page` aktif.
- Profildeki tek kart penceresi (`single-note-modal`) açık değil.
- Giriş/kayıt ekranı kapalı.
- Görünür ve geçerli bir kart seçilmiş.
- Müzik tercihi açık; kart kullanıcı tarafından duraklatılmamış.
- Sayfa görünür ve tarayıcı ses için kullanıcı etkileşimi almış.

`app.js` ana akıştan ayrılmanın **aynı çağrısında** `setFlowActive(false)` çağırır. Ortak motor da gerçek DOM durumunu kontrol eder; Test, Lig, profil veya giriş ekranındaki bir dokunuş arka plan müziğini başlatamaz. Profil kartı açılırken de izin kapanır.

Test soruları artık `setFact(q.f)` ile arka plan müziği seçmez. Test'teki arka plan müzik düğmesi gösterilmez. Ana akış üst menüsündeki müzik düğmesi ve tercihi devam eder. Mevcut kısa quiz/İpucu/Sikke geri bildirim efektleri bağımsız efekt kanalında kalır; bu kural arka plan müziğine uygulanır.

## 2. Kart değişimi: doğrudan kes ve yeniden başlat

Yeni görünür kart seçildiğinde önceki kartın zamanlayıcısı, osilatörleri, gain/filtre bağlantıları ve yankı düğümleri hemen temizlenir. Yeni kart tek ve bağımsız bir katmanla başlar.

- Crossfade, iki kartın üst üste çalması, eski akoru yeni karta taşıma ve eski kartın transport konumunu geri yükleme kaldırıldı.
- Kart değişiminde eski yankı kuyruğu da kesilir; yeni kartın yankısı temiz bir Convolver üzerinden oluşur.
- Ortak oda tamponu ses bağlamı başına bir kez üretilir; kart değişiminde ağ isteği veya yeniden ses dosyası üretimi yapılmaz.
- Piyano/yaylı notalarının kendi yumuşak zarfları kalır. Bu, eski parçayla yeni parçanın karışması değildir; yeni enstrümanın nota başlangıcıdır.
- Aynı kart için tekrarlanan IntersectionObserver/scroll bildirimleri parçayı sıfırlamaz. Yeniden başlatma yalnız seçili kart değiştiğinde istenir.

## 3. Geniş müzikal çeşitlilik

İçeriğin kalıcı anahtarı, tam açıklaması, ders ve konu hâlâ temel ses kimliğini oluşturur. Bunun üzerine her yeni kart ziyareti için yeni bir oturum varyasyonu eklenir. Aynı karta geri dönüldüğünde de yeni bir doku üretilebilir; varyasyonlar kalıcı depolamaya yazılmaz.

Yeni parametreler sadece kök notayı değiştirmekle kalmaz; farklı oktav bölgelerini, modları, akor yürüyüşlerini, akor dizilişlerini, arpej yönünü, nota yoğunluğunu, vurgu dağılımını, piyano/yaylı dağılımını ve filtre rengini birlikte değiştirir. Sesler akustik benzeri harmonik tınılarla üretilir; sert kare/testere müzik dalgaları kullanılmaz.

| Alan | V27 havuzu |
| --- | --- |
| Mod / akor şablonu | 11 mod ve 22 akor yürüyüşü; sıra, başlangıç derecesi ve ara akor varyasyonları. |
| Akor dizilişi / melodi | 16 voicing ve 14 melodik kontur; yön, faz ve cümle varyasyonları. |
| Akustik üslup | 8 piyano, yaylı veya karışık doku; farklı ritim ve vurgu dağılımı. |
| Tempo / yoğunluk | Yaklaşık 44–88 BPM; sekiz adımda 2–6 melodi notası. |
| Oktav bölgeleri | Melodi 6 bölge içinde MIDI 45–84; akor 36–79; bas 28–59. |
| Akor değişim aralığı | Üsluba göre 8, 16 veya 24 adım. |

Ziyaret seed'i mümkünse `crypto.getRandomValues` ile alınır; desteklenmezse hafif yerel rastgelelik kullanılır. İçerik ve ziyaret seed'i birlikte deterministik descriptor üretir. Müzikal alan sonlu olduğundan bütün kartların sonsuza kadar matematiksel olarak benzersiz olacağı garanti edilmez; kartlar arasındaki çeşitlilik genişletilmiştir.

Motor bir önceki parçayla kök, mod, oktav bölgesi, doku, tempo, akor süresi ve melodi/akor desenlerini karşılaştırır. En fazla sekiz aday içinden farklılığı daha yüksek olanı seçer; özellikle oktav bölgesi ve akustik üslubun birlikte değişmesini tercih eder. Descriptor önbelleği 64 kayıtla, çalan müzik tek katman ve 24 nota kaynağıyla sınırlıdır.

## 4. Dosya sorumlulukları

| Dosya | Sorumluluk |
| --- | --- |
| `app.js` | `mainFlowAudioAllowed`, `stopFlowAudio`, görünür kartın orijinal fact eşleşmesi, `setFact(fact, {restart})` ve akış izni. |
| `cloze.js` | Gerçekte çalan ortak `FocusAudio` motoru; `setFlowActive`, tek katman ve yankı temizliği, kullanıcı etkileşimi/visibility yönetimi. |
| `audio-dna.js` | Saf parametre üreticisi; `describe(fact, variationSeed)` ve sınırlı descriptor önbelleği. |
| `sw.js` | Yeni dosyaların PWA sürümüne alınması. |

Ana akış motoru bu projede ortak `cloze.js` motoruna bağlı olduğundan yalnız `app.js` dosyasını değiştirmek yeterli değildir. Dört dosya birlikte hazırlanmıştır.

## İnceleme kapsamı

Bu teslimde statik kaynak incelemesi yapıldı. Tarayıcı/telefon çalıştırması, ses dinleme ve otomatik test çalıştırılmadı. Ses seviyesi ve akustik doku gerçek cihazda dinlenerek değerlendirilmedi.

Önceki ses kılavuzları tarihsel referanstır. V27 için güncel davranış ve kurulum bu belgededir.
