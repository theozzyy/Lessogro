# Lessogro v30 — Auth hataları ve Gmail SMTP ayarı

## Kesinleşen hata

Paylaşılan `supabase_logs (2).json` dosyası 209 Auth kaydı içeriyor. Son kayıt isteği 9 Ekim 2026, Türkiye saatiyle 20:44:24'te HTTP 500 dönmüş. Auth sunucusunun hata ayrıntısı:

```text
535 5.7.8 Username and Password not accepted
```

Bu, Gmail'in Supabase tarafından kullanılan SMTP giriş bilgilerini reddettiğini gösterir. Uygulamanın gösterdiği genel “İnternetini kontrol et” mesajı bu hatayı açıklamıyordu. Kullanıcının Lessogro'ya kayıt olurken seçtiği şifre ile Supabase'in SMTP şifresi farklı alanlardır; düzeltilmesi gereken SMTP hesabının ayarıdır.

| Auth hata türü | Adet | Anlamı |
| --- | ---: | --- |
| `unexpected_failure`, HTTP 500 | 6 | SMTP kimlik doğrulaması reddedilmiş. Son iki kayıtta Gmail `535 5.7.8`, önceki dört kayıtta `535 Authentication credentials invalid` var. |
| `anonymous_provider_disabled`, HTTP 422 | 119 | Supabase'te anonim/misafir giriş kapalı. |
| `over_email_send_rate_limit`, HTTP 429 | 7 | E-posta gönderim sınırına ulaşılmış. |
| `invalid_credentials`, HTTP 400 | 8 | Giriş e-postası veya hesap şifresi kabul edilmemiş. |
| `email_not_confirmed` | 2 | Hesabın e-posta doğrulaması tamamlanmamış. |

Tablo tüm 209 kaydı saymaz; sorunla ilgili hata türlerini özetler. Ham loglar, kullanıcı adresleri ve IP bilgileri teslim ZIP'ine eklenmedi.

## 1. Gmail'de doğru Uygulama Şifresini oluştur

1. Google'da **lessogro@gmail.com** hesabına giriş yap. Başka bir Google hesabının açık olmadığını kontrol et.
2. Google Hesabı → Güvenlik bölümünde **2 Adımlı Doğrulama** açık olsun.
3. [Google Uygulama Şifreleri](https://myaccount.google.com/apppasswords) sayfasından Lessogro için yeni bir Uygulama Şifresi oluştur.
4. Oluşan 16 karakterlik şifreyi Supabase'in **SMTP Password** alanına, gruplama boşlukları olmadan yapıştır. Gmail'in normal giriş şifresini bu alanda kullanma.

Google hesabının ana şifresi değiştirilmişse önceki Uygulama Şifreleri iptal edilir. Yeni bir tane oluşturmak gerekir. Uygulama Şifreleri seçeneği görünmüyorsa hesabın 2 Adımlı Doğrulama ve güvenlik koşullarını [Google'ın Türkçe açıklamasından](https://support.google.com/accounts/answer/185833?hl=tr) kontrol et.

Supabase de Gmail SMTP için Uygulama Şifresi kullanılmasını belirtir: [Supabase Gmail SMTP kılavuzu](https://supabase.com/docs/guides/troubleshooting/using-google-smtp-with-supabase-custom-smtp-ZZzU4Y).

## 2. Supabase SMTP ayarlarını kaydet

Supabase projesinde Authentication bölümündeki e-posta/SMTP ayarlarını aç. **Enable custom SMTP** açık kalsın. Ekran görüntüsünün aşağısındaki Username ve Password alanlarını da kontrol et:

| Alan | Değer |
| --- | --- |
| Sender email address | `lessogro@gmail.com` |
| Sender name | `Lessogro` |
| Host | `smtp.gmail.com` |
| Port number | `587` |
| SMTP Username | `lessogro@gmail.com` — tam adres |
| SMTP Password | Bu Google hesabında yeni oluşturulan Uygulama Şifresi |

**Save / Save changes** ile kaydet. Ekrandaki kişisel SMTP sağlayıcısı uyarısı teslimat kalitesiyle ilgilidir; logdaki somut başarısızlık SMTP girişinin reddedilmesidir.

Bu ayar Supabase sunucusunda yapılır. JavaScript dosyası yüklemek SMTP kimlik bilgilerini düzeltmez. SMTP şifresini `config.js`, GitHub veya sohbet içine ekleme.

Gönderim sınırı hataları da bulunduğu için ayarı kaydettikten sonra arka arkaya kayıt isteği gönderme. Projendeki bekleme süresi/limit sona erdiğinde tek bir kayıt ya da şifre sıfırlama isteğiyle kontrol edebilirsin. Başarıdan sonra kullanıcı e-posta doğrulamasını tamamlamalıdır. Süre ve kota proje ayarlarına bağlıdır; sabit bir bekleme süresi garantisi yoktur.

## 3. Misafirlerin bulut ligine katılması

`anonymous_provider_disabled` e-posta gönderiminden ayrı bir ayardır.

Misafirlerin de bulut hesabı ve lig skoru olmasını istiyorsan Supabase Authentication ayarlarında **Anonymous Sign-Ins / Allow anonymous sign-ins** seçeneğini etkinleştirip kaydet. Ardından uygulamayı yenile. [Supabase anonim giriş belgesi](https://supabase.com/docs/guides/auth/auth-anonymous).

Bu özellik kapalı kalırsa misafir ilerlemesi cihazda tutulur; bulut ligi için kayıtlı hesapla giriş yapılır. Anonim hesabın başka cihaza taşınması için hesabın kalıcı bir giriş yöntemine bağlanması gerekir.

v30'da misafir ekranı ve skor köprüsü aynı anonim oturum isteğini paylaşır. Sunucu “anonim giriş kapalı” döndürürse sayfa yenilenene kadar bu istek tekrar gönderilmez. Geçici ağ hataları kalıcı olarak engellenmez. Skorların yerel bekleme kuyruğu korunur.

## 4. Kod güncellemesi

v29 üzerine şu **beş dosyayı birlikte** değiştir:

| Dosya | Değişiklik |
| --- | --- |
| `supabase.js` | `authMessage()` HTTP/Auth hata türlerini ayırır; `ensureAnonymousSession()` misafir girişlerini birleştirir ve kapalı sağlayıcıya tekrarlı istekleri önler. |
| `backend-league.js` | Misafir oturumu oluşturmak için ortak yardımcıyı kullanır; mevcut skor kuyruğu ve RPC işlemi devam eder. |
| `app.js` | Giriş/kayıt hatasını form açıklamasında ve bildirimde gösterir; kapalı bulut misafir girişi için yerel ilerleme açıklaması verir. |
| `password-reset.js` | Şifre sıfırlama e-postası/güncelleme hatalarında aynı Auth hata sınıflandırmasını kullanır. |
| `sw.js` | PWA önbellek sürümü `lessogro-v30` olur. |

Tam dosya içerikleri **KOPYALA-YAPISTIR.md** içinde, çalışır proje yapısı ZIP içindeki **dersreels** klasöründedir. Eski dosyanın sonuna ikinci bir kopya ekleme; dosyanın tamamını değiştir. Supabase istemcisi tek kalır.

ZIP içindeki `dersreels` klasörünün **içeriğini** GitHub/Vercel projesinin köküne yükle; `index.html` kökte bulunmalıdır. `config.js` mevcut publishable anahtarıyla korunmuştur. Bu SMTP hatasını çözmek için yeni SQL çalıştırmak gerekmez.

Yayın tamamlandıktan sonra açık PWA/sekmeleri kapatıp yeniden aç ve sayfayı yenile. Mevcut tarayıcı/site verilerini temizlemek yerel misafir ilerlemesini silebilir; bu güncelleme böyle bir işlem gerektirmez.

## İnceleme kapsamı

Paylaşılan Auth kayıtları ve kaynak kod incelendi. Canlı kayıt/e-posta gönderimi, şifre değiştirme veya otomatik test çalıştırılmadı. SMTP panelindeki kullanıcı adı/şifre tarafımızdan değiştirilmedi; bunların proje sahibi tarafından kaydedilmesi gerekir.
