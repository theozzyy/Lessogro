# KonuPik · Android Data safety taslağı

20 Ekim 2026. **Console'a gönderilmedi.** Son paket kanıtı `V70-AAB-DOGRULAMA.json`; kod kanıtları aşağıdadır. V67 beyanı bu sürümün doğrulaması değildir. Gerçek cihaz trafiği ve sağlayıcı sözleşmeleri henüz incelenemediğinden form kesinleştirilmemelidir.

Google'ın [Data safety açıklamasına](https://support.google.com/googleplay/android-developer/answer/10787469) göre cihaz dışına aktarılan veriler, uygulamanın kontrol ettiği WebView ve SDK aktarımı dahil değerlendirilir. Yalnız cihazda tutulan kayıtları sunucu toplaması olarak işaretlemeyin. Hizmet sağlayıcı istisnasını sözleşme ilişkisi doğrulanmadan otomatik uygulamayın.

| Form veri grubu | Kaynakta bulunan gerçek akış | Amaç / form notu |
|---|---|---|
| Kişisel bilgiler: e-posta, kullanıcı kimliği, kullanıcı adı | `supabase.js`, `account-sync.js`: Auth ve hesap RPC'leri | Hesap yönetimi, uygulama işlevi; hesap gerektiren özelliklerde gerekli. Misafir kapsamı cihazda ayrıca doğrulanmalı. |
| Uygulama etkinliği / etkileşimler | `account-sync.js`, `cloze.js`: test cevap/sonuçları, ilerleme, günlük etkinlik, lig, sikke/mürekkep işlemleri | Uygulama işlevi ve hile önleme. Sanal bakiye gerçek banka/kart bilgisi değildir; uygulamada ödeme SDK'sı tespit edilmedi. |
| Diğer kullanıcı içeriği; fotoğraflar; diğer ses kayıtları | `studio-service.js`, `app.js`: onaylı üreticinin seçtiği metin/görsel/ses Supabase gönderi satırına iletilir | Kullanıcının isteğiyle paylaşım. Geniş dosya/mikrofon izni yerine sistem dosya seçicisi. Gerçek cihaz seçici testi bekliyor. |
| Diğer etkinlik / kullanıcı içeriği | `safety.js`: koşul kabulü sürümü/zamanı, hedef ve bildirim nedeni/açıklaması, engel kayıtları | Güvenlik, moderasyon ve uyum; bildirimler herkese açık değil. |
| Yerel beğeni, yorum, kayıt, avatar | `app.js`, `storage.js`: cihazdaki kullanıcı kayıtları | Bunların hepsinin başka cihazlara yayımlandığını/senkronlandığını söylemeyin. Android paylaşım eylemi ayrı ve kullanıcı isteğiyle. |
| Teknik istek verileri | Supabase istekleri; dış kaynak bağlantıları ve açılan web sayfalarının barındırılması | IP/istemci bilgisi ve servis günlükleri için gerçek sağlayıcı ayarları doğrulanmalı. IP'den konum türetiliyor mu bilinmiyor; otomatik “konum yok/teknik veri yok” sonucu çıkarılmadı. |
| Reklam/cihaz kimlikleri, ek analitik/çökme SDK'ları | Paket denetimi: web reklam/CMP betikleri ve reklam SDK'sı dışarıda; `AD_ID` izni yok | Bu Android sürümü için reklam beyanı **Hayır taslağı**. Web AdSense ayrı sürüm davranışıdır; ileride mobil reklam eklenirse form yeniden ele alınır. |

## Güvenlik, paylaşım ve silme

- HTTPS API bağlantıları ve Android `usesCleartextTraffic=false`; uçtan uca şifreleme iddiası yok. Cihaz trafiği henüz doğrulanmadı.
- Supabase kişisel verileri işler. Kamuya açık lig adı/puanı ve isteğe bağlı gönderi paylaşımı var. “Hiç veri toplanmıyor/paylaşılmıyor” seçilemez. Sağlayıcı ve kullanıcı isteği istisnalarının uygulanabilirliği ayrıca doğrulanmalıdır.
- Uygulama içi: **Profil → Ayarlar → Hesabımı Sil**. Web: `https://lessogro.vercel.app/hesap-silme`. Güncel anonim HTTP denetimi başarılı; gerçek Auth hesabıyla silme testi yapılmadı.
- Sunucu silme RPC'si güncel parola, yaşayan oturum ve açık onayı denetler. Kullanıcıya ait Storage dosyası varsa temizlik tamamlanmadan reddeder. Bugünkü canlı Storage nesne sayısı 0. Diğer cihaz önbellekleri/yedekler anında temizlenmiş sayılmaz.
- Saklama, PITR/yedek, servis günlükleri, e-posta başvuruları ve dışa aktarımlar için kesin süreler bilinmiyor. Formda uydurma süre veya sertifika yazılmadı.
- Formdaki isteğe bağlı/zorunlu, işleme amaçları, paylaşım istisnaları ve silme yanıtları son cihaz akışı + kabul edilmiş sağlayıcı belgeleriyle sahibi tarafından tamamlanmalı.

## Sağlayıcı/aktarım kanıtı

Supabase `dodrflkwjekldjipgbqd` / Lessogro / **eu-west-2** bugün salt okunur doğrulandı. Bu, günlüklerin/tüm alt işleyenlerin yalnız Londra'da olduğu anlamına gelmez. Dashboard yedekleme bağlantısı giriş ekranına döndü; MCP bölgeyi gösteriyor ancak PITR/log sürelerini sağlamıyor. Vercel proje kayıt bölgeleri, alt işleyenler ve kabul edilmiş DPA/aktarım belgeleri doğrulanamadı. Genel [Supabase yedek belgeleri](https://supabase.com/docs/guides/platform/backups) ve [Vercel log belgeleri](https://vercel.com/docs/logs/runtime), bu projenin plan/ayar/sözleşme kanıtı değildir.

KVKK bakımından kullanılacak aktarım mekanizması sahibince ve gerektiğinde uzmanıyla belirlenmeli. Standart sözleşme kullanılıyorsa imzaların tamamlanmasından itibaren **beş iş günü içinde Kuruma bildirim** yükümlülüğü [Kurum rehberinde](https://www.kvkk.gov.tr/Icerik/8142/Kisisel-Verilerin-Yurt-Disina-Aktarilmasi-Rehberi) açıklanır. Bu projede sözleşme imzalandığı veya bildirim yapıldığı doğrulanmadı.

Veri sorumlusu **Oğuzhan Sart**: sahibi bu görevde tam yasal adını ve geliştirici bilgileriyle uyumunu doğruladı; Console kimlik kaydı bağımsız görülmedi. Destek `lessogro@gmail.com`; yeni alan adı/e-posta uydurulmadı.
