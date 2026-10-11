# Lessogro v45 yeni içerik kaynak notları

Hazırlanan dosya: `outputs/Lessogro-adil-cevap-icerik-v45/dersreels/extra-facts-v45.js`.

70 yeni kart: içerik sayısı düşük altı derse 10'ar kart ve İngilizceye 10 bağlam uygulaması. Mevcut `facts.js`, `extra-facts-humanities.js` ve `extra-facts-english.js` başlıkları okundu. Bu ek, mevcut veri dosyalarını değiştirmeden `baseFacts` sonuna kart ekler. Her kartın `source` alanında doğrudan destekleyici URL bulunur. Açıklamalar, senaryolar ve İngilizce cümleler uygulama için yazıldı; kaynaklardan alıntı yapılmadı.

Kaynaklar 11 Ekim 2026'da web üzerinden incelendi. Bazı kurumlar tam sayfa erişimini kısıtladığında, aynı kurumun arama indeksinde görünen tanım metni kullanıldı. Tate kopya alan adları kaynak olarak alınmadı. Open Music Theory eski sürümünün erişilebilir resmî sayfaları kullanıldı; erişilemeyen yeni Pressbooks adresleri eklenmedi.

## Üniteler ve dersler

| Ders | expansionUnit.id | Kart | İlk 5 kart | Son 5 kart |
|---|---|---:|---|---|
| Müzik | `v45-music-reading` | 10 | Süreleri ve notaları oku · Temel | Ritim ve akor ilişkilerini çöz · Orta |
| Mimari | `v45-architecture-elements` | 10 | Klasik düzenleri tanı · Temel | Cepheyi ve iç mekânı oku · Orta |
| Felsefe | `v45-philosophy-arguments` | 10 | Gerekçeleri ve koşulları ayır · Temel | Çıkarım biçimlerini değerlendir · Orta |
| Müzecilik | `v45-museum-care` | 10 | Kayıt ve taşıma kararları · Temel | Malzemeye göre koruma · Orta |
| Sanat | `v45-art-practices` | 10 | Yüzeyle görüntü üret · Temel | Hareketi ve mekânı yorumla · Orta |
| Edebiyat | `v45-literature-reading` | 10 | Dizenin akışını oku · Temel | Biçimi ve konuşmacıyı yorumla · Orta |
| İngilizce | `v45-english-context` | 10 | Günlük mesajı doğru yaz · A2 | Bağlamdan anlamı çöz · B1 |

İngilizce kartlarda eski şemaya uyum için `unit:13` ve `unitTitle` da vardır. Ders seviyeleri öğretim düzeni için editoryal sınıflandırmadır; dışarıdan alınmış bir sınav ölçümü değildir.

## Müzik

| Kart anahtarı | Desteklenen bilgi | Kaynak |
|---|---|---|
| `v45-music-dotted-note`, `v45-music-tie` | Noktanın süreye yarım değer eklemesi; aynı yükseklikteki seslerin bağla uzatılması | [Open Music Theory · Rhythmic values](https://openmusictheory.github.io/rhythmicValues.html) |
| `v45-music-ledger-line` | Portenin dışındaki notalar için ek çizgi | [Open Music Theory · Basic notation](https://openmusictheory.github.io/basicNotation.html) |
| `v45-music-enharmonic` | Aynı piyano tuşunun farklı nota adlarıyla gösterilebilmesi; eşit aralıklı akort kapsamı açık | [Open Music Theory · Pitches](https://openmusictheory.github.io/pitches.html) |
| `v45-music-key-signature`, `v45-music-relative-minor` | Donanımın değiştirici işaretleri göstermesi; do majör/la minörün donanımı paylaşması | [Open Music Theory · Key signatures](https://openmusictheory.github.io/keySignatures.html) |
| `v45-music-triplet` | İkili bölünmede üçlü ritmik bölünme kullanılması | [Open Music Theory · Beams and borrowed divisions](https://openmusictheory.github.io/beams.html) |
| `v45-music-triad`, `v45-music-chord-inversion` | Üçlü aralıklarla düzenlenen üç ses sınıfı; kök dışındaki sesin basta bulunması | [Open Music Theory · Triads](https://openmusictheory.github.io/triads.html) |
| `v45-music-half-cadence` | Klasik tonal bağlamda dominantta biten yarım kadans | [Open Music Theory · Classical cadence types](https://openmusictheory.github.io/cadenceTypes.html) |

Nota anahtarı, ritim, ölçü, majör dizi, oktav ve senkopun mevcut tanımları yeniden eklenmedi. Yeni kartlar yazıyı çözme ve sesler arasındaki ilişkileri öğrenme hedefi taşır.

## Mimari

| Kart anahtarı | Desteklenen bilgi | Kaynak |
|---|---|---|
| `v45-architecture-doric`, `v45-architecture-ionic`, `v45-architecture-corinthian` | Yunan Dor düzeninde kaidesiz sütun; İyon başlığında volüt; Korint başlığında akantus | [Metropolitan Museum · Architecture in Ancient Greece](https://www.metmuseum.org/es/essays/architecture-in-ancient-greece) |
| `v45-architecture-entablature`, `v45-architecture-architrave`, `v45-architecture-frieze`, `v45-architecture-cornice`, `v45-architecture-pediment` | Klasik üst yapının parçaları, alt/orta/üst ilişkileri ve alınlık | [Getty Museum · Architecture Vocabulary](https://www.getty.edu/education/teachers/classroom_resources/curricula/art_architecture/downloads/arch_vocabulary.pdf) |
| `v45-architecture-nave` | Kilisenin uzunlamasına ana mekânı ve yan sahınlarla ilişkisi | [Metropolitan Museum · The Cloisters, sözlük](https://resources.metmuseum.org/resources/metpublications/pdf/The_Cloisters_Medieval_Art_and_Architecture_2005.pdf) |
| `v45-architecture-clerestory` | Yüksek orta nefte, yan sahın çatılarının üstündeki pencere kuşağı | [National Gallery · Basilicas](https://www.nationalgallery.org.uk/paintings/glossary/basilicas) |

Mevcut sütun başlığı tanımı yerine üç düzenin ayırt edici biçimleri ve cephedeki parçaların yerleri öğretilir. Kaidesiz sütun bilgisi Antik Yunan Dor düzeniyle sınırlandırılır.

## Felsefe

| Kart anahtarı | Desteklenen bilgi | Kaynak |
|---|---|---|
| `v45-philosophy-premise`, `v45-philosophy-conclusion` | Sonucu destekleyen gerekçeler ve desteklenen iddia ayrımı | [Rice University / OpenStax · 5.3 Arguments](https://openstax.org/books/introduction-philosophy/pages/5-3-arguments) |
| `v45-philosophy-necessary-condition`, `v45-philosophy-sufficient-condition`, `v45-philosophy-counterexample` | Gereklilik, yeterlilik ve evrensel iddiaya karşı örnek | [Rice University / OpenStax · 5.2 Logical Statements](https://openstax.org/books/introduction-philosophy/pages/5-2-logical-statements) |
| `v45-philosophy-modus-ponens`, `v45-philosophy-modus-tollens`, `v45-philosophy-affirming-consequent`, `v45-philosophy-denying-antecedent` | İki geçerli ve iki geçersiz koşullu çıkarım biçimi | [Rice University / OpenStax · 5.4 Types of Inferences](https://openstax.org/books/introduction-philosophy/pages/5-4-types-of-inferences) |
| `v45-philosophy-abduction` | En iyi açıklamaya çıkarım ve yeni bilgiyle değişebilmesi | [Stanford Encyclopedia of Philosophy · Abduction](https://plato.stanford.edu/entries/abduction/) |

Kare, dördün katı ve penguen örnekleri özgün öğretim senaryolarıdır. Öncüller, yeterlilik ve geçerlilik birbirine karıştırılmaz; geçersiz çıkarımda sonucun mutlaka yanlış olduğu söylenmez. Mevcut genel tümdengelim/tümevarım kartları tekrar edilmez.

## Müzecilik

| Kart anahtarı | Desteklenen bilgi | Kaynak |
|---|---|---|
| `v45-museum-accessioning` | Koleksiyona resmî eklemenin belgelenmesi | [Smithsonian · Collections management terms](https://repository.si.edu/bitstream/handle/10088/17230/opanda_CMExecSum.pdf) |
| `v45-museum-deaccessioning` | Koleksiyon sorumluluğundan resmî ve kalıcı çıkarma | [US Geological Survey · Glossary of Terms](https://www.usgs.gov/scientific-collections/glossary-terms) |
| `v45-museum-dissociation` | Nesne ile verisi arasındaki bağın kaybı | [Canadian Conservation Institute · Dissociation](https://www.canada.ca/en/conservation-institute/services/agents-deterioration/dissociation.html) |
| `v45-museum-handling-base`, `v45-museum-location-update`, `v45-museum-padded-cart` | Ağırlığı sağlam tabandan destekleme; taşıma sonrasında konumu güncelleme; yastıklama ve titreşim | [Canadian Conservation Institute · Handling heritage objects](https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/handling-heritage-objects.html) |
| `v45-museum-metal-fingerprints`, `v45-museum-wood-offgassing` | Çıplak elle temasın metal yüzeyde iz bırakması; ahşap kaynaklı asitlerin korozyon riski | [Canadian Conservation Institute · Metal objects](https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/metal-objects.html) |
| `v45-museum-silica-gel` | Koşullandırılmış nem tamponunun kapalı hacimde kullanılması | [Canadian Conservation Institute · Silica Gel, Technical Bulletin 33](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/silica-gel-relative-humidity.html) |
| `v45-museum-emergency-plan` | Olay öncesinde görev, iletişim ve kurtarma düzeni hazırlama | [Canadian Conservation Institute · Emergency Plan Template](https://www.canada.ca/en/conservation-institute/services/preventive-conservation/response-planning-heritage-institutions/emergency-plan-template.html) |

Mevcut envanter, provenans, durum raporu, eser ödüncü, UV filtresi ve zararlı izleme tanımları yeniden eklenmedi. Nem için her malzemeye ortak sayısal bir hedef verilmedi. Kartlar yeni uygulama ayrımlarını öğretir.

## Sanat

| Kart anahtarı | Desteklenen bilgi | Kaynak |
|---|---|---|
| `v45-art-frottage` | Dokuyu kâğıt üstünde sürtme yoluyla alma | [MoMA · Frottage](https://www.moma.org/collection/terms/frottage) |
| `v45-art-grattage` | Yaş boya yüzeyini kazıyarak doku üretme | [National Galleries of Scotland · Grattage](https://www.nationalgalleries.org/art-and-artists/glossary-terms/grattage) |
| `v45-art-decalcomania` | Boyanın bastırılarak başka yüzeye aktarılması | [National Galleries of Scotland · Decalcomania](https://www.nationalgalleries.org/art-and-artists/glossary-terms/decalcomania) |
| `v45-art-photomontage` | Fotoğraf parçalarını birleşik bir görüntüde kurma | [National Portrait Gallery · Photomontage](https://www.npg.org.uk/collections/explore/glossary-of-art-terms/photomontage) |
| `v45-art-readymade` | Hazır gündelik nesnenin sanatçı tarafından sanat olarak seçilip sunulması | [MoMA · Readymade](https://www.moma.org/collection/terms/readymade) |
| `v45-art-kinetic` | Gerçek hareket içeren sanat | [MoMA · Kinetic art](https://www.moma.org/collection/terms/kinetic-art) |
| `v45-art-mobile` | Dengeli ayrı parçaları hareket eden mobil heykel | [MoMA · Alexander Calder, Spider](https://www.moma.org/collection/works/81431) |
| `v45-art-land` | Araziyi yapıtın oluşumunda kullanma ve Double Negative örneği | [Museum of Contemporary Art, Los Angeles · Double Negative](https://www.moca.org/artworks/double-negative-2) |
| `v45-art-site-specific`, `v45-art-performance` | Belirli yer için tasarım; eylem/hareket/jest içeren canlı sanat sunumları | [MoMA · Glossary of Art Terms](https://www.moma.org/momaorg/shared/flattened_pages/moma_learning/glossary/) |

Frottage, grattage ve dekalkomani ayrı üretim eylemleridir. Kinetik sanat genel kategoridir; mobil kartı bu kategoride özgül dengeli yapıyı öğretir. Fotomontaj yalnızca genel kolajın tekrar tanımı olarak bırakılmaz, fotoğraf kaynaklı görüntü kurma becerisine bağlanır.

## Edebiyat

| Kart anahtarı | Desteklenen bilgi | Kaynak |
|---|---|---|
| `v45-literature-enjambment` | Tamamlanmayan anlamın sonraki dizeye akması | [Poetry Foundation · Learning the Poetic Line](https://www.poetryfoundation.org/articles/70144/learning-the-poetic-line) |
| `v45-literature-caesura` | Dize içindeki dilbilgisel veya noktalama durağı | [Poetry Foundation · Caesura](https://www.poetryfoundation.org/education/glossary/caesura) |
| `v45-literature-refrain` | Aralıklarla tekrarlanan bölüm | [Poetry Archive · Refrain](https://poetryarchive.org/glossary/refrain/) |
| `v45-literature-end-stopped` | Satır sonunda dilbilgisel/anlamsal tamamlanma | [Poetry Foundation · End-stopped](https://www.poetryfoundation.org/education/glossary/end-stopped) |
| `v45-literature-couplet` | Ardışık iki dize, çoğunlukla uyak | [Academy of American Poets · Couplet](https://poets.org/glossary/couplet) |
| `v45-literature-tercet` | Uyaklı veya uyaksız üç dize | [Poetry Foundation · Tercet](https://www.poetryfoundation.org/education/glossary/tercet) |
| `v45-literature-blank-verse` | İngilizce şiirde uyaksız iambik beşli ölçü | [Poetry Foundation · Blank verse](https://www.poetryfoundation.org/education/glossary/blank-verse) |
| `v45-literature-ekphrasis` | Sanat yapıtını betimleyip yorumlayan şiir | [Poetry Foundation · Ekphrasis](https://www.poetryfoundation.org/education/glossary/ekphrasis) |
| `v45-literature-elegy` | Yaslı/düşünceli şiir, modern kullanım | [Open University · What is poetry? Glossary](https://www.open.edu/openlearn/history-the-arts/literature/what-poetry/content-section-11) |
| `v45-literature-dramatic-monologue` | Karakterin sessiz dinleyiciye hitap ettiği şiirsel konuşma | [Poetry Foundation · The Victorian Era](https://www.poetryfoundation.org/collections/153447/an-introduction-to-the-victorian-era) |

Türkçe edebiyat ile İngilizce şiir terimleri eş anlamlıymış gibi genellenmez. Couplet ve blank verse kartlarının geleneği açık yazılır; dramatik monolog karakterin zihnindeki sessiz iç monologdan ayrılır. Mevcut sone, haiku, şiir türleri ve söz sanatları tekrar edilmez.

## İngilizce

| Kart anahtarı | Desteklenen kural/uygulama | Kaynak |
|---|---|---|
| `v45-english-message-dont`, `v45-english-message-its`, `v45-english-possessive-its` | Olumsuz daraltma; it is daraltması; kesmesiz iyelik its | [Cambridge English Grammar Today · Apostrophe](https://dictionary.cambridge.org/grammar/british-grammar/contraction) |
| `v45-english-message-were`, `v45-english-has-in-context`, `v45-english-would-in-context`, `v45-english-had-in-context` | We are daraltması; 's ve 'd biçimlerinin cümledeki fiile göre açılması | [Cambridge English Grammar Today · Contractions](https://dictionary.cambridge.org/us/grammar/british-grammar/contractions) |
| `v45-english-invitation-writing` | Kibar e-posta daveti | [British Council · Study date email](https://learnenglishteens.britishcouncil.org/skills/writing/a1-writing/study-date-email) |
| `v45-english-contrast-writing` | However ile önceki beklentiye karşıt bilgi | [Cambridge Learner's Dictionary · However](https://dictionary.cambridge.org/dictionary/learner-english/however) |
| `v45-english-purpose-reading` | To + fiil ile eylemin amacı | [British Council · To-infinitives](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/infinitives) |

`acceptedAnswers` açıkça tanımlıdır: `don't/dont/do not` aynı olumsuz anlamla kabul edilir. `we're/we are` ve `it's/it is` kabul edilir, `were` ve `its` bu listelere eklenmez. İyelik kartında yalnız `its` kabul edilir. `'s` ve `'d` yorumlama sorularında seçilen açılım (`has`, `would`, `had`) tek kabul edilen sözcüktür. Apostrof farklılığı tek başına her İngilizce sözcüğe uygulanan bir eş anlamlılık kuralı yapılmaz.

## Çalışma sınırı

İçerik ve kaynak denetimi yapıldı. Uygulama kodu, mevcut öğrenme yolu, eski kartlar veya hesap verileri değiştirilmedi. Bu alt görevde uygulama/test komutu çalıştırılmadı; entegrasyon üst göreve bırakıldı.
