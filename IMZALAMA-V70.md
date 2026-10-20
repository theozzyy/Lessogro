# KonuPik · güvenli yerel release imzalama

Bu teslimde yükleme anahtarı/parola yok. Üretilen AAB **imzasızdır; Play'e yüklenebilir son paket değildir.** Anahtar üretilmedi, kaynak/ZIP/Git'e konmadı.

## Sahibi hazırlayacak

1. Play Console'da `com.konupik.app` ve en yüksek versionCode'u kontrol edin. Kaynakta kod **2** korunur; kullanılabilirliği doğrulanmadı.
2. Mevcut bir Play upload key varsa onu kullanın; uygulama daha önce yayımlandıysa rastgele yeni anahtar seçmeyin. Play App Signing durumunu ve upload sertifika parmak izini Console'dan kontrol edin.
3. Keystore'u proje klasörü ve Git dışında güvenli yerel konumda tutun; şifreli yedeğini ayrı koruyun. Anahtar/parolayı sohbete, `.env` dosyasına, komut geçmişine veya kaynak ZIP'e yazmayın.
4. JDK 21, Android SDK 36, Node >=22.21.1 ve kilitli bağımlılıklar hazırken `JAVA_HOME` / `ANDROID_HOME` ayarlayın. `npm ci` ardından PowerShell'de `./tools/sign-release.ps1` çalıştırın. Script yolu/alias ister, parolaları gizli yerel istemden alır; işlem bitince süreç ortamını eski durumuna döndürür. Keystore oluşturmaz ve ağ/Play gönderimi yapmaz.
5. Gradle mevcut anahtarla `bundleRelease` üretir. Çıktı `android/app/build/outputs/bundle/release/app-release.aab`. Script jarsigner doğrulaması ve ZIP imza bloklarını kontrol eder. Sertifika parmak izini Console'daki **upload** sertifikasıyla ayrıca karşılaştırın; yalnız imza varlığı doğru hesaba ait olduğunun kanıtı değildir.
6. `python tools/inspect-aab.py` gerçek AAB manifestini, dosyaları ve reklam ayrımını denetler. JSON içindeki `cryptographicSignatureVerified` bu salt yapısal aracın kendi sonucu olmadığı için false kalır; jarsigner çıktısını ayrıca saklayın. `V70-DOGRULAMA.json` imzalı yeni pakete göre yeniden oluşturulmalıdır; teslimin imzasız kanıtını elle “true” yapmayın.

Windows derleme yolu Türkçe/uzun olduğunda mevcut Gradle `android.overridePathCheck=true` uyarısı korunur. Java'nın geçici soket dizini için önceden hazırlanmış kısa ASCII dizini `KONUPIK_JAVA_TMP` ile seçilebilir. Gerekirse `KONUPIK_OFFLINE_BUILD=1` yalnız doğrulanmış yerel önbelleği kullanır. `KONUPIK_GRADLE_INIT` yerel önbellek deposunu tanıtan, sahibinin denetlediği init dosyasına yöneltilebilir; makineye özgü yol kaynak yapılandırmasına yazılmaz. Gradle Wrapper doğrudan Java ile, shell komut birleştirmesi olmadan başlatılır.

Play App Signing'de yüklenen AAB upload key ile doğrulanır; kullanıcılara sunulan APK'ları Play'in app signing anahtarı imzalar. Sahibi Console kayıt ve anahtar işlemlerini tamamlamalıdır. [Android imzalama belgesi](https://developer.android.com/studio/publish/app-signing).
