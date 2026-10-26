# V94 — Öğren cevap görünürlüğü ve düello eşleşmesi

26 Ekim 2026. Güncel V93 kaynak kopyası üzerinden uygulama ve yerel doğrulamalar
tamamlandı. **V94 SQL tam dosya için açık kullanıcı onayıyla canlıya uygulandı.**
Migration: `20261026110736 / duel_wildcards_english_v94`; kaynak/history SHA-256
birebir eşleşti. Normal migration aracı iki kez `Invalid or expired requestState`
verdiğinden, aynı onaylı komutlar ve migration kaydı doğrulanmış tek atomik SQL
işlemiyle kuruldu. 225 yeni soru ve bağımsız seviye jokeri sunucuda hazırdır.
**V94 kaynakları [GitHub PR #37](https://github.com/theozzyy/Lessogro/pull/37) ile aktarıldı.**
Main birleştirmesi ve frontend/site/Play dağıtımı yapılmadı. Öğren ekranı
düzeltmesinin canlı arayüzde görünmesi için bu kaynak sürümünün yayımlanması gerekir.
Güncel aktarım makbuzu V94-AKTARIM-DURUMU.md içindedir; SQL tekrar çalıştırılmadı.
Makbuz verification-v94/live-database.json ve V94-AKTARIM-DURUMU.md içindedir.

## Cevap sızıntısının nedeni ve düzeltme

`learning-path.js` kart açıklamasını `lesson.topics.join(...)` ile yazdırıyordu.
Bu alan eski soru bankasında yer yer doğrudan cevaptır. Konu seçici de aynı
ham değeri hem etiket hem HTML option değeri yapıyordu. `cloze.js` kapanan cevap
çekmecesini yalnız CSS sınıfıyla kapatıyor, eski geri bildirimi DOM'da tutuyordu.

- Ortak `StudyLessons.preview/previewText` ders başlığı, ünite ve varsa öğrenme
  çıktısını cevap/alias eşleştirmesine karşı kontrol eder. Güvenli değilse
  mevcut ders/ünite sıra bilgisiyle genel başlık sunar. Soru kökü, çözüm veya
  cevap alanlarından özet türetilmez. İçerik, başlık kayıtları ve kimlikler değişmez.
- Başlangıç kartı yalnız ders/seviye, ünite, güvenli test adı/konu özeti,
  5 soru ve 3/5 kuralını gösterir. Ders/ünite numarasının bir sayısal cevapla
  tesadüfen aynı olması, cevap anahtarı olarak değerlendirilmez.
- Konu seçenekleri DOM'da sayısal sunum değerleri kullanır; gerçek filtre
  değerleri yalnız mevcut seçim mantığında kalır. Güvensiz etiket `Konu N` olur.
- Yeni soruda/kapatmada eski geri bildirim, ipucu ve cevap DOM'u temizlenir.
  Doğru cevap işaretleme yalnız değerlendirmeden sonra yapılır. Sonuç incelemesi
  yalnız bitmiş turun sonuç görünümünde üretilir; yola dönünce kaldırılır.
  Sonuca tekrar dönmek puan yazmadan incelemeyi yeniden oluşturabilir.
- Bu iki bileşende cevap/çözüm yazdıran konsol çağrısı yoktur. Mevcut çevrimdışı
  soru bankası yerelde korunur; ağdan cevap getiren yeni sınav mimarisi kurulmadı.

## Düello kesişimi

V93 ders düzeyinde Tümü'yü zaten destekliyordu. Eksik olan, ders ve seviyenin
`course=... AND level=...` koşuluna bağlanması nedeniyle bağımsız seviye jokeridir.

- Ders, seviye/sınıf ve konu ayrı kısıtlardır. Tümü bir joker olarak yorumlanır.
  Tümü + Tarih → Tarih; Tümü + İngilizce B2 → B2; Tarih + Tarih → Tarih.
  İki Tümü ortak erişilebilir havuzdan tek somut kapsam seçer.
- İngilizce · Tüm seviyeler + B2/C1, karşı tarafın seçili seviyesine gider.
  B2 + C1 veya Tarih + Matematik eşleşmez. Bilinmeyen seviye tahmin edilmez.
- Sunucu iki oyuncunun gerçekten erişebildiği **tek konu** içinden aynı
  5 kimliği/sırayı maç kaydına bir kez yazar. Ortak en az 5 geçerli soru yoksa
  `NO_SHARED_QUESTIONS` döner; farklı konuları birleştirerek maç başlatılmaz.
- Somut ders/seviye/konu ve 5 soru onay/geri sayımdan önce iki tarafta görünür.
  Aynı sunucu başlangıcı ve her soruda 15 saniye korunur. Bir oyuncunun erken
  yanıtı diğer oyuncunun sorusunu ilerletmez veya süresini yeniden başlatmaz.
- Son üç gösterimi başlamış maç için iki oyuncunun görülen sorularının
  birleşimi dışlanır; aynı kökün başka kimliği de tekrar sayılır. Yeterli yeni
  soru yoksa mevcut V93 tekrar uyarısı onaydan önce görünmeye devam eder.

## İngilizce soru partisi

V93 kanonik/katalog anlık görüntüsü 305 İngilizce düello sorusu içeriyor.
İlk içerik incelemesi bu anlık görüntüden yapıldı; kurulum sonrası canlı sayım
530 İngilizce soruyu doğruladı. Mevcut 305 kayıtta dört
seçenek/tek kanonik cevap ve tam kök tekrarı denetlendi; teknik hata bulunmadı.
Bu sonuç eski havuzun bağımsız telif veya bütün anlam nüanslarının insan
incelemesinin tamamlandığı anlamına gelmez. Eski metin/cevap/kimlikler korunur.

Yeni 225 soru bağımsız yazıldı; 30 soruda ikinci editoryal düzeltme yapıldı.
C1 register sorularında yalnız kaba/uygunsuz çeldiricileri ayıklamak yerine,
kibar ama taahhüt/atıf/kapsamı değiştiren yakın seçenekler kullanıldı.
225 yeni kökte eski havuzla tam tekrar veya ≥0,65 sözcük Jaccard eşleşmesi yok.
İkinci kontrol aynı ajan tarafından yapıldı; bağımsız insan incelemesi değildir.

| Seviye | V93 tabanı | Yeni | Kurulum sonrası canlı toplam |
|---|---:|---:|---:|
| A1 | 45 | 40 | 85 |
| A2 | 70 | 40 | 110 |
| B1 | 20 | 45 | 65 |
| B2 | 85 | 50 | 135 |
| C1 | 85 | 50 | 135 |
| **Toplam** | **305** | **225** | **530** |

30 soruya çıkarılan 10 konu:

- A1 · Present simple: 10 + 20 = 30.
- A1 · To be ve iyelik: 10 + 20 = 30.
- A2 · Past simple: 10 + 20 = 30.
- A2 · Yer ve zaman edatları: 10 + 20 = 30.
- B1 · B1 cümle bağlantıları: 10 + 20 = 30.
- B1 · B1 · Deneyim ile bitmiş zamanı ayır: 5 + 25 = 30.
- B2 · B2 · Fikirler arasında doğru köprü: 5 + 25 = 30.
- B2 · B2 · Kanıttan olasılık çıkar: 5 + 25 = 30.
- C1 · C1 · Hedging: iddiayı kanıtına göre ayarla: 5 + 25 = 30.
- C1 · C1 · Register: aynı mesaj, uygun ton: 5 + 25 = 30.

İngilizcedeki 40 grubun 12'si artık canlıda en az 30 sorudur.
**28 konu hâlâ 30'un altında; bütün grupları 30'a tamamlamak için 670 soru
daha gerekir.** C2 aktif havuz yoktur; uydurulmuş C2 etiketi eklenmedi.

Kaynaklar yalnız dil/düzey doğrulaması içindir; kaynak alıştırması, örneği veya
kitap sorusu alınmadı. CEFR yerleştirmesi [Council of Europe Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions)
çerçevesine göre pedagojik eşleştirmedir; bir CEFR sertifikası değildir.
Dil kuralları [British Council](https://learnenglish.britishcouncil.org/free-resources/grammar),
hedging/register [Cambridge Grammar](https://dictionary.cambridge.org/us/grammar/british-grammar/politeness)
ve söylem bağları [University of Warwick](https://warwick.ac.uk/fac/soc/al/globalpad-rip/openhouse/academicenglishskills/grammar/discourse/)
ile kontrol edildi. Bazı sayfalar doğrudan 403 verdiği için erişilebilir resmî
arama dizini metni kullanıldı. Kaynak başlığı/URL/rol, CEFR gerekçesi, açıklama
ve kontrol tarihi soru başına kaydedildi. Yeni görsel üretilmedi veya alınmadı.

## Kanıtlar ve korunan kurallar

- `verification-v94/layout.json`: gerçek 75 uygulama modülü, sentetik hesap,
  dış ağ kapalı; 688 ders önizlemesi, cevap öncesi/sonrası/sonuç yaşam döngüsü,
  228 davranış kontrolü ve 96 yerleşim senaryosu başarılı.
  320/360/390/430 px; açık/koyu; %100/%130/%200 kök yazı boyutu.
- `verification-v94/local-database.json`: gerçek RPC gövdeleriyle yalıtılmış
  PGlite. Joker kesişimleri, aynı 5 soru/seçenek/sıra, aynı gerçek `startsAt` ve
  `endsAt` arasındaki 15 saniye, erken yanıt izolasyonu, tekilleştirme,
  yetersiz tek konu reddi, 10 Sikke iki onayda kesinti, ücretsiz arkadaş kodu,
  son üç maç ve mevcut kullanıcı verisi/fonksiyon koruması doğrulandı.
  İki kez uygulama kayıt çoğaltmadı; çakışma işlemi atomik olarak durdurdu.
- `verification-v94/build.json`: üretim/native varlık derlemesi ve JavaScript
  sözdizimi geçti; yeni sunucu cevap girdileri pakette yok. Release AAB yapılmadı.
- 5 soru / en az 3 doğru, başarısız testten sonra devam, aynı testte en iyi
  sonuç farkı ve en çok 100 puan, 30→100 için +70 ve tekrar için +0;
  XP +3/+2, görevler, Sikke/Mürekkep, lig, kod TTL/tek kullanım ve maç ödülleri
  mevcut regresyonlarla doğrulandı. Bu kuralların kodu değiştirilmedi.
- Fiziksel Android, iki gerçek çevrimiçi oyuncu veya üretim yük testi yapılmadı.

## Dosyalar ve canlı adım

Mevcut dosyalardan yalnız `learning-path.js`, `cloze.js`, `duels.js`, `sw.js`,
`.vercelignore` ve proje yönergeleri güncellendi. CSS/ikon/tema/alt menü,
akış okuma geometrisi, diğer ekranlar, Auth ve cüzdan kodu korunur.
Yeni soru/kaynak/ikinci kontrol kayıtları `tools/*v94*`, kanıtlar
`verification-v94/`, tam aktarım dosyası `supabase/migrations/20261026110736_duel_wildcards_english_v94.sql`.

SQL SHA-256: `fa2eddd837678fb49e50d00b5726eb80f733b060bcc5a427648e3326fe9ae2da`.
Tam etki V94-SQL-INCELEME.md içindedir. Bu dosya onayla kurulmuştur; tekrar
çalıştırmayın. Canlı salt okunur seçimde Tümü + Tarih → Tarih ve tek konu/5 farklı
ortak erişilebilir anahtar doğrulandı. Aynı Tarih havuzu ve İngilizce seviye jokeri
uygun havuz buldu; çelişen ders ve B2/C1 kısıtları havuz bulmadı. Canlı maç, cevap,
ücret veya ödül denemesi oluşturulmadı. 12 kayıt grubunun hash/sayıları ve
diğer 99 fonksiyon kurulum öncesiyle aynı; doğrudan cevap/seçim erişimi kapalıdır.
Proje güvenlik danışmanı bildirimleri değişmedi; eski proje geneli uyarılar
verification-v94/security-notes.json içinde bağlantılarıyla kayıtlıdır.

## Son içerik netlik kontrolü — canlıya uygulandı

İkinci kontrolden sonra iki somut belirsizlik görüldü: `v94-a2prep-12` için
through edatı da doğal bir konum ifadesiydi; `v94-c1register-13` için genel
yönerge birden fazla resmî ifadeye açık kalıyordu. Benzer kapsam riskini önlemek
için dört C1 yönergesi de istenen nesne, süre, kapsam veya çıkarımı açıkça
belirtecek biçimde daraltıldı. Bu eksikler ilk editoryal kontrolde kaçmıştı.

Kullanıcı ayrı dosyayı açıkça onayladı. `20261026143807_duel_question_clarity_v94.sql` normal migration aracıyla
`20261026145114 / duel_question_clarity_v94` olarak uygulandı; kaynak/history özeti
birebir aynı. Beş yönerge ve bir yanlış seçenek değişti; doğru cevaplar,
kimlikler, 225 yeni/530 İngilizce toplamı ve kullanıcı sonuçları aynı kaldı.
Bu anahtarlar hiçbir maçta kullanılmamıştı. Dosya mevcut bir maça bağlanmış
anahtarı değiştirmeyi tümüyle reddeder; kontrol sırasında yeni maç yazımını kilitler.

Altı kaydın önce/sonra değerleri ve tek doğru cevabı canlıdan doğrulandı;
104 fonksiyonun tamamı ve 12 korunan kayıt grubu aynı kaldı. Kaynak ana V94
SQL'i değiştirilmedi. Etkin soru yazım kaydı tools/duel-questions-v94-effective.json;
onaylı ilk yazım ve iki migration tarihsel kanıt olarak korunur.
Makbuz verification-v94/question-clarity-live.json; yerel atomik/idempotence
testi verification-v94/question-clarity.json. Her iki SQL kuruludur, tekrar çalıştırmayın.
