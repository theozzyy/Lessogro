# Lessogro v40 — Onaylı İçerik Stüdyosu

v39 üzerine tek hesaba bağlı, sunucuda denetlenen içerik üreticisi erişimi eklendi. İçerik Stüdyosu mevcut Supabase Auth istemcisini kullanır; yayınlanan gönderiler korumalı sunucu işleviyle kaydedilir.

## Kurulum

1. Ayrı teslim edilen **YONETICI-STUDYO-KURULUMU.sql** dosyasını Supabase **SQL Editor** içinde yönetici olarak çalıştırın. Script mevcut gerçek hesapta tam kullanıcı adı, doğrulanmış tam e-posta ve tek kullanıcı kimliği eşleşmesini arar. Eşleşme yoksa veya belirsizse tüm işlem geri alınır; yeni hesap oluşturulmaz.
2. Tam ZIP içindeki **dersreels** klasörünün içeriğini mevcut uygulama köküne aktarın. v39 için güncelleme ZIP’i de kullanılabilir.
3. Yeni dosyaları yayımlayın; PWA’yı kapatıp yeniden açın. Mevcut hesabınızla İçerik Stüdyosu’na girin. Kullanıcı verilerini silmeyin.

**Yönetici SQL dosyası web ZIP’ine dahil edilmemiştir. Bu dosyayı herkese açık GitHub/Vercel yayın klasörüne koymayın.**

Bu paket canlı Supabase veritabanında SQL çalıştırmaz ve Vercel yayınını otomatik yapmaz. SQL adımı tamamlanmadan canlı hesap onayı verilmiş sayılmaz.

## Dosyalar

- **studio-service.js**: yeni dosya; güncel Auth kimliğini ve sunucu üretici onayını doğrular. Paylaşım, listeleme ve kendi gönderisini silme hizmetleri.
- **app.js**: Stüdyo formu izin sonucu ile açılır; Paylaş korumalı RPC’ye bağlanır. Eski yerel içerikler ve kullanıcı etkileşimleri korunur; bulut görsel/ses verisi localStorage’da çoğaltılmaz.
- **index.html**: yeni hizmet yüklenir; Stüdyo bağlantı durumu ve yeniden deneme kontrolü.
- **sw.js**: yeni dosya uygulama kabuğuna eklenir; önbellek sürümü **lessogro-v40**.

Kurulum ayrıntıları: [STUDYO-YETKI-KILAVUZU.md](STUDYO-YETKI-KILAVUZU.md). Tam dosya kodları: [KOPYALA-YAPISTIR.md](KOPYALA-YAPISTIR.md).

## Kapsam ve korunan davranışlar

Tek hesap politikası mevcut Auth kaydının yönetici tarafından yazılabilen onay alanına bağlanır. Her yayınlama/silme isteği sunucuda tekrar denetlenir; e-posta profil veya içerik yanıtlarında bulunmaz. Yönetici ya da moderatör rolü eklenmez.

Diğer hesapların mevcut başvuru düğmesi korunur. v39’daki düğme başvuru sisteminin henüz açılmadığını bildiren bir taslaktır; bu güncelleme yeni bir başvuru iş akışı oluşturmaz.

Test/ders yolu, ders ve ünite verileri, beş soruluk testler, mürekkep/sikke, puan/lig, ipucu, ödüller, arama, kaydırma, müzik, animasyonlar, alt gezinme ve tema dosyaları değişmedi. Yeni Stüdyo onayı dışında mevcut veri tabanındaki kullanıcı, puan ve içerik kayıtları değiştirilmez veya silinmez.

Kaynak ve JavaScript sözdizimi incelemesi yapıldı. Canlı Supabase yönetici erişimi olmadığı için gerçek hesap eşleşmesi veya canlı yayın işlemi doğrulanmadı; davranış testi çalıştırılmadı.

## Önceki sürüm belgeleri

v39 ders/mobil değişiklikleri [DERS-FILTRE-MOBIL-KILAVUZU.md](DERS-FILTRE-MOBIL-KILAVUZU.md) dosyasındadır. Diğer mevcut kılavuzlar kendi sürümlerini anlatır; v40 kurulumu için bu belgeyi kullanın.
