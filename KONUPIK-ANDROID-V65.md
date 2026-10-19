# KonuPik · marka ve Android hazırlığı

19 Ekim 2026. Çalışma klasörü: `outputs/KonuPik-android-v65/dersreels`.

## Marka ve korunan yapı

- Kesin uygulama adı **KonuPik**. Kelime logosunda **Konu beyaz**, **Pik #fbbf24**; mevcut yazı ailesi, boyutları, kalınlığı, hizası ve ekran düzeni korundu. Tek erişilebilir ad `KonuPik`.
- Giriş, kayıt, akış, parola yenileme, başlangıç ekranı, rehber, paylaşım, Stüdyo ibareleri, yasal/okuma sayfaları, meta başlıklar ve PWA adı güncellendi.
- KonuPik için beyaz K, kitap çizgisi ve altın tüy içeren özgün vektör simge; web/PWA/iOS ana ekran boyutları ve Android adaptive/legacy tanımları hazır. Düzenlenebilir kaynak `konupik-icon.svg`.
- Mevcut dikey akış, sağdaki dört etkileşim kontrolü, testler ve veri kimlikleri korunur. Soru/içerik dosyaları, oturum ve Supabase bağlantısı, ilerleme kodu ve AdSense ayarları önceki V64 kaynakla karşılaştırıldı. Sikke miktarı, mürekkep ve lig kuralları değiştirilmedi.
- 212 dış kaynaklı medya dosyası aynı baytlarla korundu. Özgün şemalarda ve altı videoda yalnız uygulamaya ait marka etiketi yenilendi; üçüncü taraf görüntülere yeni marka basılmadı. Ses akışı yeniden seslendirilmedi. Değişiklik/hash kayıtları `media-license-brand-v65.json` içinde; özgün hak ve kaynak envanterleri korunur.

## Android

Başlıca değişen kaynaklar: `index.html`, `brand.css`, `brand.js`, `app.js`, `boot-screen.js`, `owl-guide.js`, `manifest.json`, `sw.js`, herkese açık/yasal HTML sayfaları, `konupik-icon.svg` ve türetilen simgeler, uygulamaya ait marka taşıyan medya ve hash envanterleri. Android için `capacitor.config.json`, `native/`, `android/`, `tools/prepare-native.cjs`, `tools/setup-android.cjs`, `tools/configure-android.cjs`, `tools/build-android.cjs`, `package.json` ve kilit dosyası kullanılır. Ayrıntılı eklenen/değişen dosya listesi: `V65-DEGISEN-DOSYALAR.json`.

- Çalışma başında güncel kaynakta Android projesi veya `capacitor.config.json` yoktu; bu görevde oluşturuldu.
- **applicationId / namespace: `com.konupik.app`**, Android etiketi **KonuPik**. Önceki marka için önerilmiş kimlik kullanılmadı. Play Console'da bu kimliğin ayrılmış/yayımlanmış olup olmadığına ve kullanılabilirliğine erişim sağlanmadı; kullanılabilirlik doğrulanmış sayılmaz.
- Capacitor 8.5.3; **compileSdk/targetSdk 36**, minSdk 24, Java 21, Gradle 8.14.3. İlk yerel sürüm kodu 1 / sürüm adı 1.0; Play'de mevcut bir kayıt varsa yüklemeden önce sürüm kodu sahibi tarafından karşılaştırılmalı.
- Gerçek uygulama dosyaları ve Supabase istemcisi yerel `www/` paketine alınır. `server.url` yoktur. Ders akışı, test motoru ve kullanıcı arayüzü pakettedir; başlangıçta yalnız uzak siteyi açan boş kabuk değildir. Hesap eşitleme internet ve mevcut backend'i kullanmaya devam eder.
- Paketlenen Android varlıklarında web AdSense/CMP script'leri yoktur; mobil reklam SDK'sı eklenmedi. Web reklam yayıncı/slot/izin ayarları korunur; ödüllü reklam özelliği kapalı kalır.
- Açılış, sistem çubukları ve native pencere koyu; mevcut KonuPik web başlangıç animasyonu kullanılır. Paylaşım native paylaşım sayfasına, dış HTTPS bağlantıları sistem tarayıcı görünümüne bağlanır. Geri tuşu mevcut katmanları ve sekmeleri gözetir.

## Derleme komutları

```powershell
npm ci
npm run native:prepare
npm run android:bundle
```

`JAVA_HOME` Java 21'i, `ANDROID_HOME` API 36 kurulu SDK'yı göstermeli. Android projesi zaten hazır; tekrar oluşturmak gerekmez. Bilerek sıfırdan oluşturulacaksa `npm run android:init -- com.konupik.app`; mevcut farklı kimlik tespit edilirse araç durur ve sessizce yeniden adlandırmaz.

Bu makinede Java'nın varsayılan geçici soket yolunda `Unable to establish loopback connection / Invalid argument: connect` görüldü. Gerçek, kısa ASCII geçici dizinle küçük Java seçici kontrolü geçti. Yalnız derleme alt süreçleri için şu seçenek kullanılır:

```powershell
$env:KONUPIK_JAVA_TMP = 'C:\Users\Public\KonuPikBuildTemp'
npm run android:bundle
```

Başka makinede sorun yoksa bu seçenek gerekmez. Klasör yalnız geçici derleme dosyaları içindir; içine anahtar/parola koymayın. Sistem ağ ayarı veya güvenlik duvarı değiştirilmedi; JDK modülü yamalanmadı.

### İmza

Bu görevde imza anahtarı, parola veya gizli bilgi üretilmez. `KONUPIK_KEYSTORE`, `KONUPIK_STORE_PASSWORD`, `KONUPIK_KEY_ALIAS`, `KONUPIK_KEY_PASSWORD` ortam değişkenleri ileride sahibi tarafından sağlanırsa release imzası kullanılabilir. Keystore mutlak dosya yolu olmalı; kaynak dosyalarına veya GitHub'a konmaz. Bunlar yokken çıktı **imzasızdır; Play'e yüklenebilir imzalı teslim değildir**.

Beklenen AAB yolu: `android/app/build/outputs/bundle/release/app-release.aab`. Gerçek derleme sonucu ve dosya doğrulaması `V65-DOGRULAMA.json` içine kaydedilir; dosya üretilemediyse üretilmiş sayılmaz.

## Kasıtlı korunan eski referanslar

- `https://lessogro.vercel.app`, `lessogro@gmail.com`, Supabase proje adresi ve mevcut dış kaynak URL'leri.
- `lessogro_*` RPC/şema/table adları, mevcut API yapılandırması ve reklam kimlikleri.
- `Lessogro_*` yerel kayıt anahtarları; `window.Lessogro*`, `lessogro:*` teknik arayüzleri/olayları. Bunları yeniden adlandırmak mevcut kayıtları veya modül bağlantılarını bozabilirdi.
- `@lessogro` dahil kullanıcı/üretici hesap adları ve içerik sahipliği.
- `LicenseRef-Lessogro-Original` gibi özgün lisans tanımları, kaynak dosya yolları, tarihsel sürüm/üretim kayıtları. Üçüncü taraf atıfları değiştirilmedi. Uygulamanın kendi eski marka kredisi arayüzde KonuPik olarak sunulur; kaynak hak kaydı yeniden icat edilmez.

## Kontroller ve yayın öncesi kalanlar

- Mobil Chrome'da 320/390/508 pikselde 36 kart-görünüm kontrolü; görsel yüklenmesi, beyaz/altın logo, sağda dört kontrol, aynı kartta aç/kapat ve dokunma ile kaydırma kontrol edildi. Bunlar Android cihaz testi değildir.
- İki V64 videosu gerçek MP4 ve VTT olarak mobil tarayıcı görünümünde oynatıldı; varsayılan ses kapalı, oynat/durdur ve altyazı çalıştı. Tüm altı videonun marka üst baskısı yenilendi ve dosyalar çözücüyle kontrol edildi.
- Android üretim sonucu ayrıca JSON raporunda. Gerçek cihazda giriş, hesaplar arası geçiş/eşitleme, 2/5 tekrar–3/5 başarı, çevrimdışı açılış, güvenli alanlar ve paylaşım için son kontrol yapılmalıdır. Gerçek kullanıcı hesabıyla oturum açıldığı iddia edilmez.
- Önceki V64 çalışmasının uygulanmamış sunucu güvenlik/katalog hazırlıkları bu marka işi kapsamında tamamlanmış sayılmaz. Bu görevde **Supabase sorgusu/migration çalıştırılmadı**, yeni bir şema gereksinimi oluşturulmadı. Önceki hazırlıkların durumunu V64 raporundan ayırarak değerlendirin.
- Play kimliği kullanılabilirliği, yayın imzası/Play App Signing, gerçek cihaz testi, çalışan canlı silme URL'si ve ilgili önceki Play hazırlıkları doğrulanmadan yayın hazır denmez. Site dağıtımı, Play gönderimi ve kapalı test başlatılmadı.

## Gerçek üretim çıktısı

Android release derlemesi **BUILD SUCCESSFUL**. AAB oluşturuldu; ZIP bütünlüğü, paketlenmiş gerçek uygulama/yerel SDK ve `com.konupik.app` doğrulandı. Çıktı **imzasızdır**. SHA-256: `1c94a3358f909b173cbb2e88cb67698ce4b9837e3664b791b59002ed468f6c81`. Hedef API 36 gereksinimi: https://developer.android.com/google/play/requirements/target-sdk .

Windows kaynak yolunda AGP denetimi için `android.overridePathCheck=true`; tüm Android modüllerinde kurulu Build Tools 36.0.0 kullanılır. Bu makineye ait SDK/geçici dizin ayarları teslim ZIP’ine alınmaz.
