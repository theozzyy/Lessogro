/* Lessogro v33 · Mevcut StudyBank içeriğinden ders yolu.
   Bu modül puan, Sikke veya lig hesabı yapmaz; yalnızca gerçek ders bitişini kaydeder. */
(() => {
    'use strict';
    const bank = window.StudyBank;
    if (!bank) return;
    const courseCodes = {
        Türkçe:'turkce', Tarih:'tarih', Coğrafya:'cografya', Vatandaşlık:'vatandaslik', Müzecilik:'muzecilik',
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
        const definitions = group.lessonDefinitions;
        const pools = definitions ? definitions.map(d => d.keys.map(key => group.factMap.get(key))) : poolsFor(group.facts);
        pools.forEach((facts, index) => {
            if ((definitions && facts.length !== 5) || facts.some(f => !f)) throw Error('INVALID_CURRICULUM_LESSON');
            const definition = definitions?.[index];
            const topics = [...new Set(facts.map(f => f.topic))];
            // Eski kartlarda topic bazen yalnızca cevap ("5", "yoğun" vb.) idi.
            // Ders başlığında bu cevapları kullanmak yerine gerçek konu kümesini göster.
            const authoredTopics = [...new Set(facts.filter(f => !f.key.startsWith('legacy-')).map(f => f.topic))];
            const title = definition?.title || group.lessonTitles?.[index]
                || (authoredTopics.length ? authoredTopics.slice(0,2).join(' ve ') : group.title + ' · Temel bilgiler');
            const levels = [...new Set(facts.map(f => f.level).filter(Boolean))].sort();
            const id = definition ? unit.id + '-' + definition.id : course === 'İngilizce' ? unit.id + '-l' + (index + 1)
                : unit.id + '-' + keyOf(facts[0]);
            const lesson = {id,course,unitId:unit.id,unitTitle:unit.title,title,topics,
                level:levels.join(' / '),levels,factKeys:facts.map(keyOf),facts:[...facts],
                index:index + 1};
            if (definition) Object.assign(lesson,{grade:group.grade,progressionTrack:group.progressionTrack,
                assessmentKind:definition.kind,assessmentId:definition.assessmentId || null,
                part:definition.part || null,parts:definition.parts || null,outcome:definition.outcome || null});
            // V74 yalnız yeni B2/C1 ünitelerine ayrı seviye yolu verir.
            // Eski İngilizce ders kimlikleri, kümeleri ve ön koşulları korunur.
            if (!definition && group.progressionTrack) lesson.progressionTrack = group.progressionTrack;
            unit.lessons.push(lesson); byId.set(id,lesson);
        });
        unit.levels = [...new Set(unit.lessons.flatMap(lesson => lesson.levels))];
        unit.level = unit.levels.join(' / ');
        return unit;
    }
    function build(course) {
        const allFacts = bank.facts.filter(f => f.course === course && bank.valid(f));
        // Yeni üniteler sona eklenir. Eski derslerin soru kümeleri ve kimlikleri
        // yeniden bölünmez; kayıtlı ilerleme ve devam eden oturumlar korunur.
        const facts = allFacts.filter(f => !f.expansionUnit);
        const appendUnits = units => {
            const additions=new Map();
            allFacts.filter(f=>f.expansionUnit && !f.curriculumManaged).forEach(f=>{
                const info=f.expansionUnit;
                if(!info || !/^[a-z0-9-]+$/.test(info.id) || !info.title)return;
                if(!additions.has(info.id))additions.set(info.id,{id:info.id,title:info.title,facts:[]});
                additions.get(info.id).facts.push(f);
            });
            for(const group of additions.values()) {
                if(group.facts.length<5)continue;
                group.number=units.length+1;
                group.lessonTitles=poolsFor(group.facts).map(pool=>pool[0]?.lessonTitle);
                const advancedEnglish = course === 'İngilizce' && group.id.match(/^v74-(b2|c1)-u(0[1-9]|10)$/);
                if (advancedEnglish) group.progressionTrack = 'english-v74-' + advancedEnglish[1];
                if (group.id.startsWith('v81-')) {
                    const tracks=new Set(group.facts.map(f=>f.expansionUnit.progressionTrack || ''));
                    if(tracks.size!==1)throw Error('V81_MIXED_PROGRESSION_TRACK');
                    group.progressionTrack=[...tracks][0];
                }
                units.push(makeUnit(course,group));
            }
            if (course === 'Matematik' && window.StudyMathCurriculum) {
                const factMap = new Map(allFacts.filter(f => f.curriculumManaged).map(f => [f.key,f]));
                for (const info of window.StudyMathCurriculum.units) {
                    units.push(makeUnit(course,{...info,number:units.length+1,factMap}));
                }
            }
            return units;
        };
        if (course === 'İngilizce') {
            const groups = new Map();
            facts.forEach(f => {
                const number = Number(f.unit) || 1;
                if (!groups.has(number)) groups.set(number,{id:'u' + number,number,
                    title:f.unitTitle || 'İngilizce',level:f.level || '',
                    lessonTitles:englishTitles[number],facts:[]});
                groups.get(number).facts.push(f);
            });
            return appendUnits([...groups.values()].sort((a,b) => a.number - b.number).map(g => makeUnit(course,g)));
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
        return appendUnits(groups.map(g => makeUnit(course,g)));
    }
    courses.forEach(course => byCourse.set(course,build(course)));
    const unitsFor = course => byCourse.get(course) || [];
    const getLesson = id => byId.get(String(id)) || null;
    const lessonsFor = course => unitsFor(course).flatMap(unit => unit.lessons);
    // Yeni sınıf yolları birbirinden ve eski yol kayıtlarından bağımsızdır.
    // Bitirilmiş başarısız test tekrar çözülebilir; başka teste ortak kilit koymaz.
    const trailFor = lesson => lessonsFor(lesson.course).filter(item =>
        (item.progressionTrack || '') === (lesson.progressionTrack || ''));
    // A question corrected on its existing second attempt still counts as one
    // correct question. The score formula keeps its existing retry discount.
    const passes = round => round?.total === 5 && round?.done === 5
        && Number.isInteger(round.first) && Number.isInteger(round.retryOk)
        && round.first >= 0 && round.retryOk >= 0 && round.first + round.retryOk <= 5
        && round.first + round.retryOk >= 3;
    function pendingFailure(progress) {
        const failure = progress?.pendingFailure, lesson = getLesson(failure?.lessonId);
        if (!lesson || failure?.policyVersion !== 'v53' || failure.testId !== 'lesson:' + lesson.id
            || !Array.isArray(failure.questions) || failure.questions.length !== 5
            || new Set(failure.questions.map(q => q.key)).size !== 5
            || failure.questions.some(q => !lesson.factKeys.includes(q.key) || !['mc','cloze'].includes(q.kind))) return null;
        return failure;
    }
    const completed = (lesson,progress) => {
        const record = progress?.lessons?.[lesson.id];
        return !!record && record.completed === true && record.total === 5 && record.done === 5;
    };
    function attempted(lesson,progress) {
        if (!lesson) return false;
        if (completed(lesson,progress)) return true;
        const row=progress?.attemptedLessons?.[lesson.id];
        if(row?.testId==='lesson:'+lesson.id && row.course===lesson.course && row.total===5 && row.done===5
            && Number.isInteger(row.correct) && row.correct>=0 && row.correct<=5) return true;
        return pendingFailure(progress)?.lessonId===lesson.id;
    }
    function withAttemptHistory(progress,items) {
        const result={...progress,attemptedLessons:{...progress?.attemptedLessons}};
        for(const item of Array.isArray(items)?items:[]) {
            const lesson=getLesson(item?.lessonId),correct=Number(item?.first)+Number(item?.retry);
            if(!lesson || item.kind!=='lesson' || item.total!==5 || item.details?.progressionPolicyVersion!=='v53'
                || !Number.isInteger(correct)||correct<0||correct>5)continue;
            const previous=result.attemptedLessons[lesson.id];
            if(previous && Number(previous.at)>Number(item.at))continue;
            result.attemptedLessons[lesson.id]={...previous,testId:'lesson:'+lesson.id,course:lesson.course,total:5,done:5,correct,at:item.at,clientId:item.clientId};
        }
        return result;
    }
    function recordAttempt(progress,lesson,round) {
        if(!progress || !lesson || round?.ended!==true || round.lessonId!==lesson.id || round.total!==5 || round.done!==5
            || !Number.isInteger(round.first)||!Number.isInteger(round.retryOk)||round.first<0||round.retryOk<0||round.first+round.retryOk>5
            || typeof round.clientId!=='string'||!round.clientId || state(lesson,progress)==='locked')return false;
        progress.attemptedLessons={...progress.attemptedLessons};
        const previous=progress.attemptedLessons[lesson.id]||{},receipts=Array.isArray(previous.receipts)?previous.receipts:[];
        if(previous.clientId===round.clientId||receipts.includes(round.clientId))return false;
        progress.attemptedLessons[lesson.id]={...previous,testId:'lesson:'+lesson.id,course:lesson.course,total:5,done:5,
            correct:round.first+round.retryOk,at:round.completedAt||Date.now(),clientId:round.clientId,
            receipts:[...receipts,round.clientId].slice(-256)};
        return true;
    }
    function state(lesson,progress) {
        if (!lesson || !byId.has(lesson.id)) return 'locked';
        if (completed(lesson,progress)) return 'completed';
        if (attempted(lesson,progress)) return 'retry';
        const lessons = trailFor(lesson), index = lessons.findIndex(l => l.id === lesson.id);
        return index >= 0 && lessons.slice(0,index).every(l => attempted(l,progress)) ? 'next' : 'locked';
    }
    function needsAccessUpdate(lesson,progress) {
        if(!lesson)return false;
        const failure=pendingFailure(progress);
        const trail=trailFor(lesson),index=trail.findIndex(item=>item.id===lesson.id);
        return !!(failure&&failure.lessonId!==lesson.id) || trail.slice(0,index).some(item=>!completed(item,progress)&&attempted(item,progress));
    }
    function nextLesson(lesson,progress) {
        if (!lesson) return null;
        const lessons = trailFor(lesson), index = lessons.findIndex(l => l.id === lesson.id);
        return lessons.slice(index + 1).find(l => state(l,progress) === 'next') || null;
    }
    function complete(progress,lesson,round) {
        if (!progress || !lesson || !byId.has(lesson.id) || round?.ended !== true
            || round.total !== 5 || round.done !== 5 || round.lessonId !== lesson.id
            || typeof round.clientId !== 'string' || !round.clientId) return false;
        if (!passes(round)) return false;
        if (state(lesson,progress) === 'locked') return false;
        if (!progress.lessons || typeof progress.lessons !== 'object' || Array.isArray(progress.lessons)) progress.lessons = {};
        const previous = progress.lessons[lesson.id];
        if ((Array.isArray(previous?.receipts) && previous.receipts.includes(round.clientId)) || previous?.clientId === round.clientId) return false;
        const first = Math.max(0,Math.min(5,Number(round.first) || 0));
        const pts = Math.max(0,Number(round.pts) || 0);
        progress.lessons[lesson.id] = {
            completed:true,total:5,done:5,course:lesson.course,unitId:lesson.unitId,
            passed:true,correct:round.first + round.retryOk,progressionPolicyVersion:'v53',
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
        next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/></svg>',
        locked:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
        chevron:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>'
    };
    function element(tag,className,text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    // Bir oturum yalnız onu başlatan ders/ünite/konu/düzey seçiminde görünür.
    // Boş seçim (Tümü), belirli bir seçime denk sayılmaz; oturum silinmez.
    function canonicalSelection(lesson,selection) {
        if (!lesson || !selection || selection.course !== lesson.course) return null;
        const unit = unitsFor(lesson.course).find(item => item.id === lesson.unitId);
        const selectedUnit = String(selection.unit || '');
        if (selectedUnit && selectedUnit !== unit?.id
            && (!unit?.number || selectedUnit !== String(unit.number))) return null;
        const topic = String(selection.topic || '');
        if (topic && !lesson.topics.includes(topic)) return null;
        const level = String(selection.level || '');
        if (level && !window.StudyScope.matchesLesson(lesson,{course:lesson.course,level})) return null;
        return {course:lesson.course,unit:selectedUnit ? unit.id : '',topic,level};
    }
    function selectionMatchesDraft(selection,draft) {
        if (!draft || draft.practice) return false;
        const lesson = getLesson(draft.lessonId);
        const selected = canonicalSelection(lesson,selection);
        const saved = canonicalSelection(lesson,draft.selection);
        return !!selected && !!saved
            && ['course','unit','topic','level'].every(key => selected[key] === saved[key]);
    }

    // Presentation metadata is untrusted: old topic fields can contain answers.
    // Never derive a pre-test summary from facts, prompts or explanations.
    function previewText(value, lessons, fallback = '') {
        const text = typeof value === 'string' ? value.trim() : '';
        if (!text || !window.StudyTestImages) return fallback;
        return lessons.some(lesson => lesson.facts.some(fact => StudyTestImages.containsAnswer(text,fact))) ? fallback : text;
    }
    const previewCache = new WeakMap();
    function preview(lesson) {
        if (previewCache.has(lesson)) return previewCache.get(lesson);
        const units = unitsFor(lesson.course), unit = units.find(u => u.id === lesson.unitId);
        const number = unit?.number || units.findIndex(u => u.id === lesson.unitId) + 1;
        const unitTitle = previewText(lesson.unitTitle,unit?.lessons || [lesson],'Ünite ' + number);
        const title = previewText(lesson.title,[lesson],lesson.course + ' · Ders ' + lesson.index);
        const summary = previewText(lesson.outcome,[lesson]) || unitTitle;
        const result = Object.freeze({title,unitTitle,summary});
        previewCache.set(lesson,result); return result;
    }

    function render(container,{course=null,unit='',topic='',level='',progress={},onOpen=()=>{},draft=null,onResume=()=>{}}={}) {
        if (!container) return;
        container.replaceChildren();
        container.classList.add('lp-path');
        const selectedUnit = String(unit || '');
        const selection = {course,unit:selectedUnit,topic,level};
        const matchesLesson = lesson => {
            const lessonUnit = unitsFor(lesson.course).find(item => item.id === lesson.unitId);
            return (!selectedUnit || selectedUnit === lesson.unitId
                    || (lessonUnit?.number && selectedUnit === String(lessonUnit.number)))
                && (!topic || lesson.topics.includes(topic))
                && (!level || window.StudyScope.matchesLesson(lesson,{course:lesson.course,level}));
        };

        // Tüm dersler görünümü mevcut derslerden oluşur. Başka konuya ait
        // yarım oturum bu genel görünümde seçili bir konunun yerine geçmez.
        if (course === null || course === '') {
            const visibleCourses = courses.filter(name => lessonsFor(name).some(matchesLesson));
            visibleCourses.forEach(name => {
                const group = element('section','lp-course-group');
                group.dataset.course = name;
                render(group,{course:name,unit,topic,level,progress,onOpen,onResume,draft:null});
                container.append(group);
            });
            if (!visibleCourses.length) container.append(element('p','lp-empty',
                'Bu seçime uygun test bulunamadı. Ders veya konu seçimini değiştirebilirsin.'));
            return;
        }
        if (!byCourse.has(course)) {
            container.append(element('p','lp-empty','Seçilen derse ait kullanılabilir test bulunamadı. Ders seçimini değiştirebilirsin.'));
            return;
        }

        const all = lessonsFor(course);
        const visibleLessons = all.filter(matchesLesson);
        const draftLesson = getLesson(draft?.lessonId);
        const failure = pendingFailure(progress);
        const failedLesson = visibleLessons.find(lesson => lesson.id === failure?.lessonId);
        const sameSelectionDraft = selectionMatchesDraft(selection,draft)
            && visibleLessons.some(lesson => lesson.id === draftLesson?.id);
        const current = sameSelectionDraft ? draftLesson
            : visibleLessons.find(lesson => state(lesson,progress) === 'next') || failedLesson
                || visibleLessons.find(lesson => state(lesson,progress) !== 'locked')
                || visibleLessons[0];
        const done = visibleLessons.filter(lesson => completed(lesson,progress)).length;
        const percent = visibleLessons.length ? Math.round(done / visibleLessons.length * 100) : 0;
        const selected = selectedUnit && unitsFor(course).find(item => item.id === selectedUnit
            || (item.number && String(item.number) === selectedUnit));
        const context = [...new Set([selected ? previewText(selected.title,selected.lessons,'Seçili ünite') : current ? preview(current).unitTitle : '',previewText(topic,visibleLessons),
            level || selected?.level || current?.level].filter(Boolean))];

        const hero = element('header','lp-hero');
        const title = element('h2');
        title.append(element('span','lp-course-title',course),document.createTextNode(' '),
            element('span','lp-journey-title','Yolculuğu'));
        hero.append(title,element('p','lp-description',visibleLessons.length ? context.join(' · ')
            : 'Bu seçime uygun kullanılabilir test bulunmuyor.'));
        hero.insertAdjacentHTML('beforeend',window.StudyUI?.art('learning-trail') || '');
        container.append(hero);
        const summary = element('section','lp-summary');
        const summaryCopy = element('div','lp-summary-copy');
        summaryCopy.append(element('strong','',done + ' / ' + visibleLessons.length),
            element('span','','ders tamamlandı'));
        const bar = element('div','lp-progressbar');
        bar.setAttribute('role','progressbar');
        bar.setAttribute('aria-label',[course,selected ? previewText(selected.title,selected.lessons,'Seçili ünite') : '',previewText(topic,visibleLessons),level].filter(Boolean).join(' · ') + ' ders ilerlemesi');
        bar.setAttribute('aria-valuemin','0');
        bar.setAttribute('aria-valuemax',String(visibleLessons.length));
        bar.setAttribute('aria-valuenow',String(done));
        const fill = element('span'); fill.style.width = percent + '%'; bar.append(fill);
        summary.append(summaryCopy,bar); hero.append(summary);

        function unitContext(lesson) {
            const units = unitsFor(lesson.course);
            const info = units.find(item => item.id === lesson.unitId);
            return 'Ünite ' + (info?.number || units.findIndex(item => item.id === lesson.unitId) + 1)
                + ' · ' + preview(lesson).unitTitle;
        }
        function requirement(lesson) {
            const trail = trailFor(lesson), previous = trail[trail.findIndex(item => item.id === lesson.id) - 1];
            return previous ? 'Ön koşul: ' + preview(previous).title + ' testini bitir; başarılı olma zorunluluğu yok.' : 'Önce önceki testi bitir.';
        }
        function lessonMeta(lesson) {
            return (lesson.assessmentKind === 'unit' ? 'Ünite testi · Bölüm ' + lesson.part + '/' + lesson.parts : 'Ders ' + lesson.index)
                + ' · 5 soru' + (lesson.level ? ' · ' + lesson.level : '');
        }
        function openAction(lesson,isDraft) {
            return () => {
                if (state(lesson,progress) === 'locked') return;
                if (isDraft) onResume(lesson.id,draft.clientId);
                else onOpen(lesson);
            };
        }
        function lessonCopy(lesson,isPrimary=false) {
            const copy = element('div','lp-test-copy');
            copy.append(element('p','lp-test-unit',unitContext(lesson)),
                element('p','lp-test-meta',lessonMeta(lesson)),
                element(isPrimary ? 'h3' : 'strong','lp-test-title',preview(lesson).title));
            // Only reviewed metadata; fact.topic can be the answer itself.
            const topics = element('p','lp-test-description',preview(lesson).summary);
            if (topics.textContent) copy.append(topics);
            return copy;
        }

        if (current) {
            const status = state(current,progress);
            const failure = pendingFailure(progress), failedCurrent = status==='retry';
            const failedDraft = failedCurrent && sameSelectionDraft && draft.clientId === failure?.clientId && draft.completionPending;
            const activeSection = element('section','lp-current-section');
            activeSection.setAttribute('aria-label',sameSelectionDraft ? 'Kaldığın yer' : 'Sıradaki test');
            const heading = element('div','lp-current-heading');
            heading.append(element('h3','lp-section-title',failedDraft || (failedCurrent && !sameSelectionDraft) ? 'İstersen yeniden çöz' : sameSelectionDraft ? 'Kaldığın yer'
                : status === 'completed' ? 'Bilgini tazele' : 'Sıradaki test'));
            const owl = element('img','lp-current-owl');
            owl.src = 'assets/ui-v89/learning-owl.svg'; owl.alt = ''; owl.width = 112; owl.height = 136;
            owl.setAttribute('aria-hidden','true');
            heading.insertAdjacentHTML('afterbegin','<span class="lp-current-marker" aria-hidden="true">'+(window.Ico?.html('target',26) || '')+'</span>');
            heading.append(owl);
            const card = element('article','lp-test-card lp-test-' + status
                + (sameSelectionDraft ? ' lp-test-draft' : ''));
            card.dataset.lessonId = current.id; card.dataset.course = current.course;
            card.dataset.unitId = current.unitId; card.setAttribute('aria-current','step');
            card.append(heading,lessonCopy(current,true));
            if (sameSelectionDraft) {
                const step = Math.max(1,Math.min(5,(Number(draft.done) || 0) + 1));
                card.append(element('p','lp-test-session',failedDraft ? 'Başarısız · ' + failure.correct + '/5 doğru · Sonuç kaydı bekliyor' : draft.completionPending
                    ? 'Test tamamlandı · Sonuç bekliyor · 5/5'
                    : (draft.paused ? 'Mürekkep bekleniyor · ' : 'Soru ') + step + '/5'));
            }
            if (status === 'locked') card.append(element('p','lp-test-requirement',requirement(current)));
            else {
                const actionText = failedDraft || (failedCurrent && !sameSelectionDraft) ? 'Tekrar Dene' : sameSelectionDraft ? 'Teste devam et'
                    : status === 'completed' ? 'Testi tekrar çöz' : 'Teste başla';
                const action = element('button','lp-test-action',actionText); action.type = 'button';
                action.dataset.lessonOpen = current.id;
                action.setAttribute('aria-label',actionText + ' · ' + preview(current).title);
                action.insertAdjacentHTML('beforeend',svg.chevron);
                action.addEventListener('click',openAction(current,sameSelectionDraft));
                card.append(action);
            }
            const rule = element('p','lp-test-rule','5 soruda en az 3 doğruyla geç');
            rule.insertAdjacentHTML('afterbegin', '<span aria-hidden="true">' + (window.Ico?.html('trophy',17) || svg.completed) + '</span>');
            card.append(rule);
            activeSection.append(card); container.append(activeSection);
        }

        const remaining = visibleLessons.filter(lesson => lesson.id !== current?.id);
        const lists = [
            {title:'Sıradaki testler',lessons:remaining.filter(lesson => !completed(lesson,progress))},
            {title:'Tamamlanan testler',lessons:remaining.filter(lesson => completed(lesson,progress))}
        ];
        lists.forEach(group => {
            if (!group.lessons.length) return;
            const listSection = element('section','lp-list-section');
            listSection.append(element('h3','lp-section-title',group.title));
            const list = element('ol','lp-test-list');
            let previousUnit = null;
            group.lessons.forEach(lesson => {
                if (lesson.unitId !== previousUnit) {
                    const unitHeading = element('li','lp-unit-heading');
                    unitHeading.append(element('h4','',unitContext(lesson))); list.append(unitHeading);
                    previousUnit = lesson.unitId;
                }
                const status = state(lesson,progress);
                const row = element('li','lp-test-row lp-test-' + status);
                row.dataset.lessonId = lesson.id; row.dataset.course = lesson.course;
                row.dataset.unitId = lesson.unitId;
                const icon = element('span','lp-test-icon'); icon.innerHTML = svg[status] || svg.next;
                icon.setAttribute('aria-hidden','true');
                const copy = lessonCopy(lesson);
                const stateLabel = status === 'completed' ? 'Tamamlandı' : status === 'retry' ? 'Başarısız · Tekrar çözebilirsin' : status === 'locked' ? 'Kilitli' : 'Sıradaki';
                copy.append(element('span','lp-test-status',stateLabel));
                if (status === 'locked') {
                    const access = element('details','lp-access-note');
                    access.append(element('summary','','Kilitli · Ön koşul'),element('p','lp-test-requirement',requirement(lesson)));
                    copy.append(access);
                }
                row.append(element('span','lp-test-order',String(lesson.index)),icon,copy);
                if (status !== 'locked') {
                    const actionText = status === 'completed' || status==='retry' ? 'Yeniden çöz' : 'Başla';
                    const action = element('button','lp-test-row-action',actionText);
                    action.type = 'button'; action.dataset.lessonOpen = lesson.id;
                    action.setAttribute('aria-label',actionText + ' · ' + preview(lesson).title);
                    action.insertAdjacentHTML('beforeend',svg.chevron);
                    action.addEventListener('click',openAction(lesson,false)); row.append(action);
                }
                list.append(row);
            });
            listSection.append(list); container.append(listSection);
        });
        if (!visibleLessons.length) container.append(element('p','lp-empty',
            'Bu seçime uygun test bulunamadı. Ders, ünite, konu veya düzey filtresini değiştirebilirsin.'));
        if (level && unitsFor(course).some(info => (!selectedUnit || selectedUnit === info.id
            || (info.number && selectedUnit === String(info.number)))
            && info.lessons.some(lesson => lesson.levels.length > 1 && lesson.levels.includes(level)))) {
            container.append(element('p','lp-next-hint','Birden fazla düzey içeren dersleri görmek için seviye filtresinde Tüm seviyeleri seç.'));
        }
        const tracks = new Set(visibleLessons.map(lesson => lesson.progressionTrack || ''));
        const available = all.find(lesson => tracks.has(lesson.progressionTrack || '') && state(lesson,progress) === 'next');
        if (available && !visibleLessons.some(lesson => lesson.id === available.id)) {
            container.append(element('p','lp-next-hint','Sıradaki ders: ' + preview(available).title
                + '. Bu ders seçili filtrelerin dışında; kilit açmak için önce onu tamamla. Filtreleri değiştirerek görebilirsin.'));
        }
    }
    window.StudyLessons = {courses,unitsFor,getLesson,state,nextLesson,complete,passes,pendingFailure,attempted,recordAttempt,withAttemptHistory,needsAccessUpdate,preview,previewText,render,selectionMatchesDraft};
})();
