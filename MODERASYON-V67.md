# V67 moderasyon ve silme işletimi

## Kurulu servis

20 Ekim 2026'da Lessogro `dodrflkwjekldjipgbqd` projesine `play_safety_v67` uygulandı. Kurulum hesap veya gönderi silmedi. Uygulama `lessogro_safety` RPC'siyle koşul kabulü, içerik/kullanıcı bildirimi ve engelleme yapar. Kendi hesabını silme `lessogro_delete_my_account` üzerinden yaşayan oturum, son beş dakikada parola doğrulaması ve açık onay gerektirir. Doğrudan istemci tablo erişimi kapalıdır.

Bildirim istek UUID'si hesapla tekilleştirilir; aynı istek değiştirilerek yeniden kullanılamaz. Aynı hesap bir günde en fazla 20 bildirim kaydedebilir. Koşul kabulü yalnız arayüzde değil yayın RPC'sinde ve doğrudan tablo yazımında da aranır. İçeriği gizleyen moderasyon bayrağını üretici doğrudan geri açamaz.

## Moderatör ataması açık

Moderatör hesabı bu incelemede henüz kullanıcı tarafından doğrulanmadı; tablo boş. Kullanıcı adı/e-posta benzerliğinden yetki türetilmez, kullanıcı metadata'sından moderatörlük alınmaz. Sahibi doğru hesabı doğruladığında sabit `auth.users.id` ile yalnız o hesaba yetki bağlanır. Bu dosyada çalıştırılacak tahminî UUID veya herkese yetki veren SQL yoktur.

## Gerçek kuyruk işleyişi

- Yetkili hesapta Profil/Ayarlar içindeki içerik bildirimi inceleme kontrolü görünür. Kuyrukta hedef kimliği, neden, açıklama ve bulut gönderisinin önizlemesi gösterilir; özel hesap e-postası/parola gösterilmez.
- Onaylı kişinin en az günlük olarak kuyruğu incelemesi, acil güvenlik/telif e-postalarını önceliklendirmesi ve kararı kayıt altına alması gerekir. Bu insan süreci henüz başlamış sayılmaz; sorumluyu sahibi belirler.
- `Kapat: ihlal yok` kararı pending bildirimi kapatır. `Gönderiyi gizle` bulut gönderisini listeden ve RLS okumasından çıkarır. `Gönderiyi geri aç` çözümlenmiş/gizlenmiş kayıttan geri yüklemeyi destekler. Tekrar çağrı ikinci karar üretmez.
- Hazır ders için otomatik silme/gizleme uygulanmaz; editör hedef anahtarıyla kaynağı inceler, düzeltmeyi ayrı sürümde yapar. Bu görev mevcut ders metinlerini değiştirmedi.
- İtiraz/kişilik/telif başvurusu: `lessogro@gmail.com`. Başvuru sahibi gereksiz hassas veri veya parola göndermemeli. Sahibinin gerçek yanıt/saklama sürecini belirlemesi gerekir; taahhüt edilen hayalî saat/süre yoktur.

## Silme sınırları

Sabit kullanıcı kimliğine bağlı uygulama verileri, kendi gönderileri ve oturumları silinir. İlgisiz kullanıcılar veya kullanıcı adı benzerliğine dayalı sahipsiz eski lig satırları silinmez. Storage dosyası varsa temizleme tamamlanmadan işlem reddedilir; şu incelemede Storage nesnesi yoktu. Yedek/günlük veya başka cihazın çevrimdışı kopyasının hemen silindiği iddia edilmez. Gerçek bir kullanıcı hesabı bu görevde deneme için silinmedi. İzole fixture kontrolü gerçek Auth HTTP/cihaz kontrolünün yerine geçmez.

## Güvenlik denetimi notu

Supabase advisors çalıştırıldı. Yeni özel tabloların RLS'si açık ve normal istemci yetkileri kapalıdır; özel RPC mimarisi nedeniyle “policy yok” ve authenticated SECURITY DEFINER uyarıları inceleme kaydında tutulur. Kimlik/oturum ve eylem/nesne yetkilendirmesi bu RPC'lerde açıkça denetlenir. Önceden var olan anonim lig görüntüleme SECURITY DEFINER ve kapalı sızmış parola koruması uyarıları otomatik değiştirilmedi; bu parti bütün eski RPC'lerin bağımsız güvenlik denetimi değildir.

- [Supabase RLS uyarısının açıklaması](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy)
- [Anonim SECURITY DEFINER uyarısı](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable)
- [Sızmış parola koruması](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection)
