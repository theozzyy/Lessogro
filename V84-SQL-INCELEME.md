# V84 — Test başlatma ve kayıt sözleşmesi onarımı

## Canlı durum ve neden

24 Ekim 2026, Lessogro `dodrflkwjekldjipgbqd`. İnceleme anında yedi hesabın
sunucu snapshot'ında `progressionPolicyVersion` ve `progressionAccessVersion`
yoktur. `cloze.js` test başlatırken bu sunucu yeterliliğini kontrol eder ve
eksikse kullanıcıdaki ekran görüntüsündeki uyarıyı gösterir. İstemci kontrolü
doğrudur; kaldırılmayacaktır. V79 migration geçmişi tek başına güncel fonksiyon
gövdelerinin V79 olduğunu kanıtlamaz; sonraki eski kurulumlar bunları ezmiştir.

`account_snapshot`, `account_apply_test`, `account_guard_progression_v53` ve
`lessogro_account_operation` eski gövdededir. Ders/cevap doğrulayıcısı güncel
V79 gövdesindedir ve değiştirilmeyecektir. V83 görev düzeltmesi de korunur.

## İncelenecek tam SQL

`supabase/migrations/20261023224101_restore_test_progression_v84.sql`.
Dosya yalnız dört mevcut fonksiyonun gövdesini değiştirir. Her değişimden önce
canlıdan okunan gövde hash'i doğrulanır; beklenmeyen sürümde tüm işlem durur.

1. `lessogro_private.account_snapshot(uuid)`: çalışan test sözleşmesinin v53/v79
   sürümlerini ve mevcut kılavuz tercihini hesap yanıtında geri döndürür.
2. `lessogro_private.account_apply_test(uuid,text)`: yeni denemede 3/5 başarıyı
   uygular; bitirilmiş başarısız denemeyi sonraki teste erişim için kaydeder,
   başarılı ders saymaz. Eski hesap tamamlamalarını yeniden yazmaz.
3. `lessogro_private.account_guard_progression_v53(uuid,text,jsonb)`: başarısız
   testin başka testi engellemesini kaldırır; aynı başarısız testin tekrarında
   kayıtlı soru kümesini korur.
4. `public.lessogro_account_operation(text,text,jsonb)`: yeni testte gerçek
   cevapları mevcut V79 doğrulayıcısına doğrulatır; o doğrulayıcının ders/seviye
   ön koşullarını kullanır. Sonucu mevcut puan RPC'sine verir, geçme durumunu
   geçmişe kaydeder; başarısız teste başarı Sikke'si vermez. Paylaşılan bu gövdede
   14 Ekim'de zaten kapatılan doğrulanmamış reklam ödülü de kapalı tutulur.

Yeni tablo/sütun/RLS/izin, içerik ekleme, hesap silme, bakiye/XP/ilerleme veya
geçmiş sıfırlama yoktur. Puan formülü, 100 tavanı, mevcut ödül tutarları, test
kimlikleri, V81/V82/V83 ve lig fonksiyonları değiştirilmez. Eski migration'lar
tekrar çalıştırılmaz. Uygulama arayüzünü dağıtmak gerekmez.

## Yerel doğrulama

Yalıtılmış PGlite ve sentetik hesaplarla eksik sürüm yanıtı önce üretildi.
Onarımdan sonra mevcut account_sync ve gerçek account_operation test_complete
gövdeleri kullanılarak aşağıdakiler kontrol edildi:

- v53/v79 yanıtı geri geldi; istemcinin başlangıç kontrolü karşılanıyor.
- Beş soruda 2 doğru başarısız kaldı; sonraki test başlatılıp bitirilebildi.
- 3 doğru başarı sayıldı; hiç bitirilmemiş ön koşul ve bağımsız seviye yolu korundu.
- Yanlış cevap sayımı reddedildi; aynı işlem iki kez ödül vermedi.
- Aynı testte 30 önceki puan + 70 katkı = 100; tekrar katkısı 0.
- Özgün V82 görev/XP/Sikke tekilleştirme kontrolleri ve V83 erişim düzeltmesi geçti.

Bu kontroller sentetik tablo/hesaplar ve mevcut şema fixture'ını kullanır.
Yeni hesap tamamlama akışı gerçek cevap doğrulama/normalizasyon fonksiyonlarıyla
da geçti; yerel PGlite'ta ASCII İngilizce örnekler için C collation kullanıldı,
canlı ICU collation'ın tüm dil davranışı taklit edilmedi. Diğer eski regresyon
kontrolleri sabit cevap değerlendirme yardımcısıyla çalışır. Bunlar canlı
HTTP/tarayıcı/cihaz testi değildir. Kanıt `verification-v84/local-database.json`.
Canlıya uygulanırsa mevcut gerçek cevap doğrulayıcısıyla ayrıca ROLLBACK içinde
RPC kontrolü yapılmalı, tanı amaçlı deneme/ödül kaydı kalıcı bırakılmamalıdır.

## Onaylı canlı uygulama tamamlandı

Kullanıcının bu tam dosya için ayrı açık onayı sonrasında V84,
`20261023225949_restore_test_progression_v84` olarak canlıya uygulandı.
Eski migration dosyaları tekrar çalıştırılmadı. Yedi hesabın snapshot yanıtı
artık v53/v79 döndürüyor. Diğer 69 fonksiyonun hash'i aynı; V83 yardımcısı,
V79 ders doğrulayıcısı, puan formülü ve erişim izinleri korunuyor.

Gerçek mevcut katalog ve cevap doğrulayıcısıyla authenticated rolünde yapılan
public account_sync/account_operation kontrolü 312 ms'de tamamlandı:

- İlk A1 testinde 2/5 başarısız; başarılı ders sayılmadı, başarı Sikke'si 0.
- Sonraki A1 testi 3/5 ile tamamlandı.
- Aynı istek tekrarı Sikke 0; başarısız ilk teste yeniden girilip başarı sağlandı.
- İlk testin 40 önceki puanına 60 katkı eklendi; toplam 100. 30+70 örneği de
  yerel kontrolde geçti. Her testin tavanı ayrı kaldı.

Bütün canlı denemeler tek geçici işlemde ROLLBACK ile geri alındı; deneme
makbuzu 0. Geçmiş, test-best, bakiye ve ilerleme hash'leri değişmedi. Mevcut
güvenlik danışmanı uyarılarının sayısı aynı kaldı. Kanıt
`verification-v84/live-database.json`. Bu, yönetici SQL oturumunda gerçek
authenticated rolüyle RPC kontrolüdür; HTTP/tarayıcı/telefon testi değildir.

Frontend dağıtımı veya giriş/çıkış gerekmez. Uygulamayı bir kez yenileyip
“Teste başla” seçildiğinde yeni hesap yanıtı mevcut istemci kontrolünü karşılar.
