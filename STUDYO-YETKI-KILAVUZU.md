# Lessogro v40 — Stüdyo yetkisi ve kurulum

## Mevcut yapı ve çözüm

v39’da üretici onay alanı bulunmuyordu. `STUDIO_OPEN=false` Stüdyo’yu bütün hesaplarda kilitliyordu; gönderiler cihazdaki not listesine yazılıyordu. v40 mevcut Supabase Auth hesabının `raw_app_meta_data.lessogro_creator` alanına UID’ye bağlı üretici onayı ekler. Ayrı istemci rol listesi veya kalıcı cihaz onayı oluşturulmaz.

Sunucu tam hesabı mevcut `leaderboard.user_id` → `auth.users.id` ilişkisiyle bulur. Görünen ad, profil metni veya kullanıcının değiştirebildiği `user_metadata` yetki kaynağı değildir. Onaylanan hedef kimlik sadece ayrı yönetici SQL dosyasında bulunur; tarayıcı koduna e-posta veya hesap listesi eklenmez.

## 1. Supabase SQL Editor

Teslimdeki ayrı **YONETICI-STUDYO-KURULUMU.sql** dosyasının tamamını SQL Editor’a yapıştırıp çalıştırın. Uygulamanın publishable anahtarı yönetici SQL çalıştırmak için kullanılamaz. Parola, secret/service-role anahtarı veya erişim belirteci projeye eklemeyin.

Script sırasıyla:

1. Tam e-postaya ait tek gerçek Auth hesabını bulur; mevcut kullanıcı adının aynı UID’ye bağlı ve tekil olduğunu denetler. Aynı hesabın farklı haftalardaki lig satırları ayrı kullanıcı sayılmaz.
2. E-posta/parola hesabında doğrulanmış Auth e-postasını, Google bağlıysa ek olarak Google kimliğinin tam e-postasını ve gerçek `email_verified=true` bilgisini doğrular. Anonim veya mevcut güvenlik nedeniyle engellenmiş hesap onaylanmaz.
3. Yalnız eşleşen mevcut hesabın üretici onayını günceller. Auth rolü, admin/moderatör alanları ve diğer kullanıcı kayıtları değişmez.
4. `lessogro_posts` tablosunu ve korumalı Stüdyo işlevlerini kurar. Yeni hesap veya örnek gönderi üretmez; mevcut lig tablosu ve eski içerikler korunur.

Sonuçta `approved_user_id`, `username`, `studio_permission=creator` satırı görülür. E-posta sonuç alanlarına eklenmez. Hata halinde transaction bütünüyle geri alınır.

Başlıca hatalar:

| Hata | Anlamı |
| --- | --- |
| `STUDIO_PROFILE_TABLE_REQUIRED` | Mevcut lig/profil tablosu kurulmamış. Önce projenin mevcut bulut kurulumu tamamlanmalı. |
| `STUDIO_ACCOUNT_NOT_UNIQUE` | Tam e-posta/gerçek kullanıcı adı aynı tek Auth hesabında eşleşmiyor. Kayıtları yönetici panelinde inceleyin; başka hesabı onaylamayın veya yeni hesap oluşturmayın. |
| `STUDIO_VERIFIED_ACCOUNT_REQUIRED` | Auth e-postası doğrulanmamış, hesap anonim veya mevcut güvenlik kısıtı var. |
| `STUDIO_GOOGLE_EMAIL_NOT_VERIFIED` | Google kimliği tam ve doğrulanmış e-posta şartını karşılamıyor. |
| `STUDIO_APP_METADATA_REVIEW_REQUIRED` | Auth metadata biçimi beklenen nesne yapısında değil; yönetici incelemesi gerekli. |
| `STUDIO_POSTS_TABLE_REVIEW_REQUIRED` / `STUDIO_SEQUENCE_REVIEW_REQUIRED` | Aynı adlı, bu entegrasyona ait olmayan bir nesne var. Script onu değiştirmeden durur. |

SQL tekrar çalıştırıldığında gönderiler ve sayısal kimlik sayacı korunur. **Bu SQL dosyasını herkese açık siteye veya depoya yüklemeyin.** Web ZIP’lerinde özellikle yer almıyor.

## 2. Uygulama dosyaları

v39 üzerine `app.js`, `index.html`, `sw.js` dosyalarını değiştirin; `studio-service.js` dosyasını ekleyin. Tam ZIP hazır uygulama klasörünü içerir. Web yayınına yalnız **dersreels** klasörünün içeriğini aktarın.

`index.html` sıralaması:

```html
<script src="supabase.js"></script>
<script src="studio-service.js"></script>
<!-- Mevcut diğer dosyalar aynı sıralamada kalır. -->
<script src="app.js"></script>
```

## Erişim davranışı

Stüdyo açılırken `LessogroStudio.access({force:true})` aynı Supabase istemcisinde `auth.getUser()` ve `lessogro_creator_status()` çağırır. İzin yanıtı gelene kadar form gizlidir. Çıkışta/hesap değişiminde yetki hemen temizlenir; eski isteğin yanıtı yeni hesaba uygulanmaz. Bağlantı hatası halinde ana akış ve testler kullanılmaya devam eder; Stüdyo güvenli biçimde kapalı kalır.

Paylaşım `lessogro_publish_post` üzerinden yapılır. `owner_id` ve `author` sunucuda gerçek oturumdan belirlenir; istemci bu alanları, onayı veya rolü gönderemez. Her yazma güncel Auth kaydını tekrar denetler. Tabloya doğrudan istemci INSERT/UPDATE/DELETE yetkisi yoktur; RLS de aynı onay/sahiplik kuralını uygular.

Aynı paylaşım isteğinde `(owner_id,client_id)` benzersizdir. Hızlı dokunma form kilidiyle engellenir; ağ hatasından sonra aynı form içeriği yeniden gönderilirse aynı istek kimliği kullanılır. Metin, JPEG görsel, mevcut isteğe bağlı ses ve 55 parçalık müzik seçimi korunur. Bulut gönderisi silme işlemi de güncel onay ve kendi `owner_id` şartından geçer.

Yayınlanan içerikler mevcut not modeline sayısal, güvenli kimlikle eklenir. Yerel eski gönderiler, yorumlar, beğeni ve kaydetme anahtarları korunur. Bulut medyası localStorage’da tekrar saklanmadığından cihaz kotası gereksiz yere büyümez. Liste yenilemesi mevcut akış kaydırmasını veya sesini yeniden başlatmaz.

## Sunucu işlevleri

| İşlev | Kullanım |
| --- | --- |
| `lessogro_creator_status()` | Kendi oturumunun üretici onayı; sadece `approved`, `user_id`, `username`. |
| `lessogro_publish_post(...)` | Onaylı hesap için idempotent paylaşım. |
| `lessogro_list_posts(p_before)` | Yayınlanan gönderileri 100’er satırla listeler. |
| `lessogro_delete_post(p_id)` | Onaylı hesabın kendi gönderisini siler. |

E-posta, Auth metadata ve istek kimliği herkese açık gönderi alanlarında yer almaz. Başvuru düğmesinin mevcut “yakında” bildirimi değişmedi.

## İnceleme kapsamı

Yetki, sahiplik, Google e-posta kanıtı, SQL izinleri, hesap değişimi ve paylaşım/listeleme yarışları kaynak düzeyinde incelendi. JavaScript sözdizimi ve yalnız ilgili dosyaların değiştiği kontrol edildi. Canlı veritabanı, gerçek hesap onayı, canlı yayın ve davranış testi çalıştırılmadı. Canlı onay SQL Editor adımıyla tamamlanır.

## Resmî kaynaklar

Yetki için kullanıcı tarafından değiştirilebilen metadata yerine sunucu tarafından yönetilen `app_metadata` kullanımı: [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security). Auth sunucusundan kullanıcı doğrulama: [getUser](https://supabase.com/docs/reference/javascript/auth-getuser). Sağlayıcı kimlikleri: [Supabase Auth identities](https://supabase.com/docs/guides/auth/identities).
