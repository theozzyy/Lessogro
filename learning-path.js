/* Lessogro v33 · Mevcut StudyBank içeriğinden ders yolu.
   Bu modül puan, Sikke veya lig hesabı yapmaz; yalnızca gerçek ders bitişini kaydeder. */
(() => {
    'use strict';
    const bank = window.StudyBank;
    if (!bank) return;
    const courseCodes = {
        Tarih:'tarih', Coğrafya:'cografya', Vatandaşlık:'vatandaslik', Müzecilik:'muzecilik',
        Edebiyat:'edebiyat', Psikoloji:'psikoloji', Astronomi:'astronomi', Biyoloji:'biyoloji',
        Sanat:'sanat', Felsefe:'felsefe', Fizik:'fizik', Kimya:'kimya', Matematik:'matematik',
        Tıp:'tip', Müzik:'muzik', Mimari:'mimari', Teknoloji:'teknoloji', İngilizce:'english'
    };
    const normalize = value => bank.normalize(value);
    const keyOf = fact => bank.keyOf(fact);
    const courses = Object.keys(bank.counts).filter(course => bank.facts.some(f => f.course === course && bank.valid(f)));
    const byId = new Map(), byCourse = new Map();

    // Kurallar konu/anahtar metnini sınıflandırır; içerik üretmez veya soruları değiştirmez.
    // Küçük bir konu kümesi, beş farklı soru verebilmesi için komşu üniteyle birleştirilir.
    const unitRules = {
        Tarih:[
            ['sources','Tarih araştırması ve ilk uygarlıklar', /kronoloji|arkeoloji|kaynak|katman|neolitik|göbekli|piramit|kadeş|hattuş|rosetta|fenike|polis|roma|olimpia|iskenderiye|çivi|paleografi|takvim/],
            ['ottoman','Osmanlı ve tarihî kurumlar', /osman|kaime|tahrir|vakanüvis|vakanuvis|medrese|tımar|timar|vakıf|vakif|lonca|narh|tanzimat|kanuniesasi|kervansaray|ipek yolu|malazgirt|1071|1453/],
            ['modern','Değişen dünya ve Cumhuriyet', /samsun|sakarya|lozan|çanakkale|tbmm|amasya|sivas|mudanya|tevhid|harf|sanayi|feodal|reform|gutenberg|diplomasi|1789|magna/]
        ],
        Coğrafya:[
            ['maps','Harita, konum ve yeryüzü', /harita|izohips|lejanti|meridyen|yerel saat|enlem|projeksiyon|ekvator|ağrı|and dağ|levha|deprem|ayrışma|erozyon|karst|dolin|sarkıt|sarkit|buzul|moren|kumul/],
            ['water','Su, deniz ve havzalar', /mariana|akarsu|amazon|kızılırmak|kizilirmak|delta|menderes|havza|akifer|su bölümü|su-bolumu|okyanus|pasifik|kıta sahan|tuzlu|van gölü|göl/],
            ['climate','İklim, canlı çevre ve nüfus', /yağış|yagis|muson|meltem|fön|fon|troposfer|iklim|hava|nem|çiy|ciy|mangrov|tundra|savan|nüfus|nufus|göç|goc|kent|atacama/]
        ],
        Vatandaşlık:[
            ['state','Anayasa, devlet ve hukuk', /anayasa|egemen|yasama|yargı|yargi|mahkeme|kanun|ceza|masum|danıştay|kuvvet|hukuk devleti|cumhuriyet|1923/],
            ['participation','Demokrasi ve katılım', /demokrasi|temsil|referandum|oy|seçim|secil|600|18|çoğul|cogul|azınlık|azinlik|sivil|katıl|katil|örgüt|muzakere/],
            ['rights','Haklar ve kamusal sorumluluk', /hak|onur|ayrım|ayrim|özgür|ozgur|sorumlu|hoşgörü|hosgoru|ifade|toplanma|hesap|şeffaf|seffaf|kamu|yerel|vergi|dilekçe|dilekce|arabulucu|erişile|erisile/]
        ],
        Müzecilik:[
            ['collections','Koleksiyon, kayıt ve koruma', /provenans|envanter|depo|ödünç|odunc|durum raporu|dijital|metadata|üstveri|uv|ışık|isik|zararlı|zararli|destek|önleyici|koru/],
            ['display','Sergileme ve ziyaretçi deneyimi', /küratör|kurator|müzeografi|muzeografi|sergi|replika|diorama|dokunsal|betimleme|etiket|etkileşim/],
            ['heritage','Müzeler ve kültürel miras', /müze|muze|ashmolean|louvre|hümayun|icom|arkeolojik|in situ|ekomüze|etnograf|numizmatik|epigraf|paleont|miras/]
        ],
        Edebiyat:[
            ['poetry','Şiir biçimleri ve ses', /şiir|siir|nazım|nazim|gazel|ilahi|sone|haiku|akrostiş|akrostis|aliterasyon|asonans/],
            ['narrative','Anlatım ve söz sanatları', /alegori|ironi|teşbih|tesbih|teşhis|teshis|mübalağa|mubalaga|bilinç akışı|bilinc-akisi|monolog|anlatıcı|anlatici|çerçeve|cerceve|geriye dönüş|geriye-donus|sezdirme/],
            ['genres','Türler, eserler ve yazarlar', /roman|hikâye|hikaye|fabl|anı|ani-turu|biyograf|gezi|günlük|gunluk|deneme|tragedya|şemsettin|cervantes|eylül|prens|shakespeare|karabibik|göktürk|silistre|hugo|feride/]
        ],
        Psikoloji:[
            ['memory','Bellek, dikkat ve biliş', /bellek|mandela|zeigarnik|aralıklı|stroop|geri getirme|geri-getirme|gruplama|ket vurma|girisim|dikkat|körlük|korlugu|üstbiliş|ustbilis|bilişsel yük|bilissel-yuk|yanlı|yanli|kestirme|çapa|capalama|dunning/],
            ['learning','Öğrenme ve güdülenme', /koşul|kosul|pekiştirme|pekistirme|skinner|habituasyon|sönme|sonme|gözlemsel|gozlemsel|yeterlik|güdü|gudu|maslow|fizyolojik|piaget|psikanaliz|melatonin/],
            ['research','Psikolojik araştırma ve ölçme', /korelasyon|rastgele atama|rastgele-atama|kontrol grubu|kontrol-grubu|güvenirlik|guvenirlik|geçerlik|gecerlik|işlemsel|operasyonel|onam|bağımsız değişken|bagimsiz-degisken|milgram/]
        ],
        Astronomi:[
            ['solar','Güneş Sistemi ve yörüngeler', /ay|tutulma|gelgit|kilidi|kuyruk|asteroit|kuiper|oort|ceres|ganymede|titan|europa|io|ekliptik|kepler|uranüs|uranu|venüs|venu|jüpiter|jupiter|olympus|8|buz|düşüş|dusus/],
            ['stars','Yıldızlar ve evren', /delik|sarmal|demir|kozmolojik|tayf|spektrum|yıldız rengi|yildiz-renk|füzyon|fuzyon|beyaz cüce|beyaz-cuce|nötron|notron|pulsar|süpernova|supernova|bulutsu|çift yıldız|cift-yildiz|mikrodalga|foton/],
            ['observations','Uzaklıklar ve gökbilim gözlemleri', /astronomik|ışık yılı|isik-yili|paralaks|ötegezegen|otegezegen|teleskop|optik|santimetre/]
        ],
        Biyoloji:[
            ['cells','Hücre ve yaşamsal süreçler', /ribozom|lizozom|golgi|retikulum|hücre|hucre|osmoz|taşıma|tasima|enzim|protein|denatür|denatur|homeost|mitokond|watt|deridir|206|bakır/],
            ['genetics','Kalıtım ve hücre bölünmesi', /dna|genetik|mitoz|mayoz|krossing|alel|kodon|transkripsiyon|haplodiplo|bağımsız|bezelye|1953|darwin/],
            ['living','Canlılar, bitkiler ve ekosistem', /mutual|ayrıştır|ayristir|besin|üretici|uretic|ekosistem|enerji akışı|enerji-akisi|biyoçeşit|biyocesit|virüs|virus|bakteri|mantar|liken|ksilem|floem|stoma|oksin|tozlaş|tozlas|kurbağa|kurbaga|eklem bacak|eklembacak|knidosit|evrensel|karbondioksit/]
        ],
        Sanat:[
            ['materials','Teknikler, malzemeler ve yüzey', /fresk|mozaik|vitray|suluboya|tempera|lazur|impasto|kolaj|asamblaj|rölyef|rolyef|kazıma|kazima|oyma|baskı|baski|litografi|serigrafi|kaligrafi|ebru/],
            ['visual','Kompozisyon, ışık ve renk', /negatif alan|negatif-alan|perspektif|chiaroscuro|sfumato|pointilizm|renk|doygunluk|natürmort|peyzaj|otoportre|kontrapposto/],
            ['history','Sanat akımları ve eserler', /mona lisa|kaşlar|ölümünden|davut|munch|milano|kübizm|empresyonizm|italya|sürrealizm|enstalasyon/]
        ],
        Felsefe:[
            ['argument','Mantık ve akıl yürütme', /mantık|mantik|tümdengelim|tumdengelim|tümevarım|tumevarim|argüman|arguman|ad-hominem|kişiye saldırı|saman|ikilem|döngü|dairesel|kanıt|kanit|ockham/],
            ['knowledge','Bilgi, varlık ve felsefî düşünce', /epistemoloji|ontoloji|empirizm|rasyonalizm|şüphe|suphe|pragmatizm|determinizm|özgür irade|ozgur-irade|dualizm|monizm|fenomenoloji|varoluş|varolus|düşünce deneyi|dusunce-deneyi|descartes|mağara|thales|platon|iskender|ebelik|eleştiricilik|nietzsche/],
            ['ethics','Etik ve değerler', /etik|estetik|faydacılık|faydacilik|ödev|odev|erdem|kategorik/]
        ],
        Fizik:[
            ['mechanics','Hareket, kuvvet ve enerji', /newton|eylemsiz|vektör|vektor|mekanik|kinetik|potansiyel|hooke|enerji|momentum|tork|basınç|basinc|pascal|arşimet|kaldirma|bernoulli|ısı|isi|ısıl|isil|hâl|kelvin/],
            ['waves','Dalgalar, ses ve ışık', /ışık|isik|ses|suda|boşlukta|doppler|dalga|girişim|girisim|kırınım|kirinim|polarizasyon|yansıma|yansima|kırılma|kirilma|mercek/],
            ['electric','Elektrik ve modern fizik', /amper|ohm|devre|manyetik|indüksiyon|induksiyon|kondansatör|kondansator|transformatör|transformator|fotoelektrik|yarı ömür|yari-omur|dolanıklık|einstein/]
        ],
        Kimya:[
            ['atoms','Atomlar, periyodik tablo ve bağlar', /atom|izotop|iyon|orbital|periyot|grup|bağ|bag|mendeleyev|hidrojen|sodyum|oksijen|au|karbondan/],
            ['reactions','Tepkimeler, enerji ve denge', /mol|kütle|kutle|tepkime|denkleş|denkles|ekzotermik|endotermik|denge|chatelier|redoks|yükseltgen|elektrol|galvanik/],
            ['materials','Çözeltiler, karışımlar ve organik kimya', /yoğun|7|süblim|cozelti|çözelti|damıtma|damitma|kromatografi|süzme|suzme|alaşım|alasim|polimer|hidrokarbon|alkol|izomer|tampon|gaz/]
        ],
        Matematik:[
            ['numbers','Sayılar, işlemler ve cebir', /hintli|irrasyonel|fibonacci|sıfırıncı|rasyonel|modüler|moduler|mutlak|çarpma|carpma|kesir|yüzde|yuzde|orantı|oranti|kuvvet|üs-|logaritma|kümelerin|kume-|fonksiyon|birebir|diskriminant|asal|sanal|faktöriyel|faktoriyel/],
            ['geometry','Geometri ve değişim', /pisagor|çapına|180|eğim|egim|koordinat|uzaklık|uzaklik|üçgen|ucgen|şekil|sekil|benzerlik|daire|radyan|türev|turev|integral|limit|graf/],
            ['probability','Olasılık ve istatistik', /tümleyen|tumleyen|olay|olasılık|olasilik|ortalama|medyan|mod|varyans|permütasyon|permutasyon|kombinasyon/]
        ],
        Tıp:[
            ['circulation','Solunum, kan ve dolaşım', /alveol|diyafram|hemoglobin|alyuvar|akyuvar|kalp|kulakçık|sinoatriyal|atardamar|dolaşım|dolasim|kılcal|kilcal|trombosit|lenf|dalak/],
            ['organs','Organlar, sindirim ve iç denge', /nefron|glomer|safra|bağırsak|villus|peristaltizm|pepsin|tiroid|adh|hipotalamus|pankreas|fleming|jenner|plasebo/],
            ['nerves','Sinir, duyu ve hareket', /masseter|femur|milyar|beyincik|refleks|miyelin|sinaps|retina|çubuk|cubuk|koni|koklea|vestibüler|vestibuler|kemik|kıkırdak|kikirdak|tendon|ligament|kasıl|kayan/]
        ],
        Müzik:[
            ['sound','Ritim, melodi ve ses yapısı', /tempo|ritim|ölçü|olcu|melodi|armoni|tını|tini|oktav|yarım ses|yarim-ses|majör|major|pentatonik|kromatik|monofoni|polifoni|homofoni|kanon|füg|fug/],
            ['expression','Nota, ifade ve icra', /senkop|staccato|legato|crescendo|diminuendo|fermata|sus|anahtar|transpozisyon|tremolo|forte|makam|usul/],
            ['instruments','Çalgılar ve müzik tarihi', /işitme|çelik|mozart|vivaldi|yaylı|bağlama|klavsen|klarnet/]
        ],
        Mimari:[
            ['structure','Çizim ve taşıyıcı yapılar', /plan|cephe|kesit|ölçek|olcek|konsol|taşıyıcı|tasiyici|kubbe|tonoz|pandantif|kilit taşı|kilit-tasi|lento|genleş/],
            ['spaces','Mekânlar ve tarihî mimari', /oculus|atrium|avlu|eyvan|revak|pilaster|sütun|sutun|sivri|selimiye|537|pisa|savunma|süslü|bauhaus|brütalizm|brutalizm|yerel/],
            ['sustainability','Erişilebilir ve sürdürülebilir tasarım', /rampa|havalandırma|havalandirma|güneş|gunes|yeşil çatı|yesil-cati|pasif|işlev|islev|modüler|moduler/]
        ],
        Teknoloji:[
            ['software','Programlama ve bilgisayar', /lovelace|işlemci|algoritma|akış|akis|değişken|degisken|döngü|dongu|koşul|kosul|ikili|mantık|mantik|ram|rom|ssd|işletim|isletim|derleyici|hata|api|öğrenmesi|bayt|açık kaynak|acik-kaynak|sürüm|surum|veritabani/],
            ['networks','Ağlar ve bağlantılar', /1969|1989|paket|dns|ip-adresi|router|lan|gecikme|bant|wifi|fiber|usb|bluetooth|gps/],
            ['data','Dijital medya ve güvenlik', /şifre|sifre|qr|piksel|vektör|vektor|rgb|sıkıştır|sikistir|yedek|oltalama|mfa|hash|baskı|baski/]
        ]
    };
    const englishTitles = {
        1:['Selamlaşma ve kibar ifadeler','Özne zamirleri'],
        2:['To be: olumlu, olumsuz ve soru','İyelik sıfatları'],
        3:['Artikeller ve çoğula giriş','Çoğullar ve miktar'],
        4:['Present simple: fiil ve soru','Olumsuzluk ve sıklık'],
        5:['Şimdiki zaman biçimleri','Şimdiki zaman kullanımı'],
        6:['Geçmiş zaman fiilleri','Geçmiş zaman: soru ve olumsuz'],
        7:['Gelecek: teklif, söz ve soru','Gelecek planları ve zaman'],
        8:['Beceri ve tavsiye','Zorunluluk, izin ve ihtimal'],
        9:['Yer edatları','Konum ve zaman edatları'],
        10:['Karşılaştırma biçimleri','Üstünlük ve eşitlik'],
        11:['Günlük yaşam kelimeleri','Yolculuk ve yön tarifleri'],
        12:['Present perfect ve koşula giriş','Koşullar ve cümle bağlantıları']
    };

    function score(rule, fact) {
        const matches = value => rule.test(normalize(value));
        return (matches(fact.key) ? 6 : 0) + (matches(fact.topic) ? 4 : 0)
            + (matches(fact.visual?.title) ? 2 : 0) + (matches(fact.text) ? 1 : 0);
    }
    function poolsFor(facts) {
        const pools = [];
        for (let start = 0; start < facts.length; start += 5) pools.push(facts.slice(start, start + 5));
        if (pools.length > 1 && pools.at(-1).length < 5) pools.at(-2).push(...pools.pop());
        return pools;
    }
    function makeUnit(course, group) {
        const unit = {id:courseCodes[course] + '-' + group.id, title:group.title,
            level:group.level || '', number:group.number || null, lessons:[]};
        poolsFor(group.facts).forEach((facts, index) => {
            const topics = [...new Set(facts.map(f => f.topic))];
            // Eski kartlarda topic bazen yalnızca cevap ("5", "yoğun" vb.) idi.
            // Ders başlığında bu cevapları kullanmak yerine gerçek konu kümesini göster.
            const authoredTopics = [...new Set(facts.filter(f => !f.key.startsWith('legacy-')).map(f => f.topic))];
            const title = group.lessonTitles?.[index]
                || (authoredTopics.length ? authoredTopics.slice(0,2).join(' ve ') : group.title + ' · Temel bilgiler');
            const levels = [...new Set(facts.map(f => f.level).filter(Boolean))].sort();
            const id = course === 'İngilizce' ? unit.id + '-l' + (index + 1)
                : unit.id + '-' + keyOf(facts[0]);
            const lesson = {id,course,unitId:unit.id,unitTitle:unit.title,title,topics,
                level:levels.join(' / '),levels,factKeys:facts.map(keyOf),facts:[...facts],
                index:index + 1};
            unit.lessons.push(lesson); byId.set(id,lesson);
        });
        unit.levels = [...new Set(unit.lessons.flatMap(lesson => lesson.levels))];
        unit.level = unit.levels.join(' / ');
        return unit;
    }
    function build(course) {
        const facts = bank.facts.filter(f => f.course === course && bank.valid(f));
        if (course === 'İngilizce') {
            const groups = new Map();
            facts.forEach(f => {
                const number = Number(f.unit) || 1;
                if (!groups.has(number)) groups.set(number,{id:'u' + number,number,
                    title:f.unitTitle || 'İngilizce',level:f.level || '',
                    lessonTitles:englishTitles[number],facts:[]});
                groups.get(number).facts.push(f);
            });
            return [...groups.values()].sort((a,b) => a.number - b.number).map(g => makeUnit(course,g));
        }
        const rules = unitRules[course] || [['fundamentals',course + ' konuları',/.*/]];
        const groups = rules.map(([id,title]) => ({id,title,facts:[]}));
        facts.forEach(f => {
            let best = 0, bestScore = -1;
            rules.forEach((rule,index) => {
                const weight = score(rule[2],f);
                if (weight > bestScore) { best = index; bestScore = weight; }
            });
            groups[best].facts.push(f);
        });
        // Beşten az soruluk bir ünite test açamaz; komşu başlığı koruyarak birleştir.
        for (let i = groups.length - 1; i >= 0; i--) {
            if (!groups[i].facts.length) { groups.splice(i,1); continue; }
            if (groups[i].facts.length >= 5 || groups.length === 1) continue;
            const target = i > 0 ? i - 1 : 1;
            groups[target].facts.push(...groups[i].facts);
            groups[target].title += ' · ' + groups[i].title;
            groups.splice(i,1);
        }
        return groups.map(g => makeUnit(course,g));
    }
    courses.forEach(course => byCourse.set(course,build(course)));
    const unitsFor = course => byCourse.get(course) || [];
    const getLesson = id => byId.get(String(id)) || null;
    const lessonsFor = course => unitsFor(course).flatMap(unit => unit.lessons);
    const completed = (lesson,progress) => {
        const record = progress?.lessons?.[lesson.id];
        return !!record && record.completed === true && record.total === 5 && record.done === 5;
    };
    function state(lesson,progress) {
        if (!lesson || !byId.has(lesson.id)) return 'locked';
        if (completed(lesson,progress)) return 'completed';
        const lessons = lessonsFor(lesson.course), index = lessons.findIndex(l => l.id === lesson.id);
        return index >= 0 && lessons.slice(0,index).every(l => completed(l,progress)) ? 'next' : 'locked';
    }
    function nextLesson(lesson,progress) {
        if (!lesson) return null;
        const lessons = lessonsFor(lesson.course), index = lessons.findIndex(l => l.id === lesson.id);
        return lessons.slice(index + 1).find(l => state(l,progress) === 'next') || null;
    }
    function complete(progress,lesson,round) {
        if (!progress || !lesson || !byId.has(lesson.id) || round?.ended !== true
            || round.total !== 5 || round.done !== 5 || round.lessonId !== lesson.id
            || typeof round.clientId !== 'string' || !round.clientId) return false;
        if (state(lesson,progress) === 'locked') return false;
        if (!progress.lessons || typeof progress.lessons !== 'object' || Array.isArray(progress.lessons)) progress.lessons = {};
        const previous = progress.lessons[lesson.id];
        if ((Array.isArray(previous?.receipts) && previous.receipts.includes(round.clientId)) || previous?.clientId === round.clientId) return false;
        const first = Math.max(0,Math.min(5,Number(round.first) || 0));
        const pts = Math.max(0,Number(round.pts) || 0);
        progress.lessons[lesson.id] = {
            completed:true,total:5,done:5,course:lesson.course,unitId:lesson.unitId,
            completedAt:previous?.completedAt || new Date().toISOString(),
            lastCompletedAt:new Date().toISOString(), clientId:round.clientId,
            first,bestFirst:Math.max(Number(previous?.bestFirst) || 0,first),
            pts,bestPts:Math.max(Number(previous?.bestPts) || 0,pts),
            rounds:(Number(previous?.rounds) || 0) + 1,
            receipts:[...(Array.isArray(previous?.receipts) ? previous.receipts : []),round.clientId].slice(-256)
        };
        return true;
    }

    const svg = {
        completed:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>',
        next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 10 7-10 7z"/></svg>',
        locked:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
        chevron:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>'
    };
    function element(tag,className,text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }
    const unitOpen = new Map(); // Görünüm tercihi; tamamlama/kilit verisi değildir.
    function render(container,{course=null,unit='',topic='',level='',progress={},onOpen=()=>{},draft=null,onResume=()=>{},includeDraft=true}={}) {
        if (!container) return;
        container.querySelectorAll('details.lp-unit[data-unit-id]').forEach(details => {
            unitOpen.set(details.dataset.unitId, details.open);
        });
        const draftLesson = draft && getLesson(draft.lessonId);
        const selectedUnit = String(unit || '');
        const matchesLesson = lesson => {
            const lessonUnit = unitsFor(lesson.course).find(u => u.id === lesson.unitId);
            return (!selectedUnit || selectedUnit === lesson.unitId || selectedUnit === String(lessonUnit?.number))
                && (!topic || lesson.topics.includes(topic))
                && (!level || (lesson.levels.length === 1 && lesson.levels[0] === level));
        };
        // Yeni oturumlar gerçek seçim bağlamını da taşır. Eski kayıtlar için
        // yalnızca ders verisindeki doğrulanabilir ilişkiler kullanılır.
        const savedSelection = draft?.selection || {};
        const draftTopic = draftLesson?.topics.includes(savedSelection.topic) ? savedSelection.topic : '';
        const draftUnitInfo = draftLesson && unitsFor(draftLesson.course).find(u => u.id === draftLesson.unitId);
        const draftUnit = draftUnitInfo && (String(savedSelection.unit || '') === draftUnitInfo.id
            || String(savedSelection.unit || '') === String(draftUnitInfo.number)) ? draftUnitInfo.id : '';
        const draftLevel = draftLesson?.levels.includes(savedSelection.level) ? savedSelection.level : '';
        const draftMatchesFilters = !!draftLesson && matchesLesson(draftLesson)
            && (!topic || !draftTopic || topic === draftTopic)
            && (!selectedUnit || !draftUnit || selectedUnit === draftUnit || selectedUnit === String(draftUnitInfo.number))
            && (!level || !draftLevel || level === draftLevel);
        const draftStep = Math.max(1,Math.min(5,(Number(draft?.done) || 0) + 1));
        // Oynat ve metin düğmesi aynı gerçek ders kimliğini teslim eder.
        // Başlat/devam kararı ve yinelenen dokunma koruması test akışına aittir.
        function lessonRow(lesson,active=false) {
            const status = state(lesson,progress), isDraft = lesson.id === draftLesson?.id && draftMatchesFilters;
            const row = element('li','lp-node lp-' + status + (active ? ' lp-active' : '') + (isDraft ? ' lp-draft' : ''));
            row.dataset.lessonId = lesson.id; row.dataset.course = lesson.course; row.dataset.unitId = lesson.unitId;
            const card = element('article','lp-lesson'); card.dataset.lessonId = lesson.id;
            if (active) card.setAttribute('aria-current','step');
            const text = element('span','lp-lesson-copy');
            const topics = element('span','lp-lesson-topics');
            lesson.topics.forEach(name => topics.append(element('span','lp-topic',name)));
            text.append(element('span','lp-lesson-kicker','Ders ' + lesson.index + ' · 5 soru' + (lesson.level ? ' · ' + lesson.level : '')),
                element('strong','lp-lesson-title',lesson.title),topics);
            if (status === 'locked') {
                const courseLessons = lessonsFor(lesson.course);
                const previous = courseLessons[courseLessons.findIndex(item => item.id === lesson.id) - 1];
                if (previous) text.append(element('span','lp-lesson-requirement','Ön koşul: ' + previous.title));
            }
            const stateText = status === 'locked' ? 'Kilitli'
                : isDraft ? (status === 'completed' ? 'Tekrar oturumu' : 'Devam eden ders')
                : status === 'completed' ? 'Tamamlandı' : 'Sıradaki ders';
            const badge = element('span','lp-lesson-state',stateText);
            const sessionText = isDraft
                ? draft.completionPending ? 'Test tamamlandı · Sonuç bekliyor · 5/5'
                    : draft.paused ? 'Mürekkep bekleniyor · ' + draftStep + '/5'
                    : 'Yarım kalan test · ' + draftStep + '/5'
                : '5 soru' + (lesson.level ? ' · ' + lesson.level : '');
            const footer = element('div','lp-lesson-footer');
            // Soru sayısı/düzeyi üst bilgide zaten var; oturum durumu yalnız bir kez gösterilir.
            if (isDraft) footer.append(element('span','lp-lesson-session',sessionText));
            const openLesson = () => onOpen(lesson);
            const marker = element(status === 'locked' ? 'span' : 'button','lp-marker');
            marker.innerHTML = svg[isDraft && status !== 'locked' ? 'next' : status];
            if (status === 'locked') {
                marker.setAttribute('role','img'); marker.setAttribute('aria-label','Kilitli ders');
            } else {
                marker.type = 'button'; marker.dataset.lessonOpen = lesson.id;
                marker.setAttribute('aria-label',(isDraft ? 'Derse devam et' : status === 'completed' ? 'Dersi yeniden çöz' : 'Dersi başlat') + ' · ' + lesson.title);
                marker.addEventListener('click',openLesson);
            }
            if (status !== 'locked') {
                const actionText = active ? (isDraft && draft.completionPending ? 'Sonucu getir' : 'Devam et')
                    : status === 'completed' ? 'Yeniden çöz' : 'Başla';
                const action = element('button','lp-lesson-action',actionText); action.type = 'button';
                action.dataset.lessonOpen = lesson.id;
                action.setAttribute('aria-label',actionText + ' · ' + lesson.title + ' · ' + sessionText);
                action.insertAdjacentHTML('beforeend',svg.chevron);
                action.addEventListener('click',openLesson);
                footer.append(action);
            }
            card.append(text,marker,badge);
            if (footer.childElementCount) card.append(footer);
            row.append(card); return row;
        }
        function externalDraft() {
            // Bu bölüm seçili dersin kartı değildir. Başka filtrede kalan
            // gerçek oturumu kendi bağlamıyla, seçili içerikten sonra sunar.
            const slot = element('li','lp-external-draft-slot');
            const context = element('section','lp-external-draft');
            context.dataset.lessonId = draftLesson.id; context.dataset.course = draftLesson.course;
            const draftContext = [draftLesson.course,draftLesson.unitTitle,draftTopic].filter(Boolean).join(' · ');
            context.setAttribute('aria-label','Yarım kalan ders · ' + draftContext);
            const copy = element('div','lp-external-draft-copy');
            copy.append(element('h3','lp-external-draft-title','Yarım kalan ders'),
                element('p','lp-external-draft-context',draftContext),
                element('strong','lp-external-draft-lesson',draftLesson.title),
                element('span','lp-external-draft-progress',draft.completionPending ? 'Test tamamlandı · Sonuç bekliyor · 5/5'
                    : 'Soru ' + draftStep + '/5' + (draft.paused ? ' · Mürekkep bekleniyor' : '')));
            const action = element('button','lp-external-draft-action',draft.completionPending ? 'Sonucu getir' : 'Devam et');
            action.type = 'button'; action.dataset.draftResume = draftLesson.id;
            action.setAttribute('aria-label',action.textContent + ' · Yarım kalan ders · ' + draftLesson.course + ' · ' + draftLesson.title);
            action.insertAdjacentHTML('beforeend',svg.chevron);
            action.addEventListener('click',() => onResume(draftLesson.id,draft.clientId));
            context.append(copy,action); slot.append(context); return slot;
        }
        // “Tüm dersler” seçimi boş/null course gönderir. Bu, İngilizce'ye örtük
        // yönlendirilmek yerine her dersin kendi gerçek ilerlemesini gösterir.
        if (course === null || course === '') {
            container.replaceChildren(); container.classList.add('lp-path');
            const visibleCourses = courses.filter(name => unitsFor(name).some(u =>
                (!selectedUnit || selectedUnit === u.id || selectedUnit === String(u.number))
                && u.lessons.some(l => (!topic || l.topics.includes(topic))
                    && (!level || (l.levels.length === 1 && l.levels[0] === level)))));
            visibleCourses.forEach(name => {
                const group = element('section','lp-course-group');
                group.dataset.course = name;
                render(group,{course:name,unit,topic,level,progress,onOpen,draft,onResume,includeDraft:false});
                container.append(group);
            });
            if (!visibleCourses.length) container.append(element('p','lp-empty','Bu seçime uygun ders bulunamadı. Ders, ünite, konu veya düzey filtresini değiştirebilirsin.'));
            if (includeDraft && draftLesson && (!visibleCourses.includes(draftLesson.course) || !draftMatchesFilters)) {
                const firstSelected = container.querySelector('.lp-node.lp-active') || container.querySelector('.lp-node');
                if (firstSelected) firstSelected.insertAdjacentElement('afterend',externalDraft());
                else {
                    const drafts = element('ol','lp-external-drafts'); drafts.append(externalDraft()); container.append(drafts);
                }
            }
            return;
        }
        container.replaceChildren();
        container.classList.add('lp-path');
        if (!byCourse.has(course)) {
            container.append(element('p','lp-empty','Seçilen derse ait kullanılabilir test bulunamadı. Ders seçimini değiştirebilirsin.'));
            return;
        }
        const all = lessonsFor(course), available = all.find(l => state(l,progress) === 'next');
        const visibleUnits = unitsFor(course).map((u,index) => ({unit:u,index,lessons:u.lessons.filter(matchesLesson)}))
            .filter(group => group.lessons.length);
        const visibleLessons = visibleUnits.flatMap(group => group.lessons);
        const sameFilterDraft = draftLesson?.course === course && draftMatchesFilters
            && visibleLessons.some(lesson => lesson.id === draftLesson.id);
        const current = sameFilterDraft ? draftLesson
            : visibleLessons.find(lesson => state(lesson,progress) === 'next')
                || visibleLessons.find(lesson => state(lesson,progress) !== 'locked') || visibleLessons[0];
        const done = visibleLessons.filter(lesson => completed(lesson,progress)).length;
        const percent = visibleLessons.length ? Math.round(done / visibleLessons.length * 100) : 0;
        const showExternalDraft = includeDraft && draftLesson && !sameFilterDraft;
        const hero = element('header','lp-hero'), copy = element('div','lp-hero-copy');
        const selected = selectedUnit && unitsFor(course).find(u => u.id === selectedUnit || String(u.number) === selectedUnit);
        const context = [selected?.title || current?.unitTitle,topic,level || selected?.level || current?.level].filter(Boolean);
        const description = !visibleLessons.length ? 'Bu seçime uygun kullanılabilir test bulunmuyor.'
            : (selected || topic || level || current) ? context.join(' · ')
            : done === visibleLessons.length ? 'Bu dersin tüm testleri tamamlandı. Bilgilerini tazelemek için yeniden çözebilirsin.'
            : 'Derslerini tamamlayarak öğrenme yolunda ilerleyebilirsin.';
        const title = element('h2');
        title.append(element('span','lp-course-title',course),document.createTextNode(' '),element('span','lp-journey-title','Yolculuğu'));
        copy.append(element('span','lp-eyebrow','Ders yolu'),title,element('p','lp-description',description));
        const owl = element('img','lp-hero-owl'); owl.src = 'mascot-owl.png'; owl.alt = ''; owl.width = 1254; owl.height = 1254;
        owl.setAttribute('aria-hidden','true'); hero.append(copy,owl); container.append(hero);
        const summary = element('section','lp-summary'), summaryCopy = element('div','lp-summary-copy');
        summaryCopy.append(element('strong','',done + ' / ' + visibleLessons.length),element('span','','ders tamamlandı'));
        const bar = element('div','lp-progressbar'); bar.setAttribute('role','progressbar');
        bar.setAttribute('aria-label',[course,selected?.title,topic,level].filter(Boolean).join(' · ') + ' ders ilerlemesi'); bar.setAttribute('aria-valuemin','0');
        bar.setAttribute('aria-valuemax',String(visibleLessons.length)); bar.setAttribute('aria-valuenow',String(done));
        const fill = element('span'); fill.style.width = percent + '%'; bar.append(fill); summary.append(summaryCopy,bar); container.append(summary);
        let availableVisible = false, externalInserted = false;
        visibleUnits.forEach(({unit:u,index:unitIndex,lessons}) => {
            const details = element('details','lp-unit');
            details.dataset.unitId = u.id;
            details.open = unitOpen.has(u.id) ? unitOpen.get(u.id)
                : !!selectedUnit || u.id === current?.unitId || (unitIndex === 0 && !current);
            const heading = element('summary');
            heading.append(element('span','lp-unit-title','Ünite ' + (u.number || unitIndex + 1) + ' · ' + u.title),
                element('span','lp-unit-progress',lessons.filter(l => completed(l,progress)).length + ' / ' + lessons.length));
            details.append(heading);
            const nodes = element('ol','lp-nodes');
            lessons.forEach(lesson => {
                const status = state(lesson,progress); if (status === 'next') availableVisible = true;
                nodes.append(lessonRow(lesson,lesson.id === current?.id && status !== 'locked'));
                if (showExternalDraft && !externalInserted && lesson.id === current?.id) {
                    nodes.append(externalDraft()); externalInserted = true;
                }
            });
            details.append(nodes); container.append(details);
        });
        if (!visibleLessons.length) {
            container.append(element('p','lp-empty','Bu seçime uygun ders bulunamadı. Ders, ünite, konu veya düzey filtresini değiştirebilirsin.'));
            if (showExternalDraft) {
                const drafts = element('ol','lp-external-drafts'); drafts.append(externalDraft()); container.append(drafts);
            }
        }
        if (level && unitsFor(course).some(u => (!selectedUnit || selectedUnit === u.id || selectedUnit === String(u.number))
            && u.lessons.some(l => l.levels.length > 1 && l.levels.includes(level)))) {
            container.append(element('p','lp-next-hint','A2 / B1 gibi birden fazla düzey içeren dersler, seçtiğin düzeyin dışına çıkmamak için burada gösterilmez. Bu dersleri görmek için düzey filtresinde Tümünü seç.'));
        }
        if (available && !availableVisible) container.append(element('p','lp-next-hint','Sıradaki ders: ' + available.title + '. Kilit açmak için önce bu dersi tamamla; filtreleri temizleyerek görebilirsin.'));
    }
    window.StudyLessons = {courses,unitsFor,getLesson,state,nextLesson,complete,render};
})();
