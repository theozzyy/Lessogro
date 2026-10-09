# Lessogro v29 — Şifremi Unuttum / Yeni Şifre

Bu sürüm, son teslim edilen **v28 günlük Sikke ödüllü proje** üzerine hazırlandı. ZIP içindeki `dersreels` klasörünün dosyalarını sitenin köküne birlikte yükleyin. `index.html` kökte kalmalı.

## Dosyalar

| Dosya | İşlem | İçerik |
| --- | --- | --- |
| `password-reset.js` | Yeni | ES module; sıfırlama isteği, yeni şifre, yüklenme ve hata durumları, modal olayları. |
| `password-reset.css` | Yeni | Koyu Zinc / Amber görünüm; mobil yükseklik, klavye odağı ve hareket azaltma desteği. |
| `index.html` | Değiştir | Giriş bağlantısı, iki modal, bildirim, CSS ve module etiketleri. |
| `supabase.js` | Değiştir | Ortak Auth dinleyicisinde `PASSWORD_RECOVERY`; erken yakalama ve aynı sekmede yenileme desteği. |
| `app.js` | Değiştir | Giriş moduna göre bağlantı görünürlüğü; recovery sırasında normal hesap yüklemesini bekletme; modallar açıkken akış sesini durdurma. |
| `sw.js` | Değiştir | `lessogro-v29` önbelleği ve iki yeni dosyanın uygulama kabuğuna eklenmesi. |

`KOPYALA-YAPISTIR.md`, HTML ekleme noktalarını ve güncellenen JavaScript/CSS dosyalarının **tamamını** içerir. Eski `app.js` veya `supabase.js` dosyasının altına ikinci kopya eklemeyin; ilgili dosyayı değiştirin.

## Supabase panelindeki ayarlar

**Authentication → URL Configuration** içinde:

- Site URL: `https://lessogro.vercel.app/`
- Redirect URLs: `https://lessogro.vercel.app` ve `https://lessogro.vercel.app/`
- Yerelde geliştiriyorsanız kullandığınız HTTP localhost adresini ayrıca izin listesine ekleyin; örneğin `http://localhost:5500` ve `http://localhost:5500/`.

Kod doğrudan `redirectTo: window.location.origin` gönderir. İzin verilen dönüş adresi bu değerle eşleşmelidir. [Supabase — Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls).

Mevcut `config.js` içindeki publishable key ve Supabase URL kullanılır. Yeni istemci, SQL tablosu veya lig politikası gerekmiyor. ES module ve Auth dönüşü için projeyi HTTP/HTTPS üzerinden sunun; `file://` üzerinden açmayın.

## Akış

1. **Giriş Yap** görünümünde `Şifremi Unuttum?` bağlantısı açılır. Girişte yazılmış e-posta varsa modalda hazır gelir.
2. E-posta doğrulanır. Gönderim sırasında kontroller pasif olur ve **Gönderiliyor...** görünür.
3. `supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin })` çağrılır. Yanıt, hesap varlığını açıklamayan bir mesajla gösterilir; e-posta teslimi ayrıca doğrulanmış sayılmaz. [Supabase — resetPasswordForEmail](https://supabase.com/docs/reference/javascript/auth-resetpasswordforemail).
4. E-postadaki bağlantı uygulamayı açınca SDK `detectSessionInUrl: true` ile oturumu işler. `supabase.js` içinde `PASSWORD_RECOVERY` yakalanır ve yeni şifre modalı açılır. Yalnız URL'ye `type=recovery` yazmak, şifre güncelleme izni vermez. [Supabase — onAuthStateChange](https://supabase.com/docs/reference/javascript/auth-onauthstatechange).
5. En az **6 karakter** ve iki alanın eşleşmesi kontrol edilir. Doğrulanmış recovery oturumundaki kullanıcı için `supabase.auth.updateUser({ password: newPassword })` çağrılır. Supabase projesi daha güçlü/uzun parola istiyorsa hata açıklanır. [Supabase — updateUser](https://supabase.com/docs/reference/javascript/auth-updateuser).
6. Başarıyla güncellenince modal kapanır, başarı bildirimi görünür, recovery işareti silinir ve normal hesap yüklemesi devam eder.

## Auth olay sırası

Mevcut uygulama klasik scriptler ve özel CSS kullanıyor. Yeni UI dosyası `type="module"` olarak yüklenir ve `SupabaseLeague.getClient()` üzerinden aynı istemciye bağlanır. Diğer dosyaları module'a dönüştürmek gerekmez.

Auth dinleyicisi `createClient()` sonrasında hemen kurulur. UI modülü geç yüklense bile recovery durumu ortak serviste tutulur. `onAuthStateChange` callback'i senkrondur; burada `getSession`, RPC veya `updateUser` beklenmez. UI olayı `setTimeout(..., 0)` ile callback dışına taşınır; şifre güncelleme ayrı form gönderiminde yapılır. [Supabase — Auth callback içinde bekleyen API çağrıları](https://supabase.com/docs/guides/troubleshooting/why-is-my-supabase-api-call-not-returning-PGzXw0).

Recovery devam ederken otomatik normal giriş ve lig profili yüklemesi bekletilir. Giriş örtüsü açık tutulur; eski cihaz hesabına günlük Sikke bonusu bu aşamada tetiklenmez. Akış tamamlanınca hesap tekrar yüklenir.

## Yenileme, iptal ve URL temizliği

- `Lessogro_PasswordRecovery_v1` anahtarı **sessionStorage** içinde yalnız `{ userId }` tutar. Şifre/token bu anahtara yazılmaz. Supabase'in mevcut oturum depolaması kullanılır.
- Aynı sekmede yenileme yapılırsa işaret mevcut Auth kullanıcı kimliğiyle eşleştirilir; uyuyorsa yeni şifre modalı geri gelir.
- Yeni bağlantıda önceki işaret geçersiz sayılır. Normal, başka bir hesabın oturumu yeni bağlantının yerine kullanılamaz.
- Oturum kapanır veya başka kullanıcıya geçerse eski form temizlenir. Geçersiz/süresi dolmuş bağlantıda yeni e-posta isteği sunulur.
- Recovery modalını **Şimdi değil**, Escape veya arka planla kapatmak şifreyi değiştirmez. Doğrulanmış Supabase oturumu açık kalır; normal hesap yüklemesi devam eder.
- Başarı veya iptalde hash temizlenir. `history.replaceState()` ile `window.location.hash = ''` sonucuna ulaşılır; geçmişe ek kayıt eklenmez. Recovery hata query alanları kaldırılır, diğer query parametreleri korunur.

## Arayüz

HTML'de Tailwind utility sınıfları bulunur. Son proje Tailwind yüklemediği için `password-reset.css` aynı görünümü sadece `.pw-*` bileşenlerinde sağlar. Yeni Tailwind CDN veya global reset gerekmez.

Native `<dialog>` klavye odağını modalda tutar ve diğer alanların dokunmasını engeller. Label, canlı durum mesajı, Escape, 44–48 px dokunma hedefleri, 16 px input yazısı, safe area, küçük ekran kaydırması ve hareket azaltma desteği hazırdır. İşlem sürerken kapatma ve ikinci gönderim engellenir; `try/catch/finally` yüklenme durumunu geri alır.

## Korunan altyapı ve inceleme kapsamı

`cloze.js`, `cloze.css`, `league.js`, `backend-league.js`, içerik/görsel dosyaları, `audio-dna.js`, `storage.js` ve `config.js` v28 ile aynı içeriktedir. `app.js` değişiklikleri Auth ekranı ve modalın ses erişimiyle sınırlıdır. Service worker'ın istek mantığı korunur; sürüm ve kabuk listesi güncellenir.

Kaynak kod statik olarak incelendi. Canlı Supabase'e sıfırlama e-postası gönderilmedi, kullanıcı şifresi değiştirilmedi ve tarayıcı/uçtan uca test çalıştırılmadı. E-posta teslimi, bağlantı izin listesi ve proje parola kuralları Supabase ayarlarına bağlıdır.
