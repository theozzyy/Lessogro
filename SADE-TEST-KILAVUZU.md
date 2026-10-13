# Lessogro v35 — Sade Test ekranı ve karma ücretsiz alıştırma

## Kurulum

ZIP içindeki **dersreels** klasörünün tüm içeriğini mevcut proje köküne birlikte yükleyin. `index.html` proje kökünde kalmalı. Yeni `practice-engine.js` ve `test-layout.css` dosyaları da yüklenmeli. Canlı site bu paketle kendiliğinden yayınlanmaz.

Mevcut v34 projesine yalnız kodları yapıştırarak geçmek için **KOPYALA-YAPISTIR.md** içindeki altı dosyayı başlıklarına göre kullanın: iki yeni dosya ekleyin, diğer dört dosyayı bütünüyle değiştirin. Kod bloklarını mevcut dosyaların sonuna tekrar eklemeyin; aynı olay dinleyicisi iki kez kurulmasın.

HTTP/HTTPS üzerinden açın. Yayın sonrası açık sekmeleri ve PWA'yı kapatıp yeniden açın. Uygulama kabuğu önbelleği **lessogro-v35** olarak güncellendi. Kullanıcı kayıtlarını korumak için tarayıcı depolamasını silmeyin. Yeni SQL, Supabase tablo değişikliği, Tailwind kurulumu veya paket yöneticisi gerekmez.

## Dosya haritası

| Dosya | Sorumluluk |
| --- | --- |
| `practice-engine.js` — yeni | Bütün gerçek soru havuzundan beş benzersiz, rastgele karma soru seçer; son görülen ders ve tekrar geçmişini kullanıcıya göre saklar. |
| `test-layout.css` — yeni | Taslaktaki Test ekranı hiyerarşisini gerçek bileşenlerle uygular; dar ekranda alanlar sarılır, genişte yan yana yerleşir. |
| `cloze.js` | Kompakt mürekkep işaretlemesi, ayrı devam alanı, karma pratik oturumu ve soru başına gerçek ders/konu başlığı. |
| `learning-path.js` | Mevcut modelin gerçek başlık/ilerlemesini gösterir; ünite açılma durumlarını yeniden çizimde korur, kilitli kartta önceki ders adını belirtir. |
| `index.html` | `practice-engine.js`, soru bankasından sonra; `test-layout.css`, mevcut stillerden sonra yüklenir. |
| `sw.js` | v35 önbelleğine iki yeni dosyayı ekler. Mevcut ağ/medya stratejisi korunur. |

Mevcut klasik script/IIFE mimarisi sürer. `app.js`, `facts.js`, bütün ek içerik dosyaları, `content-engine.js`, `ink-engine.js`, eski animasyon stilleri, ses motoru, Supabase Auth ve lig dosyaları aynı kalır. Özgün `mascot-owl.png` ile `inkwell-pair.png` aynı dosyalardır. Taslak ekran görüntüsü uygulama arka planı değildir.

## Ekranın gerçek veri bağları

- **Test / Lig:** Mevcut klavye ve dokunma davranışı ile aktif sekme görünümü korunur.
- **Sikke ve reklam:** Mevcut cüzdan okunur. Ayrı +5 Sikke ödüllü reklam hazırlığı v52'de kapalıdır; düğme yalnız açıklama açar. Zamanlayıcı, reklam isteği veya ödül üretimi yoktur. AdSense In-feed ayrı ve ödülsüzdür.
- **Mürekkep:** Gerçek N/5, beş damla, özgün hokka/tüy kalem ve yenilenme süresi. Doluyken satın alma pasif; ücretsiz alıştırma erişilebilir.
- **Konu seçimi:** Mevcut ders/ünite/konu/seviye seçicileri korunur. Kapalı başlık uzun seçimleri kırpmadan sarar; açıldığında bütün seçiciler ve havuz bilgisi görünür.
- **Devam alanı:** `Lessogro_LessonDraft_v1::[owner]` altında geçerli bir puanlı taslak varsa görünür. Adım, kaydedilmiş `done + 1` değerinden hesaplanır. Bekleyen bitiş kaydı varsa sonuç kurtarma eylemi gösterilir.
- **Ders yolu:** Seçilen gerçek ders, ünite/konu/seviye, özgün baykuş, tamamlanan/toplam ders sayısı ve ilerleme çubuğu.
- **Üniteler:** Yerel `details/summary` bileşenleri açılıp kapanır. Bütün üniteler ve mevcut filtreler korunur; daraltmak içerik silmez.
- **Ders kartı:** Ad, beş soru, gerçek seviye, bütün konu açıklamaları, kilit/tamamlanma durumu ve uygun eylem. Kilitli kartta önceki dersin gerçek adı da görünür. Erişilebilir karta basmak mevcut puanlı testi açar.
- **Alt gezinme:** Mevcut çubuk ve aktif Test göstergesi korunur.

Örnek 56 Sikke, 0/24 ilerleme veya İngilizce başlıkları yeni arayüze sabit yazılmaz. Ders adları modelden, bakiye ve ilerleme mevcut kayıtlardan gelir. İlk bakiye/mürekkep işaretlemesinde veri okunana kadar `—` kullanılır.

## Ücretsiz alıştırmanın yeni soru seçimi

Bu projede sorular Supabase'de bir soru tablosundan okunmuyor: gerçek soru kaynağı `facts.js` ve ek içerik dosyalarından oluşturulan **StudyBank**. Supabase mevcut Auth/lig sistemine bağlı kalır. Karma alıştırma bu bankanın **tüm ders ve konularını** kullanır.

```js
// Seçili ders/ünite/konu/seviye parametresi alınmaz.
const pick = StudyPractice.take(me());
const flip = Math.random() < .5;
const questions = pick.map((fact, index) =>
    makeQ({f:fact, i:fact.key}, ((index % 2 === 0) === flip) ? 'cloze' : 'mc')
);
S = buildRound(null, questions, {practice:true});
```

Bu parça **cloze.js içindeki entegrasyonu açıklar**; tek başına ikinci kez yapıştırılmamalı. Tam dosyalar KOPYALA-YAPISTIR.md içindedir.

Seçim kuralları:

1. `StudyBank.valid` koşulunu sağlayan bütün gerçek sorular alınır. Ders, ünite, konu, seviye ve kilit filtresi uygulanmaz.
2. Tam **beş farklı soru kimliği** seçilir. Mevcut havuzda yeterli ders bulunduğu için bir turdaki beş soru beş farklı dersten gelir.
3. Her seçim kalan uygun sorular arasından `Math.random()` ile yapılır. Görülmemiş sorular tercih edilir; havuz döngüsü tamamlanınca geçmiş yeniden kullanılabilir.
4. Yeni turdaki ilk soru, mümkün olduğu sürece gerçekten en son gösterilen sorudan farklı bir derse aittir. Yarım bırakılan turda da son gösterilen ders dikkate alınır.
5. Beş soru baştan hazırlanır; Sonraki düğmesinde mevcut kuyruktaki farklı ders/konu sorusuna geçilir. Yanlış cevapta mevcut **Tekrar Dene** aynı soruyu yeniden gösterebilir; bu yeni bir soru/adım sayılmaz.
6. Her turda iki soru türü de bulunur: rastgele başlangıçla 3 çoktan seçmeli + 2 boşluk doldurma veya tersi.
7. Soru üzerinde ve sonuç incelemesinde gerçek içerik, doğru cevap ve mevcut açıklamalar kullanılır. Türkçe/İngilizce cevap normalleştirmesi korunur.

Seçim geçmişi `Lessogro_MixedPracticePool_v1::[username]` altında saklanır. Tamamlanan pratikler, mevcut ayrı `Lessogro_PracticeHistory_v1::[economyOwner]` kaydına soru kimliği/ders/konu/tip/sonuçlarıyla eklenir. Bunlar puanlı ders ilerlemesi değildir.

## Korunan ekonomi ve puan kuralları

- Test girişleri ücretsiz; seçilen derse ait puanlı test yine tam beş sorudur.
- Mürekkep maksimum 5 kademe; ilk yanlış bir kademe tüketir, aynı sorunun tekrar denemesi ikinci kez tüketmez. Her 30 dakikada +1; kapalıyken geçen süre korunur.
- Onaylanan satın alma yalnız **30 Sikke → +1 Mürekkep** yapar. Mevcut Web Lock, tek cüzdan/mürekkep kaydı ve işlem makbuzu değişmedi. Devam eden sayaç, tam dolana kadar korunur.
- İpucu 10 Sikke; başlangıç bakiyesi 50; günlük giriş +3; mevcut test ödülü 2/1/0 ve günlük 10 tavanı korunur. +5 ödüllü reklam düğmesi v52'de kapalı hazırlıktır; bakiye artırmaz.
- Puanlı bitiş, mevcut puan formülü, ders tamamlama, ödül makbuzları ve Supabase skor köprüsünü kullanır.
- Karma pratik `practice:true`, `lessonId:null` ile ayrı kalır. Mürekkep, lig/puan, Sikke/test ödülü ve puanlı ders kilidi açma işlemlerini çalıştırmaz. Önceden kayıtlı puanlı test korunur.
- Genel günlük giriş ödülü mevcut bağımsız kuralıyla sürer; pratik bitirmek yeni giriş veya test ödülü oluşturmaz.
- Performans modu yalnız ses efektlerini yönetir. Mevcut baykuş, düğüm, mürekkep, cevap ve sonuç animasyonlarının süreleri/keyframe'leri değiştirilmedi.

## Kontrol kapsamı

Kaynak farkları incelendi; 30 JavaScript dosyası `node --check` ile sözdizimi kontrolünden geçti. Veri, medya, ses, ekonomi motoru ve eski animasyon stil dosyalarının v34 ile aynı olduğu dosya karşılaştırmasıyla kontrol edildi.

Tarayıcıda etkileşim, mobil cihaz, canlı Supabase yazımı veya canlı dağıtım testi çalıştırılmadı. Sözdizimi kontrolü bu akışların cihazda çalıştığını tek başına doğrulamaz.
