> **Önceki sürümün tarihsel belgesi.** V27 kurulumu ve güncel ses kuralları için `ANA-AKIS-SES-KILAVUZU.md` dosyasını okuyun.

# Lessogro v26 — Sıcak piyano ve yaylı atmosferi

## Kurulum ve eksiksiz kodlar

ZIP içindeki `dersreels` klasörünün dosyalarını mevcut projenizin köküne birlikte yükleyin. `index.html` kökte kalır.

V25 üzerine yalnız ses güncellemesini uygulamak için aşağıdaki dört dosyayı **tamamen değiştirin**:

1. `audio-dna.js`: içeriğe özel akustik parametreler.
2. `cloze.js`: ortak Web Audio motoru, akustik tınılar, zarflar, filtre ve oda yankısı.
3. `app.js`: görünür kartın ses DNA'sını seçen mevcut köprü; müzik etiketinde “Piyano & Yaylılar” yazısı.
4. `sw.js`: önbellek adı `lessogro-v26`.

Tam dosya kodları `KOPYALA-YAPISTIR.md` içinde hazırdır. Kodları eski motorun altına eklemeyin; dosyaları değiştirin. V25'in `index.html` dosyasında `audio-dna.js` zaten `app.js` ve `cloze.js` öncesinde yüklenir. CSS ve HTML değişikliği gerekmez; hazır tam paket bu dosyaları da içerir.

Yayından sonra sayfayı yeniden yükleyin veya PWA'yı kapatıp açın. Bu güncelleme için kullanıcı verilerini silmek, yeni Supabase SQL çalıştırmak, npm paketi kurmak veya MP3 indirmek gerekmez.

## 1. Gerçekte çalan motor

Ana akış ve Test ekranı `cloze.js` içindeki **aynı `FocusAudio` motorunu** kullanır. `app.js` görünür kartı seçer ve `window.LessogroAudio.setFact(fact)` ile motoru besler. Ses bağlamı sayısı artırılmadı; eski akış Synth'i bu ortak motor etkinken paralel çalışmaz.

V26 müzik kanalının ham dalga seçimini **harmoniklerle oluşturulmuş `PeriodicWave`** tınılarıyla değiştirir. Buradaki piyano ve yaylılar, kayıt veya gerçek çalgı örneklemesi değil, Web Audio ile üretilen akustik benzeri tınılardır. Efektlerin mevcut `coin`, `hint`, `combo`, `tap`, `ok`, `bad`, `win` davranışları devam eder.

## 2. Akustik tını ve yumuşak zarf

### Piyano benzeri nota

- Temel sesin üzerine giderek zayıflayan sekiz harmonik eklenir.
- Başlangıç genliği sıfırdır; yaklaşık **35–85 ms** içinde yumuşakça yükselir.
- Nota **3–5 saniye** içinde eriyerek söner; yüksek frekanslar nota yaşlandıkça süzülür.
- Zarf son 30 ms'de tam sıfıra iner, osilatör sonra durur. Ses düğümleri de bağlantıdan çıkarılır.

### Yaylı benzeri akor ve nota

- Yumuşak harmonik profili, **1,2–2,4 saniyelik** yavaş yükseliş ve **2–3,5 saniyelik** release kullanılır.
- Akorlar hafif zaman farkıyla açılır; seslerde küçük mikro akort ve stereo konum farklılıkları vardır.
- Yeni akor için önceki akora yakın bir oktav seçilir. En fazla beş yarım seslik yakın değişimlerde frekans yumuşakça kayar; büyük değişimler katman geçişiyle karışır.

Dalga profilleri ses bağlamı başına en fazla 16 girişli bir önbellekte tutulur. Her harmoniğe ayrı osilatör açılmaz; bir nota tek osilatör, filtre ve gain kullanır. `PeriodicWave` varsayılan normalizasyonuyla çalışır. API ayrıntısı: [MDN — createPeriodicWave](https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/createPeriodicWave).

## 3. Sıcak filtre ve hafif oda yankısı

Müzik zinciri:

```text
Harmonik osilatör → nota low-pass → nota zarfı
  → karta özel low-pass / hafif pan → kart crossfade gain
  → ortak 1400 Hz low-pass
  ├─ kuru müzik ───────────────────────┐
  └─ Convolver → 1200 Hz low-pass → .14 wet gain
                                      → müzik gain → master → limiter → çıkış
Mevcut SFX ───────────────────────────→ efekt gain → master
```

Kart filtresi içeriğe göre **680–1250 Hz** aralığında belirlenir. Yeni kartın filtresi, eski kartın o anki kesim frekansından başlar ve yeni değerine **1,8–3 saniyede** yaklaşır. Nota filtresi de sönüm boyunca tizleri azaltır; filtre rezonansı düşük tutulur.

**1,8 saniyelik stereo oda impulse response'u** ses bağlamı oluşturulurken bir kez bellekte üretilir. 48 kHz için ham tampon yaklaşık **0,7 MB** tutar; diske, localStorage'a veya PWA önbelleğine yazılmaz. Ağdan ses dosyası indirilmez. Yankı hattı kurulamazsa kuru müzik yolu hazırdır. Yankı ve kuru ses aynı müzik gain'inden geçer; müzik kapatıldığında yankı da söner. [MDN — ConvolverNode](https://developer.mozilla.org/en-US/docs/Web/API/ConvolverNode).

## 4. Seyrek ritim ve akışkan kart geçişi

| Özellik | V26 davranışı |
| --- | --- |
| Tempo | İçeriğe göre yaklaşık 48–64 BPM. |
| Melodi | Sekiz adımda 2–4 yumuşak nota; hafif swing, küçük zamanlama ve vurgu farkları. |
| Akor değişimi | İki ölçüde bir, yaklaşık 7,5–10 saniyede bir. Release'ler üst üste akar. |
| Perde aralığı | Melodi MIDI 52–76; akor 45–72; bas 34–52. |
| Kart crossfade | 1,8 saniyelik sinüs/kosinüs gain eğrileri. |
| Müzik açılışı | Ortak müzik gain'i 1,2 saniyede düşük seviyeye yükselir. |
| Müzik kapatma | Mevcut gain korunup yumuşak hedef sönümü uygulanır; eski katmanlar 600 ms sonra temizlenir. |

Hızlı kaydırmada en fazla iki kart katmanı çalışır. Devam eden geçiş sırasında yeni kart gelirse motor son isteği tutar; geçiş bitince bu karta yönelir. Ara kartlar için sınırsız ses düğümü açılmaz. Her katmanın ses sayısı en fazla 24'tür.

Kapatma sırasında `cancelAndHoldAtTime` destekleniyorsa mevcut gain değeri korunur; desteklenmeyen tarayıcıda değer alınıp otomasyon yeniden kurulur. Yumuşak hedef sönümü için [MDN — setTargetAtTime](https://developer.mozilla.org/en-US/docs/Web/API/AudioParam/setTargetAtTime) kullanılır.

## 5. Kartın ses DNA'sı ve kontroller

V25'in kart kimliği korunur: kalıcı anahtar, tam açıklama metni, ders ve konu iki hash hattından deterministik parametrelere dönüşür. Kelime yapısı, rakamlar ve noktalama ritim/tempo seçimlerine katılır. Geçici DOM kimliği, sıralama ve beğeniler bu kimliğe dahil edilmez.

V26 bu kimlikten kök, mod, akor yürüyüşü, seyrek melodi, piyano/yaylı rengi, filtre ve zarf sürelerini üretir. Müzikte `Math.random()` kullanılmaz. Aynı içerik aynı ses karakterini alır; farklı içerikler yeniden seed edilir. Kökler/modlar sonlu olduğundan başka kartlarda tekil değerler tekrar edebilir; birleşik karakter çeşitlendirilir.

- Müzik ve efekt düğmeleri bağımsızdır; tercihler mevcut küçük ayar kaydında saklanır.
- Ses yalnız güvenilir kullanıcı dokunuşu/tıklaması/tuşu sonrasında açılır.
- Sekme gizlenince `AudioContext.suspend()` kullanılır. Ses zamanı ve akor/nota zarfları dondurulur; görünür olunca mevcut durum yumuşak gain açılışıyla devam eder.
- Safari tekrar kullanıcı etkileşimi isterse motor sessizce bekler.
- Görünür kart seçimi, Hızlı Test'in orijinal fact eşleşmesi, profil kartları ve Test sorularının DNA köprüsü korunur.

## Korunan uygulama parçaları ve inceleme kapsamı

Sikke/İpucu, quiz/boşluk doldurma, skor köprüsü, Supabase/lig, içerik havuzu, görseller ve sonraki beş görselin ön yüklemesi aynı sürümden taşındı. Reklam simülasyonu v52'de kaldırıldı; +5 ödüllü reklam hazırlığı kapalıdır ve ödül vermez. PWA'nın kabuk politikası aynı; önbellek adı güncellendi.

Bu teslimde **statik kaynak incelemesi** yapıldı. Tarayıcı/telefon çalıştırması, ses dinleme ve otomatik test çalıştırılmadı. Akustik tını algısı ve gerçek cihaz ses seviyesi dinlenerek değerlendirilmedi.

Önceki sürümlerin `SES-DNA-KILAVUZU.md` ve `SES-ATMOSFER-KILAVUZU.md` belgeleri tarihsel referanstır; V26'nın güncel kurulumu ve ses parametreleri bu belgededir.
