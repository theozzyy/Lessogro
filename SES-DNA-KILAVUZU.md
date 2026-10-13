> **Önceki sürümün tarihsel belgesi.** V27 kurulumu ve güncel ses kuralları için `ANA-AKIS-SES-KILAVUZU.md` dosyasını okuyun.

# Lessogro v25 — Her içeriğe özel prosedürel ses DNA'sı

## Kurulum

Tam ZIP içindeki `dersreels` klasörünün dosyalarını proje köküne birlikte yükleyin. `index.html` kökte kalır. **Harici MP3, yeni CDN, npm paketi veya Supabase SQL işlemi gerekmez.**

V24'ün üzerine yalnız bu güncellemeyi uygulamak için:

1. Yeni **`audio-dna.js`** dosyasını ekleyin.
2. **`app.js`, `cloze.js`, `index.html`, `sw.js`** dosyalarını tamamen değiştirin. Eski dosyaların altına ikinci bir motor eklemeyin.
3. `index.html` içinde `audio-dna.js`, `app.js` ve `cloze.js` dosyalarından önce yüklenir. Bu sıra hazır HTML'de ayarlanmıştır.
4. PWA kabuk sürümü `lessogro-v25`; yeni modül çevrimdışı kabuk listesine eklendi. Yayından sonra sayfayı yeniden yükleyin veya PWA'yı kapatıp açın. Tarayıcı kayıtlarını silmeniz gerekmez.

Tam kodlar **`KOPYALA-YAPISTIR.md`** içinde blok olarak ve ayrı dosyalarda hazırdır. V24 `cloze.css` stilleri aynı kaldı; bütün uygulama dosyaları ZIP'te birlikte bulunur.

## Hangi motor değişti?

V24'te gerçekten çalan ortak müzik motoru `cloze.js` içindeki `FocusAudio` idi; `app.js` bu motorla eski Synth'in aynı anda çalmasını engelliyordu. V25, **aynı AudioContext'i** koruyup müzik tarafına kart katmanlarını ekler. `app.js` görünür içerikleri seçip bu ortak motora gönderir; `audio-dna.js` saf parametre üretimidir. İkinci bir AudioContext veya paralel müzik motoru oluşturulmaz.

## 1. İçerik parmak izi

`LessogroSoundDNA.describe(fact)` şunlardan kimlik oluşturur:

- `fact.key`, yoksa `contentKey`, yoksa kalıcı `id`.
- Tam içerik metni; soru kartlarında asıl açıklama metni.
- Ders ve konu adı.
- Metindeki kelime/karakter/rakam sayısı, noktalama ve kelime uzunlukları.

Kimlik, iki 32 bit hash hattı ve dört durumlu SFC32 üzerinden deterministik parametrelere dönüşür. `Math.random()` kullanılmaz. DOM'daki geçici `id_123` kimliği, akış sırası, beğeniler, yorumlar veya puanlar ses kimliğine dahil edilmez. Aynı içerik aynı ses karakterini alır; kalıcı anahtar veya metin değişirse DNA değişir.

Tam normalize edilmiş kimlik, hash'in yanında eşitlik kontrolünde de tutulur; bir hash çakışması iki ayrı kartın önbellek kaydını birleştirmez. Parametre önbelleği en fazla **64 içerik** tutar; localStorage'a metin veya ses verisi yazılmaz.

### İçerikten üretilen parametreler

| Parametre | Değişim |
| --- | --- |
| Kök nota | MIDI 36–47; içerik/kelime/rakam yapısıyla 12 kök nota. |
| Mod | Majör, dorian, lydian, mixolydian, majör/minör pentatonik, aeolian. |
| Akor yürüyüşü | İçeriğe göre seçilen/değiştirilen 4 veya 6 akor derecesi. |
| Akor dizilişi | 3 veya 4 sesli voicing, mod içinde oktav taşıması. |
| Tempo | Yaklaşık 56–76 BPM, küçük ondalıklı varyasyonlar. |
| Arpej/ritim | 8 adımlı içerik deseni, boşluklar, vurgu ağırlıkları ve swing. |
| Ses rengi | Sine/triangle/square arpej; sine/triangle pad, filtre, mikro akort, atak ve hafif pan. |
| Organik değişim | Aynı DNA içinde adım/ölçüye bağlı küçük zamanlama, vurgu ve cümleleme varyasyonları. |

Bir kök nota veya mod başka bir kartta da bulunabilir; müzikal değerlerin sayısı sınırlıdır. İçeriğe özgü olan, bu değerlerin **akor/ritim/tempo/tını/mikro varyasyonlarla birleşimidir**. Sınırsız sayıda kart için bütün seslerin matematiksel olarak farklı olacağı iddia edilmez.

Square dalga daha düşük genlikte ve katmana özel lowpass filtreyle kullanılır; sert bir elektronik tıklama yerine yumuşak bir renk verir.

## 2. Tek görünür kart ve kaynak eşleşmesi

`app.js`, IntersectionObserver sonuçlarının geliş sırasını kullanmak yerine akışın görünen alanından **tek kazanan kart** seçer: en fazla görünen alan, eşitlikte merkeze yakınlık ve mevcut kartın korunması. Kaydırma RAF'i ve gözlemci aynı seçiciyi kullanır; yarım kaydırmada kartlar arasında gereksiz gidip gelme azalır.

- `contentKey` ile orijinal `StudyBank` kaydı bulunur. Normal bilgi kartı, Hızlı Test kartı, profil modalı ve Test sorusu aynı fact için aynı DNA'yı kullanır.
- Rastgele üretilen yanlış Hızlı Test metni, doğru/yanlış işareti veya seçenekler müziği değiştirmez.
- İlk kartın izlenme kaydı ve sonraki beş görselin ön yüklemesi devam eder.
- Profilde tek kart açıldığında onun DNA'sı seçilir; kapanınca görünür akış veya Test kaynağı geri alınır. Kart bulunmayan profil/ekleme alanlarında sakin ortak atmosfer kullanılır.
- Aynı kart tekrar seçilirse müzik sıfırlanmaz veya yeniden crossfade başlatılmaz.

## 3. Yumuşak geçiş ve kaynak sınırı

İçerik değişiminde **0,85 saniyelik equal-power crossfade** uygulanır: eski kartın gain'i kosinüs eğrisiyle azalırken yeni kartın gain'i sinüs eğrisiyle yükselir. Kartların kök notası, modu, filtresi ve arpeji kendi katmanında çalışır.

- Aynı anda en fazla **iki müzik katmanı** bulunur.
- Yeni bir kaydırma devam eden fade'in ortasında gelirse motor yalnız en güncel DNA isteğini saklar. Fade bitince bu karta geçer; hızlıca geçilip gidilen ara kartlar ses kaynağı yığını oluşturmaz. Bu durumda son kartın geçişi mevcut fade'in bitişine kadar kısa süre bekleyebilir.
- Eski katmanın temizleme zamanı `AudioContext.currentTime` ile kontrol edilir. Askıya alınmış context sırasında duvar saatiyle fade bitmiş gibi eski ses kesilmez.
- Her katmanın en fazla 32 oscillator kaynağı; efekt kanalının en fazla 40 kaynağı vardır. Biten sesler, eski katman filtre/gain/pan düğümleri ayrılır.
- Son 24 içeriğin yalnız müzikal adımı ve sonraki vuruş aralığı bellekte tutulur; cache içinde oscillator veya AudioNode saklanmaz.
- Manuel kapatıp hemen açarken eski bekleyen katmanlar yeni katman oluşmadan temizlenir. SFX ortak context'te ayrı bus üzerinde kalır.

Crossfade gain eğrileri [AudioParam.setValueCurveAtTime](https://developer.mozilla.org/en-US/docs/Web/API/AudioParam/setValueCurveAtTime) kullanır.

## 4. Kontroller, autoplay ve arka plan

V24'ün kontrolleri aynı kaldı:

- **Nota düğmesi:** İçeriğe özel müziği açar/kapatır.
- **Hoparlör:** Yalnız efektleri açar/kapatır; hoparlör kapalı olsa da açık müziğin DNA'sı kaydırmayla değişir.
- Karta dokunarak duraklatma hem görüntü hem müziği duraklatır. Duraklatılmış karta başka sekmeden dönüşte durum korunur.
- İlk gerçek dokunma/tıklama/klavye etkileşiminden önce ses başlatılmaz. Saklı tercih tek başına autoplay yapmaz.
- `visibilitychange` / `pagehide`: zamanlayıcı durur, context askıya alınır. Müzik adımları, oscillator durumu ve devam eden crossfade eğrileri korunur; eski efekt kuyrukları temizlenir.
- Geri dönüşte aynı ses konumundan devam edilir. Bekleyen suspend/resume işlemleri ve eski Promise sonuçları kontrol edilir. Safari yeniden dokunma isterse motor sessizce bekler ve sonraki gerçek dokunuşta tekrar dener.

[AudioContext.suspend](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/suspend), ses bağlamının zamanını askıya almak için kullanılır. V24'ün müzik/efekt tercih anahtarı `Lessogro_AudioPrefs_v1` korunur.

## API ve örnek entegrasyon

```js
const fact = StudyBank.facts[0];
const dna = LessogroSoundDNA.describe(fact);
// dna.root, dna.mode, dna.bpm, dna.progression, dna.arp, dna.wave ...

window.LessogroAudio?.setFact(fact); // Yalnız hedefi seçer; autoplay kilidini aşmaz.
window.LessogroAudio?.setMediaPaused(false);
const current = window.LessogroAudio?.currentDNA();
```

`setFact` her kaydırmada ses motoru yaratmaz. Mevcut scheduler gerekliyse yeni katmana yumuşak geçiş yapar. Aynı fact'ta no-op'tur. Mevcut `sfx('coin'/'hint'/'combo'/'tap'/'ok'/'bad'/'win')` ve `window.LessogroAudio.sfx(...)` arayüzleri korunur.

## Dosyalar

| Dosya | Değişiklik |
| --- | --- |
| `audio-dna.js` — yeni | Saf hash/SFC32 tabanlı içerik descriptor'u ve 64 içeriklik LRU. |
| `cloze.js` | Ortak motorda içeriğe özel iki katman, arpej/akor üretimi, crossfade, ses adımı cache'i ve `setFact` API'si. |
| `app.js` | Tek görünür kart seçimi, `contentKey` → asıl fact eşleşmesi, modal/duraklatma/sekme dönüşleri. |
| `index.html` | `audio-dna.js` yükleme sırası. |
| `sw.js` | Kabuk v25 ve yeni modülün çevrimdışı listesi. |

`facts.js`, medya motoru ve görsel fallback'ler, ders filtreleri, Sikke/ipucu, zengin efektler, lig/Supabase ve mevcut PWA ağ davranışı korunur. Reklam simülasyonu v52'de kaldırıldı; +5 ödüllü reklam hazırlığı kapalıdır ve ödül vermez. Önceki sürüm açıklamaları `SES-ATMOSFER-KILAVUZU.md`, `SIKKE-IPUCU-KILAVUZU.md` ve `SKOR-KOPRUSU-KILAVUZU.md` içinde referans olarak kalır.

Kaynak kod statik olarak incelendi. Bu teslimde ses dinleme, otomatik uygulama veya telefon/tarayıcı testi çalıştırılmadı; Vercel'e yayın ya da Supabase'e yazma yapılmadı.
