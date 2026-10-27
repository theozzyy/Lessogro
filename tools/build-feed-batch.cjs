'use strict';
// Keşfet grubu: mevcut baseFacts + tek sahipli medya zincirini kullanır.
// Ağ/SQL çalıştırmaz. Eski içerikleri veya test setlerini yeniden üretmez.
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto'),assert=require('assert');
const root=path.resolve(__dirname,'..'),version=String(process.argv[2]||'71');
assert(/^\d{2,4}$/.test(version),'Sayısal grup sürümü gerekir');
const read=n=>fs.readFileSync(path.join(root,n),'utf8'),write=(n,s)=>fs.writeFileSync(path.join(root,n),s);
const authored=JSON.parse(read(`content-v${version}-authored.json`));
const authoredSha256=crypto.createHash('sha256').update(read(`content-v${version}-authored.json`)).digest('hex');
const existingManifest=fs.existsSync(path.join(root,`content-v${version}-manifest.json`))?JSON.parse(read(`content-v${version}-manifest.json`)):null;
if(existingManifest?.authoredSha256)assert.equal(authoredSha256,existingManifest.authoredSha256,'Donmuş grubun metni değiştirilmez; yeni içerik için yeni grup sürümü hazırlayın.');
const review=JSON.parse(read(`information-source-review-v${version}.json`));
const reviewed=new Map(review.reviews.map(r=>[r.slug,r]));
const groupDate=review.checkedAt||'2026-10-21',brand=Number(version)>=96?'DersKaydır':'KonuPik';
const html=read('index.html'),own=`extra-facts-v${version}.js`;
const scripts=[...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(m=>m[1]).filter(f=>/^(facts\.js|extra-facts[^/]*\.js|content-engine\.js|learning-path\.js|licensed-media[^/]*\.js|unique-media[^/]*\.js)$/.test(f)&&f!==own&&f!==`unique-media-v${version}.js`);
const ctx=vm.createContext({window:{},document:{baseURI:'https://konupik.local/'},URL,StudyStorage:{getItem:()=>null,setItem(){}}});
for(const f of scripts){ctx.StudyBank=ctx.window.StudyBank;vm.runInContext(read(f),ctx,{filename:f});}
const bank=ctx.window.StudyBank,previous=ctx.window.LessogroLicensedMedia;
assert(previous?.version===60,'Mevcut tek sahipli medya zinciri gerekir');
const known=new Set(bank.facts.map(f=>f.key)),ids=new Set(bank.facts.map(f=>f.id));
const normalized=new Set(bank.facts.map(f=>bank.normalize(f.feedCard?.text||f.text)));
const mediaTokens=new Set(previous.entries.flatMap(e=>[e.url,e.sha256,e.sourceIdentity]));
const facts=[],entries=[],inventory=[];
for(const a of authored){
 const key=`v${version}-${a.slug}`,text=a.text;
 assert(new URL(a.source).protocol==='https:','Doğrulanabilir HTTPS bilgi kaynağı gerekir: '+key);
 const check=reviewed.get(a.slug);assert(check?.status==='verified'&&check.noveltyReviewed===true&&check.claims&&check.sources.includes(a.source),'Bilgi/kapsam/tekrar incelemesi eksik: '+key);
 assert(!known.has(key),'Mevcut anahtarın üzerine yazılmaz: '+key);known.add(key);
 assert(bank.counts[a.course],'Mevcut olmayan kurs: '+a.course);
 assert(text.length>=150&&text.length<=460,'Kısa, öğretici metin sınırı: '+key);
 assert(!normalized.has(bank.normalize(text)),'Yinelenen metin: '+key);normalized.add(bank.normalize(text));
 const id=200000+bank.hash(key);assert(!ids.has(id),'Kimlik çakışması: '+key);ids.add(id);
 const stem=`assets/lessons-v${version}/${a.slug}`,ext=a.media.type==='diagram'?'svg':'webp';
 const file=stem+'.'+ext,sidecar=JSON.parse(read(file+'.json'));
 assert(sidecar.key===key&&sidecar.file===file,'Kart/görsel metadata eşleşmiyor: '+key);
 const hash=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');assert.equal(hash,sidecar.sha256,'Dosya özeti farklı: '+key);
 const retained=existingManifest?.cardsData?.find(c=>c.key===key);if(retained?.mediaSha256)assert.equal(hash,retained.mediaSha256,'Donmuş grubun görseli sessizce değiştirilmez: '+key);
 if(ext==='svg')assert(!/<script\b|<foreignObject\b|<image\b|(?:href|src)\s*=\s*["'](?:https?:|data:|\/\/)/i.test(read(file)),'Özgün SVG dış medya/script gömemez: '+key);
 else assert(/^https:\/\//.test(sidecar.originalFileUrl||''),'Özgün dosyanın HTTPS kaydı gerekir: '+key);
 assert(sidecar.author&&sidecar.source&&sidecar.license&&sidecar.licenseUrl&&sidecar.checkedAt,'Eksik hak kaydı: '+key);
 assert(/^(CC0 1\.0 \/ Public Domain|CC BY (2\.0|4\.0)|Public domain \(USGS \/ U\.S\. government\)|LicenseRef-KonuPik-Original)$/.test(sidecar.license),'Bu grupta incelenmemiş lisans: '+key);
 assert(!/\bNC\b|BY-SA|all rights reserved/i.test(sidecar.license),'Bu grupta desteklenmeyen hak koşulu: '+key);
 const identity=sidecar.originalFileUrl||'original:v'+version+':'+a.slug;
 for(const token of [file,hash,identity]){assert(!mediaTokens.has(token),'Yinelenen görsel: '+key);mediaTokens.add(token);}
 // Yalnız Keşfet anlatımı. Boş cevap ve çeldirici listesi nedeniyle mevcut
 // StudyBank.valid bunu sınav/quick havuzuna almaz. Yeni test/ödül tanımlanmaz.
 facts.push({key,...(a.conceptId?{conceptId:a.conceptId,concept:a.concept}:{}),...(a.curriculum?{curriculum:a.curriculum}:{}),...(a.learningObjective?{learningObjective:a.learningObjective}:{}),...(a.media.composition?{visual:{kind:'diagram',title:a.title,composition:a.media.compositionFamily||a.media.composition,compositionId:a.media.composition}}:{}),author:'lessogro',course:a.course,topic:a.title,text,blank:'',wrong:[],explanation:'',source:a.source,sourceName:a.sourceName,language:'tr',level:a.level,gradeBand:a.gradeBand,exams:a.exams,feedOnly:true,feedHidden:false,feedCard:{title:a.title,text,intro:text.split('\n\n')[0],source:a.source,sourceName:a.sourceName,level:a.level,gradeBand:a.gradeBand,exams:a.exams}});
 const attribution={provider:sidecar.provider,title:sidecar.title,author:sidecar.author,source:sidecar.source,license:sidecar.license,licenseUrl:sidecar.licenseUrl,credit:sidecar.credit,usageTerms:sidecar.usageTerms,changes:sidecar.changes,inventoryUrl:`gorsel-lisanslari-v${version}.html#${key}`};
 entries.push({id:key,url:file,fit:'contain',kind:sidecar.kind,topic:a.title,context:sidecar.context,sha256:hash,sourceIdentity:identity,contentKeys:[key],lessonId:id,lessonCourse:a.course,lessonText:text,attribution});
 inventory.push({...sidecar,lessonId:id,lessonTitle:a.title,course:a.course,informationSource:a.source,informationSources:check.sources,inventoryUrl:attribution.inventoryUrl});
}
write(own,`/* V${version}: yalnız Keşfet; soru, test ve ilerleme havuzuna girmez. */\n(()=>{'use strict';const additions=${JSON.stringify(facts,null,2)};const keys=new Set(baseFacts.map(f=>f.key));for(const f of additions)if(!keys.has(f.key)){baseFacts.push(f);keys.add(f.key);}window.StudyContentV${version}=Object.freeze({version:${version},cardCount:${facts.length},questionCount:0,testCount:0,feedOnly:true});})();\n`);
const registry=read('unique-media-v67.js');
const start=registry.indexOf('const facts=new Map(');
assert(start>0,'Mevcut medya modülünün doğrulama bölümü değişmiş; inceleyin');
let logic=registry.slice(start).replace('expansionVersion:67',`expansionVersion:${version}`).replaceAll('gorsel-lisanslari-v67.html',`gorsel-lisanslari-v${version}.html`);
write(`unique-media-v${version}.js`,`/* V${version}: her karta bir doğrulanmış yerel dosya, mevcut zincire eklenir. */\n(()=>{'use strict';const previous=window.LessogroLicensedMedia;if(previous?.version!==60)throw Error('EXISTING_MEDIA_REGISTRY_REQUIRED');\nconst candidates=${JSON.stringify(entries)};\n${logic}`);
write(`media-license-inventory-v${version}.json`,JSON.stringify(inventory,null,2)+'\n');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label)=>`<a href="${esc(url)}" rel="noopener noreferrer">${esc(label)}</a>`;
const head=title=>`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="robots" content="noindex"><title>${esc(title)} · ${brand}</title><style>body{margin:0;background:#090f12;color:#f0f2eb;font:16px/1.65 system-ui,sans-serif}main{max-width:850px;margin:auto;padding:28px 20px 80px}a{color:#efc55d;overflow-wrap:anywhere}section{margin:32px 0;padding-top:20px;border-top:1px solid #31403d}h1,h2{line-height:1.3}h2{font-size:1.3rem}img{display:block;max-width:100%;max-height:360px;margin:20px auto;object-fit:contain}dt{font-weight:700;color:#bad7c7}dd{margin:0 0 14px;overflow-wrap:anywhere}.note{color:#b9c7c4}</style></head><body><main>`;
write(`gorsel-lisanslari-v${version}.html`,head(`Keşfet V${version} · Görsel kaynakları`)+`<a href="index.html">Uygulamaya dön</a><h1>Keşfet V${version} · Görsel kaynakları</h1><p>Her görsel tek karta aittir. Kontrol tarihi: ${groupDate}. Gerçek fotoğraf, uydu verisi ve özgün çizim ayrı belirtilir. Kaynaklar ticari kullanıma ilişkin lisans/kamu malı kayıtlarıyla incelendi; bu kayıt bir hukukî garanti değildir.</p>`+inventory.map(e=>`<section id="${esc(e.key)}"><h2>${esc(e.course)} · ${esc(e.title)}</h2><img loading="lazy" src="${esc(e.file)}" alt="${esc(e.context)}"><dl>${[['Tür',e.kind],['Eser sahibi / görüntü sağlayıcı',e.author],['Kaynak',link(e.source,e.source)],['Özgün dosya',e.originalFileUrl?link(e.originalFileUrl,e.originalFileUrl):'Özgün SVG kodu'],['Lisans',link(e.licenseUrl,e.license)],['Atıf',e.credit],['Kullanım koşulları',e.usageTerms],['Değişiklikler',e.changes],['Bağlam',e.context],['Kontrol / eklenme tarihi',e.checkedAt+' / '+e.addedAt],['Bilgi kaynağı',(e.informationSources||[e.informationSource]).map(u=>link(u,u)).join('<br>')],['Dosya SHA-256',e.sha256]].map(([k,v])=>`<dt>${esc(k)}</dt><dd>${k==='Kaynak'||k==='Özgün dosya'||k==='Lisans'||k==='Bilgi kaynağı'?v:esc(v)}</dd>`).join('')}</dl></section>`).join('')+`<p>${link(`media-license-inventory-v${version}.json`,'Makine tarafından okunabilir envanter')}</p></main></body></html>`);
write(`ORIGINAL-DIAGRAMS-V${version}.html`,head('Özgün SVG çizimleri')+`<h1>V${version} özgün SVG çizimleri</h1><p>Bu grubun kod çizimleri başka kartın görseli, kırpımı veya renk varyasyonu değildir. Dış fotoğraf, logo, ikon veya font dosyası gömülmedi. Gerçek fotoğraf veya ölçümlenmiş veri olarak sunulmazlar.</p><p>Bu görevde ticari ${brand} uygulamasında kullanma, barındırma, dağıtma ve düzenleme amacıyla teslim edildiler. “LicenseRef-KonuPik-Original” yerel hak kaydıdır; üçüncü taraf Creative Commons lisansı veya tescil/hukuk garantisi değildir.</p>${link(`gorsel-lisanslari-v${version}.html`,'Kart bazında kaynak ve koşullara dön')}</main></body></html>`);
const catalog=facts.map((f,i)=>({question_key:f.key,note_id:entries[i].lessonId,course:f.course,topic:f.topic,accepted_answers:[],answer_language:'tr',answer_policy:{}}));
const byCourse=Object.fromEntries(Object.keys(bank.counts).map(c=>[c,facts.filter(f=>f.course===c).length]));
const manifest={version:+version,date:groupDate,authoredSha256,cards:facts.length,questions:0,tests:0,feedOnly:true,byCourse,media:{realPhotos:inventory.filter(e=>e.kind==='licensed-image').length,satelliteImages:inventory.filter(e=>e.kind==='satellite-image').length,originalSvg:inventory.filter(e=>e.kind==='original-diagram').length},cardsData:facts.map((f,i)=>({key:f.key,id:entries[i].lessonId,course:f.course,title:f.topic,source:f.source,file:entries[i].url,kind:entries[i].kind,mediaSha256:entries[i].sha256})),reportingCatalog:catalog,productionSqlApplied:existingManifest?.productionSqlApplied===true,...(existingManifest?.productionReceipt?{productionReceipt:existingManifest.productionReceipt}:{})};
write(`content-v${version}-manifest.json`,JSON.stringify(manifest,null,2)+'\n');
write(`V${version}-KESFET-KATALOG.sql`,`-- YALNIZ HAZIRLANDI; canlı Supabase projesine uygulanmadı.\n-- Hedef, ayrıca doğrulanacak Lessogro projesi: dodrflkwjekldjipgbqd.\n-- Mevcut V45/V67 account_questions kataloğuna ${facts.length} yalnız-Keşfet kimliği ekler.\n-- V67 bildirim RPC'si fact: hedeflerini bu mevcut tabloda doğrular.\n-- Boş accepted_answers: puanlanabilir soru değildir. Test/ödül kataloğu eklenmez.\n-- Şema, işlev, RLS, eski kayıt, hesap, bakiye veya ilerleme değiştirilmez.\n-- Tekrar çalıştırma aynı kayıtları çoğaltmaz; farklı içerikli çakışma tüm işlemi geri alır.\nbegin;\ndo $v${version}$\ndeclare rows jsonb:=$records$${JSON.stringify(catalog)}$records$;\nbegin\n perform pg_advisory_xact_lock(hashtextextended('konupik:feed:v${version}',0));\n if to_regclass('lessogro_private.account_questions') is null then raise exception 'EXISTING_ACCOUNT_CATALOG_REQUIRED'; end if;\n if exists(select 1 from jsonb_to_recordset(rows) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) join lessogro_private.account_questions q on q.question_key=x.question_key where (q.note_id,q.course,q.topic,q.accepted_answers,q.answer_language,q.answer_policy) is distinct from (x.note_id,x.course,x.topic,x.accepted_answers,x.answer_language,x.answer_policy)) then raise exception 'V${version}_CONTENT_CONFLICT_NO_OVERWRITE'; end if;\n if exists(select 1 from jsonb_to_recordset(rows) as x(question_key text,note_id bigint) join lessogro_private.account_questions q on q.note_id=x.note_id where q.question_key<>x.question_key) then raise exception 'V${version}_ID_CONFLICT_NO_OVERWRITE'; end if;\n insert into lessogro_private.account_questions(question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy) select x.question_key,x.note_id,x.course,x.topic,x.accepted_answers,x.answer_language,x.answer_policy from jsonb_to_recordset(rows) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) on conflict(question_key) do nothing;\nend $v${version}$;\ncommit;\n-- Salt okunur sonuç: select count(*) from lessogro_private.account_questions where question_key like 'v${version}-%';\n`);
if(version==='96')require('./build-feed-catalog-v96.cjs')(root);
if(version==='97')require('./build-feed-catalog-v97.cjs');
console.log(JSON.stringify({cards:facts.length,questions:0,tests:0,media:manifest.media,byCourse}));
