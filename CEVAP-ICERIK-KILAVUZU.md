# v45 cevap ve içerik entegrasyonu

## Cevapların karşılaştırılması

`answer-policy.js` ortak kuralı sağlar. `cloze.js` çoktan seçmeli, boşluk doldurma, pratik, ipucu ve yanlış seçenek elemesinde aynı kuralı kullanır. `app.js` hızlı doğru/yanlış sorusunu üretirken kabul edilen bir alternatifin yanlış cümle sayılmasını önler. Hızlı testin cevabı metin değil doğru/yanlış seçimidir.

Karşılaştırma NFKC normalizasyonu, sorunun diline uygun küçük harfe çevirme, uç boşluklarını temizleme, ardışık boşlukları teke indirme ve düz/tipografik apostrofu eşitlemeyle başlar. Kanonik cevap, `acceptedAnswers` ve desteklenen eski `answers` listesi birlikte değerlendirilir.

| Fark | Davranış |
|---|---|
| `DON'T` / `don’t` / `dont` | Kabul edilen hedef `don't` olduğunda otomatik doğru |
| `  Good   morning  ` / `Good morning` | Otomatik doğru |
| `dont!` / `don't` | Bu metin sorusunun son noktalama politikasıyla doğru |
| `do'nt` / `don't` | Güvenli kısaltmada tek apostrof yanlış konumdaysa bir kez düzeltme uyarısı |
| `its` / `it's` | Ayrı anlam; yalnız sorunun açık alternatif listesi izin verirse eşdeğer |
| `were` / `we're` | Ayrı zaman/işlev; otomatik kabul ve yazım uyarısı yok |
| Gerçek yanlış şık / başka bilinen sözcük | Normal yanlış değerlendirmesi |
| Sayısal veya matematiksel noktalama | Korunur; silinerek doğru sayılmaz |

Apostrof toleransı yalnız sorunun kabul hedefindeki güvenli İngilizce kısaltma için uygulanır. Düz bir sözcüğün içine apostrof eklemek ters yönde otomatik kabul oluşturmaz: `cant`/`wont` sözcüğü sorulduğunda `can't`/`won't` eşdeğer olmaz. `I'll/ill`, `we'll/well`, `let's/lets` gibi çiftler otomatik daraltma listesinin dışındadır.

`answer-metadata-v45.js`, noktalamanın anlamı ölçmediği 868 metin sorusunu anahtarıyla belirler. Yalnız bu soruların sonundaki `. , ! ? ; :` toleranslıdır. Yeni bir soru bu listeyi kendiliğinden devralmaz. İç noktalama ve apostroflar genel bir silme işleminden geçmez; Matematik dersi ve sayısal cevaplar bu politikanın dışındadır.

### Tek düzeltme fırsatı

Doğru karşılaştırması başarısızsa, en az dört harfli tek alfabetik sözcükte bir harf ekleme/silme/değiştirme veya komşu harfleri değiştirme belirsiz yazım olabilir. Yanlış şıklar, içerikte bilinen başka sözcükler, anlamı değiştirebilen apostrof çiftleri, sayı/ifade farkları ve İngilizce tekil/çoğul `s` farkları bu yola girmez. Güvenli kısaltmanın harfleri aynı kalıp tek iç apostrofu yanlış konumdaysa da uyarı verilebilir.

`q.spellingWarningUsed` soru bazında taslağa kaydedilir. Uyarı doğru cevabı açıklamaz; sonuç, yanlış cevabın Mürekkep işlemi, deneme geçmişi ve puan sayaçları tetiklenmez. Kullanıcı düzeltip normal ilk deneme puanını kazanabilir. Aynı sorudaki ikinci belirsiz gönderim normal değerlendirilir; yenileme ve normal “Tekrar Dene” uyarı hakkını yenilemez. Yaklaşık eşleşme hiçbir zaman kendi başına doğru kabul üretmez.

## Sunucu, lig ve çevrimdışı kayıt

`CEVAP-ICERIK-GOCU.sql` mevcut özel soru tablosuna `accepted_answers`, `answer_language`, `answer_policy` ekler. Bu sütunlar gerçek uygulama modelinden dışa aktarılır; otomatik doğru kabul kuralları JavaScript ile aynı kapsamda uygulanır. Özel soru tabloları ve cevap fonksiyonları doğrudan istemciye açık değildir.

Yeni testler `answerPolicyVersion:'v45'` ile beş sorunun deneme metinlerini gönderir. Sunucu gerçek cevapları, normal/tekrar deneme sırasını, ilk/tekrar doğru sayılarını ve soru kimliklerini kontrol eder. Yazım uyarısı deneme olmadığı için yanlış deneme gibi kaydedilmez. Yanlış uyuşan istemci sonucu reddedilir; eski puan yoluna otomatik geri dönüş yapılmaz.

Hesaba bağlı v45 ders testleri ayrı lig kuyruğu oluşturmaz. Mevcut `test_complete` işlemi doğrulamanın ardından mevcut en iyi puan farkı RPC'sini çağırır; tarihçe, ilerleme ve mevcut günlük Sikke ödülü aynı işlemde kaydedilir. `clientId` ve doğal işlem makbuzu korunur. Çevrimdışı kuyruk aynı isteği tekrar gönderir; geç eşitleme sonuç/lig görünümünü yeniler. Aynı makbuz puan/ödül çoğaltmaz.

Mevcut 100 puan formülü, ilk doğru ve normal tekrar katsayısı, en iyi puanı aşan fark kuralı, günlük Sikke tavanı, giriş ödülü, ipucu bedeli ve Mürekkep mekanizması korunur. Ödüllü reklam v52'de +5 kapalı hazırlıktır; simülasyon, reklam çağrısı veya ödül üretmez. Kabul edilen cevap yanlış geri bildirimi veya Mürekkep düşümü başlatmaz. Pratik puanlı oturuma dönüşmez.

### Eski kayıtların sınırı

v44 taslakları ve geçmiş makbuzlar geriye dönük yeniden değerlendirilmez. Eski puanlar/geçmiş değiştirilmez. Yeniden açılan eski taslak `v44` kaynağını korur; henüz cevaplanmamış sorular ortak yerel kabul kuralını kullanır. Eski kayıt/kuyruk uyumluluğu nedeniyle mevcut v41 toplu skor RPC'si, v44 gönderim yolu ve misafir skor yolu korunur. Bu yolların geçmişten kalan doğruluk güveni istemci sayaçlarına dayanır; bağımsız sunucu cevap doğrulaması yaptıkları iddia edilmez. Yeni normal hesaba bağlı v45 ders akışı ayrıntılı doğrulamayı kullanır. Bu uyumluluk, eski protokolü tamamen engelleyen bir hile önleme sistemi değildir.

## İçerik ve kimlikler

İçeriği az olan Müzik (37), Mimari (37), Felsefe (38), Müzecilik (38), Sanat (39), Edebiyat (42) derslerine ayrı ayrı 10 özgün kart eklendi. İngilizceye kısaltma ayrımlarını da kapsayan 10 bağlam/mesaj/okuma kartı eklendi. Kaynaklar `ICERIK-KAYNAKLARI.md` içinde soru bazında belirtilir.

Her yeni ünite iki ders, her ders beş soru içerir. Mevcut soru türü dönüşümü çoktan seçmeli ve boşluk doldurmayı aynı oturumda sunar. Diğer derslerde Temel/Orta, İngilizcede A2/B1 düzeyleri vardır. Her yeni kartın açıklaması ve kaynağı, İngilizce kartların açık kabul listesi bulunur.

Yeni kartlar `extra-facts-v45.js` üzerinden mevcut `baseFacts` → `StudyBank` akışına katılır. Ana akış, hızlı test ve karma pratik aynı gerçek havuzu kullanır. `learning-path.js` yeni `expansionUnit` gruplarını eski ünitelerin sonuna ekler. Eski kartlar yeniden bölünmez veya sıralanmaz. 865 kart ID'si ve 151 dersin ID/soru kümesi korunmuştur; toplam artık 935 kart ve 165 ders testidir.

SQL; public test izin listesi, özel ders/ünite/ön koşul ilişkileri ve özel soru/cevap listesini birlikte günceller. Anahtar bazlı `ON CONFLICT` tekrar çalıştırmada ikinci kayıt oluşturmaz. Kullanıcı verilerini silen veya eski puanları azaltan işlem yoktur.

## Değişen dosyalar

| Dosya | Değişiklik |
|---|---|
| `answer-policy.js` | Ortak doğru kabul ve tek yazım uyarısı |
| `answer-metadata-v45.js` | Belirlenmiş metin sorularının son noktalama politikası |
| `cloze.js` | Cevap/hint/MC eşleştirmesi, kalıcı uyarı ve atomik v45 sonuç gönderimi |
| `app.js` | Kabul edilen alternatifin hızlı testte yanlış seçenek olmasını engelleme |
| `extra-facts-v45.js` | 70 kaynaklı yeni kart |
| `learning-path.js` | Mevcut kimlikleri koruyan ek üniteler |
| `account-sync.js` | Yeni cevap/katalog hatalarının kuyruk yönetimi |
| `index.html`, `sw.js` | Yeni modüller ve çevrimdışı kabuk v45 |
| `CEVAP-ICERIK-GOCU.sql` | Aynı kabul kuralları, gerçek katalog ve tamamlanma doğrulaması |

Stil dosyaları, görseller, animasyonlar, ses motoru ve ilgisiz ekranlar değiştirilmedi. JavaScript sözdizimi, dosya bağlantıları, soru/ders ilişkileri ve eski kimlikler incelendi. Uygulama davranış testi veya canlı SQL çalıştırması yapılmadı.
