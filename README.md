# Lessogro v44 — Açılış ve hesap eşitlemesi

Bu paket mevcut v43 web/PWA projesinin devamıdır. Bu klasör web uygulamasının tam köküdür. SQL dosyaları tam paketin bir üst klasöründedir.

## Kurulum sırası

1. Supabase'de önce v41 test puanı altyapısının kurulu olduğundan emin ol. Henüz kurulmadıysa paketteki `TEST-PUAN-GOCU.sql` dosyasını SQL Editor'de çalıştır. Kuruluysa bu adımı tekrarlama.
2. Aynı Supabase projesinde `HESAP-ESITLEME.sql` dosyasını SQL Editor'de çalıştır. Bu adım v44 için gereklidir.
3. `dersreels` klasöründeki dosyaları uygulamanın mevcut web köküne birlikte yükle. Mevcut `config.js` bağlantı ayarlarını koru.
4. **Güncellemeyi ilk kez eski test, Sikke ve seri kayıtlarının bulunduğu telefonda, aynı hesaba giriş yaparak ve internet açıkken aç.** İlk başarılı eşitleme bu yerel başlangıç verisini hesaba bir kez taşır. Ardından diğer telefonlarda aynı hesaba giriş yap.

Yeni telefonda önce açarsan sunucu hesabı yeni başlangıç değerleriyle oluşabilir. Sonradan eski cihazın bakiyesi otomatik eklenmez veya bu kaydın üzerine yazılmaz. Böyle bir durumda depolamayı temizleme; eski cihazın kayıtlarını koru. Ayrıntılı aktarım sınırları kılavuzdadır.

## Paket içeriği

- `dersreels`: eksiksiz uygulama kaynakları ve mevcut görsel varlıklar.
- `HESAP-ESITLEME.sql`: UID tabanlı hesap verileri, güvenli işlem makbuzları, tarihçe ve eşitleme RPC'leri.
- `TEST-PUAN-GOCU.sql`: yalnız v41 puan altyapısı henüz kurulu değilse gereken önceki bağımlılık.
- `dersreels/ACILIS-HESAP-KILAVUZU.md`: değişen akışlar, kurulum ve veri geçişi açıklaması.
- `dersreels/KOPYALA-YAPISTIR.md`: v44'te değişen/yeni metin dosyalarının eksiksiz kodları.

Bu çalışma canlı Vercel veya Supabase projesine yayımlanmadı. Kaynak incelemesi ve JavaScript sözdizimi kontrolü yapıldı; cihaz/tarayıcı davranış testi ve SQL çalıştırması yapılmadı.
