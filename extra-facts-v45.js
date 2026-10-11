/* Lessogro v45 · 7 yeni ünite, 70 özgün kart.
   Kaynaklar bilgiyi/dil kuralını destekler; metinler ve örnekler uygulama için yazıldı.
   İlk beş ve son beş kart, ayrı ders başlıkları ve seviyeler taşır. */
(() => {
    'use strict';
    const units = {
        'Müzik': {id:'v45-music-reading', title:'Nota okuma ve armonik ilişkiler'},
        'Mimari': {id:'v45-architecture-elements', title:'Klasik öğeler ve mekân okuma'},
        'Felsefe': {id:'v45-philosophy-arguments', title:'Argümanlar ve koşullar'},
        'Müzecilik': {id:'v45-museum-care', title:'Koleksiyon bakımı ve kayıt'},
        'Sanat': {id:'v45-art-practices', title:'Yüzeyden mekâna sanat uygulamaları'},
        'Edebiyat': {id:'v45-literature-reading', title:'Şiirde biçim ve okuma'},
        'İngilizce': {id:'v45-english-context', title:'Mesajları oku, bağlama göre yaz', number:13}
    };
    const authors = {'Müzik':'muzik_atolyesi', 'Mimari':'mimari_defteri',
        'Felsefe':'felsefe_defteri', 'Müzecilik':'muze_rehberi', 'Sanat':'sanat_atolyesi',
        'Edebiyat':'edebiyat_atolyesi', 'İngilizce':'ingilizce_atolyesi'};
    const kinds = {'Müzik':'music', 'Mimari':'architecture', 'Felsefe':'mind',
        'Müzecilik':'museum', 'Sanat':'art', 'Edebiyat':'book', 'İngilizce':'english'};
    const OMT = 'https://openmusictheory.github.io/';
    const philosophy = 'https://openstax.org/books/introduction-philosophy/pages/';
    const CCI = 'https://www.canada.ca/en/conservation-institute/services/';
    const getty = 'https://www.getty.edu/education/teachers/classroom_resources/curricula/art_architecture/downloads/arch_vocabulary.pdf';
    const met = 'https://www.metmuseum.org/es/essays/architecture-in-ancient-greece';
    const moma = 'https://www.moma.org/momaorg/shared/flattened_pages/moma_learning/glossary/';
    const poetry = 'https://www.poetryfoundation.org/education/glossary/';
    const contracts = 'https://dictionary.cambridge.org/us/grammar/british-grammar/contractions';
    const apostrophe = 'https://dictionary.cambridge.org/grammar/british-grammar/contraction';
    const cards = [];
    function add(course, slug, topic, text, blank, wrong, explanation, source, level, lessonTitle, extra = {}) {
        cards.push({key:'v45-' + slug, course, author:authors[course], topic, text, blank,
            wrong, explanation, source, language:course === 'İngilizce' ? 'en' : 'tr',
            level, expansionUnit:{...units[course]}, lessonTitle,
            visual:{kind:kinds[course], title:topic, focus:blank,
                labels:[level, units[course].title], detail:explanation},
            mediaMode:'schematic', ...extra});
    }

    // Müzik · Temel: süre ve nota yazısı / Orta: tonal ilişkiler.
    add('Müzik','music-dotted-note','Noktalı nota',
        'Notanın sağına konan süre noktası, notanın kendi süresinin yarısı kadar ek süre verir. Bir vuruşluk nota böylece bir buçuk vuruş sürer.',
        'yarısı',['iki katı','dört katı','onda biri'],
        'Nokta, başlangıç süresine onun yüzde ellisini ekler; sesi daha güçlü çalma işareti değildir.',
        OMT+'rhythmicValues.html','Temel','Süreleri ve notaları oku');
    add('Müzik','music-tie','Uzatma bağı',
        'Aynı yükseklikteki ardışık iki notayı uzatma bağı birleştirdiğinde, süreleri toplanır ve ikinci nota yeniden başlatılmaz.',
        'uzatma bağı',['sus işareti','nota anahtarı','gürlük işareti'],
        'Bağın iki ucu aynı ses olmalıdır; farklı sesleri bağlayan cümleleme bağıyla karıştırılmamalıdır.',
        OMT+'rhythmicValues.html','Temel','Süreleri ve notaları oku');
    add('Müzik','music-ledger-line','Ek çizgi',
        'Portenin beş çizgisinin dışına çıkan notaların yerini göstermek için kısa ek çizgiler kullanılır.',
        'ek çizgiler',['ölçü çizgileri','tekrar işaretleri','gürlük çizgileri'],
        'Ek çizgi porteyi yukarı veya aşağı doğru yerel olarak sürdürür; tüm sayfayı boydan boya kesmez.',
        OMT+'basicNotation.html','Temel','Süreleri ve notaları oku');
    add('Müzik','music-enharmonic','Enharmonik eşitlik',
        'Eşit aralıklı akortta do diyez ile re bemol aynı tuşta duyulur; farklı yazılan bu seslerin ilişkisi enharmonik eşitliktir.',
        'enharmonik eşitliktir',['ritmik eşitliktir','ölçü değişimidir','gürlük karşıtlığıdır'],
        'Ses aynı duyulsa da nota adı armonik göreve göre seçilir; bu yüzden yazımlar her bağlamda değiştirilemez.',
        OMT+'pitches.html','Temel','Süreleri ve notaları oku');
    add('Müzik','music-key-signature','Donanım',
        'Portenin başındaki diyez veya bemollerin oluşturduğu donanım, parçada hangi nota adlarının değiştirileceğini topluca gösterir.',
        'donanım',['metronom','fermata','sus'],
        'Donanım sayesinde aynı değiştirici işaretin her ilgili notanın yanına yeniden yazılması gerekmez.',
        OMT+'keySignatures.html','Temel','Süreleri ve notaları oku');
    add('Müzik','music-triplet','Üçleme',
        'İki eşit nota için ayrılan süreye üç eşit nota yerleştirilen ritmik gruba üçleme denir.',
        'üçleme',['senkop','oktav','crescendo'],
        'Örneğin üç sekizlik, iki sekizliğin toplam süresine eşit çalınabilir; her birinin süresi buna göre kısalır.',
        OMT+'beams.html','Orta','Ritim ve akor ilişkilerini çöz');
    add('Müzik','music-triad','Üçlü akor',
        'Sesleri üçlü aralıklarla üst üste düzenlenebilen üç farklı ses sınıfından oluşan akora üçlü akor denir.',
        'üçlü akor',['kromatik dizi','sus grubu','ölçü çizgisi'],
        'Temel konumda akorun üyeleri kök, üçlü ve beşli olarak adlandırılır; örnek olarak do–mi–sol düşünülebilir.',
        OMT+'triads.html','Orta','Ritim ve akor ilişkilerini çöz');
    add('Müzik','music-chord-inversion','Akor çevrimi',
        'Bir akorun en alttaki sesi kökü yerine başka bir akor sesi olduğunda akor çevrimi oluşur. Do–mi–sol akorunda mi en altta olabilir.',
        'akor çevrimi',['tempo artışı','ölçü kaybı','sus uzatması'],
        'Bas sesi değişir, fakat akorun kökü değişmez; mi baslı do majör akor yine do köklüdür.',
        OMT+'triads.html','Orta','Ritim ve akor ilişkilerini çöz');
    add('Müzik','music-relative-minor','İlgili minör',
        'Do majörün ilgili minörü la minördür. Bu iki tonalite aynı donanımı paylaşır, fakat karar sesleri farklıdır.',
        'la minördür',['do minördür','re minördür','sol minördür'],
        'İlgili majör ve minörün donanımı aynı olabilir; bu, ikisinin tonal merkezinin aynı olduğu anlamına gelmez.',
        OMT+'keySignatures.html','Orta','Ritim ve akor ilişkilerini çöz');
    add('Müzik','music-half-cadence','Yarım kadans',
        'Klasik tonal müzikte bir cümlenin dominant akorda, yani V üzerinde sona ermesi yarım kadans olarak adlandırılır.',
        'yarım kadans',['üçleme','nota çevrimi','unison'],
        'Bu bitiş, tonik akora ulaşan güçlü kapanıştan farklıdır ve çoğu bağlamda devam beklentisi yaratır.',
        OMT+'cadenceTypes.html','Orta','Ritim ve akor ilişkilerini çöz');

    // Mimari · Klasik düzenlerde biçim ve parça ilişkileri.
    add('Mimari','architecture-doric','Dor düzeni',
        'Antik Yunan Dor düzeninde sütunlar genellikle ayrı bir kaide olmadan platforma oturur; başlıkları yalın biçimlidir.',
        'Dor',['İyon','Korint','Kompozit'],
        'Bu özellik Yunan Dor düzenini kaideli İyon ve Korint örneklerinden ayırt etmeye yardım eder.',
        met,'Temel','Klasik düzenleri tanı');
    add('Mimari','architecture-ionic','İyon başlığı',
        'İyon sütun başlığının belirgin özelliği, iki yanda bulunan volüt adlı spiral kıvrımlardır.',
        'volüt',['metop','triglif','pronaos'],
        'Spiral biçim başlığı tanımaya yardım eder; volüt bir mekân veya çatı parçası değildir.',
        met,'Temel','Klasik düzenleri tanı');
    add('Mimari','architecture-corinthian','Korint başlığı',
        'Korint sütun başlığında akantus yapraklarını andıran bezemeler görülür.',
        'akantus',['zeytin','asma','defne'],
        'Yapraklı ve ayrıntılı başlık, Korint düzenini tanımada temel görsel ipucudur.',
        met,'Temel','Klasik düzenleri tanı');
    add('Mimari','architecture-entablature','Entablatür',
        'Klasik mimaride sütunların üzerindeki arşitrav, friz ve kornişten oluşan bütün entablatür olarak adlandırılır.',
        'entablatür',['avlu','pandantif','oculus'],
        'Terim tek bir şeridi değil, üç yatay bölümün bütününü anlatır.',
        getty,'Temel','Klasik düzenleri tanı');
    add('Mimari','architecture-architrave','Arşitrav',
        'Entablatürün doğrudan sütun başlıklarına oturan en alt yatay bölümü arşitravdır.',
        'arşitravdır',['frizdir','korniştir','alınlıktır'],
        'Öğeleri aşağıdan yukarı okurken ilk bölüm burada yer alır.',
        getty,'Temel','Klasik düzenleri tanı');
    add('Mimari','architecture-frieze','Friz',
        'Klasik entablatürde arşitravın üstünde, kornişin altında yer alan yatay bölüm frizdir.',
        'frizdir',['kaidedir','arşitravdır','pronaostur'],
        'Friz bezemeli veya sade olabilir; ayırt edici bilgi konumudur.',
        getty,'Orta','Cepheyi ve iç mekânı oku');
    add('Mimari','architecture-cornice','Korniş',
        'Klasik entablatürün frizin üzerinde bulunan üst bölümü korniştir.',
        'korniştir',['arşitravdır','kaidedir','avludur'],
        'Korniş, yatay üst yapının son bölümünü oluşturur.',
        getty,'Orta','Cepheyi ve iç mekânı oku');
    add('Mimari','architecture-pediment','Alınlık',
        'Klasik bir tapınağın cephesinde entablatürün üstündeki üçgen biçimli bölüme alınlık denir.',
        'alınlık',['lento','pilaster','rampa'],
        'Üçgen yüzey, heykel veya başka bezemeler için kullanılabilir.',
        getty,'Orta','Cepheyi ve iç mekânı oku');
    add('Mimari','architecture-nave','Orta nef',
        'Bazilikal bir kilisede yan sahınlar arasında uzanan ana mekân orta nef olarak adlandırılır.',
        'orta nef',['sütun kaidesi','çatı saçağı','kilit taşı'],
        'Planı okurken nef, yapının uzunlamasına ana bölümünü gösterir; çevresindeki yan sahınlardan ayrılır.',
        'https://resources.metmuseum.org/resources/metpublications/pdf/The_Cloisters_Medieval_Art_and_Architecture_2005.pdf','Orta','Cepheyi ve iç mekânı oku');
    add('Mimari','architecture-clerestory','Üst pencere kuşağı',
        'Bazilikalarda orta nefin yan sahın çatılarının üzerinde yükselen bölümündeki pencere kuşağına clerestory denir.',
        'clerestory',['pronaos','arşitrav','volüt'],
        'Ana mekânın daha yüksek olması, yan çatılardan bağımsız olarak içeri gün ışığı alınmasını sağlar.',
        'https://www.nationalgallery.org.uk/paintings/glossary/basilicas','Orta','Cepheyi ve iç mekânı oku');

    // Felsefe · Özgün basit örneklerle gerekçe, koşul ve çıkarım.
    add('Felsefe','philosophy-premise','Öncül',
        'Bir argümanda sonucu desteklemek üzere sunulan ifade öncüldür. Gerekçeler bu ifadelerle kurulur.',
        'öncüldür',['sonuçtur','slogandır','sorudur'],
        'Öncül bir dayanak sunar; doğru olup olmadığı ayrıca değerlendirilir.',
        philosophy+'5-3-arguments','Temel','Gerekçeleri ve koşulları ayır');
    add('Felsefe','philosophy-conclusion','Argümanın sonucu',
        'Bir argümanda öncüllerin desteklemeyi amaçladığı iddia sonuçtur.',
        'sonuçtur',['öncüldür','soru kipidir','ses tonudur'],
        'Dolayısıyla gibi sözcükler sonucu işaret edebilir; sonucun metnin en son cümlesinde olması zorunlu değildir.',
        philosophy+'5-3-arguments','Temel','Gerekçeleri ve koşulları ayır');
    add('Felsefe','philosophy-necessary-condition','Gerekli koşul',
        'Bir şeklin kare olması için dört kenarlı olması gerekli koşuldur; dört kenarlı her şekil kare değildir.',
        'gerekli koşuldur',['yeterli koşuldur','karşı örnektir','sonuç göstergesidir'],
        'Gerekli koşul olmadan hedef özellik gerçekleşmez; tek başına hedef özelliği sağlaması gerekmez.',
        philosophy+'5-2-logical-statements','Temel','Gerekçeleri ve koşulları ayır');
    add('Felsefe','philosophy-sufficient-condition','Yeterli koşul',
        'Bir tam sayının dördün katı olması, çift olması için yeterli koşuldur; bütün çift sayılar dördün katı değildir.',
        'yeterli koşuldur',['gerekli koşuldur','yanlış ikilemdir','kişiye saldırıdır'],
        'Bu özellik hedefi garanti eder; hedefin başka yollarla gerçekleşmesine engel olmaz.',
        philosophy+'5-2-logical-statements','Temel','Gerekçeleri ve koşulları ayır');
    add('Felsefe','philosophy-counterexample','Karşı örnek',
        '“Bütün kuşlar uçar” iddiasına karşı penguen göstermek bir karşı örnek sunmaktır.',
        'karşı örnek',['otorite övgüsü','tanım tekrarı','duygu çağrısı'],
        'Bütün üyeler hakkındaki iddiayı çürütmek için şartı sağlamayan tek bir gerçek örnek yeterlidir.',
        philosophy+'5-2-logical-statements','Temel','Gerekçeleri ve koşulları ayır');
    add('Felsefe','philosophy-modus-ponens','Modus ponens',
        '“P ise Q; P; öyleyse Q” biçimindeki geçerli çıkarım modus ponens olarak adlandırılır.',
        'modus ponens',['modus tollens','sonucu onaylama','ön bileşeni inkâr'],
        'Koşullu ifade ve ön bileşen doğru kabul edildiğinde sonuç zorunlu olarak izler.',
        philosophy+'5-4-types-of-inferences','Orta','Çıkarım biçimlerini değerlendir');
    add('Felsefe','philosophy-modus-tollens','Modus tollens',
        '“P ise Q; Q değil; öyleyse P değil” biçimindeki geçerli çıkarım modus tollens olarak adlandırılır.',
        'modus tollens',['modus ponens','sonucu onaylama','ön bileşeni inkâr'],
        'P doğru olsaydı Q gerekirdi; Q olmadığında P de olamaz.',
        philosophy+'5-4-types-of-inferences','Orta','Çıkarım biçimlerini değerlendir');
    add('Felsefe','philosophy-affirming-consequent','Sonucu onaylama',
        '“P ise Q; Q; öyleyse P” biçimi sonucu onaylama hatasıdır.',
        'sonucu onaylama',['modus ponens','modus tollens','geçerli ayrık kıyas'],
        'Q, P dışındaki nedenlerle de doğru olabilir; bu yapı P sonucunu garanti etmez.',
        philosophy+'5-4-types-of-inferences','Orta','Çıkarım biçimlerini değerlendir');
    add('Felsefe','philosophy-denying-antecedent','Ön bileşeni inkâr',
        '“P ise Q; P değil; öyleyse Q değil” biçimi ön bileşeni inkâr hatasıdır.',
        'ön bileşeni inkâr',['modus tollens','modus ponens','geçerli ayrık kıyas'],
        'P olmadan da Q gerçekleşebilir; P’nin yokluğu Q’nun yokluğunu garanti etmez.',
        philosophy+'5-4-types-of-inferences','Orta','Çıkarım biçimlerini değerlendir');
    add('Felsefe','philosophy-abduction','Abdüksiyon',
        'Bir gözlemi en iyi açıkladığı düşünülen açıklamaya yönelen akıl yürütme abdüksiyon olarak adlandırılır.',
        'abdüksiyon',['özdeşlik ilkesi','tanım gereği doğruluk','geçerli kıyas'],
        'Bu çıkarım açıklama seçer; yeni bilgi daha iyi bir açıklama gösterdiğinde sonuç değişebilir.',
        'https://plato.stanford.edu/entries/abduction/','Orta','Çıkarım biçimlerini değerlendir');

    // Müzecilik · Belge ile nesnenin ilişkisi, hareket ve malzeme bakımı.
    add('Müzecilik','museum-accessioning','Koleksiyona resmî kabul',
        'Bir nesnenin kalıcı koleksiyona resmen eklenmesi ve bu eklemenin belgelenmesi accessioning olarak adlandırılır.',
        'accessioning',['deaccessioning','restorasyon','dijitalleştirme'],
        'Bir nesnenin binaya gelmesi tek başına kalıcı koleksiyona kabul edildiğini göstermez; resmî kayıt gerekir.',
        'https://repository.si.edu/bitstream/handle/10088/17230/opanda_CMExecSum.pdf','Temel','Kayıt ve taşıma kararları');
    add('Müzecilik','museum-deaccessioning','Koleksiyondan resmî çıkarma',
        'Bir nesnenin kalıcı koleksiyonun sorumluluğundan resmen çıkarılmasına deaccessioning denir.',
        'deaccessioning',['accessioning','geçici ödünç','rutin yer değişimi'],
        'Bu işlem geçici bir ödünç değildir; çıkarma kararı ve kayıtları koleksiyon yönetiminde belgelenir.',
        'https://www.usgs.gov/scientific-collections/glossary-terms','Temel','Kayıt ve taşıma kararları');
    add('Müzecilik','museum-dissociation','Nesne ile kaydın ayrılması',
        'Bir eser sağlam kalsa bile kimlik bilgisiyle bağı kaybolabilir. Nesne ile verisinin ilişkisinin kaybı dissociation riskidir.',
        'dissociation',['korozyon','aşınma','kırılma'],
        'Etiketin kopması veya kaydın bulunamaması, fiziksel hasar olmadan da eserin araştırma değerini azaltabilir.',
        CCI+'agents-deterioration/dissociation.html','Temel','Kayıt ve taşıma kararları');
    add('Müzecilik','museum-handling-base','Taşırken ağırlığı destekleme',
        'Kırılgan bir müze nesnesi taşınırken ağırlığı tabanından desteklenir; eski kulplar sağlam görünse bile yükü taşımayabilir.',
        'tabanından',['üst kulpundan','ince süsünden','etiketinden'],
        'Sağlam taşıma noktası seçilir ve ikinci el denge sağlar; nesnenin eski kullanım biçimi bugünkü dayanıklılığını garanti etmez.',
        CCI+'preventive-conservation/guidelines-collections/handling-heritage-objects.html','Temel','Kayıt ve taşıma kararları');
    add('Müzecilik','museum-location-update','Yeni konumu kaydetme',
        'Bir eser başka depoya taşındığında nesne dosyasındaki konum bilgisi güncellenir.',
        'konum',['yapım yılı','malzeme','eser adı'],
        'Hareketin kaydedilmesi eserin yeniden bulunmasını sağlar; kimlik numarası aynı kalsa da bulunduğu yer değişmiştir.',
        CCI+'preventive-conservation/guidelines-collections/handling-heritage-objects.html','Temel','Kayıt ve taşıma kararları');
    add('Müzecilik','museum-padded-cart','Taşıma arabasında yastıklama',
        'Müze nesnelerinin taşıma arabasındaki uygun yastıklama, hareketi sınırlayıp titreşimi azaltmaya yardımcı olur.',
        'titreşimi',['bağıl nemi','ışık dozunu','kimyasal tepkimeyi'],
        'Yüzeydeki küçük düzensizlikler tekerlekler üzerinden nesneye hareket aktarabilir; destekler bu etkiyi azaltır.',
        CCI+'preventive-conservation/guidelines-collections/handling-heritage-objects.html','Orta','Malzemeye göre koruma');
    add('Müzecilik','museum-metal-fingerprints','Metal yüzeyde parmak izi',
        'Metal müze nesnelerine çıplak elle dokunmak parmak izi lekeleri bırakabilir; uygun ve temiz eldiven seçimi önemlidir.',
        'parmak izi',['kalıp izi','fırça izi','kazıma izi'],
        'Eldeki kalıntılar metal yüzeyde iz ve korozyon sorununa katkı sağlayabilir; malzemeye uygun tutuş gerekir.',
        CCI+'preventive-conservation/guidelines-collections/metal-objects.html','Orta','Malzemeye göre koruma');
    add('Müzecilik','museum-silica-gel','Nem tamponu',
        'Müze vitrini gibi kapalı hacimlerde uygun biçimde koşullandırılmış silika jel, bağıl nem değişimini tamponlamak için kullanılabilir.',
        'silika jel',['mermer tozu','yağlıboya','cam pigmenti'],
        'Malzeme su buharını alıp bırakır; miktarı ve hedef nemi vitrinin koşullarına göre belirlenir.',
        CCI+'conservation-preservation-publications/technical-bulletins/silica-gel-relative-humidity.html','Orta','Malzemeye göre koruma');
    add('Müzecilik','museum-wood-offgassing','Vitrin malzemesinden çıkan gazlar',
        'Bazı ahşap ve ahşap türevi vitrin malzemelerinin yaydığı organik asitler, yakınlarındaki metal nesnelerde korozyona katkı sağlayabilir.',
        'organik asitler',['inert gazlar','alkali tamponlar','oksijen gidericiler'],
        'Sergileme malzemesi de bir kirletici kaynağı olabilir; özellikle duyarlı metallerin çevresindeki malzemeler değerlendirilir.',
        CCI+'preventive-conservation/guidelines-collections/metal-objects.html','Orta','Malzemeye göre koruma');
    add('Müzecilik','museum-emergency-plan','Acil durum planı',
        'Müzenin acil durum planı, bir olaydan önce görevleri, iletişim kişilerini ve koleksiyon kurtarma düzenini belirler.',
        'acil durum planı',['sergi afişi','bilet kataloğu','ziyaretçi anketi'],
        'Plan önceden hazırlanan ortak bir çalışma düzenidir; olay anında kimin hangi sorumluluğu üstleneceğini netleştirir.',
        CCI+'preventive-conservation/response-planning-heritage-institutions/emergency-plan-template.html','Orta','Malzemeye göre koruma');

    // Sanat · Yeni üretim teknikleri ve çağdaş sanatın biçimleri.
    add('Sanat','art-frottage','Frottage',
        'Dokulu bir yüzeyin üzerine konan kâğıdı kalemle sürterek alttaki kabartıların izini alma tekniği frottage olarak adlandırılır.',
        'frottage',['fresk','litografi','tempera'],
        'Çizgi yalnızca elde tasarlanmaz; alttaki yüzeyin dokusu da görüntünün oluşumuna katılır.',
        'https://www.moma.org/collection/terms/frottage','Temel','Yüzeyle görüntü üret');
    add('Sanat','art-grattage','Grattage',
        'Yaş boya yüzeyini kazıyarak alttaki dokunun izlerini ortaya çıkarma tekniği grattage olarak adlandırılır.',
        'grattage',['vitray','mozaik','suluboya'],
        'Burada iz sürtme çizimiyle değil, boya tabakasının kazınmasıyla oluşur.',
        'https://www.nationalgalleries.org/art-and-artists/glossary-terms/grattage','Temel','Yüzeyle görüntü üret');
    add('Sanat','art-decalcomania','Dekalkomani',
        'Bir yüzeye sürülen boyayı başka bir yüzeye bastırıp aktararak görüntü üretmeye dekalkomani denir.',
        'dekalkomani',['rölyef','ahşap baskı','sfumato'],
        'Yüzeyler ayrıldığında rastlantısal biçimler belirebilir; sanatçı bu izleri geliştirebilir.',
        'https://www.nationalgalleries.org/art-and-artists/glossary-terms/decalcomania','Temel','Yüzeyle görüntü üret');
    add('Sanat','art-photomontage','Fotomontaj',
        'Farklı fotoğraf parçalarının yeni bir görüntüde birleştirilmesi fotomontaj olarak adlandırılır.',
        'fotomontaj',['fresk','kontrapposto','pointilizm'],
        'Kaynak görüntüler bir araya gelerek yeni ilişkiler ve anlamlar oluşturur; tek çekimden farklı bir kurgu ortaya çıkar.',
        'https://www.npg.org.uk/collections/explore/glossary-of-art-terms/photomontage','Temel','Yüzeyle görüntü üret');
    add('Sanat','art-readymade','Hazır nesne',
        'Sanatçının üretilmiş gündelik bir nesneyi seçip sanat olarak sunmasına readymade yaklaşımı denir.',
        'readymade',['suluboya','fresk','kuru kazıma'],
        'Bu yaklaşımda seçme ve sunma eylemi eserin oluşumunda belirleyicidir; nesnenin elle yeniden üretilmesi şart değildir.',
        'https://www.moma.org/collection/terms/readymade','Temel','Yüzeyle görüntü üret');
    add('Sanat','art-kinetic','Kinetik sanat',
        'Gerçek hareket içeren veya hareket eden bir bölümü bulunan yapıtlar kinetik sanat kapsamında değerlendirilir.',
        'kinetik sanat',['natürmort','fresk','kaligrafi'],
        'Hareket motorla ya da hava akımı gibi etkilerle oluşabilir; resimde hareketin yalnızca betimlenmesi aynı şey değildir.',
        'https://www.moma.org/collection/terms/kinetic-art','Orta','Hareketi ve mekânı yorumla');
    add('Sanat','art-mobile','Mobil heykel',
        'Birbirine dengeli biçimde bağlanan ayrı parçaları, çoğunlukla hava akımıyla hareket eden heykel türü mobil olarak adlandırılır.',
        'mobil',['rölyef','fresk','mozaik'],
        'Parçaların dengesi ve hareketi yapıtın görünen düzenini zaman içinde değiştirir.',
        'https://www.moma.org/collection/works/81431','Orta','Hareketi ve mekânı yorumla');
    add('Sanat','art-land','Arazi sanatı',
        'Manzaranın ve toprak gibi doğal malzemelerin yapıtın oluşumunda yer aldığı sanat yaklaşımı arazi sanatı olarak adlandırılır.',
        'arazi sanatı',['serigrafi','tempera','kaligrafi'],
        'Michael Heizer’ın Double Negative yapıtı, arazide açılan iki büyük yarıkla bu yaklaşıma örnek olur.',
        'https://www.moca.org/artworks/double-negative-2','Orta','Hareketi ve mekânı yorumla');
    add('Sanat','art-site-specific','Mekâna özgü sanat',
        'Belirli bir konum için tasarlanan yapıt, mekâna özgü sanat kapsamında değerlendirilir.',
        'mekâna özgü sanat',['rastgele sergileme','her yerde aynı kurgu','standart çoğaltma'],
        'Tasarlanan yer, yapıtı okurken dikkate alınır; konum eserin kuruluşunun bir parçasıdır.',
        moma,'Orta','Hareketi ve mekânı yorumla');
    add('Sanat','art-performance','Performans sanatı',
        'Eylem, hareket veya jest gibi canlı sunumları yapıtın parçası yapan yaklaşım performans sanatıdır.',
        'performans sanatıdır',['natürmorttur','mozaiktir','vitraydır'],
        'Sunum fotoğraf, video ve yazılı belgelerle de kayıt altına alınabilir; eylemin kendisi sanatın malzemesi olur.',
        moma,'Orta','Hareketi ve mekânı yorumla');

    // Edebiyat · Yeni şiir terimleri, satırın ve konuşmacının yorumlanması.
    add('Edebiyat','literature-enjambment','Dize taşması',
        'Bir düşüncenin dilbilgisel olarak tamamlanmadan sonraki dizeye akmasına anjambman, yani dize taşması denir.',
        'anjambman',['akrostiş','aliterasyon','mübalağa'],
        'Dize sonu, cümle sonu olmak zorunda değildir; anlam sonraki dizeyle tamamlanabilir.',
        'https://www.poetryfoundation.org/articles/70144/learning-the-poetic-line','Temel','Dizenin akışını oku');
    add('Edebiyat','literature-caesura','Dize içi durak',
        'Ölçülü bir dizede cümlecik sınırı veya noktalama ile belirebilen iç durak caesura olarak adlandırılır.',
        'caesura',['akrostiş','asonans','enjambman'],
        'Durak dize içinde bulunur ve okuma ritmini böler; satırın mutlaka ortasında olması gerekmez.',
        poetry+'caesura','Temel','Dizenin akışını oku');
    add('Edebiyat','literature-refrain','Nakarat',
        'Şiirde belirli aralıklarla tekrarlanan söz veya dize, nakarat görevini üstlenir.',
        'nakarat',['sütun başlığı','öncül','dipnot'],
        'Tekrarlanan bölüm, kıtalar arasında bağ kurabilir ve okurun belleğinde bir vurgu oluşturabilir.',
        'https://poetryarchive.org/glossary/refrain/','Temel','Dizenin akışını oku');
    add('Edebiyat','literature-end-stopped','Dize sonunda tamamlanma',
        'Anlamın veya dilbilgisel ifadenin satır sonunda tamamlandığı dize, İngilizce şiir incelemesinde end-stopped olarak adlandırılır.',
        'end-stopped',['enjambed','akrostiş','asonans'],
        'Dize sınırı ile anlam sınırı burada örtüşür; her satır sonunda nokta bulunması şart değildir.',
        poetry+'end-stopped','Temel','Dizenin akışını oku');
    add('Edebiyat','literature-couplet','İki dizelik birim',
        'İngilizce şiir incelemesinde arka arkaya gelen, çoğu kez uyaklı iki dizelik birim couplet olarak adlandırılır.',
        'couplet',['tercet','quatrain','octave'],
        'Terim iki dizelik birimi gösterir; uyak yaygın olsa da tanım bütün şiirlerde tek bir uyak düzeni dayatmaz.',
        'https://poets.org/glossary/couplet','Temel','Dizenin akışını oku');
    add('Edebiyat','literature-tercet','Üç dizelik birim',
        'Üç dizeden oluşan şiir birimine tercet denir; bu birim uyaklı ya da uyaksız olabilir.',
        'tercet',['couplet','octave','sestet'],
        'Terim dize sayısını belirtir; aynı üçlü düzen farklı uyak örüntüleriyle kullanılabilir.',
        poetry+'tercet','Orta','Biçimi ve konuşmacıyı yorumla');
    add('Edebiyat','literature-blank-verse','Blank verse',
        'İngilizce şiirde uyaksız iambik beşli ölçüyle yazılan dizeler blank verse olarak adlandırılır.',
        'blank verse',['serbest nazım','akrostiş','haiku'],
        'Bu biçimde uyak yoktur, fakat düzenli bir ölçü vardır; bu yönüyle serbest nazımdan ayrılır.',
        poetry+'blank-verse','Orta','Biçimi ve konuşmacıyı yorumla');
    add('Edebiyat','literature-ekphrasis','Ekfrasis',
        'Bir şiirin resim veya heykel gibi bir sanat yapıtını betimleyip yorumlaması ekfrasis örneği oluşturabilir.',
        'ekfrasis',['asonans','aliterasyon','akrostiş'],
        'Şiir görüntüyü sözcüklerle yeniden kurar; yapıtın ayrıntılarına düşünce ve anlatı ekleyebilir.',
        poetry+'ekphrasis','Orta','Biçimi ve konuşmacıyı yorumla');
    add('Edebiyat','literature-elegy','Elegy',
        'İngilizce şiir geleneğinde kayıp ve yas üzerine düşünmeye yönelen şiir elegy olarak adlandırılır.',
        'elegy',['fabl','akrostiş','komedya'],
        'Bu terim modern kullanımında yaslı veya düşünceli şiiri tanımlar; tek bir uyak kalıbı belirtmez.',
        'https://www.open.edu/openlearn/history-the-arts/literature/what-poetry/content-section-11','Orta','Biçimi ve konuşmacıyı yorumla');
    add('Edebiyat','literature-dramatic-monologue','Dramatik monolog',
        'Şiirde belirli bir karakterin sessiz bir dinleyiciye hitap eden konuşması üzerinden kişiliğinin açılması dramatik monolog biçiminin özelliğidir.',
        'dramatik monolog',['iç monolog','çerçeve hikâye','nesnel rapor'],
        'Konuşmacı şairle özdeş sayılmaz; söyledikleri karakterin niyetini ve sınırlarını yorumlama imkânı verir.',
        'https://www.poetryfoundation.org/collections/153447/an-introduction-to-the-victorian-era','Orta','Biçimi ve konuşmacıyı yorumla');

    // İngilizce · Cümleler özgündür. Kabul listeleri yalnızca aynı anlamı koruyan açık biçimlerdir.
    function english(slug, topic, prompt, example, translation, blank, wrong, explanation, source, level, acceptedAnswers) {
        add('İngilizce', 'english-' + slug, topic, prompt + ' “' + example + '”', blank,
            wrong, explanation, source, level, level === 'A2' ? 'Günlük mesajı doğru yaz' : 'Bağlamdan anlamı çöz',
            {unit:13, unitTitle:units['İngilizce'].title, example, translation,
                acceptedAnswers:acceptedAnswers || [blank],
                visual:{kind:'english', title:topic, focus:blank, model:example,
                    pattern:topic, translation, labels:[level,translation], detail:explanation}});
    }
    english('message-dont','Mesajda olumsuz tercih',
        'Konuşan kişi çay sevmediğini söylüyor. Do not ile aynı anlamdaki daraltmayı tamamla:',
        "I don't like tea; I prefer water.",'Çayı sevmiyorum; suyu tercih ediyorum.',
        "don't",["doesn't","isn't","aren't"],
        'I ile geniş zaman olumsuzluğunda do not kullanılır. Daraltılmış ve açık biçim aynı anlamı taşır.',
        apostrophe,'A2',["don't",'dont','do not']);
    english('message-were','Şimdiki buluşma mesajı',
        'Şimdi hazır olduğumuzu söyleyen mesajda we are daraltmasını tamamla:',
        "We're ready. Please come in.",'Hazırız. Lütfen içeri gel.',
        "We're",['Were','Where','We’ve'],
        'We’re, we are anlamındadır. Were geçmiş zaman biçimidir; bu mesajda aynı anlamı taşımaz.',
        contracts,'A2',["we're",'we are']);
    english('message-its','Hava durumu mesajı',
        'It is raining cümlesinin mesajda kullanılan daraltmasını tamamla:',
        "It's raining, so bring an umbrella.",'Yağmur yağıyor, bu yüzden şemsiye getir.',
        "It's",['Its','It','Is'],
        'Burada it’s, it is anlamına gelir. İyelik bildiren its bu fiil görevini karşılamaz.',
        apostrophe,'A2',["it's",'it is']);
    english('possessive-its','Evcil hayvanın eşyası',
        'Yemek kabının kediye ait olduğunu gösterecek iyelik sözcüğünü tamamla:',
        'The cat is eating from its bowl.','Kedi kendi kabından yemek yiyor.',
        'its',["it's",'it','them'],
        'Its, it zamirinin iyelik biçimidir ve ardından isim gelir. Kesme işareti eklemek anlamı değiştirir.',
        apostrophe,'A2',['its']);
    english('invitation-writing','E-postada davet',
        'Bir arkadaşına kibarca gelmek isteyip istemediğini soran davet kalıbını tamamla:',
        'Would you like to join us for lunch?','Öğle yemeğinde bize katılmak ister misin?',
        'Would',['Has','Did','Are'],
        'Would you like to + fiil bir davet kurar. Alıcının isteğini kibarca sorar.',
        'https://learnenglishteens.britishcouncil.org/skills/writing/a1-writing/study-date-email','A2',['would']);
    english('has-in-context','Daraltmada has anlamı',
        'She’s kısa biçimi bu cümlede tamamlanmış deneyimi anlatıyor. Seen ile kullanılan yardımcı fiili açık biçimde yaz:',
        'She has seen this film before.','Bu filmi daha önce gördü.',
        'has',['is','was','does'],
        'Seen geçmiş ortaçtır. Bu bağlamdaki ’s, has olarak açılır; is olarak açılmaz.',
        contracts,'B1',['has']);
    english('would-in-context','Daraltmada would anlamı',
        'I’d kısa biçimini aşağıdaki kibar istek cümlesinde aç:',
        'I would like a quiet room, please.','Sessiz bir oda rica ediyorum.',
        'would',['had','have','did'],
        'Would like kibar bir istek bildirir. I’d biçimindeki ’d, bu fiil kalıbında would anlamına gelir.',
        contracts,'B1',['would']);
    english('had-in-context','Daraltmada had anlamı',
        'I’d already finished cümlesindeki ’d, geçmişteki başka olaydan önce bitirmeyi anlatır. Açık biçimi tamamla:',
        'I had already finished when the phone rang.','Telefon çaldığında zaten bitirmiştim.',
        'had',['would','am','do'],
        'Finished burada geçmiş ortaçtır; had ile geçmişte daha önce tamamlanan eylem anlatılır.',
        contracts,'B1',['had']);
    english('contrast-writing','Yazıda karşıtlık',
        'İkinci cümle ilk bilginin yarattığı beklentiyi tersine çeviriyor. Karşıtlık geçişini tamamla:',
        'The room was small. However, it was comfortable.','Oda küçüktü. Ancak rahattı.',
        'However',['Therefore','For example','As a result'],
        'However iki bilgi arasında karşıtlık kurar; sonuç bildiren geçişler aynı ilişkiyi vermez.',
        'https://dictionary.cambridge.org/dictionary/learner-english/however','B1',['however']);
    english('purpose-reading','Okumada amaç',
        'Cümle, kütüphaneye gitme amacının kitap ödünç almak olduğunu söylüyor. Amaç bildiren yapıyı tamamla:',
        'I went to the library to borrow a book.','Bir kitap ödünç almak için kütüphaneye gittim.',
        'to borrow',['borrowing','borrowed','for borrow'],
        'To + fiil bir eylemin amacını bildirebilir. Burada neden kütüphaneye gidildiğini açıklar.',
        'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/infinitives','B1',['to borrow']);

    baseFacts.push(...cards);
})();
