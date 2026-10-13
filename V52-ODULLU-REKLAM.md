# V52 ödüllü reklam incelemesi

## Uygulanan dosyalar

- `dersreels/rewarded-ad-config.js`: Planlanan ödülün tek kaynağı `rewardCoins:5`; `enabled:false`. Sağlayıcı `google-ad-manager`, biçim `rewarded`; gerçek reklam yolu ve doğrulama sözleşmesi bilinmediği için `null`.
- `dersreels/rewarded-ads.js`: Ayrı adapter için `registerProvider`, `unregisterProvider`, `status`, `request` arayüzü. Bu sürüm adapter metotlarını çağırmaz; reklam SDK'sı/ağ/ücret/ödül/uydurma makbuz üretmez. `request` her zaman kapalı durumunu ve sıfır ödülü döndürür. Bayrağı tek başına değiştirmek entegrasyonu açmaz.
- `dersreels/cloze.js`: +5 etiketi yapılandırmadan gelir. Düğme pasif görünür ve `aria-disabled=true` bildirir; odaklanıp basıldığında yalnız “Ödüllü reklamlar Ad Manager yapılandırması tamamlandığında açılacak.” bilgilendirmesi açılır. Kapatma ve Escape normal uygulamaya döner. Gerçek olmayan 2,5 saniyelik reklam simülasyonu, geri sayım, reklam başlangıç/ödül RPC çağrıları ve yerel cüzdan artışı kaldırıldı. Yetersiz ipucu bakiyesinde çalışan bir reklam ödülü vaat edilmez.
- `dersreels/cloze.css`: Yalnız kapalı düğme görünümü; reklam eylemi hover/active vurgusu uygulanmaz.
- `dersreels/account-sync.js`: `ad_start`/`ad_claim` doğrudan istekleri `REWARDED_ADS_DISABLED` ile reddedilir. Daha önce depolanmış simülasyon işlemleri kuyruktan okunmaz ve `flush` sırasında sunucuya gönderilmez. Test, günlük giriş, harcama, mürekkep, geçmiş ve etkinlik işlemleri aynı şekilde kalır.

AdSense dosyalarına dokunulmadı. İn-feed `ca-pub-2289264236304057`, `5621596912`, `fluid` ayrı akışındadır; bu düzenlemede hiçbir In-feed gösterimi veya tıklaması cüzdana bağlanmadı. Ortak head yükleme sırası rewarded config → rewarded adapter → cloze olmalıdır. Service Worker kabuğunda da bu iki yeni yerel dosya yer almalıdır.

## Mevcut sunucu sınırı — çözülmüş gibi sunulmamalı

Eski SQL kaynaklarında `lessogro_account_operation` içindeki `ad_start`/`ad_claim`, sağlayıcının ödül doğrulaması yerine yalnız bir başlangıç kaydı ve 2,5 saniye geçmesini denetler; başarıda 10 Sikke verir. Örnek kaynak: `outputs/Lessogro-gercek-infeed-v50/CEVAP-ICERIK-GOCU.sql`, `elsif p_kind='ad_claim'` bölümü. Aynı yaklaşım HESAP-ESITLEME/LIG migration kaynaklarında da bulunur.

Yeni istemci bu yola ulaşmaz. Ancak istemci engeli sunucu yetkilendirmesi değildir; bu eski RPC canlı veritabanında aynı şekilde kuruluysa oturum açmış kullanıcı doğrudan çağırabilir. Canlı SQL tanımı bu görevde incelenmedi; canlı backend'in kesin olarak kapandığı iddia edilemez. Kullanıcı Supabase şeması/migration değişikliğini yasakladığı için SQL değiştirilmedi. Özelliği etkinleştirmeden önce eski simülasyon dalları server tarafında kapatılmalı/değiştirilmeli ve gerçek doğrulama gerektiren işlem kurulmalıdır.

## Daha sonra gereken gerçek bilgiler ve tasarım

1. Kullanıcının gerçek Ad Manager ağı, web için ödüllü reklam birimi yolu, ilgili envanter/talep ve hesap onay/yapılandırması. Şu an bunlar bilinmiyor; kimlik üretilmedi ve hesap bağlantısı yapılmadı.
2. Web `REWARDED` biçimi için cihaz/sayfa destek denetimi. Desteklenmeyen format başka reklam formatıyla taklit edilmemeli.
3. Açık kullanıcı seçimi, sunumdan önce ödülün açıklanması, reddetme/kapatma ve boş reklam durumunda ücretsiz kullanımın devamı; mevcut izin tercihlerine uygun reklam hazırlığı.
4. Yalnız aynı gerçek ödüllü slotun Google `rewardedSlotGranted` olayı grant işaretidir. `rewardedSlotClosed`, reklam tıklaması, yalnız `rewardedSlotVideoCompleted`, süre ölçümü veya In-feed olayı ödül kanıtı sayılmaz. Görsel/display rewarded formatı da olabilir; bütün reklamları video gibi varsaymamak gerekir.
5. Tarayıcı event'i tek başına güvenilir sunucu kanıtı değildir. Ad Manager web kurulumu için kullanılabilir doğrulama/kanıt mekanizması gerçek servis koşullarıyla ayrıca belirlenmelidir; AdMob SSV desteği web GPT için varmış gibi varsayılmamalıdır. Doğrulanmış kimlik ve makbuz sözleşmesi tamamlanmadan flag açılmamalı.
6. Mevcut Supabase hesap sistemi üzerinde UID, sunucu üretimli niyet, doğrulanmış tekil sağlayıcı makbuzu, miktarı sunucunun belirlemesi, aynı makbuz için benzersiz kayıt, cüzdan/işlem geçmişinin tek atomik transaction içinde +5 kaydı. Yinelenen istek/çift event aynı sonucu döndürmeli; yeniden grant olmamalı. Başka kullanıcının makbuzu kabul edilmemeli.
7. Ödül yalnız Lessogro içinde aynı hesapça kullanılmalı; aktarım/nakit dönüştürme yolu eklenmemeli. Gerçek akış ve veriler gizlilik metnine eklenmeden etkinleştirilmemeli.

## Resmî kaynaklar

- Google GPT web rewarded örneği: https://developers.google.com/publisher-tag/samples/display-rewarded-ad
- Olayların anlamı: https://developers.google.com/publisher-tag/reference?hl=en
- Ad Manager web rewarded kurulum: https://support.google.com/admanager/answer/9116812?hl=en
- Ödül politikası: https://support.google.com/admanager/answer/7496282?hl=en

## Doğrulama kapsamı

Kaynaklar okundu ve değişiklikler elle incelendi. Kullanıcı isteği ve root görevi gereği test eklenmedi/çalıştırılmadı. Deployment, gerçek/sahte reklam gösterimi, tamamlanma isteği, ödül işlemi, Ad Manager hesabına bağlantı veya SQL değişikliği yapılmadı.
