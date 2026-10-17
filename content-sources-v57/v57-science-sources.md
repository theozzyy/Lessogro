# V57 bilim ve uygulamalı dersler kaynak notları

Tarih: 17 Ekim 2026. İçerik ve sayısal senaryolar Lessogro için özgün yazılmıştır; kaynak cümleler aktarılmamıştır. Kaynaklar bilgi ve kavram doğrulaması içindir.

## Kapsam ve eski içerikten ayrım

İncelenen katalog: facts.js; extra-facts-science.js, extra-facts-social.js, extra-facts-humanities.js, extra-facts-english.js, extra-facts-v45.js, extra-facts-v53.js, extra-facts-v56.js; content-v56-science.json, content-v56-humanities.json ve content-v56-culture.json. Ders başına mevcut konu başlıkları taranmış, aynı giriş kazanımlarını tekrar etmeyen yeni konular seçilmiştir. Matematikte eski bileşke/logaritma/sayma yerine polinom, kanıt ve vektör; fizikte eski devre/ısı dengesi yerine elektrostatik, çember ve salınım; biyolojide bağlı genler yerine popülasyon modeli ve hücre denetimi kullanılmıştır. Uzmanlık konularına sınav etiketi eklenmemiştir.

## Yeni kayıt kontrolleri

9 ders; her derste 8 görünür kart, 4 beş soruluk set, 20 soru. Toplam 72 kart, 36 set, 180 soru. Ders başına 6 Orta, 10 Orta-zor, 4 Zor. q1–q3 A, q4–q5 B konusundadır; yalnız q1 ve q4 kart taşır. Bütün kayıtlarda author=lessogro, kalıcı ASCII v57 anahtarı, kaynak, açıklama ve üç farklı yanlış seçenek bulunur. Mevcut cloze motorunun valid/locate kuralları yalnız yeni kayıtlarda veri biçimi için uygulanmıştır. Mevcut dosyalar değiştirilmemiş, uygulama testi veya canlı işlem yapılmamıştır.

## Kart şemaları

72 kartın her birinde diagram alanı vardır: flow, compare veya steps türü; konu başlığı; üç doğru bilgi düğümü ve açıklayıcı not. Düğümler en çok 45, notlar en çok 90 karakterdir. Bunlar içerik kaynağındaki kavramlardan özgün olarak yazılmış şema özetleridir; gerçek molekül, anatomi fotoğrafı veya ölçüm görüntüsü sunulmaz. Sunumda Özgün konu şeması etiketiyle kullanılacak veri hazırlanmıştır. Kart metinleri 75–106 kelime aralığında, üç paragraftır.

## Kaynak haritası

Her satır bir kartı, ona bağlı soruları ve şema özetini gösterir. A kartı q1–q3; B kartı q4–q5 sorularına kaynak olur. Açık ders kitapları kendi yazarlarının öğretim kaynakları, RFC belgeleri standart metinler, ürün dokümanları ilgili geliştiricinin dokümantasyonu; kurum sayfaları kurumun kendi açıklamalarıdır.

| Ders / Set | Kart ve kazanım | Birincil kaynak |
| --- | --- | --- |
| Matematik / v57-matematik-01 A | Uzun bölme yapmadan kalanı bulmak | [Kaynak](https://openstax.org/books/college-algebra-2e/pages/5-5-zeros-of-polynomial-functions) |
| Matematik / v57-matematik-01 B | Bir kök, hangi çarpanı haber verir? | [Kaynak](https://openstax.org/books/intermediate-algebra-2e/pages/5-4-dividing-polynomials) |
| Matematik / v57-matematik-02 A | Kökleri çözmeden toplamlarını okumak | [Kaynak](https://openstax.org/books/intermediate-algebra-2e/pages/9-3-solve-quadratic-equations-using-the-quadratic-formula) |
| Matematik / v57-matematik-02 B | Kökler kaydırılınca denklem nasıl değişir? | [Kaynak](https://openstax.org/books/college-algebra-2e/pages/3-5-transformation-of-functions) |
| Matematik / v57-matematik-03 A | Tümevarımda ilk basamak niçin gerekir? | [Kaynak](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf) |
| Matematik / v57-matematik-03 B | Tek karşı örnek neden yeterlidir? | [Kaynak](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/) |
| Matematik / v57-matematik-04 A | Diklik bilgisini bileşenlerden çıkarmak | [Kaynak](https://openstax.org/books/precalculus-2e/pages/8-8-vectors) |
| Matematik / v57-matematik-04 B | Bir vektörün tek yöndeki payını bulmak | [Kaynak](https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product) |
| Fizik / v57-fizik-01 A | Yükler arasındaki uzaklık iki katına çıkarsa | [Kaynak](https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law) |
| Fizik / v57-fizik-01 B | Sıfır alan, sıfır potansiyel demek midir? | [Kaynak](https://openstax.org/books/university-physics-volume-2/pages/7-3-calculations-of-electric-potential) |
| Fizik / v57-fizik-02 A | Sürat sabitken ivme nasıl oluşur? | [Kaynak](https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-circular-motion) |
| Fizik / v57-fizik-02 B | Merkezcil kuvvet yeni bir kuvvet türü değildir | [Kaynak](https://openstax.org/books/university-physics-volume-1/pages/6-3-centripetal-force) |
| Fizik / v57-fizik-03 A | Salınımın uç noktasında cisim neden geri döner? | [Kaynak](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion) |
| Fizik / v57-fizik-03 B | Küçük tekrarlar büyük salınım üretebilir | [Kaynak](https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations) |
| Fizik / v57-fizik-04 A | Isı makinesi bütün ısıyı işe çevirebilir mi? | [Kaynak](https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle) |
| Fizik / v57-fizik-04 B | Enerji korunurken kullanılabilirlik azalabilir | [Kaynak](https://openstax.org/books/university-physics-volume-2/pages/4-6-entropy) |
| Kimya / v57-kimya-01 A | Tepkime basamakları değişince toplam enerji | [Kaynak](https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy) |
| Kimya / v57-kimya-01 B | Bağ kırmak mı enerji verir, bağ kurmak mı? | [Kaynak](https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds) |
| Kimya / v57-kimya-02 A | Aynı miktar çözünen, aynı donma noktası mı? | [Kaynak](https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties) |
| Kimya / v57-kimya-02 B | Zardan su geçişini basınçla dengelemek | [Kaynak](https://openstax.org/books/chemistry-atoms-first-2e/pages/11-4-colligative-properties) |
| Kimya / v57-kimya-03 A | Elektronlar aynı enerjili orbitallere nasıl yerleşir? | [Kaynak](https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations) |
| Kimya / v57-kimya-03 B | Bir periyotta enerji her adımda artar mı? | [Kaynak](https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties) |
| Kimya / v57-kimya-04 A | Aynı karbonil, iki farklı organik sınıf | [Kaynak](https://openstax.org/books/chemistry-atoms-first-2e/pages/21-3-aldehydes-ketones-carboxylic-acids-and-esters) |
| Kimya / v57-kimya-04 B | Ester bağı suyla açıldığında | [Kaynak](https://openstax.org/books/organic-chemistry/pages/21-6-chemistry-of-esters) |
| Biyoloji / v57-biyoloji-01 A | Çekinik fenotipten alel sıklığına geçmek | [Kaynak](https://openstax.org/books/biology-2e/pages/19-1-population-evolution) |
| Biyoloji / v57-biyoloji-01 B | Uyum avantajı olmadan alel sıklığı değişebilir | [Kaynak](https://openstax.org/books/biology-2e/pages/19-2-population-genetics) |
| Biyoloji / v57-biyoloji-02 A | Yangın sonrası başlangıç gerçekten sıfır mı? | [Kaynak](https://openstax.org/books/biology-2e/pages/45-6-community-ecology) |
| Biyoloji / v57-biyoloji-02 B | Birlikte yaşayan türler aynı kaynağı nasıl paylaşır? | [Kaynak](https://openstax.org/books/biology/pages/45-6-community-ecology) |
| Biyoloji / v57-biyoloji-03 A | Hücre döngüsü neden kontrol noktalarında durur? | [Kaynak](https://openstax.org/books/biology-2e/pages/10-3-control-of-the-cell-cycle) |
| Biyoloji / v57-biyoloji-03 B | Programlı hücre ölümü gelişime nasıl katkı sağlar? | [Kaynak](https://www.genome.gov/genetics-glossary/apoptosis) |
| Biyoloji / v57-biyoloji-04 A | Sıcak ortamda karbonu yoğunlaştırmak | [Kaynak](https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules) |
| Biyoloji / v57-biyoloji-04 B | Gece alınan karbon gündüz nasıl kullanılır? | [Kaynak](https://openstax.org/books/biology/pages/8-3-using-light-energy-to-make-organic-molecules) |
| Astronomi / v57-astronomi-01 A | Yıldız günü neden daha kısadır? | [Kaynak](https://openstax.org/books/astronomy-2e/pages/4-3-keeping-time) |
| Astronomi / v57-astronomi-01 B | Bir gezegenin gökyüzündeki döngüsü yörünge yılı değildir | [Kaynak](https://astro.unl.edu/naap/ssm/ssm_advanced.html) |
| Astronomi / v57-astronomi-02 A | Bir yıldızın ritmi uzaklığını nasıl söyler? | [Kaynak](https://openstax.org/books/astronomy-2e/pages/19-3-variable-stars-one-key-to-cosmic-distances) |
| Astronomi / v57-astronomi-02 B | Bir patlama nasıl uzaklık göstergesi olur? | [Kaynak](https://openstax.org/books/astronomy-2e/pages/23-3-supernova-observations) |
| Astronomi / v57-astronomi-03 A | Gökyüzündeki yaylar neyin görüntüsüdür? | [Kaynak](https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gravitational-lenses/) |
| Astronomi / v57-astronomi-03 B | Görünmeyen bir gezegen kısa bir parlama yaratabilir | [Kaynak](https://www.nasa.gov/universe/exoplanets/exoplanet-detection-methods/gravitational-microlensing/) |
| Astronomi / v57-astronomi-04 A | Daha fazla yakıt neden daha kısa ömür getirebilir? | [Kaynak](https://openstax.org/books/astronomy-2e/pages/22-1-evolution-from-the-main-sequence-to-red-giants) |
| Astronomi / v57-astronomi-04 B | Bir kümenin yaşını yıldızların ayrıldığı yer söyler | [Kaynak](https://openstax.org/books/astronomy-2e/pages/22-3-checking-out-the-theory) |
| Tıp / v57-tip-01 A | Otonom sistemin iki kolu her organda aynı mı davranır? | [Kaynak](https://openstax.org/books/anatomy-and-physiology-2e/pages/15-1-divisions-of-the-autonomic-nervous-system) |
| Tıp / v57-tip-01 B | Nöronun her uyarıya hemen yeniden yanıt vermemesi | [Kaynak](https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential) |
| Tıp / v57-tip-02 A | Daha güçlü kasılma daha çok birim çağırabilir | [Kaynak](https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension) |
| Tıp / v57-tip-02 B | Sinirden kasa mesaj hangi molekülle geçer? | [Kaynak](https://openstax.org/books/anatomy-and-physiology-2e/pages/10-2-skeletal-muscle) |
| Tıp / v57-tip-03 A | Enflamasyon yalnız mikrop öldürmek değildir | [Kaynak](https://openstax.org/books/anatomy-and-physiology-2e/pages/21-2-barrier-defenses-and-the-innate-immune-response) |
| Tıp / v57-tip-03 B | Mikrobun işaretlenmesi yutulmasını kolaylaştırabilir | [Kaynak](https://openstax.org/books/microbiology/pages/17-2-chemical-defenses) |
| Tıp / v57-tip-04 A | Rastgele atama ile körleme aynı sorunu çözmez | [Kaynak](https://www.cdc.gov/field-epi-manual/php/chapters/design-conduct-analyze-field-studies.html) |
| Tıp / v57-tip-04 B | Yüzde elli azalma kaç kişiyi etkiler? | [Kaynak](https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section6.html) |
| Teknoloji / v57-teknoloji-01 A | Son eklenen neden önce geri alınır? | [Kaynak](https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks) |
| Teknoloji / v57-teknoloji-01 B | Yazıcı işleri neden sırayla ele alır? | [Kaynak](https://docs.python.org/3/library/collections.html#collections.deque) |
| Teknoloji / v57-teknoloji-02 A | Kendini çağıran işlem nerede durur? | [Kaynak](https://developer.mozilla.org/en-US/docs/Glossary/Recursion) |
| Teknoloji / v57-teknoloji-02 B | Ağda en az adımlı yolu katman katman aramak | [Kaynak](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-13-breadth-first-search-bfs/) |
| Teknoloji / v57-teknoloji-03 A | Önbellekte bulunmak güncel olmak değildir | [Kaynak](https://www.rfc-editor.org/rfc/rfc9111.html) |
| Teknoloji / v57-teknoloji-03 B | Alan adı kaydının kopyası ne kadar tutulur? | [Kaynak](https://www.rfc-editor.org/rfc/rfc1035.html) |
| Teknoloji / v57-teknoloji-04 A | Bilinmeyen değer neden sıfır değildir? | [Kaynak](https://www.postgresql.org/docs/current/functions-comparison.html) |
| Teknoloji / v57-teknoloji-04 B | İndeks aramayı hızlandırırken başka neye mal olur? | [Kaynak](https://www.postgresql.org/docs/current/indexes-intro.html) |
| Mimari / v57-mimari-01 A | Çatı sağlamken bağlantı neden kritik olabilir? | [Kaynak](https://www.fema.gov/sites/default/files/2020-08/fema55_volii_combined_rev.pdf) |
| Mimari / v57-mimari-01 B | Bir çerçeveye çapraz eklemek neyi değiştirir? | [Kaynak](https://www.teachengineering.org/lessons/cub_trusses_lesson01) |
| Mimari / v57-mimari-02 A | Eğilen kirişin her lifi aynı biçimde mi uzar? | [Kaynak](https://engineeringmechanicsoer.github.io/StrengthBook/Chapter%209.html) |
| Mimari / v57-mimari-02 B | Kesitte malzemenin yeri neden miktarı kadar önemlidir? | [Kaynak](https://engineeringlibrary.org/reference/simple-beam-bending-air-force-stress-manual) |
| Mimari / v57-mimari-03 A | Ahşap her yönde aynı miktarda küçülmez | [Kaynak](https://research.fs.usda.gov/fpl/wood-handbook) |
| Mimari / v57-mimari-03 B | Betonun güçlenmesi yalnız kuruması değildir | [Kaynak](https://www.concrete.org/frequentlyaskedquestions.aspx?faqid=789) |
| Mimari / v57-mimari-04 A | Bir duvarın boşluğu neden bütünlüğü etkiler? | [Kaynak](https://www.nist.gov/el/beed/nist-multizone-modeling/applications/smoke-management) |
| Mimari / v57-mimari-04 B | Dumanın hareketi neden yalnız yukarı yönlü değildir? | [Kaynak](https://www.nist.gov/publications/compartment-fire-generated-environment-and-smoke-filling) |
| Müzik / v57-muzik-01 A | Yakın iki ses neden dalgalanarak duyulur? | [Kaynak](https://openstax.org/books/university-physics-volume-1/pages/17-6-beats) |
| Müzik / v57-muzik-01 B | Eşit aralıklı klavyede frekanslar eşit miktarda artmaz | [Kaynak](https://phys.unsw.edu.au/jw/tartini-temperament.html) |
| Müzik / v57-muzik-02 A | Minör duyuluşun altıncı derecesini değiştirmek | [Kaynak](https://viva.pressbooks.pub/openmusictheory/chapter/diatonic-modes/) |
| Müzik / v57-muzik-02 B | Majör duyuluşta yedinci dereceyi alçaltmak | [Kaynak](https://viva.pressbooks.pub/openmusictheory/chapter/modal-schemas/) |
| Müzik / v57-muzik-03 A | Minörde güçlü yeden sesi nereden gelir? | [Kaynak](https://rwu.pressbooks.pub/musictheory/chapter/the-minor-mode-i-an-introduction/) |
| Müzik / v57-muzik-03 B | Melodik minörün çıkışı ile inişi her bağlamda aynı mı? | [Kaynak](https://viva.pressbooks.pub/openmusictheory/chapter/minor-scales/) |
| Müzik / v57-muzik-04 A | Eşlikte tekrarlanan desenin görevi | [Kaynak](https://viva.pressbooks.pub/openmusictheory/chapter/ground-bass/) |
| Müzik / v57-muzik-04 B | Armoni değişirken tek ses yerinde kalabilir | [Kaynak](https://viva.pressbooks.pub/openmusictheory/chapter/embellishing-tones/) |

## Yorum sınırları

Sayısal senaryolar belirtilen ideal model veya sabit varsayımlarla çözülür. Kütleçekimsel mercek, sinodik dönem ve yıldız ömrü kartlarında geometri/model sınırları; yapı kartlarında kavramsal açıklamanın proje güvenlik onayı olmadığı; tıp kartlarında fizyoloji ve araştırma ölçütlerinin kişisel tanı/tedavi kararı olmadığı açık tutulmuştur. Minör dizi soruları klasik eğitim geleneğini, modal sorular modern Batı müziği bağlamını belirtir.
