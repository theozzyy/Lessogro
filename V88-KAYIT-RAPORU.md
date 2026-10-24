# V88 — kayıt e-postası HTTP 500 incelemesi

## Sonuç

**Kök neden kanıtlandı; canlı SMTP düzeltmesinin kaydedildiği ve e-posta
tesliminin çalıştığı henüz doğrulanmadı.** Google SMTP kimlik doğrulamasını
reddediyor. Yerel istemci düzeltmeleri ve üretim varlık derlemesi tamamlandı.
Hesap sahibi SMTP kimlik bilgisini güvenli panelde kendisi güncelleyeceğini
onayladı; kaydettiği veya test yaptığı varsayılmadı.

Yeni kaynak: `outputs/DersKaydir-auth-mail-v88/dersreels`.
V87 kaynakları ve diğer işler geri alınmadı. Kullanıcının sonraki isteğiyle
V88 kaynakları ve metin/JSON kanıtları PR #31 ile
`codex/derskaydir-v88-auth-mail` dalına aktarıldı;
güncel durum `V88-AKTARIM-DURUMU.md` içindedir. Bu görevde
site/Play dağıtımı, canlı SQL/migration, kullanıcı/SMTP ayarı yazması veya
gerçek e-posta gönderimi yapılmadı. Yeni SQL gerekmiyor.

## Tanı kanıtı

- İstemci `SupabaseLeague.signUp` → mevcut tek Supabase JS istemcisi →
  `POST /auth/v1/signup` → Supabase Auth → SMTP. Bu yolda özel Edge Function yok.
- 24 Ekim 2026 23:02 (İstanbul), UTC 20:02:17–20:02:32 arasında beş signup
  isteği HTTP 500 / `unexpected_failure`; her birinde SMTP 535 kimlik reddi.
  Güvenli sağlayıcı ayrıntısı: Google, `Username and Password not accepted`.
- İzinli Auth incelemesinde aynı beş isteğin hedefi için 0 hesap / 0
  doğrulanmış hesap. İlgili hata zaman aralığında oluşturulan hesap sayısı da 0.
  Kişisel hedef adresi ve ham log kaydedilmedi. Diğer başarısız isteklerde hesap
  oluşmayacağı genellenmez; istemciye hesap varlığı sorgusu eklenmedi.
- SMTP oturumunun reddedilmesi kanıtlandı. Hangi gizli değerin yanlış/iptal
  edilmiş olduğu okunmadı. Parola/hak/politika alt ayrımı kesinleştirilmedi;
  şablon veya yönlendirmeyi değiştirmek için kanıt yok.
- Kanıt özeti: `verification-v88/diagnosis.json`. Gizli SMTP yapılandırması
  okunmadı; Auth yapılandırmasını yönetme uç noktası bağlı araçlarda yok.

## Yerelde tamamlanan değişiklikler

| Dosya | Değişiklik |
|---|---|
| `auth-mail.js` | Kayıt ve signup doğrulama resend için ortak tek istek; cihazda 60 saniye bekleme. Yalnız zaman damgası saklanır. Web Locks bulunan tarayıcıda diğer sekmenin gönderimi de kilitlenir. |
| `supabase.js` | Aynı Auth istemcisinde `resend({type:'signup'})`; başarısız/eksik yanıttan başarı veya oturum üretilmez. Mevcut redirect/native paketleme korunur. UI için teknik ayrıntısız güvenli mesaj seçeneği. |
| `app.js` | Açık yeniden gönderme eylemi, butonda kalan süre, devam eden istekte çift gönderim/mod değiştirme engeli, tek kalıcı hata mesajı. Giriş/misafir bekleme süresinde kullanılabilir. |
| `index.html` | Erişilebilir canlı mesaj alanı, resend düğmesi, klavyeyle erişilebilir mod değiştirme düğmesi; guard script sırası. |
| `style.css` | Yalnız Auth alanı için okunaklı sarma, odak ve en az 44 px dokunma alanı. |
| `sw.js` | V88 kabuk sürümü ve yeni guard'ın çevrimdışı varlık listesi. |
| `tools/check-auth-mail-v88.cjs` | Mevcut Node VM/assert yaklaşımıyla ağsız doğrulama; yeni test bağımlılığı yok. |

Sunucunun e-posta hız sınırı yetkilidir. İstemci freni kötüye kullanıma karşı
sunucu güvenliği yerine geçmez; depolama engelliyse aynı sayfa belleğiyle,
Web Locks yoksa o sekmedeki tek istek ve ortak saklanan süreyle çalışır.
500/ağ kopması/429 sonrasında otomatik yeniden gönderme yoktur. E-posta veya
şifre bu yeni frende saklanmaz. Mevcut Auth SDK'nın oturum saklaması değişmedi.

Auth sunucusu zaten kayıtlı adresi açıkça bildirirse giriş/kurtarma yönlendirilir.
Sunucunun hesap varlığını gizlediği başarılı yanıtta “hesap kesin oluşturuldu”
veya “e-posta teslim edildi” denmez; tarafsız doğrulama/giriş açıklaması gösterilir.
E-posta doğrulaması kapatılmadı veya atlanmadı.

## Doğrulama

- **53 işlev kontrolü geçti:** yeni signup doğrulaması, SMTP500, eksik yanıt,
  açık kayıtlı hesap hatası, istemci girdi doğrulaması, 429, bilinmeyen ağ sonucu,
  çift tıklama, signup/resend ortak bekleme, yenileme, diğer sekme kilidi,
  normal giriş/misafir erişimi, kişisel veri saklanmaması, native redirect.
  Kanıt: `verification-v88/auth-checks.json`.
- **8 sentetik başsız Edge ekran kontrolü geçti:** 320, 360, 390, 430 px;
  normal ve %130 metin stresi. Her örnekte tek istek/hata, resend ve bekleme,
  giriş/misafir erişimi, yatay taşma olmaması, dokunma alanları ve aşağıdaki
  bağlantılara kaydırarak erişim kontrol edildi. Kanıt: `verification-v88/layout.json`
  ve yalnız yerelde tutulan `auth-layout.png`. Otomatik aktarım denetimi ekran
  kanıtını kişisel veri riski gerekçesiyle reddetti; görüntü GitHub paketine
  alınmadı. GitHub’daki ekran kanıtı `layout.json` ölçüm sonuçlarıdır.
- Ekran denemesinde gerçek HTML/CSS ve Auth/UI kodu, sahte SDK ile ve dış ağ
  CSP tarafından kapalı çalıştı. `about:srcdoc` için yalnız test redirect'i
  `example.test` oldu; bağımsız genişlik örneklerinin Web Lock adları ayrıldı.
  İlk ortak kilitli denemenin örnekleri birbirini engellemesi üretim kilidinin
  beklenen davranışıydı; test izolasyonu düzeltildi. Gerçek cihaz testi değildir.
- `node tools/prepare-native.cjs` başarılı: uygulama ve Supabase SDK yerelde
  paketli; Auth guard pakete dâhil, mevcut native dönüş URL'si korundu; web
  reklam scripti yok. Değişen JS ve paketlenmiş JS sözdizimi kontrolleri geçti.
  Kanıt: `verification-v88/build.json`. Yeni AAB üretimi bu işin kapsamı değil.

## Canlıda kalan adım

[V88-SMTP-DUZELTME.md](V88-SMTP-DUZELTME.md), önerilen tek ayarı, etkisini,
doğru proje panelini ve sahibinin güvenli işlem adımlarını açıklar.
Kullanıcı “panelde kendim güncelleyeceğim” diye onay verdi. Bu onay kayıt/test
tamamlandı anlamına gelmez. Ayar kaydedilince, ayrıca belirlenmiş test adresi
ve e-posta denemesi izniyle bir deneme yapılmalı; Auth yanıtı, posta kutusuna
teslim ve bağlantı sonrası giriş ayrı ayrı doğrulanmalı. Gerçek kullanıcı
hesabı silinmez veya doğrulanmış sayılmaz. Kayıt süreci bu kontrollerden önce
“canlıda düzeldi” olarak işaretlenemez.

## Resmî kaynaklar

- [Google SMTP hataları](https://support.google.com/mail/answer/3726730?hl=en)
- [Google Uygulama Şifreleri](https://support.google.com/accounts/answer/185833?hl=tr)
- [Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp)
- [Supabase Auth 500](https://supabase.com/docs/guides/troubleshooting/resolving-500-status-authentication-errors-7bU5U8)

Kaynaklar 24/25 Ekim 2026 oturumunda okundu. Eski V67–V87 raporları bu
SMTP hatasının giderildiğine kanıt olarak kullanılmadı.
