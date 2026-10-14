/* Zero-asset: her içerik için konu sorgusu; yerel görsel dosyası yoktur.
   bg doluysa o dosya kullanılır. Boşsa konuya ait Wikipedia/Commons kaydı çözülür. */
(() => {
  const examples=window.LessogroMediaExamples || {};
  const aliases={
    'Kaime':'Kaime','Mariana':'Mariana Trench','Astronomik birim':'Astronomical unit','Işık yılı':'Light-year',
    'Yıldız paralaksı':'Stellar parallax',"Ay'ın evreleri":'Lunar phase','Güneş tutulması':'Solar eclipse','Ay tutulması':'Lunar eclipse',
    'Kütleçekim kilidi':'Tidal locking','Gelgitin kaynağı':'Tide','Kuyruklu yıldız kuyruğu':'Comet tail',
    'Ana asteroit kuşağı':'Asteroid belt','Kuiper Kuşağı':'Kuiper belt','Oort Bulutu':'Oort cloud','Ceres':'Ceres (dwarf planet)',
    'Ganymede':'Ganymede (moon)',"Titan'ın atmosferi":'Atmosphere of Titan',"Europa'nın buz örtüsü":'Europa (moon)',
    'Ötegezegen geçişi':'Transit method','Kırmızıya kayma':'Redshift','Beyaz cüce':'White dwarf','Nötron yıldızı':'Neutron star',
    'Süpernova':'Supernova','Pulsar':'Pulsar','Kozmik mikrodalga arka plan':'Cosmic microwave background',
    'Yörüngede serbest düşüş':'International Space Station','Ribozomun görevi':'Ribosome','Lizozom':'Lysosome','Golgi aygıtı':'Golgi apparatus',
    'Granüllü endoplazmik retikulum':'Endoplasmic reticulum','Bitki hücre duvarı':'Plant cell','Fosfolipit zar':'Lipid bilayer',
    'Mitokondri':'Mitochondrion','Kloroplast':'Chloroplast','Mitoz':'Mitosis','Mayoz':'Meiosis','DNA':'DNA','RNA':'RNA',
    'Fotosentez':'Photosynthesis','Hücresel solunum':'Cellular respiration','Osmoz':'Osmosis','Difüzyon':'Diffusion',
    'Doğal seçilim':'Natural selection','Ekosistem':'Ecosystem','Besin zinciri':'Food chain','Azot döngüsü':'Nitrogen cycle',
    'Su döngüsü':'Water cycle','Karbon döngüsü':'Carbon cycle','Levha tektoniği':'Plate tectonics','Erozyon':'Erosion',
    'Deprem':'Earthquake','Volkan':'Volcano','Muson':'Monsoon','Coriolis etkisi':'Coriolis force','Okyanus akıntıları':'Ocean current',
    'Kütle ve ağırlık':'Mass versus weight','Newton hareket yasaları':"Newton's laws of motion",'Eylemsizlik':'Inertia',
    'Kaldırma kuvveti':"Archimedes' principle",'Doppler etkisi':'Doppler effect','Ohm yasası':"Ohm's law",'Manyetik alan':'Magnetic field',
    'Elektromanyetik indüksiyon':'Electromagnetic induction','Kırılma':'Refraction','Kırınım':'Diffraction',
    'Fotoelektrik olay':'Photoelectric effect','Atom':'Atom','İzotop':'Isotope','İyonik bağ':'Ionic bonding','Kovalent bağ':'Covalent bond',
    'Metalik bağ':'Metallic bonding','Periyodik tablo':'Periodic table','Katalizör':'Catalysis','Kromatografi':'Chromatography',
    'Damıtma':'Distillation','Polimer':'Polymer','Mol':'Mole (unit)','pH':'PH','Pisagor':'Pythagorean theorem',
    'Pi sayısı':'Pi','Fibonacci':'Fibonacci sequence','Olasılık':'Probability','Türev':'Derivative','İntegral':'Integral',
    'Femur':'Femur','Kalp':'Heart','İnsülin':'Insulin','Trombosit':'Platelet','Aşılama':'Vaccination',
    'Göbeklitepe':'Göbekli Tepe','Çatalhöyük':'Çatalhöyük','Kadeş':'Egyptian–Hittite peace treaty',
    'Selimiye':'Selimiye Mosque, Edirne','Ayasofya':'Hagia Sophia','Mona Lisa':'Mona Lisa',
    'Lovelace':'Ada Lovelace','İşlemci':'Central processing unit','HTTPS':'HTTPS','Makine öğrenmesi':'Machine learning'
  };
  const hues={Tarih:30,'Coğrafya':165,'Vatandaşlık':43,'Müzecilik':36,Edebiyat:335,Psikoloji:260,
    Astronomi:226,Biyoloji:142,Sanat:315,Felsefe:275,Fizik:193,Kimya:171,Matematik:214,'Tıp':351,'Müzik':287,Mimari:39,Teknoloji:200,'İngilizce':152};
  // Eski kartlarda topic bazen yalnız "2", "1924", "çapına" gibi cevap sözcüğüydü.
  // Metindeki açık kavramdan konu üret; sayısal cevabı görsel araması olarak kullanma.
  const legacyHints=[
    [/Doğu Anadolu/i,'Doğu Anadolu Bölgesi','Eastern Anatolia Region'],
    [/TBMM seçim/i,'Türkiye genel seçimleri','Elections in Turkey'],
    [/Topkapı Sarayı/i,'Topkapı Sarayı','Topkapı Palace'],
    [/milletvekili sayısı/i,'Türkiye Büyük Millet Meclisi','Grand National Assembly of Turkey'],
    [/milletvekili seçil/i,'Türkiye milletvekili seçimleri','Elections in Turkey'],
    [/pi sayısı/i,'Pi sayısı','Pi'],[/En küçük asal/i,'Asal sayı','Prime number'],
    [/üçgenin iç açı/i,'Üçgenin iç açıları','Triangle'],[/sıfırıncı kuvvet/i,'Üslü sayılar','Exponentiation'],
    [/en uzun kemik/i,'Uyluk kemiği','Femur'],[/trombosit/i,'Trombosit','Platelet'],
    [/İnsülin hormonu/i,'İnsülin','Insulin'],[/telli çalgı|yaylı çalgı/i,'Yaylı ve telli çalgılar','String instrument'],
    [/forte.*piano/i,'Müzikte gürlük','Dynamics (music)'],[/8 bit/i,'Bayt','Byte'],
    [/paketler halinde/i,'Ağ paketleri','Network packet'],[/şifrelenerek|HTTPS/i,'HTTPS','HTTPS'],
    [/bilgisayarın beyni/i,'İşlemci','Central processing unit'],[/makine öğrenmesi/i,'Makine öğrenmesi','Machine learning'],
    [/Altının simgesi/i,'Altın','Gold'],[/sodyum klorür/i,'Sodyum klorür','Sodium chloride'],
    [/paslanması/i,'Paslanma','Rust'],[/Süblimleşme|süblimleşme/i,'Süblimleşme','Sublimation (phase transition)'],
    [/güneş.*en sıcak gezegen/i,'Venüs','Venus'],[/ışık.*300.000/i,'Işık hızı','Speed of light'],
    [/ışık.*8 dakika/i,'Güneş ışığı','Sunlight'],[/beynin enerji/i,'İnsan beyni','Human brain'],
    [/gazeldir/i,'Gazel','Ghazal'],[/ilahilerle/i,'Yunus Emre','Yunus Emre'],
    [/Feride.*|Çalıkuşu/i,'Çalıkuşu','Çalıkuşu'],[/Danıştay/i,'Danıştay','Council of State (Turkey)']
  ];
  function fileName(url) {
    try {
      const u=new URL(url),p=u.pathname.split('/').filter(Boolean);
      if(!/(^|\.)(wikimedia|wikipedia)\.org$/.test(u.hostname))return '';
      const special=p.findIndex(x=>/^Special:(FilePath|Redirect)$/i.test(x));
      if(special>=0)return decodeURIComponent(p.slice(special+1).filter(x=>x!=='file').join('/'));
      const i=p.indexOf('commons');if(i>=0)return decodeURIComponent(p[i+(p[i+1]==='thumb'?4:3)] || '');
    } catch {}return '';
  }
  const catalog={},files=new Set();
  for(const f of StudyBank.facts) {
    const override=examples[f.key] || {};
    const hint=f.key.startsWith('legacy-')?legacyHints.find(([pattern])=>pattern.test(f.text)):null;
    const topic=override.topic || f.mediaTopic || hint?.[1] || f.topic;
    const seed=StudyBank.hash(f.key),hue=hues[f.course] || 210;
    // İngilizce kurallarının anlamı örnek cümle ve kalıptadır; rastgele makale fotoğrafı arama.
    const authoredSchematic=f.feedGroupKey?.startsWith('v53-') && f.mediaMode==='schematic';
    if(authoredSchematic || f.language==='en' || f.course==='İngilizce') {
      const gradient=`radial-gradient(ellipse at ${25+seed%51}% 25%,hsla(${hue},55%,42%,.34),transparent 70%),linear-gradient(145deg,#193c39,#102226)`;
      catalog[f.key]={id:f.id,topic,bg:'',originalUrl:'',file:'',sourceWiki:null,wikiTitles:[],englishTitle:null,
        gradient,fit:'contain',videoUrl:null,localOnly:true,
        attribution:{provider:'Lessogro',license:authoredSchematic?'Özgün konu şeması':'Özgün İngilizce ders şeması'},context:(f.unitTitle || f.expansionUnit?.title || '')+' · '+f.level};
      Object.assign(f,{bg:'',originalUrl:'',videoUrl:null,mediaTopic:topic,gradient});
      continue;
    }
    let bg=override.bg || (override.reset?'':f.bg || f.img || ''),file=fileName(bg);
    // Aynı Wikimedia dosyasının farklı boyutlarını farklı arka plan sayma.
    if(file && files.has(file.toLowerCase())){bg='';file='';}else if(file)files.add(file.toLowerCase());
    if(bg && !/^https:\/\//.test(bg))bg='';
    const simplified=String(topic || '').replace(/\s+(görevi|kaynağı|yapısı|özellikleri|kavramı)$/i,'');
    const candidates=[topic,simplified];
    if(f.visual?.focus && String(topic).toLocaleLowerCase('tr').includes(String(f.visual.focus).toLocaleLowerCase('tr')))
      candidates.push(f.visual.focus);
    const wikiTitles=[...new Set(candidates.filter(t=>/[\p{L}]{3}/u.test(t || '') && String(t).length<90))];
    let sourceWiki=null;
    try {const u=new URL(f.source);if(!override.reset && /^[a-z-]+\.wikipedia\.org$/.test(u.hostname) && u.pathname.startsWith('/wiki/'))
      sourceWiki={language:u.hostname.split('.')[0],title:decodeURIComponent(u.pathname.slice(6)).replace(/_/g,' ')};}catch{}
    const originalUrl=override.originalUrl || (!override.reset?f.originalUrl:'') || '';
    const entry={id:f.id,topic,bg,originalUrl,file,sourceWiki,wikiTitles,englishTitle:override.englishTitle || hint?.[2] || aliases[topic] || null,
      gradient:`radial-gradient(ellipse at ${25+seed%51}% ${15+(seed>>>8)%46}%,hsla(${hue},65%,50%,.48),transparent 70%),linear-gradient(${125+seed%61}deg,hsl(${hue},42%,24%),hsl(${hue+22},38%,14%))`,
      fit:override.fit || (/\.svg(?:\?|$)/i.test(bg)?'contain':'cover'),videoUrl:override.videoUrl || f.videoUrl || null,
      attribution:override.attribution || null};
    catalog[f.key]=entry;Object.assign(f,{bg,originalUrl,videoUrl:entry.videoUrl,mediaTopic:topic});
  }
  window.StudyMediaCatalog=catalog;
})();
