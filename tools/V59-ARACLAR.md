# V59 kaynak araçları

Web uygulaması statik dosyalardan çalışır. Bu üretim ve test araçlarının paketleri uygulamanın çalışma zamanı bağımlılığı değildir.

## Arayüz denetimi

Node.js, Playwright ve yerel Google Chrome gerekir. Testler gerçek CSS/JS dosyalarını kullanır; hesap, depolama, paylaşım ve gözlemci çağrıları yerel test ortamında taklit edilir. İstekler sanal yerel alan adına yönlendirilir; canlı hesabın verileri kullanılmaz.

Uygulama kökünde `node tools/tests/verify-v59.cjs` çalıştırılır. Playwright paketi Node modül çözümlemesinde bulunmalıdır. Sonuçlar `verification-v59/` içine yazılır. `LESSOGRO_MEDIA_ONLY=1` yalnız sosyal/medya/video bölümünü çalıştırır; tam kabul testi için bu değişken tanımlanmamalıdır.

## Görsel kaynağı indirme

`node tools/download-media-v59.cjs` için sharp paketi gerekir. Yalnız açıkça belirlenmiş Commons dosyalarını indirir, kaynak dosyanın SHA-1 değerini denetler, 1600 piksele orantılı ölçekler ve kaynak envanterini yazar. Kamu malı/CC0/CC BY dışında dosyayı otomatik onaylamaz. Kullanım bağlamı ve ek hak incelemesinin yerine geçmez.

## Yeni video kaynağı

`python tools/render-video-v59.py --model-dir /yerel/model-klasoru --work-dir /yerel/gecici-klasor`

Model dizini `glow-tts/` ve `hifigan/` alt klasörlerinde resmî Türkçe Coqui model dosyaları ve config.json içermelidir. [Model listesi](https://github.com/coqui-ai/TTS/blob/dev/TTS/.models.json). Bu model kayıtları MIT’dir; ağırlıklar ZIP içinde dağıtılmaz. Python tarafında TTS.api uyumlu Coqui, torch, numpy, soundfile, Pillow ve imageio-ffmpeg gerekir. Windows Arial/Arial Bold raster yazı çıktısı kullanılır; font dosyası dağıtılmaz. Model yükleme uyumluluğu Python/torch/Coqui sürümüne bağlıdır.

Bu teslimde ses/video gerçekten yerel mevcut Coqui ortamıyla üretildi. Paketlenmiş taşınabilir komutun farklı bir Python ortamında kurulumunun denendiği iddia edilmez. Çıktı dosyaları hazırdır; uygulamayı kullanmak için yeniden üretmek gerekmez.

Ses yalnız `v56-fizik-t01-q4` Lessogro dersi ve ona bağlı video içindir. Başka proje, kullanıcı veya içerikte kullanılmaz. Görseller özgün kod çizimidir; gerçek deney görüntüsü değildir. Üçüncü taraf ses, video veya müzik eklenmez.
