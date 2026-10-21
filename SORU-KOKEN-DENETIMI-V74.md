# KonuPik V74 · Bütün soru havuzunun köken incelemesi

Sonuç tarihi: **22 Ekim 2026** (inceleme 21–22 Ekim, İstanbul saati).

## Sonuç

**“Yayındaki bütün sorular kesinlikle bize ait, MEB/yayınevi kaynaklı hiçbir soru yok” iddiası doğrulanamadı.** İncelenen kaynaklarda kopyalandığı doğrulanan soru bulunmadı; bu sonuç bütün dış kaynaklarla özgünlük doğrulaması değildir. Belirsiz sorular güvenli/özgün diye işaretlenmedi. Kaynak bağlantıları gizlenmedi veya silinmedi.

B2/C1 V74 için 100 yeni soru, uygulama için yazılmış senaryo, seçenek ve açıklamalara bağlı yerel yazım kayıtlarıyla geldi. MEB programı matematikte müfredat eşleştirmesi; British Council/Cambridge bağlantıları dil ve bilgi doğrulama başvurusudur. Bu kullanım, kaynakların sorularını/özgün örneklerini kopyalamaya izin vermez. Yeni kayıtların kaynakları önceki V74 hazırlığında incelenmişti; bu tekrar taramada 100 yeni sorunun yalnız 50'sinin kaynağı yeniden okunabildi, 50'sine erişilemedi. Önceki erişim yeni canlı erişim gibi sunulmadı.

## Kapsam ve canlı durum

- Gerçek `index.html` yükleme sırası, `StudyBank.valid` ve `StudyLessons` üzerinden **18 kursta 3.190 soru, 669 beş soruluk ders/test**, 15 soru veri dosyası çıkarıldı. 3.090 soru main/V73 tabanı, 100 soru yeni V74'tür.
- `dodrflkwjekldjipgbqd` projesi salt okunarak karşılaştırıldı: canlı derslerin kullandığı farklı soru anahtarı kümesi **3.190/3.190** yerel anahtarla aynı; eksik/fazla 0. `account_questions` 3.380 satırdır; fazladan 190 satır derslerde kullanılmayan kart kimlikleridir. Bu tabloda soru kökü/metni yoktur; cevap/katalog kimliği tutar. Genel test kataloğu da metin havuzu değildir.
- Canlı web sitesinin hangi ön yüz sürümünü sunduğu bu görevde doğrulanamadı. GitHub'a yükleme, main'e birleştirme veya web dağıtımıyla aynı işlem değildir. V74 PR'ı **#18**, dal `codex/konupik-v74`; site dağıtımı yapılmadı.
- Soru, cevap, açıklama, kimlik veya ilerleme kaydı köken incelemesi nedeniyle değiştirilmedi. Kaynak dosyalarının SHA-256 özetleri `question-origin-audit-v74/source-file-hashes.json` içindedir.

## Üretim geçmişinin belge durumu

| Kanıt türü | Soru |
|---|---:|
| V73/V74 için yerel görev/yazım kayıtları | 605 |
| Kaynak dosyasının özgün/editoryal yazım beyanı | 1.420 |
| Yapılandırılmış yazım JSON'u var; ayrıca köken beyanı eksik | 420 |
| Eski genel havuz: bağımsız üretim kaydı yok | 745 |
| **Toplam** | **3.190** |

Bu sınıflar “telif onaylı” sayıları değildir. Özellikle **745 eski soru** ve köken beyanı sınırlı **420 soru** bağımsız yazım geçmişi açısından açık kalır. **613 soruda bilgi kaynağı URL'si yoktur**; bu 613, ayrı bir ek havuz değil yukarıdaki soruların alt kümesidir. Dosya başlığında “özgün” yazması tek başına soru kökenini kanıtlamaz.

## Metin ve kaynak karşılaştırması

- 690 farklı bilgi kaynağı URL'sinin tamamına salt okunur erişim denendi: **502 okunabilir**, **158 erişilemedi**, **29 yeterli içerik vermedi**, **1 PDF'nin yazı tipi kodlaması güvenilir değildi**.
- 1.739 sorunun kaydedilmiş kaynak metnine ulaşılabildi. Diğerleri: 613 kaynak eksik; 758 erişim yok; 79 yetersiz/boş sayfa; 1 PDF kodlama sorunu.
- Soru kökü/metni ve açıklama ayrı ayrı karşılaştırıldı. Unicode/harf/noktalama normalleştirmesinden sonra **en az 8 ardışık sözcük** eşleşmesi için aday sayısı **0**. Havuz içinde aynı normalleştirilmiş soru kökü için birebir tekrar grubu **0**. Bu eşik telif kararı değildir.
- İsim/URL/metin taramasında açık “MEB/ÖSYM sorusu”, ISBN veya belirlenen ticari soru bankası adları bulunmadı. Gizli kaynak, çeviri, değiştirilmiş soru, sayı varyasyonu ve ücretli kitap kopyaları bu yöntemle dışlanamaz. Kitapların/soru bankalarının tamamına erişim yoktur.
- Seçilmiş uzun V53 anlatım örnekleri ve V57 İngilizce cümleleri için tırnaklı web aramaları da yapıldı. Birebir soru kaynağı doğrulanmadı. Arama sonucunda bulunmaması özgünlük kanıtı sayılmadı.

## MEB bağlantılarının anlamı

559 soruda MEB/EBA bağlantısı var: **505'i öğretim programına**, **54'ü 14 farklı öğretim materyaline** gider. Program bağlantısı bir sorunun MEB'den alındığı anlamına gelmez. Öğretim materyali bağlantısı da kopya kararına yetmez; asıl metin/senaryo/seçenek karşılaştırması gerekir.

54 materyal bağlantılı sorunun 20'sinde kaynak metni okunabildi ve ilgili kavram/örnek karşılaştırıldı; birebir soru kopyası doğrulanmadı. 34'ünde karşılaştırma tamamlanamadı (3 erişim yok, 30 sayfa iskeleti/boş içerik, 1 PDF kodlama sorunu). Soruların tamamı ve URL/durum eşleşmeleri `meb-material-review.json` ile CSV'dedir.

Öncelikli açık incelemeler:

- `v53-cografya-olcek-uzunluk-alan-q1..q3`: Kaynakta aynı standart ölçek/uzunluk/alan problem türü var. Sayılar ve anlatımın farklı olması bağımsız özgün yazımın tek başına kanıtı sayılmadı. [MEB kaynak sayfası](https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/cografya/files/basic-html/page63.html).
- `v53-cografya-yogunluk-payda-secimi-q1..q3`: Kaynak PDF erişilemedi.
- `v53-edebiyat-anlatim-mesafesi-q1`: Kaynak PDF'nin metin kodlaması sorunlu. Aynı gruptaki q2/q3'ün alıntı biçimli uygulama örnekleri okunabilen altı sayfalık MEB roman anlatım notunda bulunmadı; başka kaynaktan alınmadığı bununla ispatlanamaz.
- `v57-edebiyat-t01`, `t03`, `t04` ve `v61-edebiyat-t01`, `t02`, `t04`: Kaynak bağlantısı öğretim metni yerine boş/etkileşimli iskelet verdi; ilgili soru kökenleri açık kalır.

## Kısa İngilizce örtüşmeleri

5 eski sorunun İngilizce kalıbı, kaydedilmiş Cambridge kaynağıyla 5–7 sözcük düzeyinde örtüşüyor: `english-vocab-receipt`, `english-vocab-appointment`, `english-vocab-turn-left`, `english-vocab-excuse-me`, `v57-ingilizce-t03-q5`. Örneğin yön tarifi örneği “Turn left at the traffic lights” kaynakta da bulunuyor.

Yerleşik kısa kalıplar tek başına yayınevinden alınmış soru kanıtı değildir; buna karşılık bu örneklere “tamamen benzersiz, hiçbir kaynakta yok” denemez. Anahtar, kaynak ve kısa eşleşmeler `short-language-overlaps.json` içindedir. Bu beş soru eski havuzdadır; yeni B2/C1 yüz sorunun içinde değildir.

## Kullanılabilir denetim dosyaları

- `question-origin-audit-v74/question-ledger.csv`: 3.190 satır; kimlik, ders, dosya, bilgi kaynağı, yazım belgesi, kaynak rolü, erişim/eşleşme durumu, içerik özeti ve test bağlantısı.
- `summary.json`: sayılar ve kapsam sınırları.
- `source-access.json`: 690 URL için erişim zamanı/HTTP ve içerik özeti; üçüncü taraf sayfaların tam metni Git'e eklenmedi.
- `authoring-evidence.json`: var olan üretim dosyaları ve dosya başlığı beyanları; bunlar bağımsız hukuki doğrulama değildir.
- `meb-material-review.json`, `short-language-overlaps.json`: öncelikli inceleme kayıtları.

## Sonraki karar için açık kalanlar

Eski içeriklerin tamamı için bağımsız yazım kaydı sağlanmadığından bütün havuza kesin özgünlük onayı verilemez. Erişilemeyen kaynakların asılları ve eski üretim kayıtları incelenmeli; şüpheli soru gerçekten saptanırsa aynı kimlik/ilerleme ilişkisi korunarak nasıl ele alınacağı ayrıca kararlaştırılmalıdır. Bu görevde eski sorular sessizce yeniden yazılmadı, silinmedi veya canlıdan çıkarılmadı.

Yeni soruların kaynaklarını yalnız müfredat/bilgi doğrulama için kullanma; özgün soru kökü, bağlam, seçenek ve çözüm yazma kuralı `AGENTS.md` içine eklendi. İleride bir otomatik eşleştirme sonucu bütün sorulara otomatik “özgündür” damgası vermez.
