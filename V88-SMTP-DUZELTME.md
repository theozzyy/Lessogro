# V88 — doğrulama e-postası için canlı ayar adımı

## Kanıtlanan neden ve kapsam

24 Ekim 2026, 23:02 (Europe/Istanbul) civarındaki beş `POST /auth/v1/signup`
isteği HTTP 500 döndü. Supabase Auth logu, Google SMTP'nin `535` ve
`Username and Password not accepted` yanıtını doğruluyor. SMTP oturum açması
reddedildi; istemciyi veya hata metnini değiştirmek bunu gidermez.

İzinli salt okunur incelemede, bu beş istekteki aynı hedefin Auth hesap sayısı
0, doğrulanmış hesap sayısı 0 bulundu. Başarısız denemelerin zaman aralığında
da yeni Auth kullanıcısı yok. E-posta adresi, kullanıcı adı, ham log veya gizli
değer bu belgeye/koda/test verisine alınmadı. Başka hatalarda hesap oluşmadığı
varsayılmamalı; istemci hesap varlığı sorgusu yapmaz.

Hangi gizli değerin yanlış/iptal edilmiş olduğu okunmadı. Gönderici hesabının
kimliği ve mevcut SMTP alanları bu oturumda panelden doğrulanmadı. Yanlış hesap,
geçersiz uygulama parolası veya Google hesap politikasını birbirinden kesin
olarak ayırdığımız iddia edilmiyor. Bu nedenle şablon, yönlendirme, veritabanı
tetikleyicisi veya e-posta doğrulama ayarı değiştirilmeyecek.

## Önerilen tek canlı değişiklik — henüz uygulanmadı

Proje: **Lessogro / dodrflkwjekldjipgbqd**.

Önce SMTP kullanıcı adının gerçekten gönderim için yetkili Google hesabına
ait tam adres olduğunu sahibi kontrol eder. Ardından yalnız bu hesaba ait
geçerli SMTP uygulama parolası Supabase panelinde güvenli olarak güncellenir.
Gerekiyorsa yanlış SMTP kullanıcı adı aynı yetkili hesaba düzeltilir.
Gizli parola sohbetten, kaynak dosyasından, komut satırından veya logdan geçirilmez.

Etki: bu projenin Auth doğrulama ve şifre kurtarma e-postalarının SMTP oturum
açmasını düzeltir. Kullanıcı kayıtları, oturumlar, testler, puanlar ve bakiye
değişmez. E-posta doğrulaması açık kalır. Eski SQL/migration çalıştırılmaz.

Bu oturumdaki bağlı Supabase araçlarında Auth SMTP gizli ayarını yönetme
işlevi yok. Hesap sahibi giriş yapabilir olduğunu doğruladı; gizli alanı
panelde **kendisi** girmeli. Canlı ayar değişikliği ve e-posta testi için
kullanıcının açık kararı olmadan işlem yapılmadı.

## Hesap sahibinin güvenli panel adımları

1. [Supabase SMTP panelini](https://supabase.com/dashboard/project/dodrflkwjekldjipgbqd/auth/smtp)
   aç; proje kimliğini doğrula. Mevcut gönderici ve SMTP kullanıcı adı için
   yetkili Google hesabını kontrol et. Gönderici adresini tahmin ederek değiştirme.
2. Aynı Google hesabında [Uygulama Şifreleri yardımını](https://support.google.com/accounts/answer/185833?hl=tr)
   izle. Bu yöntem 2 Adımlı Doğrulama gerektirir. Normal Google hesap parolasını
   SMTP parolası olarak kullanma. Uygulama şifresi seçeneği hesap politikasınca
   sunulmuyorsa güvenlik ayarını gevşetme; hesap yöneticisi/uygun SMTP sağlayıcısı
   seçimi gerekir. Bu projede OAuth SMTP desteği doğrulanmış değildir.
3. Geçerli uygulama parolasını yalnız Supabase SMTP Password alanına doğrudan
   gir. Sohbete, ekran görüntüsüne, Git'e veya dosyaya koyma. Yanlışsa SMTP
   kullanıcı adını aynı yetkili Google hesabının tam adresine düzelt.
   Host, port, From, şablonlar ve redirect URL'lerini kanıt olmadan değiştirme.
4. Kaydettikten sonra yalnız test için belirlenmiş bir adresle **tek** doğrulama
   denemesi planla. Önceden test adresi/izin belirlenmeden gerçek kullanıcıya
   otomatik e-posta gönderilmez. Sahibin kendi denemesinden sonra Auth logundan
   535/500'ün kalktığı salt okunur doğrulanabilir.
5. Başarılı Auth yanıtı tek başına teslim kanıtı değildir: test posta kutusunda
   iletiyi ve doğrulama bağlantısıyla girişin çalıştığını ayrıca kontrol et.
   Yeni hata varsa yalnız kod/kategori/request ID incele; ham SMTP sırrı paylaşma.

## Resmî başvurular

- [Google SMTP hata kodları](https://support.google.com/mail/answer/3726730?hl=en):
  535 kimlik doğrulama reddidir.
- [Google Uygulama Şifreleri](https://support.google.com/accounts/answer/185833?hl=tr):
  2 Adımlı Doğrulama koşulu, hesap kısıtları ve hesap parolası değişince uygulama
  şifrelerinin iptal edilmesi.
- [Supabase özel SMTP](https://supabase.com/docs/guides/auth/auth-smtp):
  host/port/user/password yapılandırması ve varsayılan göndericinin üretim kısıtları.
- [Supabase Auth 500 incelemesi](https://supabase.com/docs/guides/troubleshooting/resolving-500-status-authentication-errors-7bU5U8).

Bu adım uygulandı/teslim test edildi diye işaretlenmedi.
