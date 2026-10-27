# V97 · Eksik konulardan 30 yeni Ana sayfa gönderisi

27 Ekim 2026. Başlangıç V96, güncel kaynak `DersKaydir-new-topics-v97/dersreels`.

## Sonuç ve dağılım

15 derse ikişer yeni konu: Türkçe, Tarih, Coğrafya, Müzecilik, Edebiyat,
Psikoloji, Astronomi, Biyoloji, Sanat, Felsefe, Fizik, Kimya, Müzik, Mimari,
Teknoloji. Toplam **30** yeni gönderi; aktif akış **1.871 → 1.901**.
Testler **688**, puanlanabilir sorular **3.285** olarak korundu. Yeni kayıtlar
`feedOnly` anlatımdır; test havuzuna veya 3/5 ilerleme hesabına girmez.
Sabit içerik kimliği ve açık `conceptId`/`concept` metadatası vardır.

## Önceki içerik envanteri ve tekrar kontrolü

Yalnız akış başlıkları taranmadı: **3.571** içerik kaydının başlık, konu,
tam metin, akış metni, soru kökü, cevap alanı, açıklama, seviye ve mevcut
müfredat metadatası; ayrıca **688** ders/testin ünite/katalog bağlantıları
envantere alındı. Akışta gizli test kayıtları da kapsamdadır. Yeni konu
adayları ders sınırı olmadan bu envanterle karşılaştırıldı.

- [Tam başlangıç envanteri ve ders/test kayıtları](verification-v97/before-inventory.json)
- [Aranabilir TSV](verification-v97/all-content.tsv)
- [Derslere göre mevcut konu başlıkları](verification-v97/topics-by-course.json)
- [Ortak başlık/konu/metin grupları](verification-v97/existing-duplicate-groups.json)
- [30 konu için en yakın eski kayıtlar, terim taraması ve anlam farkı](verification-v97/topic-novelty.json)
- [Reddedilen eski konu adayları](verification-v97/rejected-candidates.json)
- [12 sunucu soru yazım dosyasının ek statik taraması](verification-v97/server-source-topic-check.json)

Başlangıçta birebir aynı tam metin grubu 0. Tüm kayıtlarda 722 ortak başlık
grubu var; bunların çoğu beş soruluk testlerin aynı konu başlığını paylaşmasıdır,
otomatik “aynı ders” sayılmadı. Eski “Must her zaman zorunluluk değildir”
başlıklı iki kayıtta kavramsal örtüşme adayı korunarak raporlandı; bu konuya
yeni gönderi eklenmedi. Eski kayıtları silmek/yeniden yazmak bu görevin dışındadır.

Eksik temel ses, Gettier, serbest dolaylı anlatım, mezzotint, siyanotip ve
silika jel adayları mevcut bulunduğu için alınmadı. Hemiola sözcüğü katalogda
geçmese de 3+3/2+2+2 bilgisi eski 6/8–3/4 testlerinde vardı; bu aday da reddedildi
ve hocket ile değiştirildi. Böylece yalnız sözcük eşleşmesine güvenilmedi.

Yeni konuların ad/diğer ad taraması eşleşme vermedi; yakın eski anlatımların
ilk beşi ayrıca incelendi. Örneğin özdevinim, eski yıllık paralaks ölçümü
değildir; kuş damarında ısı değişimi, eski Henle kulpundaki çözünen madde
gradyanı değildir. Yeni içerikler daha önce işlenmemiş ayrı alt öğrenme
amaçlarıyla kabul edildi. Sözcük benzerliği tek başına anlamsal özgünlük veya
evrensel telif garantisi sayılmadı; karşılaştırmanın kapsamı bu kaynak kataloğudur.

## Yeni gönderiler

| Ders | Yeni konu | Gönderi başlığı | Yerel görsel / metadata | Bilgi doğrulama kaynağı |
|---|---|---|---|---|
| Türkçe | Ünlü daralması | Beklemek, bekliyor olur; her ek aynı etkiyi yapmaz | [SVG](assets/lessons-v97/tr-unlu-daralmasi.svg) / [hak kaydı](assets/lessons-v97/tr-unlu-daralmasi.svg.json) | [TDK · Ünlü daralması](https://tdk.gov.tr/icerik/yazim-kurallari/unlu-daralmasi/) |
| Türkçe | Büyük ünlü uyumu | Bir sözcükte ünlülerin kalınlığını izle | [SVG](assets/lessons-v97/tr-buyuk-unlu.svg) / [hak kaydı](assets/lessons-v97/tr-buyuk-unlu.svg.json) | [TDK · Büyük ünlü uyumu](https://tdk.gov.tr/icerik/yazim-kurallari/buyuk-unlu-uyumu/) |
| Tarih | Quipu ile sayısal kayıt | Kayıt tutmak her zaman harf yazmak değildir | [SVG](assets/lessons-v97/hi-quipu.svg) / [hak kaydı](assets/lessons-v97/hi-quipu.svg.json) | [Smithsonian NMAI · Inka khipu](https://americanindian.si.edu/exhibitions/infinityofnations/andes/143866.html) |
| Tarih | 1840 Penny Black ve ön ödemeli posta | Küçük bir pul, ücretin ne zaman ödendiğini gösterir | [SVG](assets/lessons-v97/hi-penny-post.svg) / [hak kaydı](assets/lessons-v97/hi-penny-post.svg.json) | [The Postal Museum · What is a Stamp?](https://staging1.postalmuseum.org/blog/what-is-a-stamp/) |
| Coğrafya | Ekman taşınımı | Rüzgâr ile suyun net taşınma yönü aynı olmayabilir | [SVG](assets/lessons-v97/co-ekman.svg) / [hak kaydı](assets/lessons-v97/co-ekman.svg.json) | [NOAA PMEL · Ocean response to wind forcing](https://pmel.noaa.gov/news-and-media/highlights/steady-state-ocean-response-wind-forcing-extratropical-frontal-regions) |
| Coğrafya | Rüzgârla taşınmada saltasyon | Kum taneleri yalnız uçmaz; sıçrayarak da ilerler | [SVG](assets/lessons-v97/co-saltasyon.svg) / [hak kaydı](assets/lessons-v97/co-saltasyon.svg.json) | [USGS · Eolian Processes](https://pubs.usgs.gov/gip/deserts/eolian/) |
| Müzecilik | Anoksi ile zararlı mücadelesi | Böcek mücadelesinde oksijeni azaltmak bir yöntemdir | [SVG](assets/lessons-v97/mu-anoksi.svg) / [hak kaydı](assets/lessons-v97/mu-anoksi.svg.json) | [Canadian Conservation Institute · Treatment Methods](https://www.canada.ca/en/conservation-institute/services/agents-deterioration/pests/comparison-treatment-methods.html) |
| Müzecilik | Oddy testi | Vitrindeki yeni malzemeyi eserden önce sınamak | [SVG](assets/lessons-v97/mu-oddy.svg) / [hak kaydı](assets/lessons-v97/mu-oddy.svg.json) | [Getty AAT · Oddy test](https://www.getty.edu/vow/AATFullDisplay?find=firing&logic=OR&note=&subjectid=300387584) |
| Edebiyat | Palimpsest | Bir sayfa iki ayrı yazı katmanı taşıyabilir | [SVG](assets/lessons-v97/ed-palimpsest.svg) / [hak kaydı](assets/lessons-v97/ed-palimpsest.svg.json) | [British Library · Palimpsests](https://www.bl.uk/stories/blogs/posts/palimpsests-the-art-of-medieval-recycling) |
| Edebiyat | Anadiplosis | Cümlenin son sözcüğü yeni cümleye köprü olabilir | [SVG](assets/lessons-v97/ed-anadiplosis.svg) / [hak kaydı](assets/lessons-v97/ed-anadiplosis.svg.json) | [BYU Silva Rhetoricae · Anadiplosis](https://rhetoric.byu.edu/Figures/A/anadiplosis.htm) |
| Psikoloji | Dilimin ucunda olgusu | Bildiğini hissetmek, o anda söyleyebilmek değildir | [SVG](assets/lessons-v97/ps-dilin-ucunda.svg) / [hak kaydı](assets/lessons-v97/ps-dilin-ucunda.svg.json) | [OpenStax · Problems with Memory](https://openstax.org/books/psychology-2e/pages/8-3-problems-with-memory) |
| Psikoloji | Kodlama özgüllüğü | Doğru ipucu, öğrenirken kurduğun bağa dayanabilir | [SVG](assets/lessons-v97/ps-kodlama-ozgullugu.svg) / [hak kaydı](assets/lessons-v97/ps-kodlama-ozgullugu.svg.json) | [UC Berkeley · Encoding Specificity](https://www.ocf.berkeley.edu/~jfkihlstrom/IntroductionWeb/memory_supplement.htm) |
| Astronomi | Ay librasyonu | Ay’ın kenarından biraz daha fazlasını görebiliriz | [SVG](assets/lessons-v97/as-librasyon.svg) / [hak kaydı](assets/lessons-v97/as-librasyon.svg.json) | [NASA Science · Moon Observation Tips](https://science.nasa.gov/moon/viewing-tips/) |
| Astronomi | Yıldız özdevinimi | Takımyıldızların biçimi sonsuza dek sabit değildir | [SVG](assets/lessons-v97/as-ozdevinim.svg) / [hak kaydı](assets/lessons-v97/as-ozdevinim.svg.json) | [ESA Gaia · Proper motion](https://www.esa.int/Science_Exploration/Space_Science/Gaia/Proper_motion) |
| Biyoloji | Quorum sensing | Bakteri topluluğunda kimyasal sinyal birikebilir | [SVG](assets/lessons-v97/bi-quorum.svg) / [hak kaydı](assets/lessons-v97/bi-quorum.svg.json) | [American Society for Microbiology · Quorum Sensing](https://asm.org/articles/2020/june/how-quorum-sensing-works) |
| Biyoloji | Karşı akımlı ısı değişimi | Soğuk ayakta dönen kan, gelen kandan ısı alabilir | [SVG](assets/lessons-v97/bi-isi-degisimi.svg) / [hak kaydı](assets/lessons-v97/bi-isi-degisimi.svg.json) | [Cornell Lab of Ornithology · Cold feet](https://www.allaboutbirds.org/news/why-dont-birds-get-cold-feet/) |
| Sanat | Anamorfoz | Şeklin okunması bakış açısına bağlı olabilir | [SVG](assets/lessons-v97/sa-anamorfoz.svg) / [hak kaydı](assets/lessons-v97/sa-anamorfoz.svg.json) | [National Gallery · Anamorphosis glossary](https://www.nationalgallery.org.uk/media/popb55oy/stories-of-art-1500-1600-week-4-handout.pdf) |
| Sanat | Monotip baskı | Düz yüzeydeki boyadan tek baskıya | [SVG](assets/lessons-v97/sa-monotip.svg) / [hak kaydı](assets/lessons-v97/sa-monotip.svg.json) | [The Met · The Painterly Print](https://www.metmuseum.org/es/met-publications/the-painterly-print-monotypes-from-the-seventeenth-to-the-twentieth-century) |
| Felsefe | Sorites paradoksu | Küçük farklar zinciri belirsiz bir sınırı zorlar | [SVG](assets/lessons-v97/fe-sorites.svg) / [hak kaydı](assets/lessons-v97/fe-sorites.svg.json) | [Stanford Encyclopedia of Philosophy · Sorites](https://plato.stanford.edu/entries/sorites-paradox/) |
| Felsefe | Çifte etki ilkesi | Öngörülen sonuç ile amaçlanan sonuç ayrılabilir | [SVG](assets/lessons-v97/fe-cifte-etki.svg) / [hak kaydı](assets/lessons-v97/fe-cifte-etki.svg.json) | [Stanford Encyclopedia of Philosophy · Double Effect](https://plato.stanford.edu/entries/double-effect/) |
| Fizik | Arago-Poisson ışık noktası | Bir diskin gölgesinin ortasında ışık olabilir | [SVG](assets/lessons-v97/fi-arago.svg) / [hak kaydı](assets/lessons-v97/fi-arago.svg.json) | [University of Colorado Boulder · Diffraction around Opaque Disk](https://physicslabs.colorado.edu/demos/optics/diffraction/diffraction-around-objects/diffraction-around-opaque-disk/) |
| Fizik | Barkhausen etkisi | Mıknatıslanma her ölçekte pürüzsüz artmaz | [SVG](assets/lessons-v97/fi-barkhausen.svg) / [hak kaydı](assets/lessons-v97/fi-barkhausen.svg.json) | [Harvard · Barkhausen Effect](https://sciencedemonstrations.fas.harvard.edu/presentations/barkhausen-effect) |
| Kimya | Kritik misel derişimi | Derişim arttıkça moleküllerin birlikteliği değişebilir | [SVG](assets/lessons-v97/ki-misel.svg) / [hak kaydı](assets/lessons-v97/ki-misel.svg.json) | [IUPAC Gold Book · Critical micelle concentration](https://goldbook.iupac.org/terms/view/C01395) |
| Kimya | Zeolitlerde moleküler elek | Molekül için boşluk kadar giriş de önemlidir | [SVG](assets/lessons-v97/ki-zeolit.svg) / [hak kaydı](assets/lessons-v97/ki-zeolit.svg.json) | [USGS · Molecular Sieve Properties](https://pubs.usgs.gov/of/1973/0261/report.pdf) |
| Müzik | Piyanoda esnetilmiş akort | Gerçek piyano teli ideal telden ayrılabilir | [SVG](assets/lessons-v97/mz-akort.svg) / [hak kaydı](assets/lessons-v97/mz-akort.svg.json) | [Acoustical Society of America · Piano acoustics](https://acoustics.org/pressroom/httpdocs/134th/galembo.htm) |
| Müzik | Hocket | Bir ezgi farklı sesler arasında tamamlanabilir | [SVG](assets/lessons-v97/mz-hocket.svg) / [hak kaydı](assets/lessons-v97/mz-hocket.svg.json) | [Columbia University Jazz Glossary · Hocket](https://ccnmtl.columbia.edu/projects/jazzglossary/h/hocket.html) |
| Mimari | Ters çatı katman sırası | Isı yalıtımı su yalıtımının üstünde olabilir | [SVG](assets/lessons-v97/mi-ters-cati.svg) / [hak kaydı](assets/lessons-v97/mi-ters-cati.svg.json) | [WBDG · UFC Roofing glossary](https://www.wbdg.org/api/documents/media/3436e098-6883-4c0c-80f6-b2bd14950736/file) |
| Mimari | Kapiler kırıcı tabaka | Büyük boşluklar kılcal su yolunu kesebilir | [SVG](assets/lessons-v97/mi-kapiler.svg) / [hak kaydı](assets/lessons-v97/mi-kapiler.svg.json) | [PNNL Building America · Moisture Flow](https://basc.pnnl.gov/information/building-science-introduction-moisture-flow) |
| Teknoloji | Bloom filtresi | Yok cevabı kesin, var cevabı ihtimalli olabilir | [SVG](assets/lessons-v97/te-bloom.svg) / [hak kaydı](assets/lessons-v97/te-bloom.svg.json) | [Redis documentation · Probabilistic data structures](https://redis.io/docs/latest/stack/bloom/) |
| Teknoloji | Lamport mantıksal saati | Büyük zaman damgası tek başına nedensellik kanıtı değildir | [SVG](assets/lessons-v97/te-lamport.svg) / [hak kaydı](assets/lessons-v97/te-lamport.svg.json) | [Leslie Lamport · Time, Clocks and the Ordering of Events](https://www.microsoft.com/en-us/research/publication/time-clocks-ordering-events-distributed-system/) |

## Bilgi ve görsel hakları

Metin, örnek ve SVG'ler bu görevde bağımsız yazıldı. Kaynaklar yalnız olgu,
terim ve kapsam denetimi içindir; ders kitabı/soru bankası metni veya şekli
alınmadı. TDK, Smithsonian, Postal Museum, NOAA, USGS, CCI, Getty, British
Library, BYU, UC Berkeley, NASA, ESA, ASM, Cornell, National Gallery, The Met,
Stanford, üniversite fizik laboratuvarları, IUPAC, ASA, Columbia, WBDG/PNNL,
Redis ve Lamport'un araştırma yayını kullanıldı. Her URL kart kaydında ve
`information-source-review-v97.json` içindedir. Kaynakta geçen iddiaların
çevirisi veya korunan örnekleri kopyalanmadı. TDK/müze sayfalarının bazılarında
doğrudan 403/502 alındığında resmî indeks metni/alternatif kurumsal kaynak
incelendi; erişilemeyen bir medya lisansı kabul edilmiş sayılmadı.

30 ayrı, yerel özgün SVG; 0 dış fotoğraf, 0 AI görseli. Metinler kaldırıldığında
da 30 ayrı geometri özeti vardır. Orijinal şema ilkelleri ve mevcut renk sistemi
kullanıldı; uygulama teması veya kart bileşeni yeniden tasarlanmadı. Şemalar
gerçek eser/deney fotoğrafı diye sunulmaz; ölçekli olmayan taslaklar temsilîdir.

Her `.svg.json`: eser sahibi, doğrudan yerel kaynak, yerel hak kaydı, kullanım
koşulu, kontrol tarihi, SHA-256 ve kod üretim yöntemi içerir. Mevcut teknik
`LicenseRef-KonuPik-Original` tanımlayıcısı uyumluluk için korunur; üçüncü taraf
Creative Commons lisansı/tescil değildir. Bu uygulamada ticari kullanım,
barındırma, dağıtım ve düzenleme amacıyla teslim edilmiştir.

- [Bilgi doğrulama kayıtları](information-source-review-v97.json)
- [Dosya bazında görsel envanteri](media-license-inventory-v97.json)
- [Kartta açılan lisans/kaynak sayfası](gorsel-lisanslari-v97.html)
- [Yerel SVG kullanım kaydı](ORIGINAL-DIAGRAMS-V97.html)

## Korunan davranış ve doğrulama

`app.js`, `feed-session.js`, `feed-reading.js/css`, kart stilleri, tema,
gezinme, beğeni/yorum/kaydet/paylaş, Öğren/Düello, Auth, görev/XP/ödül
dosyaları değiştirilmedi. 1.871 eski akış kartının ve öğrenme/test içeriğinin
metni, kimliği, görseli ve test bağlantısı korundu. Görseli eksik eski dosya 0;
bu görevde eski dosya değiştirilmedi. Kaydırma, yenileme ve filtrede V96'nın
kullanıcı/sekme bazlı sabit kimlik defteri aynı kalır. Depolama engellenirse
yenileme boyunca kalıcılık garantisi yoktur; sayfa belleğinde tekilleştirme sürer.

- [Yeni 30 SVG kontrolü](verification-v97/art-check.json): taşan/çakışan metin 0.
  [İlk görsel özet](verification-v97/diagram-contact-1.png),
  [ikinci özet](verification-v97/diagram-contact-2.png) gözle incelendi.
- [Gerçek kart bileşeninde tüm yeni görseller](verification-v97/visible-media.json):
  30/30 `ready`; bilgi ve lisans bağlantıları var.
- [Yeni kartların beş ekran kontrolü](verification-v97/new-card-ui.json):
  320×568, 360×800, 390×844, 430×932, 844×390'da tam metin, sabit kart/eylem
  konumu, sıçramasız aç-kapat ve iç kaydırıcı olmaması geçti. Yeni kartların
  en küçük açılmış puntosu kısa telefon ve yatay görünümde 12 px.
- [Mevcut tam okuyucu kontrolü](verification-v97/reading/feed-reading-check.json):
  1.901 kart × 8 ölçü; video, klavye, dokunma/tekerlek, sosyal eylemler ve
  doğru bildirim hedefi geçti. Eski aşırı uzun metinlerde 8,75 px kısa telefon /
  8,25 px yatay sınırlaması sürer; bu görevde eski metin/okuyucu değiştirilmedi.
- [Sonlu seçim/filtre/yenileme](verification-v97/pagination-selection.json):
  tüm 1.901 farklı kimlik, yeni 30 kayıt ve tek bitiş kartı; tekrarlanan kimlik 0.
- [Sayfalama DOM kanıtı](verification-v97/pagination-dom.json): 320/430 px'de
  150 ilerleme, 155 tekil ekleme, 143 eski kart kaldırma, azami konum farkı 0 px.
- [Örneklerin ek anlam/sayı kontrolü](verification-v97/example-checks.json):
  anadiplosiste son sözcük/sonraki ilk sözcük, Lamport alım sayacı, Bloom bitleri,
  hocket ses paylaşımı, ısı aktarım yönü ve diğer şekil-metni ilişkileri.
- [Derleme](verification-v97/build.json): mevcut `tools/prepare-native.cjs`,
  yerel uygulama + SDK + 30 SVG; gerçek Android AAB/cihaz testi değildir.
- [Kaynak koruma](verification-v97/source-preservation.json) ve
  [dosya listesi](V97-DEGISEN-DOSYALAR.json).

Tarayıcı kontrolleri dış ağ kapalı sentetik yerel fixture ile gerçek renderer
ve stilleri kullanır. Canlı hesaba rapor veya ödül yazılmaz. Yerel kaynakta
görünür olmak, barındırılan üretim sitesine dağıtım yapılmış demek değildir.
Bu görevde GitHub aktarımı veya frontend/site/Play dağıtımı yapılmadı.

## Onayla uygulanan canlı katalog

`V97-KESFET-KATALOG.sql`, yalnız mevcut `account_questions` ve
`quest_post_catalog_v82` tablolarına 30'ar yeni gönderi kaydı ekledi.
Şema/RPC/yetki, testler, eski kayıtlar, puan/ödül formülü ve bakiyeler değişmedi.
Yerelde tekillik/eski kayıt koruma/çakışmada tüm işlemin geri alınması geçti.
Tam dosya için ayrı açık kullanıcı onayı alındı; onaylanan kaynak değiştirilmeden
canlıya uygulandı. İki tabloda 30'ar kayıt ve dosyadaki bütün alan/ders
eşleşmeleri doğrulandı. Eski kayıtları kapsayan 48 grubun sayı/hash değerleri
ile sunucu fonksiyon özeti aynı kaldı. Katalog eki bir kez uygulandı;
önceki V96/eski SQL'ler tekrar çalıştırılmadı.

[Canlı makbuz](verification-v97/live-catalog.json),
[tam SQL ve etkisi](V97-SQL-INCELEME.md),
[yerel SQL kontrolü](verification-v97/catalog-local.json).
Onaylı kaynak SHA-256: `415371ef030b514f6bc1ca587a677ab2283cec3792d45ad845900267be11a314`.
SQL başlığındaki “hazırlandı” ifadesi onaylanan değişmez kaynağın tarihsel
notudur; güncel uygulama durumu canlı makbuzdadır. Yeniden çalıştırmayın.
Bu, canlı kullanıcı hesabından bildirim/ödül uçtan uca testi değildir.
Frontend/GitHub/site dağıtımı bu katalog işleminde yapılmadı.

## Sonraki GitHub aktarımı — 28 Ekim 2026

Kaynaklar ve metin/JSON kanıtları [PR #40](https://github.com/theozzyy/Lessogro/pull/40)
ile `codex/derskaydir-v97-new-topics` dalına aktarıldı. 101 dosyanın uzak blob
özetleri yerel kaynakla eşleşti; diğer 5.161 dosya korundu. Main birleştirmesi,
Supabase işlemi veya site/Play dağıtımı yapılmadı. Vercel kontrolü dashboard’dan
iptal edilmiş görünüyor. Tam aktarım ve dışarıda tutulan yerel kanıtlar
V97-AKTARIM-DURUMU.md içindedir.
