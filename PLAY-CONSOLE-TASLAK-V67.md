# KonuPik — Play Console beyan taslağı

20 Ekim 2026. Konsola gönderilmedi. Bu taslak AAB içeriği ve kaynak incelemesine dayanır; eksik sözleşme ve cihaz kanıtları yerine geçmez.

## Uygulama kimliği ve erişim

- Ad: KonuPik. Paket: `com.konupik.app`. Paket adının Play Console'daki kullanılabilirliği doğrulanmadı.
- Hedef kitle: kullanıcı beyanıyla **16–17 ve 18+**; 13–15 seçilmez. Yaş doğrulaması bulunmuyor.
- IARC: eğitim ve mevcut kullanıcı içeriği/bildirim/engelleme özellikleriyle anket doldurulmalı; derece tahmini yazılmadı.
- İnceleme erişimi: hesap gerektiren test/ilerleme ve onaylı üretici işlevlerini açıklayan yönerge, gerekirse sahibinin oluşturacağı sınırlı inceleme hesabı Play Console'un özel alanına girilmeli. Depoya parola, gerçek oturum veya MFA kodu konmaz.

## Data safety: doğrulanan akışlar ve açık alanlar

| Veri / alan | Gerçek davranış | Taslak / tamamlanması gereken |
|---|---|---|
| E-posta, kullanıcı kimliği, kullanıcı adı | Supabase Auth/hesap işlevleri; hesap oluştururken iletilir | Kişisel bilgiler / e-posta ve kullanıcı kimlikleri; hesap yönetimi ve uygulama işlevi. Zorunlu/isteğe bağlı seçimleri misafir akışıyla birlikte değerlendir. |
| Öğrenme etkinliği | Cevaplar, test sonuçları, ilerleme, etkinlik tarihleri, lig ve kaynak işlemleri sunucuya gider | Uygulama etkinliği / uygulama içi etkileşimler; uygulama işlevi ve kötüye kullanım önleme. |
| Paylaşılan metin, fotoğraf ve isteğe bağlı ses | Yalnız onaylı üretici Stüdyo üzerinden gönderir; JPEG/ses gönderi satırında saklanır, diğer kullanıcılara gösterilir | Kullanıcı içeriği, fotoğraf ve ses kategorilerini gerçek özelliklere göre işaretle. Kullanıcı tarafından seçilen isteğe bağlı paylaşım; gizlilik istisnaları otomatik varsayılmasın. |
| Koşul kabulü, bildirim, engel | Hesap UUID'si, koşul sürümü/zamanı, hedef/neden/açıklama, engellenen hesaplar özel tabloda | Kullanıcı içeriği ve diğer uygulama etkinliği; güvenlik/uyum. Bildirim açıklamasına hassas bilgi eklememe uyarısı var. |
| Beğeni, yorum, kaydetme, avatar | Mevcut uygulamada cihazdaki yerel kayıtlar; hepsi sunucuya yayımlanmıyor | Yerel-only kayıtları sunucu toplaması olarak yanlış beyan etme. Paylaşım özelliğiyle karıştırma. |
| IP ve teknik hizmet günlükleri | HTTPS sağlayıcıları istek bilgilerini işleyebilir; ek analitik/çökme SDK'sı yok | Sağlayıcı günlük içerikleri ve saklama süreleri doğrulanmadı; otomatik “toplanmıyor/paylaşılmıyor” seçilemez. |
| Reklam/cihaz kimliği | Bu Android paketi web AdSense/CMP dosyalarını dışlar; AdMob veya reklam SDK'sı yok | Android reklam beyanını bu **son paket** esas alınarak değerlendirin. Web AdSense başka akıştır. AD_ID izni eklenmedi. |
| Sağlayıcıyla paylaşım | Supabase ve üçüncü taraf medya/hosting talepleri | Google'ın hizmet sağlayıcı istisnasını ancak gerçek sözleşmelerle değerlendirin; “paylaşım yok” kesinleştirilmedi. |
| Aktarım şifrelemesi | Harici API HTTPS; Android cleartext trafiği kapalı | Paket kontrolü yapıldı; gerçek cihaz trafik testi yapılmadı. Uçtan uca şifreleme iddiası yok. |
| Silme | Uygulama içi form ve girişsiz `/hesap-silme`; kullanıcı doğrulamasıyla çalışan RPC kuruldu | Harici URL oturumsuz HTTP 200 kontrol edildi. Gerçek hesap silme denemesi yapılmadı; izole test yapıldı. |

## İzinler ve reklamlar

Birleştirilmiş son manifest kontrol edildi: `INTERNET` ve uygulamanın kendi `com.konupik.app.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` izni var. İkincisi `signature` korumasıyla tanımlı paket içi alıcı güvenlik iznidir; kullanıcıdan kamera/konum gibi çalışma zamanı izni istemez. Kamera, mikrofon, konum, tüm dosyalar veya reklam kimliği izni bu görevde eklenmedi. Sistem dosya seçicisi kullanımı, geniş depolama izni gerektiren bir kayıt gibi beyan edilmez.

Web In-feed `ca-pub-2289264236304057` / `5621596912` korunur. Gösterim veya tıklama sikke vermez. +5 ödüllü reklam kapalıdır; gerçek Ad Manager entegrasyonu yoktur. Webdeki otomatik reklam ayarı sahibinin AdSense panelinden kontrol edeceği ayrı ayardır. İnceleme isteği gönderilmedi.

## Yayın öncesi dışarıdan gereken doğrulamalar

1. Supabase yedek/PITR ve log saklama değerleri; Vercel'in log/işleme ayarları.
2. Kabul edilmiş veri işleme/aktarım belgeleri; hukuki mekanizma ve varsa bildirim yükümlülüklerinin yerine getirildiğine dair kayıt. Genel sağlayıcı DPA sayfası imzalanmış sözleşme kanıtı değildir.
3. Destek e-postası ve harici yedekler için gerçek saklama/silme süreci. Süre uydurulmadı.
4. Veri sorumlusu Oğuzhan Sart adının kullanıcı beyanı olduğu; resmî tam ad belgesi incelenmediği.
5. Sahibinin doğrulayacağı moderatör hesabı ve gerçek kuyruk inceleme/itiraz süreci. Yazılım kurmak insan moderasyonunu başlatmış sayılmaz.
6. Yükleme anahtarı/imza: sahibi güvenli ortamda sağlamalıdır. Anahtar veya parola oluşturulmadı/paylaşılmamalı. İmzasız AAB Play'e yüklenebilir son teslim değildir.
7. Gerçek Android cihaz: kullanıcı bu aşamada cihaz testi yapılamayacağını bildirdi. Başlangıç, giriş/çıkış, test, hesaplar arası eşitleme, video, dosya seçimi, bildirim ve silme uçtan uca denenmeli.
8. Dağıtım ülkelerine göre şifreleme/ihracat soruları ve üçüncü taraf marka/kişilik izinleri gerçek kapsamla değerlendirilir; otomatik muafiyet varsayılmaz.

## En son yapılacak kapalı test

Yukarıdaki teknik/içerik/hak ve imza eksikleri tamamlandıktan sonra hesabın panelindeki geçerli koşullar kontrol edilir. Bu görevde 12 kişi davet edilmedi, 14 günlük test başlatılmadı, üretim erişimi istenmedi. PR birleştirme, site dağıtımı ve Play gönderimi yapılmaz.

## Resmî başvuru kaynakları

- [Google Play Data safety](https://support.google.com/googleplay/android-developer/answer/10787469)
- [Hesap silme şartları](https://support.google.com/googleplay/android-developer/answer/13327111)
- [Kullanıcı içeriği](https://support.google.com/googleplay/android-developer/answer/9876937)
- [Hedef API](https://developer.android.com/google/play/requirements/target-sdk)
- [Supabase kullanıcı silme ve JWT sınırları](https://supabase.com/docs/guides/auth/managing-user-data)
