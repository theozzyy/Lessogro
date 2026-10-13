> **Önceki sürümün tarihsel belgesi.** V27 kurulumu ve güncel ses kuralları için `ANA-AKIS-SES-KILAVUZU.md` dosyasını okuyun.

# Lessogro v24 — Müzik ve zengin ses efektleri

## Kurulum

Tam ZIP'teki `dersreels` klasörünün dosyalarını mevcut proje köküne birlikte yükleyin. `index.html` kökte kalır. **Yeni ses dosyası, CDN, npm paketi, reklam SDK'sı veya Supabase SQL işlemi gerekmez.**

V23'ün üzerine yalnız değişiklikleri uygulamak için **`cloze.js`, `cloze.css`, `app.js`, `sw.js` dosyalarını tamamen değiştirin.** Yeni kodu eski dosyaların sonuna ikinci kez eklemeyin. `app.js` içindeki küçük bağlantılar eski kart müziklerinin yeni atmosferle çakışmasını önler ve hoparlörün yalnız efektleri kontrol etmesini sağlar.

`KOPYALA-YAPISTIR.md` bu dört dosyanın tamamını kod bloklarıyla içerir. Kabuk önbelleği `lessogro-v24`; yayından sonra sayfayı yenileyin veya PWA'yı kapatıp açın. Tarayıcı verilerini silmek gerekli değildir; Sikke bakiyesi aynı anahtarlarda kalır.

## İki ayrı kontrol

Ana akışın sağ üstünde ve Test ekranının üst sırasında:

- **Hoparlör:** Yalnız efektleri açar/kapatır. Efektler kapalıyken müzik devam edebilir.
- **Nota:** Yalnız müziği açar/kapatır. Müzik kapalıyken efektler açık kalabilir.
- Düğmeler 44 px dokunma alanı, klavye odağı, erişilebilir açıklama ve `aria-pressed` durumuna sahiptir.
- Altın dolu nokta müziğin çaldığını; içi boş nokta açık tercihin henüz dokunma/yeniden devam etmeyi beklediğini gösterir.

Yeni kurulumda müzik tercihi **açık**, efektler v23'ün mevcut varsayılanı gibi **kapalıdır**. Müzik ilk gerçek dokunma/tıklama veya klavye etkileşiminden önce başlamaz. Test'e geçmek de bu etkileşimi sağlar. Sonraki tercihler `StudyStorage` üzerinden `Lessogro_AudioPrefs_v1` anahtarında saklanır:

```json
{"music":true,"effects":false}
```

Tercihler bu tarayıcıya aittir. Başlangıçta kaydedilmiş ayarın okunması kendi başına ses başlatmaz. Depolama engelliyse mevcut oturum belleği yedeği kullanılır.

## Procedural ambient motoru

Motor **`cloze.js` içinde** bulunur; `window.LessogroAudio` dar bir ortak arayüz sunar. Müzik ve quiz efektleri tek, tembel oluşturulan `AudioContext` içinde ayrı GainNode kanallarını kullanır.

- **64 BPM**, Cmaj7 → Am7 → Fmaj7 → G6 akorları, düşük sesli sinüs/üçgen pad, yuvarlak bas ve seyrek çınlama.
- Alçak geçiren filtre ve kısık sentezlenmiş yankı; MP3 veya impulse-response indirilmez.
- Başlangıç ve yeniden devamda 0,8 saniyelik yumuşak giriş; kapatırken kısa ses sönümü.
- Yalnız çalarken çalışan 100 ms zamanlayıcı, 350 ms ileri nota planlama; her biten oscillator/gain ayrılır.
- Hızlı tuş girişinde tap sesleri sınırlandırılır, eşzamanlı efekt kaynağı sayısı sınırlıdır ve çıkışta kompresör kullanılır.
- İki kanal da kapalıysa kısa sönümden sonra boş context askıya alınır.

Web Audio desteklendiğinde bu sürümde müzik kanalını yeni odak atmosferi yönetir. Müzik düğmesi kapalıysa eski kart Synth'i de çalmaz; hoparlörden efekt açılması müzik başlatmaz. Önceki `Synth`, parça havuzu ve gönderilerin müzik alanları kodda korunur; kart açıklamasında mevcut atmosferin adı gösterilir. Yeni Web Audio motoru desteklenmeyen tarayıcıda nota düğmesi pasiftir ve eski ses yolu kaldırılmamıştır.

Ana akışta karta dokunarak duraklatma müziği de duraklatır. Yeni karta kaydırınca veya başka uygulama sayfasına geçince, müzik tercihi açıksa devam eder. Reels kaydırma ve medya motoru aynı şekilde çalışır.

## Yeni efektler ve tetikleyicileri

| Tür | Ses | Tetikleyici |
| --- | --- | --- |
| `coin` | Üç katmanlı altın/para şıkırtısı | İpucu ücreti başarıyla kesildikten veya demo ödülü başarıyla verildikten sonra. |
| `hint` | Yükselen sihirli çınlama | Başarılı ipucu kullanımında coin sesinin ardından. |
| `combo` | Yükselen kısa başarı melodisi | Doğru seri 3'e ulaştığında ve daha sonraki seri doğrularında. |
| `tap` | Kısa, düşük sesli tıklama | Etkin düğme, harf/şık girişi, Sil ve Kontrol Et; fiziksel klavye girişi de dahil. |
| `ok`, `bad`, `win` | Doğru, yanlış ve tur bitişi | Mevcut quiz akışı; `key` eski çağrılar için tap ile uyumludur. |

`cloze.js` içinde mevcut kullanım korunur:

```js
sfx('coin');
sfx('hint');
sfx('combo');
sfx('tap');
```

Başka modülden gerekiyorsa aynı motor çağrılabilir:

```js
window.LessogroAudio?.sfx('tap');
window.LessogroAudio?.toggleMusic();
```

Sikke/hint ücretleri ve bir soruda tek kullanım korunur. Reklam ödülü v52'de +5 kapalı Ad Manager hazırlığıdır; reklam veya Sikke üretmez. Başarısız işlem para sesi üretmez. Efektler kapalıysa veya uygulama arka plandaysa efekt çalmaz.

## Autoplay ve yaşam döngüsü

- `AudioContext` gerçek kullanıcı etkileşiminde oluşturulur/başlatılır; sayfa açılışında otomatik context veya ses yoktur. Bu yaklaşım [MDN Web Audio önerileri](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices) ve [Chrome Web Audio autoplay açıklaması](https://developer.chrome.com/blog/web-audio-autoplay) ile uyumludur.
- `visibilitychange` / `pagehide`: zamanlayıcı durur ve context askıya alınır. Akor adımı, oscillator durumu ve `currentTime` korunur; eski efekt kuyrukları temizlenir.
- Ön plana dönüş / `pageshow`: önceki etkileşimle açılmış context sürdürülür, aynı müzik konumunda yumuşakça devam eder. Bekleyen suspend/resume işlemleri ve eski Promise sonuçları kontrol edilir; hızlı ekran geçişi müziği yanlış durumda bırakmaz.
- Safari veya işletim sistemi yeniden etkileşim isterse `resume()` hatası sessizce yakalanır; düğmenin bekleme durumu gösterilir ve sonraki gerçek dokunuşta yeniden denenir. Tarayıcı politikasının izin vermediği durumda zorla otomatik ses başlatılmaz.
- Müzik/efekt tercihi kapanmışsa veya uygulama hâlâ arka plandaysa gecikmiş Promise sesi yeniden başlatmaz.

## Değişen dosyalar

| Dosya | Değişiklik |
| --- | --- |
| `cloze.js` | Procedural müzik motoru, ayrı müzik/efekt kanalları, tercihler, üst düğmeler, SFX suite, başarılı Sikke tetikleyicileri ve yaşam döngüsü yönetimi. |
| `cloze.css` | Müzik ve efekt düğmeleri, durum noktaları, küçük ekran ve azaltılmış hareket stilleri. |
| `app.js` | Yeni müzik kanalına geçiş, bağımsız efekt açma olayı, kart duraklatma bağlantısı ve atmosfer adı. |
| `sw.js` | Yalnız kabuk sürümü v23 → v24. |

V23 Sikke/ipucu işleyişi, Supabase puan köprüsü/lig, soru havuzu, maskot, görsel yükleme, beş içerik ön yüklemesi ve PWA ağ davranışı korunur. Önceki ekonomi ayrıntıları `SIKKE-IPUCU-KILAVUZU.md`, bulut kurulumu `SKOR-KOPRUSU-KILAVUZU.md` içinde referans olarak kalır.

Kaynak kod statik olarak incelendi. Bu teslimde ses dinleme, tarayıcı/telefon veya otomatik uygulama testi çalıştırılmadı; Vercel'e yayın ya da Supabase'e yazma yapılmadı.
