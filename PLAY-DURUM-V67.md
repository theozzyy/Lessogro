# KonuPik — V67 uygulanan işler ve açık yayın koşulları

20 Ekim 2026. **Bütün görev tamamlanmadı, uygulama Play'e hazır ilan edilmedi.** Bu dosya V64–V66 tarihçe raporlarından sonraki güncel durumdur.

## Gerçekten uygulananlar

1. V66 akış düzeltmesi kullanıcı tarafından PR #11 ile birleştirilmişti. Yeni çalışma bu sürümün üzerine yapıldı; aynı kartta okuma, küçük okunabilir punto, tek ana kaydırıcı ve sağdaki sosyal kontroller korundu.
2. Açık kullanıcı onayıyla Lessogro `dodrflkwjekldjipgbqd` projesine **`20261020115118_play_safety_v67.sql`** kuruldu. Moderasyon/koşul kabulü/bildirim/engel ve kendi hesabını doğrulayarak silme RPC'leri artık mevcut. Kaynak migration sürümü sunucudaki göç kaydıyla eşleştirildi.
3. Kurulumda 9 kullanıcı ve sıfır bulut gönderisi korundu. Hesap durumu, geçmiş ve işlem defteri özetleri önce/sonra aynıydı. Gerçek hesap deneme için silinmedi. Yetkisiz/oturumsuz çağrı reddedildi; yeni özel tablolar RLS açık ve istemciye kapalıdır.
4. Eski SQL'deki sahipsiz lig satırlarını kullanıcı adı benzerliğiyle silme yolu kaldırıldı. Yalnız sabit kullanıcı kimliğine bağlı satırlar silinir. Storage dosyası varsa güvenli temizleme olmadan silme reddedilir. Doğrudan gönderi tablosuna yazıp koşul kabulünü veya moderasyon gizlemesini aşma yolu trigger ile kapatıldı.
5. İzole Postgres fixture'ında iki kez kurulum, koşul kabulü, doğrudan tablo atlama girişimi, engel ayrımı, bildirim tekilleştirme, yetkisiz moderasyon, gizleme/geri açma, eski parola/MFA/Storage engelleri ve yalnız kendi hesabını silme kontrolleri geçti. Bu gerçek Auth HTTP/telefon uçtan uca denemesi değildir.
6. Yeni içerik partisi **12 kart, 30 soru, 6 beş soruluk test**: Tıp, Psikoloji, Astronomi, Matematik, Kimya ve Müzik derslerine ikişer kart/birer test. Mevcut 2.555 soru ve 481 testin içeriği, kimliği ve sırası değişmedi. Testte 0–2 başarısız, 3–5 başarılı; mevcut ikinci denemede düzeltilen cevap/puan davranışı korundu. Başarısız deneme ilerlemeyi tamamlamıyor, farklı teste geçiş kilitli.
7. **V67 içerik SQL'i canlıda uygulandı**: 30 soru, 6 ders/test, 36 katalog kaydı. İkinci çalıştırmada kopya oluşmadı. Eski soru/ders/katalog özetleri ve hesap durumu değişmedi. SQL şema veya yetki değiştirmedi.
8. Her yeni karta ayrı görsel bağlandı. 2 Met Open Access CC0 çalgı fotoğrafı, 2 NASA/Chandra gerçek X-ışını gözlemi ve 8 özgün SVG. X-ışını verisi optik fotoğraf/temsili çizim diye sunulmaz. Hiçbir yeni görüntü başka kartın kırpımı/renk varyasyonu değildir. Tam dosya listesi `media-license-inventory-v67.json`, kullanıcıya açık alan `gorsel-lisanslari-v67.html`; resmi dosya metadata kanıtları `media-evidence-v67/` içindedir.
9. Gerçek kart oluşturucu/medya/okuma modülleriyle 12 kart × 3 mobil genişlik = **36 kart-görünüm kontrolü** geçti. Görseller çözüldü, dört sosyal kontrol sağda kaldı, aynı kartta metin aç/kapat ve 776 px dokunmatik kaydırma çalıştı. Harici servis çağrıları engellenmiş yerel testtir.
10. `/hesap-silme`, `/gizlilik-politikasi`, `/kullanim-kosullari` adresleri girişsiz HTTP 200 ve beklenen içerik verdi; bu sayfalarda AdSense script'i görülmedi. Mevcut yayın kullanıcı tarafından yapılmıştı; bu görev yeni dağıtım yapmadı. Son gizlilik/koşul metni güncellemeleri PR'dadır.
11. Android kaynakları yerel gerçek uygulama varlıklarını ve Supabase SDK'sını paketler; `server.url` yok. Paket kimliği `com.konupik.app`, hedef API 36, sürüm kodu 2 / adı 1.0.1. Web AdSense/CMP scriptleri native paketten çıkarılır; +5 ödüllü reklam kapalıdır. Güncel AAB ve kontrol sonucu teslim raporunda kaydedilir; imzalı olmadığı sürece Play'e yüklenebilir teslim değildir.

## Sayılar ve tamamlanmamış içerik işleri

| Ölçüt | Durum |
|---|---:|
| Benzersiz aktif kart | **1.585** |
| Hedef | 10.000 |
| Kalan | **8.415** |
| Toplam soru | 2.585 |
| Toplam beş soruluk test | 487 |
| Dosya/hash eşleşmesinde eksik görsel | 0 |
| Birebir dosya/hash/kaynak kimliği/metin tekrarı | 0 |
| Bilgi kaynağı URL'si eksik eski kart | **622** |
| Mevcut gerçek Türkçe anlatımlı video | 6 |
| Bu partide üretilen yeni video | **0** |

Sıfır eksik dosya, bütün eski lisansların bağımsız doğrulaması veya anlamsal tekrar bulunmadığının kanıtı değildir. Eski CC BY-SA uyarlama/dağıtım yükümlülükleri dahil katalog hak/faktör incelemesi açık. Eski kayıtlar silinmedi veya yeniden yazılmadı. 10.000 sayısını doldurmak için cümle/renk/kırpım varyasyonları, doğrulanmamış bilgi veya lisanssız görsel üretilmedi. Kalan 8.415 özgün içeriğin konu planlama, birincil kaynak ve dosya bazında hak incelemesi yapılması gerekir; bu emek tamamlanmış sayılmadı.

Yeni parti kaynakları: OpenStax Anatomy and Physiology, Astronomy, Chemistry ve College Algebra; NIST deney tasarımı; Indiana University Jacobs School of Music. Sayısal soru verileri özgün; kaynakların soruları kopyalanmadı. TYT/KPSS yalnız mutlak değer, AYT yalnız tuz hidrolizi gibi uygun konuya verildi; diğerleri Lise olarak tutuldu.

## İnsan/hesap erişimi gerektiren açık koşullar

Güncel release derlemesi **BUILD SUCCESSFUL**. `KonuPik-v67-imzasiz.aab` 64.018.414 bayt; SHA-256 `0f7b8febcd6adfca45288fb12bc5b90090eb907b49b4ad2e26fb16ac017c741e`. Pakette 3.533 uygulama dosyası yerel kaynak kopyasıyla bayt bayt karşılaştırıldı; V67 içerik/arayüz ve son gizlilik/koşullar dahil. Birleştirilmiş manifest API 36 / sürüm 2 / 1.0.1, cleartext ve uygulama yedeklemesi kapalı. İnternet ve paket içi signature alıcı izni dışında izin görülmedi. Arşivde yayın imzası yoktur; bu dosya imzasız derleme kanıtıdır, Play'e gönderilebilir imzalı teslim değildir.

- **Moderatör kimliği:** sahibinin doğruladığı hesap henüz atanmadı. Sunucu kuyruğu kurulu; düzenli insan moderasyonu başlamış değildir. İşleyiş: `MODERASYON-V67.md`.
- **Telefon:** kullanıcı bu aşamada cihaz testi yapılamayacağını bildirdi; ADB listesi boş. Gerçek Android başlangıç/oturum/test/eşitleme/video/geri tuşu/dosya seçimi/silme kontrolü açık.
- **İmza:** anahtar/parola üretilmedi veya depoya eklenmedi. Sahibi güvenli imzalama ortamını sağlamalı. Paket kimliğinin Play kullanılabilirliği ve mevcut Play sürüm kodları doğrulanmadı.
- **Yedekler ve loglar:** proje `eu-west-2` bölgesinde. Backups paneli yüklenemedi; eklenti PITR/backup/log-saklama konfigürasyonunu göstermiyor. Log sorgusunun zaman aralığı saklama süresi sayılmaz. Bu değerler bilinmiyor.
- **Aktarım ve hukuki belgeler:** kullanıcıda doğrulanmış DPA/aktarım belgesi yok. İşleme ülkeleri/alt işleyenler, aktarım mekanizması, imzalar ve bildirimlerin tamamlandığı iddia edilmez. Vercel'e özgü log/işleme konumları ile destek e-postası/harici yedek saklama işleri de açık.
- **Play Console:** taslak `PLAY-CONSOLE-TASLAK-V67.md`. Data safety paylaşım istisnaları, hedef kitle/IARC, inceleme erişimi ve şifreleme/ihracat soruları son paket ve gerçek sözleşmelere göre sahibi tarafından tamamlanmalı.
- **Eski güvenlik uyarıları:** anonim lig görüntüleme SECURITY DEFINER ve sızmış parola koruması ayarına ilişkin advisors uyarıları raporlandı; kapsam dışı ayarlar sessizce değiştirilmedi.

## SQL ve yayın sırası

V67 güvenlik migration'ı ve V67 içerik kataloğu belirtilen projede zaten uygulandı. Sırf güncelleme için eski V64 güvenlik migration'ını veya tüm geçmiş SQL dosyalarını yeniden çalıştırmayın. Eski göçler/tarihçe korunmuştur; toplu `db push` öncesinde yerel/uzak göç farkı ayrıca incelenmelidir. Bu görev geçmiş göç kaydı silmedi veya onarılmamış bir geçmişi eşit kabul etmedi.

Kod ve içerik kaynakları PR'a aktarılır; PR birleştirilmez. Sonrasında hak/kaynak eksikleri, moderatör ve gerçek cihaz kontrolleri, imza ve beyanlar tamamlanmadan Play gönderimi yapılmaz. **Kapalı test en sondadır:** bu aşamada davet, 14 günlük test veya üretim erişimi başlatılmaz. Vercel dağıtımı, AdSense/Ad Manager ayar değişikliği ve inceleme isteği bu görevde yapılmadı.
