/* Keşfet için yeni, kodla çizilmiş konu şemaları. Eski soru/metin/medya
 * dosyaları değişmez. Çeldiriciler çizim girdisi olarak ASLA kullanılmaz. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),date='2026-10-17';
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const files=['facts.js','extra-facts-science.js','extra-facts-social.js','extra-facts-humanities.js','extra-facts-english.js','extra-facts-v45.js','extra-facts-v53.js','extra-facts-v56.js','extra-facts-v57.js'];
const ctx=vm.createContext({window:{},StudyStorage:{getItem:()=>null,setItem:()=>{}},document:{baseURI:'https://lessogro.vercel.app/'},URL});
for(const name of [...files,'content-engine.js','licensed-media-v56.js','visual-scenes.js'])vm.runInContext(read(name),ctx,{filename:name});
const all=ctx.window.StudyBank.facts,visible=all.filter(f=>f.feedHidden!==true),approved=ctx.window.LessogroLicensedMedia;
const overrides=JSON.parse(read('diagram-overrides-v57.json'));
const sourceFiles=new Map();
for(const name of files){const text=read(name);for(const f of all)if(!sourceFiles.has(f.key) && text.includes(JSON.stringify(f.key)))sourceFiles.set(f.key,name);}
const xml=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const compact=v=>String(v??'').replace(/\s+/g,' ').trim();
function wrap(value,max=31){
 const result=[];let line='';for(const word of compact(value).split(' ')){if(line && [...line+' '+word].length>max){result.push(line);line=word;}else line+=(line?' ':'')+word;}if(line)result.push(line);return result;
}
function text(value,x,y,{size=25,max=31,color='#f0f1ec',weight=600,anchor='middle',lineHeight=1.25}={}){
 const lines=wrap(value,max);return `<text x="${x}" y="${y}" fill="${color}" font-family="system-ui,Segoe UI,Arial,sans-serif" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${lines.map((line,i)=>`<tspan x="${x}" dy="${i?size*lineHeight:0}">${xml(line)}</tspan>`).join('')}</text>`;
}
function symbol(kind){
 const base='fill="none" stroke="#d5b765" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
 const shapes={
  timeline:'<path d="M70 140h260"/><circle cx="110" cy="140" r="12"/><circle cx="200" cy="140" r="12"/><circle cx="290" cy="140" r="12"/><path d="M110 120V85m90 80v35m90-80V85"/>',
  map:'<path d="m80 70 80-25 80 25 80-25v180l-80 25-80-25-80 25zM160 45v180M240 70v180"/><circle cx="213" cy="122" r="17"/><path d="m201 139 12 24 12-24"/>',
  document:'<path d="M110 45h125l55 55v150H110zM235 45v55h55M145 135h110M145 170h110M145 205h70"/>',
  museum:'<path d="m70 95 130-60 130 60zM85 250h230M105 115v110m60-110v110m70-110v110m60-110v110"/>',
  book:'<path d="M200 75c-40-30-90-35-135-20v180c45-15 95-10 135 20 40-30 90-35 135-20V55c-45-15-95-10-135 20v180M95 95l65 15m-65 30 65 15m75-45 65-15m-65 60 65-15"/>',
  mind:'<circle cx="200" cy="145" r="68"/><circle cx="166" cy="125" r="9"/><circle cx="227" cy="114" r="9"/><circle cx="214" cy="177" r="9"/><path d="m174 122 44-6m7 7-9 45m-42-37 32 39M140 230h120"/>',
  orbit:'<circle cx="200" cy="145" r="29"/><ellipse cx="200" cy="145" rx="140" ry="68" transform="rotate(-20 200 145)"/><circle cx="319" cy="76" r="13"/>',
  dna:'<path d="M145 45c150 60-40 140 110 200M255 45c-150 60 40 140-110 200M154 55h92M175 95h50M175 140h50M174 185h52M152 235h96"/>',
  art:'<path d="M200 45c-90 0-145 60-125 135 10 40 50 65 88 55 28-8 8-40 32-48 28-10 45 25 77 7 75-40 35-149-72-149z"/><circle cx="128" cy="118" r="10"/><circle cx="167" cy="83" r="10"/><circle cx="220" cy="83" r="10"/><path d="m250 139 65 95"/>',
  portrait:'<path d="M120 230h160M145 210v-28c-40-18-36-75-8-100 36-35 103-15 110 27l25 35h-28v31h-38v35"/><circle cx="215" cy="115" r="5"/>',
  wave:'<path d="M55 145c35-100 70-100 105 0s70 100 105 0 70-100 90 0M55 215h300"/>',
  molecule:'<path d="m145 85 110 60-110 60M255 145h70"/><circle cx="125" cy="75" r="25"/><circle cx="125" cy="215" r="25"/><circle cx="255" cy="145" r="32"/><circle cx="340" cy="145" r="18"/>',
  cell:'<ellipse cx="200" cy="145" rx="130" ry="92"/><ellipse cx="210" cy="145" rx="38" ry="30"/><path d="M115 125c10-25 45-25 50 0s-30 30-45 10M250 190c10-20 40-15 45 0M135 190h35"/>',
  geometry:'<path d="m85 235 105-170 135 170zM190 65v170M190 213h22v22"/><circle cx="190" cy="65" r="7"/>',
  body:'<path d="M200 225c-130-70-130-125-80-145 35-12 65 5 80 30 15-25 45-42 80-30 50 20 50 75-80 145zM115 150h45l22-35 30 65 18-30h55"/>',
  music:'<path d="M150 200V70l135-25v130M150 110l135-25"/><ellipse cx="125" cy="210" rx="26" ry="18"/><ellipse cx="260" cy="185" rx="26" ry="18"/>',
  architecture:'<path d="M75 245h250M105 245V75h190v170M155 245v-75a45 45 0 0 1 90 0v75M130 105h140"/>',
  atom:'<circle cx="200" cy="145" r="12"/><ellipse cx="200" cy="145" rx="130" ry="45"/><ellipse cx="200" cy="145" rx="130" ry="45" transform="rotate(60 200 145)"/><ellipse cx="200" cy="145" rx="130" ry="45" transform="rotate(120 200 145)"/>',
  network:'<path d="m200 145-105-65m105 65 105-65m-105 65-105 65m105-65 105 65"/><circle cx="200" cy="145" r="30"/><circle cx="85" cy="75" r="21"/><circle cx="315" cy="75" r="21"/><circle cx="85" cy="215" r="21"/><circle cx="315" cy="215" r="21"/>',
  chart:'<circle cx="165" cy="145" r="75"/><circle cx="235" cy="145" r="75"/><path d="M90 240h220"/>',
  english:'<path d="M75 65h250v145H205l-60 45v-45H75zM115 110h170M115 150h125"/>'
 };
 // Bu temsili simgeler ölçüm, gerçek veri, portre veya arkeolojik eser değildir.
 return `<g ${base}>${shapes[kind]||shapes.document}</g>`;
}
function specFor(f){
 if(f.feedCard?.diagram)return {...f.feedCard.diagram,origin:'authored-v57',source:f.feedCard.source||f.source||null};
 if(overrides[f.key])return {...overrides[f.key],origin:'authored-v56-override'};
 const labels=(f.visual?.labels||[]).filter(v=>typeof v==='string' && compact(v)).slice(0,3);
 const legacyTitle=/kara\s+delik/i.test(f.text)?'Kara delik':/^\d+$/.test(f.topic) && f.text.length<90?f.text:f.visual?.title||f.topic||f.course;
 return {kind:'concepts',title:legacyTitle,nodes:labels,
  focus:f.visual?.focus||f.blank||f.topic,origin:labels.length?'existing-positive-visual-labels':'existing-lesson-text',
  note:labels.length?(f.visual?.detail||''):'',source:f.feedCard?.source||f.source||null};
}
function contextualArt(f){
 // Yalnız mevcut kod içindeki temsili, fotoğraf olmayan konu çizimlerini
 // yeniden çizer. Nicel grafik/ölçek veya kişi portresi üreten yollar yoktur.
 if(!['Astronomi','Biyoloji','Tıp','Fizik','Coğrafya','Mimari','Tarih','Müzecilik','Sanat','Vatandaşlık'].includes(f.course))return '';
 return ctx.window.StudyScenes.draw(f.visual?.kind,f.course,[f.topic,f.text,f.visual?.title].join(' '),'#d5b765',f.id);
}
function svgFor(f,spec){
 const title=compact(spec.title),nodes=spec.nodes||[],authored=spec.origin.startsWith('authored-');
 const top=text(f.course.toLocaleUpperCase('tr'),48,45,{size:19,max:70,color:'#d5b765',anchor:'start',weight:700});
 const heading=text(title,450,92,{size:30,max:47});
 let body='',art=contextualArt(f);
 if(authored){
  if(nodes.length!==3)throw Error('Üç düğüm gerekli: '+f.key);
  const ys=[179,291,403];
  body=nodes.map((value,i)=>{
   const w=wrap(value,43);if(w.length>2)throw Error('Şema düğümü çok uzun: '+f.key+' '+value);
   const connector=i<2?`<path d="M450 ${ys[i]+40}v30" stroke="#677b71" stroke-width="3" ${spec.kind==='compare'?'stroke-dasharray="5 6"':''}/>`:'';
   return `<rect x="105" y="${ys[i]-35}" width="690" height="79" rx="18" fill="${i===1?'#20392e':'#172623'}" stroke="${i===1?'#a6c196':'#40504a'}"/><circle cx="145" cy="${ys[i]+4}" r="15" fill="#d5b765"/>${text(String(i+1),145,ys[i]+11,{size:19,color:'#101614'})}${text(value,466,ys[i]+(w.length>1?-3:11),{size:26,max:43})}${connector}`;
  }).join('');
  if(spec.note)body+=text(spec.note,450,498,{size:21,max:71,color:'#b7c3ba',weight:400});
 }else if(nodes.length){
  body=art?`<g transform="translate(-20 145) scale(.43) translate(0 -235)">${art}</g>`:`<g transform="translate(0 140) scale(.9)">${symbol(f.visual?.kind)}</g>`;
  body+=text(compact(spec.focus),590,205,{size:26,max:27,color:'#d5b765'});
  nodes.forEach((node,i)=>{
   const lines=wrap(node,28),y=259+i*72;
   if(lines.length>2)throw Error('Mevcut kavram etiketi çok uzun: '+f.key);
   body+=`<path d="M360 ${y+11}h38" stroke="#536c60" stroke-width="2"/><circle cx="360" cy="${y+11}" r="4" fill="#d5b765"/><rect x="398" y="${y-17}" width="440" height="62" rx="13" fill="#192c26" stroke="#3a5147"/>${text(node,618,y+(lines.length>1?0:19),{size:24,max:28})}`;
  });
 }else{
  // Eski kayıtta destekleyen kavram listesi yok: yeni olgu veya çeldirici
  // icat etmek yerine yalnız mevcut doğru konu adını temsili simgeye bağla.
  body=art?`<g transform="translate(135 143) scale(.7) translate(0 -235)">${art}</g>`:`<g transform="translate(250 160)">${symbol(f.visual?.kind)}</g>`;
  body+=text(compact(spec.focus),450,470,{size:33,max:42,color:'#d5b765'});
 }
 return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 570" role="img" aria-labelledby="title desc"><title id="title">${xml(title)} — özgün konu şeması</title><desc id="desc">${xml(f.course+'. '+title+'. '+nodes.join('; ')+'. Yapay zekâ destekli kodla çizilmiş kavram şeması; fotoğraf, ölçüm grafiği veya tarihî belge değildir.')}</desc><rect width="900" height="570" rx="28" fill="#101b19"/><path d="M0 125h900" stroke="#30443b"/>${top}${heading}${body}<path d="M38 530h824" stroke="#30443b"/>${text('ÖZGÜN ŞEMA · FOTOĞRAF DEĞİLDİR',450,553,{size:16,max:80,color:'#8eaa9b',weight:500})}</svg>\n`;
}
const dir=path.join(root,'assets/diagrams-v57');fs.mkdirSync(dir,{recursive:true});
const records=[],registry=[];let retained=0;
for(const f of visible){
 const note={contentKey:f.key,id:f.id,course:f.course,text:f.feedCard?.text||f.text};
 if(approved.get(note)){retained++;continue;}
 const spec=specFor(f),file=`assets/diagrams-v57/card-${f.id}.svg`,svg=svgFor(f,spec);
 if(/<(?:image|script|foreignObject)\b|\bon\w+\s*=|\b(?:href|src)\s*=|url\(/i.test(svg))throw Error('Harici/etkin SVG içeriği: '+f.key);
 fs.writeFileSync(path.join(root,file),svg);
 const title=compact(spec.title),infoSource=spec.source||null;
 records.push({id:'diagram-'+f.id,contentKey:f.key,course:f.course,title,file,fileUrl:'https://lessogro.vercel.app/'+file,
  sha256:crypto.createHash('sha256').update(svg).digest('hex'),mediaType:'original-vector-concept-diagram',
  author:'Lessogro için bu görev kapsamında, yapay zekâ desteğiyle kodlanmış özgün SVG',
  license:'LicenseRef-Lessogro-Original',licenseUrl:'https://lessogro.vercel.app/ORIGINAL-DIAGRAMS-V57.html',
  sourceUrl:'https://lessogro.vercel.app/'+file,sourceCode:'tools/build-discover-media-v57.cjs',reusedProjectPrimitives:contextualArt(f)?'visual-scenes.js: özgün proje SVG geometrisi, yeni dosyaya yeniden çizildi':null,
  informationSourceUrl:infoSource,informationSourceRecord:(sourceFiles.get(f.key)||'facts.js')+'#'+f.key,
  informationBasis:spec.origin,sourceAccessDate:infoSource && spec.origin.startsWith('authored-')?date:null,addedToApp:date,
  changes:'Bu görevde kodla çizildi; dış fotoğraf, font, logo veya görsel parçası içermez. Arayüzde oranı korunarak ölçeklenir.',
  attribution:title+' — Lessogro · yapay zekâ destekli özgün konu şeması; fotoğraf değildir.',
  usageConditions:'Lessogro projesi için oluşturulan özgün çalışma. Haricî lisanslı medya türevi değildir; bu envanter kamuya CC0/CC BY lisansı verme veya telif tescili iddiası oluşturmaz.',
  thirdPartyRights:'Tanınabilir kişi, kurum logosu, özel mülk fotoğrafı veya üçüncü taraf sanat eseri kullanılmadı.',
  factualVerification:spec.origin.startsWith('authored-')?'Yeni editoryal şema kaynaklı ders açıklamasıyla eşleştirildi; bağlantı medyanın lisansı olarak kullanılmadı.':'Yalnız mevcut olumlu konu/visual alanları kullanıldı; eski dersin bilimsel doğruluğuna yeni bağımsız doğrulama iddiası değildir.'});
 registry.push([f.key,f.id,f.course,file,title,infoSource,spec.origin]);
}
const payload=JSON.stringify(registry);
const runtime=`/* tools/build-discover-media-v57.cjs çıktısı. Onaylı v56 varlıkları önceliklidir.\n * Sadece tam editoryal kayıt eşleşir; kullanıcı yüklemesi/test görseli etkilenmez. */\n(() => {\n 'use strict';\n const previous=window.LessogroLicensedMedia;\n if(!previous || !window.StudyBank)return;\n const rows=${payload};\n const facts=new Map(window.StudyBank.facts.map(f=>[f.key,f])),byKey=new Map(),entries=[];\n for(const [key,id,course,url,topic,informationSource,origin] of rows){\n  const attribution=Object.freeze({provider:'Lessogro',title:topic,author:'Yapay zekâ destekli özgün SVG',source:new URL(url,document.baseURI).href,license:'Özgün proje şeması',licenseUrl:new URL('ORIGINAL-DIAGRAMS-V57.html',document.baseURI).href,credit:topic+' — Lessogro · özgün şema; fotoğraf değildir.',usageTerms:'Lessogro için kodla çizildi; dış görsel, logo veya font içermez. CC0/CC BY lisansı iddia edilmez.',changes:'Kodla oluşturulan yeni SVG; orantılı ölçekleme.',inventoryUrl:new URL('gorsel-lisanslari.html#original-diagrams',document.baseURI).href});\n  const entry=Object.freeze({id:'diagram-'+id,url,fit:'contain',topic,context:'Yapay zekâ destekli özgün kavram şeması; gerçek fotoğraf, ölçüm grafiği veya tarihî belge değildir.',contentKeys:Object.freeze([key]),attribution,informationSource,origin});\n  byKey.set(key,entry);entries.push(entry);\n }\n function get(note){\n  const known=previous.get(note);if(known)return known;\n  const key=String(note?.contentKey||note?.key||''),fact=facts.get(key);\n  if(!fact || fact.feedHidden===true || note?.course!==fact.course || Number(note?.id)!==Number(fact.id) || note?.text!==(fact.feedCard?.text||fact.text))return null;\n  return byKey.get(key)||null;\n }\n function photo(note){const entry=get(note);return entry?{url:new URL(entry.url,document.baseURI).href,originalUrl:new URL(entry.url,document.baseURI).href,meta:entry.attribution,fit:entry.fit}:null;}\n window.LessogroLicensedMedia=Object.freeze({get,photo,entries:Object.freeze([...previous.entries,...entries]),inventoryUrl:'/gorsel-lisanslari.html'});\n})();\n`;
fs.writeFileSync(path.join(root,'licensed-media-v57.js'),runtime.replace("'gorsel-lisanslari.html#original-diagrams',document.baseURI", "'gorsel-lisanslari.html#diagram-'+id,document.baseURI"));
const inventory={schemaVersion:1,auditDate:date,scope:'Yalnız mevcut editoryal Keşfet kartları; kullanıcı yüklemeleri, sorular ve diğer ekranlar değiştirilmez.',
 method:'12 önceki dosya bazında lisansı doğrulanmış varlık öncelikli. Geri kalan editoryal kartlar için dış varlık kullanmadan yeni SVG kavram şemaları üretildi. V57 ve V56 için konuya özel editoryal düğümler; eski kartlarda mevcut olumlu visual alanları. Çeldiriciler kullanılmadı.',
 limitations:['Bu görevde her eski kart için internette tek tek kapsamlı fotoğraf araması tamamlanmış değildir; özgün şema çözümü gerçek fotoğraf bulunduğu iddiası oluşturmaz.','Eski kaynak URL’si bulunmayan derslerde informationSourceUrl null bırakıldı; URL veya erişim tarihi uydurulmadı.','Eski ders metinlerinin tüm olguları bu medya üretimi sırasında yeniden doğrulanmadı; yalnız mevcut kavram etiketleri görselleştirildi.','570 eski doğrulanmamış medya referansı v56 engelinden geçirilmez; yeni özgün dosyalar bunların hukuken güvenli olduğu iddiası değildir.','Yapay zekâ destekli özgün SVG üretimi telif tescili, platform kabulü veya hukuki risksizlik garantisi değildir.'],
 counts:{visibleEditorialCards:visible.length,retainedVerifiedAssets:retained,newOriginalDiagrams:records.length,authoredV57:records.filter(r=>r.informationBasis==='authored-v57').length,authoredV56:records.filter(r=>r.informationBasis==='authored-v56-override').length,existingConceptLabels:records.filter(r=>r.informationBasis==='existing-positive-visual-labels').length,existingTopicOnly:records.filter(r=>r.informationBasis==='existing-lesson-text').length,informationSourceMissing:records.filter(r=>!r.informationSourceUrl).length},files:records};
fs.writeFileSync(path.join(root,'media-license-inventory-v57.json'),JSON.stringify(inventory,null,2)+'\n');
const courses=[...new Set(records.map(r=>r.course))];
const indexHtml=`<!-- v57-original-diagrams:start --><section id="original-diagrams" style="border-top:1px solid #353a3e;padding-block:1rem"><h2>Özgün konu şemaları</h2><p>17 Ekim 2026 tarihinde ${records.length} editoryal ders kartı için yeni SVG konu şeması oluşturuldu. Bunlar yapay zekâ desteğiyle kodlanmış özgün kavram çizimleridir; gerçek fotoğraf, tarihî belge veya ölçüm grafiği değildir. Dış görsel, logo ve font kullanılmadı. Önceden dosya bazında doğrulanmış 12 medya varlığı öncelikli kalır.</p><p>Bu görevde bütün eski kartlar için tek tek kapsamlı fotoğraf araştırması tamamlandığı iddia edilmez. Eski dersin bilimsel doğruluğu veya kaynağı bu çizimle yeniden doğrulanmış sayılmaz. Kaynak URL'si bulunmayan ${inventory.counts.informationSourceMissing} eski kayıt için bağlantı uydurulmadı. Eski doğrulanmamış görseller bu şemalar sayesinde güvenli ilan edilmedi; Keşfet'te engelli kalırlar.</p><p><a href="media-license-inventory-v57.json">Dosya bazında üretim ve bilgi kaynağı envanteri (JSON)</a> · <a href="ORIGINAL-DIAGRAMS-V57.html">Özgün çalışma ve kullanım kaydı</a></p><p>Üretici: Lessogro için bu görev kapsamında yapay zekâ destekli SVG kodu. Kayıt: LicenseRef-Lessogro-Original; dış Creative Commons lisansı iddia edilmez. Değişiklik: yeni kod çizimi ve arayüzde orantılı ölçekleme. Bilgi kaynağı, görseli kopyalama izni değildir.</p>${courses.map(course=>`<details style="border-top:1px solid #353a3e;padding-block:.75rem"><summary>${xml(course)} · ${records.filter(r=>r.course===course).length} şema</summary><ul style="padding-left:1.5rem;overflow-wrap:anywhere">${records.filter(r=>r.course===course).map(r=>`<li id="${r.id}" style="margin-block:1rem"><a href="${r.file}">${xml(r.title)}</a> — özgün şema · ${xml(r.contentKey)}${r.informationSourceUrl?`<br><a href="${xml(r.informationSourceUrl)}" rel="noopener noreferrer">Dersin bilgi kaynağı</a>`:'<br>Eski kayıtta doğrulanabilir bilgi kaynağı URL’si yok.'}</li>`).join('')}</ul></details>`).join('')}</section><!-- v57-original-diagrams:end -->`;
let licenseHtml=read('gorsel-lisanslari.html').replace(/<!-- v57-original-diagrams:start -->[\s\S]*?<!-- v57-original-diagrams:end -->/,'');
licenseHtml=licenseHtml.replace('<section id="blue-marble"',indexHtml+'<section id="blue-marble"');
licenseHtml=licenseHtml.replace("Denetim: 16 Ekim 2026. Keşfet'te yalnız bu envanterdeki konuya özel izinli görseller kullanılır.","Denetim: 17 Ekim 2026. Keşfet'te aşağıdaki dosya bazında doğrulanmış dış kaynak varlıkları ile ayrıca kaydedilen özgün konu şemaları kullanılır.");
if(fs.existsSync(path.join(root,'assets/video-v57/inventory.json'))){
 const videos=JSON.parse(read('assets/video-v57/inventory.json')).media;
 const videoHtml=`<!-- v57-videos:start --><section id="videolar-v57" style="border-top:1px solid #353a3e;padding-block:1rem"><h2>Türkçe sesli ders videoları</h2><p>17 Ekim 2026 · ${videos.length} kısa ders. Türkçe ses yapay zekâ ile üretilmiştir; gerçek bir kişinin sesi taklit edilmez. Görüntüler bu proje için temel geometrilerden kodlanmış özgün hareketli şemalardır; dış fotoğraf, stok video, AI gerçekçi görüntü veya müzik kullanılmadı.</p><p>Ses modelleri: Coqui GlowTTS / HiFiGAN (Fatih Akademi), MIT. Eğitim ses veri kümesi: Mozilla Common Voice, CC0. Model lisansları metin ve özgün şema için haricî lisans iddiası oluşturmaz.</p><p><a href="assets/video-v57/inventory.json">Dosya bazında video envanteri</a> · <a href="assets/video-v57/PROVENANCE.md">Üretim ve lisans kanıtları</a> · <a href="assets/video-v57/model-license-evidence.json">Model lisans kayıtları</a></p><ul>${videos.map(v=>`<li style="margin-block:1rem"><strong>${xml(v.title)}</strong> · ${Math.round(v.duration)} saniye<br><a href="${v.src}">Video</a> · <a href="${v.captions}">Türkçe altyazı</a> · <a href="${v.transcript}">Metin dökümü</a> · <a href="${xml(v.factsSource)}" rel="noopener noreferrer">Dersin bilgi kaynağı</a><br>${xml(v.attribution)}</li>`).join('')}</ul></section><!-- v57-videos:end -->`;
 licenseHtml=licenseHtml.replace(/<!-- v57-videos:start -->[\s\S]*?<!-- v57-videos:end -->/,'').replace('<section id="blue-marble"',videoHtml+'<section id="blue-marble"');
}
fs.writeFileSync(path.join(root,'gorsel-lisanslari.html'),licenseHtml);
fs.writeFileSync(path.join(root,'ORIGINAL-DIAGRAMS-V57.html'),`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Özgün Şema Kaydı | Lessogro</title><link rel="stylesheet" href="okuma/okuma.css"></head><body><main style="max-width:48rem;margin:auto;padding:2rem 1.25rem;font-family:system-ui;line-height:1.7"><a href="gorsel-lisanslari.html#original-diagrams">Görsel kaynaklarına dön</a><h1>Özgün Lessogro konu şemaları</h1><p>17 Ekim 2026 · LicenseRef-Lessogro-Original</p><p>Bu dosyalar Lessogro projesi için bu görev kapsamında yapay zekâ desteğiyle yazılan SVG kodundan oluşturulmuştur. Fotoğraf, tarihî belge, ölçüm verisi, kurum logosu, tanınabilir kişi, haricî font veya başka bir eserin görsel parçası içermezler. Kavram şeması oldukları dosyanın üzerinde ve görsel bilgi alanında belirtilir.</p><p>Bu kayıt dışarıdan alınmış bir Creative Commons lisansı değildir; Lessogro’nun çalışmalarını kamuya CC0 veya CC BY ile lisansladığı anlamına gelmez. Proje için üretim kökenini belgeler; telif tescili, üçüncü taraflara sınırsız dağıtım izni, Google Play kabulü veya hukuki risksizlik garantisi vermez.</p><p>Bilgi kaynakları görsel kopyalama izni sayılmaz. Çizimlerdeki kavramlar mevcut ders kayıtlarından veya yeni editoryal şema alanlarından alınmıştır. Kaynağı eski kayıtta bulunmayan bilgiler için bağlantı uydurulmamıştır. Mevcut soru ve cevaplar değiştirilmemiştir.</p><p><a href="media-license-inventory-v57.json">Her dosyanın SHA-256 özeti, içerik kimliği, bilgi kaynağı ve üretim kaydı</a> · <a href="tools/build-discover-media-v57.cjs">SVG üretici kaynak kodu</a></p><p>Bildirim: <a href="mailto:lessogro@gmail.com">lessogro@gmail.com</a></p></main></body></html>\n`);
vm.runInContext(runtime,ctx,{filename:'licensed-media-v57.js'});
for(const f of visible){const note={contentKey:f.key,id:f.id,course:f.course,text:f.feedCard?.text||f.text},p=ctx.window.LessogroLicensedMedia.photo(note),p2=ctx.window.LessogroLicensedMedia.photo(note);if(!p || p.meta!==p2.meta || !fs.existsSync(path.join(root,ctx.window.LessogroLicensedMedia.get(note).url)))throw Error('Kayıt/varlık eksik: '+f.key);if(ctx.window.LessogroLicensedMedia.get({...note,id:f.id+1}) || ctx.window.LessogroLicensedMedia.get({...note,text:note.text+'!'}))throw Error('Tam kayıt koruması bozuk: '+f.key);}
console.log(JSON.stringify(inventory.counts));
