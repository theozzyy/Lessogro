# Lessogro v41 — Test başına en iyi puan

## Kurulum

1. Mevcut Supabase liginde, ZIP'in kökündeki **TEST-PUAN-GOCU.sql** dosyasının tamamını SQL Editor'da çalıştırın. Puan veya kullanıcı verilerini silmeyin. Script tek işlem içinde uygulanır; bir hata olursa değişiklikler geri alınır.
2. Ardından ZIP'in **dersreels** klasöründeki dosyaları uygulama köküne aktarın ve yayımlayın. Güncelleme ZIP'i v40 üzerine yalnız değişen dosyaları içerir. `test-scores.js` yeni dosyadır.
3. PWA'yı kapatıp yeniden açın. Önbellek sürümü `lessogro-v41` olur; hesap, ilerleme ve kaynak kayıtları temizlenmez.

Yeni Supabase kurulumu için uygulama klasöründeki **supabase-online.sql** temel lig şeması ile v41 puan kurallarını tek transaction içinde içerir. Mevcut kuruluma yalnız **TEST-PUAN-GOCU.sql** yeterlidir. SQL'i uygulamadan çağırmayın; SQL Editor'da proje yöneticisi olarak çalıştırın.

SQL önce uygulanmalıdır: eski uygulama sürümünden yeni, kimliksiz puan istekleri bundan sonra kabul edilmez. Böylece eski bir istemci tekrar tam puan ekleyemez; bu istekler cihazda korunur. Yeni dosyalar yayımlanınca kimliği belirlenebilen bekleyen ders sonuçları yeni köprüye aktarılır.

Bu teslimat canlı veritabanına veya Vercel'e otomatik uygulanmadı. Kaynak ve JavaScript sözdizimi incelemesi yapılmıştır; canlı SQL ve davranış testleri çalıştırılmamıştır.

## Hesap ve gösterim

Testin ham değerlendirme formülü değişmedi:

```js
const testPuani = Math.min(100, Math.round((100 / total) * (first + retry * 0.48)));
const yeniLigPuani = Math.max(0, testPuani - oncekiEnIyi);
const yeniEnIyi = Math.max(oncekiEnIyi, testPuani);
```

| Aynı testin denemesi | Önceki en iyi | Sonuç | Lige eklenen | Yeni en iyi |
| --- | ---: | ---: | ---: | ---: |
| İlk | 0 | 70/100 | +70 | 70 |
| İkinci | 70 | 100/100 | **+30** | 100 |
| Üçüncü | 100 | 85/100 | +0 | 100 |

70 → 85 için fark +15'tir. Tablodaki 85, fark kuralını anlatır; mevcut beş soruluk ilk/tekrar cevap formülü değiştirilerek 85 üretmeye zorlanmaz. Mevcut formülde 3 ilk doğru +1 tekrar doğru, 70 olarak yuvarlanır; 5 ilk doğru, 100'dür.

Sonuç halkası bu denemenin puanını gösterir. Ayrı satırlar bu testin en iyi puanını ve **bu denemenin lig katkısını** gösterir. Çevrimdışı durumda cihazdaki test sonucu korunur, ancak lig kazanımı için sunucu onayı beklenir. Aynı makbuz yeniden geldiğinde özgün katkı gösterilir; tekrar puan eklenmediği belirtilir.

En iyi puan hafta değişince sıfırlanmaz. İyileştirme, mevcut haftanın ligine eklenir. 100'e ulaşılmış aynı ders sonraki haftada da ek lig puanı üretmez. Haftalık lig düzeni ve eski haftalara ait kuyrukların mevcut süre kuralı korunur.

## Kimlik ve atomik kayıt

- **Ders testi:** `lesson:<StudyLessons.lesson.id>`. Örneğin `lesson:english-u1-l1`. Aynı dersin soru sırası, seçilen beş soru veya çoktan seçmeli/boşluk türü değişse de test kimliği değişmez. Filtre, hafta ve oturum bu kimliğin parçası değildir.
- **Ana akıştaki hızlı soru:** `quick:<fact.key>`. Mevcut doğru cevap ödülü 10 puan kalır; aynı bilgi yeniden kart olarak oluşturulduğunda yeniden +10 kazandırmaz. Hızlı soru ve beş soruluk ders testi farklı testlerdir.
- **Deneme/istek kimliği:** mevcut `clientId`. Taslak devamında ve kuyruk tekrarında korunur. Farklı ham puan, soru sayıları veya test kimliğiyle aynı isteğin değiştirilmesi reddedilir.
- **Kullanıcı kimliği:** sunucunun `auth.uid()` değeri. Kullanıcı adı, farklı hesapların en iyi puanını birleştirmek için kullanılmaz.

Sunucuda `lessogro_test_best` kullanıcı +test kimliğiyle en iyi puanı saklar. `lessogro_submit_test` kullanıcı kilidi altında makbuzu kontrol eder, önceki en iyiyi okur, farkı hesaplar ve en iyi puan/makbuz/lig toplamını aynı veritabanı işlemiyle yazar. İki cihaz veya iki sekme eşzamanlı gönderirse ikinci işlem güncellenmiş en iyiyi görür. Aynı `clientId` tekrarında yeni katkı sıfırdır.

Katalog, mevcut gerçek veri kaynaklarından çıkarılan **151 ders testi ve 865 hızlı soru** içerir. İstemciden uydurulan yeni `testId` kabul edilmez. Yeni içerik eklenirken sunucu kataloğu da güncellenmelidir; mevcut ders ve içerik kimliklerini yeniden numaralandırmayın.

Doğrudan `leaderboard` toplam UPSERT'i kaldırıldı. Tablo ve kolon yazma yetkileri kapatıldı; eski puan RPC'leri yalnız mevcut makbuzu okumak için kullanılabilir. Profil oluşturma, giriş, sıralama okuma ve Realtime korunur.

Kuyruk, ham test sonucunu gönderir; tarayıcı ödül farkını tahmin edip göndermeye çalışmaz. Kuyruk ekleme/değiştirme/silme işlemleri ortak Web Lock altında yapılır. Web Locks bulunmayan tarayıcılarda aynı sayfadaki işlemler sıralanır; sunucu kilidi her durumda fazla puanı engeller. Tamamlanma taslağı, skor sunucuya kaydedilene veya kalıcı kuyruğa aktarılana kadar korunur.

## Geçmiş kayıtların sınırı

**Mevcut kullanıcı puanları, lig toplamları, test ilerlemesi, Sikke ve Mürekkep sıfırlanmaz veya düşürülmez.** Eski makbuzlar silinmez. Geçmişte test kimliği sunucuda kayıtlıysa, geçerli deneme/en iyi puan değerleri katalog sınırları içinde yeni en iyi puan tablosuna alınır; toplamlar yeniden hesaplanmaz.

v40'ın standart sunucu makbuzunda `testId` yoktu. Bu makbuzlardan tüm geçmiş testlerin en iyi puanlarını kesin biçimde çıkarmak mümkün değildir. Genel toplamı derslere tahminle dağıtmıyoruz.

Cihazdaki `lessons[lessonId].receipts` listesi, eski bir makbuzun ders bağlantısını **tam kimlikle** gösterebiliyorsa istemci bu makbuz kimliklerini yardımcı göç bilgisi olarak gönderir. Sunucu yalnız aynı Auth kullanıcısına ait, ilk v41 kurulumundan önce gerçekten kaydedilmiş makbuzların en yüksek puanını muhafazakâr taban olarak kullanır. Yerel `bestPts`, toplam puan, başka hesabın makbuzu veya yeni makbuz başlangıç puanı kabul edilmez. Makbuzlar sonradan farklı teste etiketlenmez.

Bu eski ders bağlantısı sunucudaki tarihi kayıtta olmadığı için bağımsız olarak doğrulanamaz; yardımcı taban yalnız yeni ödülü azaltabilir. `legacyFloor` ve gerçek v41 denemelerinin `bestAttemptPoints` alanları ayrı saklanır. Bu bilgi cevap doğruluğu veya ders tamamlama üretmez.

Eski ders bağlantısı veya doğrulanabilir makbuz bulunamazsa geçmiş toplam aynen korunur; o testin yeni en iyi puan takibi ilk doğrulanmış v41 denemesinden başlar. **Bu durumda geçmişte 100 alınmış olduğunu sunucu bilemez; ilk v41 denemesi bir kez katkı sağlayabilir.** Sonraki denemelerde fark kuralı kesin uygulanır.

Test kimliği belirlenemeyen eski kuyruk kayıtları `LEGACY_TEST_ID_REQUIRED` olarak korunur ve gönderilmez. Diğer geçerli yeni testlerin gönderimini engellemez. Eski toplam UPSERT kuyruğu da korunur; kimliksiz toplam yeniden yazılmaz.

## Değişen dosyalar

| Dosya | Değişiklik |
| --- | --- |
| `test-scores.js` | Yeni: sabit ders/hızlı soru kimliği ve dar kapsamlı eski makbuz eşlemesi. |
| `backend-league.js` | Yeni RPC köprüsü, ham skor kuyruğu, Web Locks, kimlik/yanıt kontrolü ve aynı istek koruması. |
| `supabase.js` | Toplam UPSERT yolu kapalı; test köprüsü ve kullanıcıya ait en iyi puan okuma işlevi. Auth ve okuma akışı korunur. |
| `cloze.js` | Ders kimliği taslağa ve gönderime eklenir; ham sonuç/en iyi/lig farkı ayrılır; tamamlanma taslağı korunur. |
| `app.js` | Hızlı sorular içerik kimliğiyle gönderilir; bekleyen katkı sonradan kaydedildiğinde görünür sonuç güncellenir. |
| `index.html` | Yeni modül, ders modeli ile test ekranı arasında yüklenir. |
| `sw.js` | Yeni modül önbelleğe eklenir; sürüm v41. |
| `supabase-online.sql` | Yeni kurulum için temel lig +v41 kuralları, tek transaction. |
| `TEST-PUAN-GOCU.sql` | Mevcut kurulumun bağımsız SQL yükseltmesi; ZIP kökünde. |

Ders/soru veri kaynakları, öğrenme yolu, lig görünümü, mürekkep motoru, Sikke ve ödül hesabı, ipucu, ücretsiz pratik, sesler, animasyonlar ve CSS dosyaları korunmuştur. v40 İçerik Stüdyosu yetki kurulumunun özel SQL dosyası bu web paketine eklenmez; önceki kurulum geçerliliğini korur.
