# DersKaydır V85 — Arkadaşlar ve 1v1 Düello

24 Ekim 2026. **V85 SQL'i tam dosya ve proje için ayrı açık kullanıcı onayıyla
Lessogro (`dodrflkwjekldjipgbqd`) projesine uygulandı.** Canlı migration sürümü
`20261024135546_friends_duels_v85`; kanıt `verification-v85/live-database.json`.
Kaynaklar GitHub PR #28'dedir. Main birleştirmesi ve frontend/site dağıtımı
yapılmadı; yeni arayüzün canlıda kullanıma açıldığı iddia edilmez.

## Uygulanan yerel değişiklikler

- Alt menü: Ana sayfa / Düello / Görevler / Öğren / Profil. Düello gerçek ayrı
  uygulama sayfasıdır. Eski Ekle alt sekmesi kaldırıldı.
- Gönderi oluşturma Ayarlar > Gönderiler'e taşındı. Mevcut oluşturma sayfası,
  `applyStudioAccess` ve sunucudaki üretici izni korunur. Profildeki gönderi
  oluşturma yönlendirmesi de Ayarlar'ı açar; yeni yükleme yetkisi verilmez.
- Profilde kabul edilmiş arkadaş sayısı ve arkadaş listesine erişim eklendi.
  Bekleyen istek sayılmaz. XP/öğrenme/rozet panelleri büyütülmedi.
- Kullanıcı adı arama, istek gönderme, kabul/ret, giden istekler, karşılıklı
  arkadaş listesi ve arkadaş profili aynı sunucu kayıtlarına bağlıdır.
  Mevcut bulut profil modelinde ortak avatar alanı yoktur; arkadaşlarda gerçek
  kullanıcı adının harfi kullanılır. Kişisel e-posta/telefon veya sahte çevrimiçi
  durumu gösterilmez. Kullanıcının mevcut kendi profil avatarı korunur.
- Arkadaş satırı/profilinden davet, 10 dakika geçerli davet kodu/bağlantısı,
  mevcut paylaşım köprüsü, davet kabul/iptali ve tekrar oyna eklendi.
- Arkadaş düellosu ücretsiz; rastgele eşleşme ders ve açık seviye/sınıf anahtarı
  ile ayrılır. B2 ve C1 eşleşmez. Sunucuda mevcut başarı ortalaması kullanılır;
  bekleme uzadıkça puan aralığı genişler, ders/seviye sınırı genişlemez.
- Mevcut engelleme/bildirme tabloları ve moderasyon kuyruğu kullanılır. Engelleme
  arkadaşlığı kaldırır, hedefli daveti iptal eder, yeni istek/davet/eşleşmeyi önler.
  Kendine istek, yinelenen işlem, süresi dolmuş davet ve yetkisiz erişim reddedilir.

## Maç, Sikke ve XP kuralları

- Kuyruğa giriş ve eşleşme önerisi ücretsizdir. İki taraf da ders/seviye/bedeli
  görüp kabul edince sıralamalı maçta her oyuncudan 10 Sikke atomik olarak kesilir.
  Yetersiz bakiyede maç başlamaz. Giriş bedeli kazanana aktarılmaz.
- Başlangıçtan önce iptal ve teknik iptalde kesinti yalnız bir kez iade edilir.
  Aktif maçtan açıkça ayrılma hükmen sonuçtur; giriş bedeli iade edilmez, maç XP'si
  verilmez. Arayüz ayrılmadan önce sonucu açıklar.
- Başlangıç sunucu saatiyle 3 saniye sonradır. Her maç aynı sırada aynı 5 soruyu
  kullanır; her soru 15 saniyedir. Yalnız güncel soru ve karıştırılmış seçenekleri
  gönderilir. Gelecek sorular ve cevap anahtarları başlangıçta açılmaz.
- Güncel soru doğruluğu/puanı iki taraf yanıtlayana veya süre bitene kadar gizlidir.
  Doğru cevap 100 + sunucuda ölçülen süreye göre en fazla 20 puandır. Yanlış/süre
  aşımı sıfırdır. İstemci puanı, doğruluğu veya cihaz saati kabul edilmez.
- Eşitlik sırası: toplam puan, doğru sayısı, sunucunun toplam yanıt süresi,
  ardından beraberlik. Maç sırasında ücretli ipucu yoktur.
- Normal tamamlanma XP'si: kazanana 10, kaybedene 3, beraberlikte iki tarafa 5.
  Kullanıcının hesap saat dilimindeki bir günde en fazla 3 tamamlanmış maç ödül
  alır. Maç/kullanıcı benzersizliği aynı sonucu veya isteği yeniden ödüllendirmez.
- Düello yalnız mevcut XP defterine ayrı `duel:<maç UUID>` olayı yazar. Normal
  test geçmişi, ders tamamlanması, kilitler ve haftalık/genel lig puanlarına yazmaz.
- Kısa bağlantı kopmasında durum sunucudan yeniden alınır. Bir tarafın bağlantı
  kesilmesi otomatik hükmen kayıp değildir; sunucu soru süreleri devam eder.
  Süre dolduğunda iki oyuncunun da son 5 saniyede bağlantısı doğrulanamıyorsa
  teknik iptal/iade yapılır. Bu kural ağın hangi tarafında hata olduğunu kesin
  saptadığı iddiası taşımaz; gerçek ağ/iki cihaz kontrolü hâlâ gereklidir.
- Görünür aktif maç/kuyruk yaklaşık 1,2 saniyede, boş Düello ekranı 8 saniyede
  eşitlenir. Sayfa/uygulama görünmezken anket durur; geri dönünce durum okunur.

## Mevcut soru havuzu

`DUELS-V85-CATALOG.json`: 583 mevcut derse bağlı 2.613 mevcut soru.
105 ders, açık/tutarlı seviye veya beş uygun kısa soru koşulunu sağlamadığı için
yalnız düello kataloğuna alınmadı. Her kimlik ve gerekçesi envanterdedir; normal
derslerden soru veya ders çıkarılmadı. C2 verisi uydurulmadı.

Yeni eğitim sorusu, medya, görsel, cevap veya çeldirici üretilmedi. Mevcut soru
sunumu ve seçenekleri kullanıldı; migration ön kontrolü gerçek sunucu cevap
doğrulayıcısıyla her seçenek kümesinde tam bir doğru cevap arar. Bu kontrol
soru havuzunun bağımsız kapsamlı telif veya pedagojik denetimi yerine geçmez.
Önceki kaynak/lisans incelemelerindeki çözülmemiş durumlar kapanmış sayılmaz.

## Uygulanan SQL ve etkisi

Tam dosya: `supabase/migrations/20261024121849_friends_duels_v85.sql`.
Kaynak şablon: `tools/duels-v85.sql`; katalog üreticisi:
`tools/build-duels-v85.cjs`. Yalnız V85 dosyası incelenmelidir; eski kurulum ve
migration dosyaları topluca yeniden çalıştırılmamalıdır.

12 yeni özel tablo: `friendships_v85`, `duel_questions_v85`, `duel_lessons_v85`,
`duel_matches_v85`, `duel_members_v85`, `duel_queue_v85`, `duel_invites_v85`,
`duel_answers_v85`, `duel_wallet_v85`, `duel_xp_v85`, `duel_requests_v85`,
`duel_limits_v85`. Yeni tablolar RLS açık ve doğrudan anon/authenticated erişimine
kapalıdır. Kamuya açık tek `lessogro_duels_v85` RPC'si mevcut gerçek Auth session,
hesap yasak durumu ve sahipliği doğrulayan özel girişe bağlanır.

SQL mevcut tablo satırlarını topluca güncellemez/silmez ve mevcut fonksiyon
gövdelerini değiştirmez. Mevcut `user_blocks` tablosuna yeni engellemeler için
temizlik tetikleyicisi ekler. Yetkili yeni işlemler mevcut engel/bildirim kayıtlarını,
Sikke bakiyesini ve XP defterini yukarıdaki kurallarla kullanır. Sikke/XP geçmişi
sıfırlanmaz. İstek, cevap, kesinti, iade ve ödül anahtarları tekilleştirilir.

Mevcut pg_cron gereklidir. Migration dakikada bir
`derskaydir-duels-v85` bakım işi tanımlar: süre aşımı, teknik iptal/iade ve temizlik.
Kota sayaçları 1 gün, geçici istek/davetler 30 gün, bitmiş maç ayrıntıları 90 gün
saklanır. Toplam XP defteri korunur. Kullanıcı silmede yeni yabancı anahtarlar
özel kayıtları temizler; eşleşmedeki silinen katılımcı anonimleşir ve kalan
oyuncu için gerekli iade korunur. Yeni veri kategorileri/süreler gizlilik
belgelerine canlıya geçişten önce yansıtılmalıdır; hukuki uygunluk garantisi yoktur.

Üretim kimlik doğrulama şeması ve kanonik cevap metadata'sı salt okunur incelendi.
Sonraki ayrı açık kullanıcı onayıyla yalnız V85 migration uygulandı; önceki
migration'lar yeniden çalıştırılmadı. Cron kuruldu ve canlı çalışmaları başarılı.
Kurulum öncesi/sonrası karşılaştırmada mevcut bakiye, test geçmişi, XP, lig ve
test ödül kayıtları aynıydı; mevcut 45 fonksiyon gövdesi değişmedi. Kullanıcı
hesapları üzerinde maç testi yapılmadı. Frontend dağıtımı sayısı **0**.

## Doğrulama kanıtları ve sınırları

- `verification-v85/local-database.json`: yalıtılmış PGlite ve sentetik hesaplarda
  migration derlendi; arkadaşlık, engel/bildirim, süresi dolan davet, seviye ayrımı,
  iki onayda kesinti, tek iade, aynı soru sırası, gizli cevaplar, sunucu puanlaması,
  10/3/5 XP, dördüncü maçta sıfır XP ve erişim kuralları doğrulandı.
- `verification-v85/legacy-regression.json`: normal testte 5 soru/3 doğru,
  başarısızdan sonra devam, 30+70=100 ve tekrarda sıfır ek puan; +3/+2 test XP'si,
  günlük/haftalık görevler ve mevcut lig ödül tekilleştirmesi korundu.
- Bu SQL kontrolleri tek yerel bağlantıda, sentetik Auth/Cron ile çalıştı.
  Canlı ICU karşılaştırması, gerçek eşzamanlı bağlantı ve Cron çalışması kanıtı
  değildir. Cron bakım fonksiyonu yerelde doğrudan çağrıldı. Ayrı canlı kurulum
  kontrolünde gerçek Cron başarı kayıtları ve 12 tablonun RLS/kapalı doğrudan
  erişimi doğrulandı; anonim ve geçerli oturumsuz RPC çağrıları reddedildi.
- `verification-v85/live-database.json`: gerçek proje/sürüm, katalog sayıları,
  RPC yetkileri, Cron başarıları, mevcut veri ve fonksiyon eşitliği. Sentetik
  Auth/oturum/maç yazma testi otomatik onay denetimince migration onayı kapsamı
  dışında görülerek reddedildi; çalıştırılmadı ve test hesabı oluşturulmadı.
  Canlı iki oyunculu maç doğrulanmış değildir.
- `verification-v85/static-build.json`: nav/yol bağlantıları, aynı kalan çekirdek
  dosyalar ve yerel paket doğrulaması. `node tools/prepare-native.cjs` başarılı;
  gerçek uygulama ve Supabase SDK'sı paketlendi. Yeni bağımlılık/reklam eklenmedi.
- Windows'ta tarayıcı URL'si güvenilir saptanamadığından Bilgisayar Kullanımı
  güvenlik denetimi durdurdu. 320–430 px görsel doğrulama, fiziksel cihaz, iki
  gerçek hesapla maç ve gerçek ağ kesintisi kontrolü **tamamlanmadı**. Bunlar
  yapılmış gibi veya üretime hazırmış gibi sunulmamalıdır.
- Akış aç/kapat, eylem düğmeleri ve kaydırma koduna dokunulmadı; değişmeyen 16
  çekirdek dosyanın eşitliği statik kayıttadır. Görsel regresyon iddiası değildir.

## Canlıya geçmeden önce bekleyen adımlar

1. V85 SQL kurulumu tamamlandı; aynı dosyayı yeniden uygulamayın. Sonraki canlı
   değişiklikler için yeniden kapsamı açık kullanıcı onayı gerekir.
2. Yalıtılmış Supabase/Postgres ortamında gerçek iki bağlantı, oturum, zamanlama,
   ödeme yarışları, Cron ve hesap silme ilişkilerinin kontrolü; yük testi.
3. İki test hesabı ve gerçek Android/dar telefonlarda arkadaşlık, davet, 5 soruluk
   maç, yeniden bağlanma, iade ve ödül tekrarına karşı uçtan uca kontrol.
4. Gizlilik/saklama metinleri ve yeni kullanıcı etkileşiminin moderasyon süreci.
5. Kurulan backend ile frontend'in ayrıca kontrollü dağıtımı. Android HTTPS
   uygulama bağlantısı yönlendirmesi doğrulanmadı; kod yapıştırma yolu mevcuttur.

## Başlıca değişen dosyalar

`duels.js`, `duels.css`, `index.html`, `app.js`, `owl-guide.js`, `sw.js`,
`native/bridge.js`, `AGENTS.md`, iki SQL/üretici dosyası, katalog ve doğrulama
kayıtları. Tam liste ve SHA-256 değerleri `V85-DEGISEN-DOSYALAR.json` içindedir.
Yeni anahtar/parola, imzalama materyali veya gizli hizmet anahtarı eklenmedi.

Katalog yeniden üretimi uygulama kökünden:
`node tools/build-duels-v85.cjs <salt-okunur-kanonik-cevap-metadata.json>`.
Girdi yalnız mevcut soru anahtarları/cevap politikasını içerir; erişim anahtarı
değildir. Üretici ağ veya SQL çağrısı yapmaz. Web paketleme:
`node tools/prepare-native.cjs`. Kaynak ZIP'i node_modules ve üretilen www içermez;
mevcut package-lock ile bağımlılık kurulumu gerekir.
