/* Veri derleyicisi: iki editoryal JSON kaynağından tarayıcı ekini ve mevcut
 * sunucu kataloğuna yalnız INSERT yapan veri aktarımını üretir. Test çalıştırmaz. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const write=(name,data)=>fs.writeFileSync(path.join(root,name),data);
const additions=['science','humanities'].flatMap(name=>JSON.parse(read(`content-v57-${name}.json`)));
const oldFiles=['facts.js','extra-facts-science.js','extra-facts-social.js','extra-facts-humanities.js','extra-facts-english.js','extra-facts-v45.js','extra-facts-v53.js','extra-facts-v56.js','answer-metadata-v45.js','answer-policy.js'];
function catalog(extra){
 const context=vm.createContext({window:{},StudyStorage:{getItem:()=>null,setItem:()=>{}}});
 for(const name of oldFiles)vm.runInContext(read(name),context,{filename:name});
 if(extra)vm.runInContext(`baseFacts.push(...${JSON.stringify(extra)});`,context);
 vm.runInContext(read('content-engine.js'),context,{filename:'content-engine.js'});
 vm.runInContext(read('learning-path.js'),context,{filename:'learning-path.js'});
 const bank=context.window.StudyBank,lessons=context.window.StudyLessons;
 return {bank,lessons,answers:context.window.StudyAnswers};
}
const before=catalog(),after=catalog(additions),oldKeys=new Set(before.bank.facts.map(f=>f.key));
const keys=new Set(),texts=new Set(before.bank.facts.map(f=>after.bank.normalize(f.text)));
for(const f of additions){
 if(!/^v57-[a-z0-9-]+$/.test(f.key) || keys.has(f.key) || oldKeys.has(f.key))throw Error('Yeni anahtar çakışması: '+f.key);
 if(!before.lessons.courses.includes(f.course))throw Error('Bilinmeyen ders: '+f.course);
 if(!after.bank.valid(f))throw Error('Soru biçimi veya cevap sınırı geçersiz: '+f.key);
 const t=after.bank.normalize(f.text);if(texts.has(t))throw Error('Tekrarlanan soru metni: '+f.key);
 if(!/^https:\/\//.test(f.source || '') || !f.explanation || !f.expansionUnit)throw Error('Kaynak/açıklama/set eksik: '+f.key);
 keys.add(f.key);texts.add(t);
}
const stats=before.lessons.courses.map(course=>{
 const facts=additions.filter(f=>f.course===course),sets=new Map();
 for(const f of facts){const k=f.expansionUnit.id;if(!sets.has(k))sets.set(k,[]);sets.get(k).push(f);}
 if(facts.length!==20 || facts.filter(f=>f.feedCard && !f.feedHidden).length!==8 || sets.size!==4 || [...sets.values()].some(s=>s.length!==5))throw Error('Ders kotası/set biçimi: '+course);
 return {course,cards:8,tests:4,questions:20,difficulty:facts.reduce((o,f)=>(o[f.level]=(o[f.level]||0)+1,o),{}),examTags:[...new Set(facts.flatMap(f=>f.exams || []))]};
});
// Yayındaki kimlikleri kendi veri oluşturucusundan al: rastgele oturum ID'si yok.
const qdata=after.bank.facts.filter(f=>keys.has(f.key)).map(f=>({question_key:f.key,note_id:f.id,course:f.course,topic:f.topic,accepted_answers:after.answers.aliases(f),answer_language:f.language==='en'?'en':'tr',answer_policy:f.answerPolicy || {}}));
const ldata=[];let preservedLessons=0;
for(const course of before.lessons.courses){
 const old=before.lessons.unitsFor(course).flatMap(u=>u.lessons);
 const current=after.lessons.unitsFor(course).flatMap(u=>u.lessons);
 old.forEach((l,i)=>{if(current[i]?.id!==l.id || JSON.stringify(current[i]?.factKeys)!==JSON.stringify(l.factKeys))throw Error('Eski ders sırası/kümesi değişti: '+l.id);preservedLessons++;});
 current.forEach((l,index)=>{
  if(!l.factKeys.some(k=>keys.has(k)))return;
  if(l.factKeys.length!==5 || l.factKeys.some(k=>!keys.has(k)))throw Error('Yeni set eski soruyla karıştı: '+l.id);
  ldata.push({lesson_id:l.id,test_id:'lesson:'+l.id,course:l.course,unit_id:l.unitId,unit_title:l.unitTitle,title:l.title,ordinal:index+1,fact_keys:l.factKeys});
 });
}
for(const old of before.bank.facts){const f=after.bank.facts.find(f=>f.key===old.key);if(!f || f.id!==old.id)throw Error('Eski soru kimliği değişti: '+old.key);}
// Mevcut v53 kataloğunda hızlı tek soru 10, ders testi 100 puanlıktır.
const tdata=[...qdata.map(q=>({test_id:'quick:'+q.question_key,kind:'quick',max_points:10,total:1})),...ldata.map(l=>({test_id:l.test_id,kind:'lesson',max_points:100,total:5}))];
write('extra-facts-v57.js',`/* Lessogro v57 · 18 ders, 144 yeni akış kartı, 72 beş soruluk set / 360 soru.\n * tools/build-content-v57.cjs ile iki editoryal JSON'dan üretilir.\n * Eski kayıtlar ve sıraları korunur; yalnız kalıcı yeni anahtarlar sona eklenir. */\n(() => {\n    'use strict';\n    const additions = ${JSON.stringify(additions,null,2)};\n    const keys = new Set(baseFacts.map(f => f.key));\n    for (const f of additions) if (!keys.has(f.key)) { baseFacts.push(f); keys.add(f.key); }\n    window.StudyContentV57 = Object.freeze({version:57,cardCount:144,questionCount:360,testCount:72,keys:Object.freeze(additions.map(f=>f.key))});\n})();\n`);
const columns={q:'question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb',l:'lesson_id text,test_id text,course text,unit_id text,unit_title text,title text,ordinal integer,fact_keys jsonb',t:'test_id text,kind text,max_points integer,total integer'};
const existingQuestionColumns=['note_id','course','topic','accepted_answers','answer_language','answer_policy'];
const existingLessonColumns=['test_id','course','unit_id','unit_title','title','ordinal','fact_keys'];
const conflicts=(columns,alias)=>columns.map(c=>`${alias}.${c} is distinct from x.${c}`).join(' or ');
const sql=`-- V57 içerik veri aktarımı. Şema, fonksiyon, RLS veya kullanıcı kaydı değişmez.\n-- Mevcut v45 cevap kataloğu + v53 içerik/başarı kuralı kurulmuş olmalıdır.\n-- Kurulum durumu KESFET-V57-KILAVUZU.md dosyasında kayıtlıdır; bu dosya güvenle tekrar çalıştırılabilir.\n-- BEGIN/COMMIT arasında tüm kayıtlar eklenir; çakışmada işlem geri alınır.\nbegin;\ndo $preflight$ begin\n perform pg_advisory_xact_lock(hashtextextended('lessogro:content:v57',0));\n if to_regclass('lessogro_private.account_questions') is null or to_regclass('lessogro_private.account_lessons') is null or to_regclass('public.lessogro_test_catalog') is null or to_regclass('lessogro_private.account_migrations') is null then raise exception 'V57_EXISTING_CATALOG_REQUIRED';end if;\n if not exists(select 1 from lessogro_private.account_migrations where version='v45') or not exists(select 1 from lessogro_private.account_migrations where version='v53-content') or not exists(select 1 from lessogro_private.account_migrations where version='v56-content') then raise exception 'V57_V45_V53_V56_CONTENT_REQUIRED';end if;\nend $preflight$;\n\ndo $catalog$\ndeclare qdata jsonb:=$v57_questions$${JSON.stringify(qdata,null,2)}$v57_questions$::jsonb;\n ldata jsonb:=$v57_lessons$${JSON.stringify(ldata,null,2)}$v57_lessons$::jsonb;\n tdata jsonb:=$v57_tests$${JSON.stringify(tdata,null,2)}$v57_tests$::jsonb;\nbegin\n if exists(select 1 from jsonb_to_recordset(qdata) as x(${columns.q}) join lessogro_private.account_questions q using(question_key) where ${conflicts(existingQuestionColumns,'q')}) then raise exception 'V57_QUESTION_CONFLICT';end if;\n if exists(select 1 from jsonb_to_recordset(ldata) as x(${columns.l}) join lessogro_private.account_lessons l using(lesson_id) where ${conflicts(existingLessonColumns,'l')}) then raise exception 'V57_LESSON_CONFLICT';end if;\n if exists(select 1 from jsonb_to_recordset(tdata) as x(${columns.t}) join public.lessogro_test_catalog t using(test_id) where ${conflicts(['kind','max_points','total'],'t')}) then raise exception 'V57_TEST_CONFLICT';end if;\n if exists(select 1 from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint) join lessogro_private.account_questions q using(note_id) where q.question_key<>x.question_key) then raise exception 'V57_NOTE_ID_CONFLICT';end if;\n if exists(select 1 from jsonb_to_recordset(ldata) as x(lesson_id text,course text,ordinal integer) join lessogro_private.account_lessons l using(course,ordinal) where l.lesson_id<>x.lesson_id) then raise exception 'V57_LESSON_ORDER_CONFLICT';end if;\n insert into public.lessogro_test_catalog(test_id,kind,max_points,total) select x.test_id,x.kind,x.max_points,x.total from jsonb_to_recordset(tdata) as x(${columns.t}) on conflict(test_id) do nothing;\n insert into lessogro_private.account_questions(question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy) select x.question_key,x.note_id,x.course,x.topic,x.accepted_answers,x.answer_language,x.answer_policy from jsonb_to_recordset(qdata) as x(${columns.q}) on conflict(question_key) do nothing;\n insert into lessogro_private.account_lessons(lesson_id,test_id,course,unit_id,unit_title,title,ordinal,fact_keys) select x.lesson_id,x.test_id,x.course,x.unit_id,x.unit_title,x.title,x.ordinal,x.fact_keys from jsonb_to_recordset(ldata) as x(${columns.l}) on conflict(lesson_id) do nothing;\nend $catalog$;\ninsert into lessogro_private.account_migrations(version) values('v57-content') on conflict(version) do nothing;\ncommit;\n`;
write('V57-ICERIK-KATALOG.sql',sql);
const manifest={version:57,generatedAt:'2026-10-17',cards:144,questions:360,tests:72,questionsPerTest:5,minimumCorrect:3,preservedQuestionIds:before.bank.facts.length,preservedLessonIdsAndPools:preservedLessons,courses:stats,lessons:ldata,questionKeys:qdata.map(q=>q.question_key),note:'Bu dosya veri derleme çıktısıdır; uygulama/SQL testi veya canlı kurulum kanıtı değildir.'};
write('content-v57-manifest.json',JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({cards:manifest.cards,questions:qdata.length,tests:ldata.length,oldQuestionIds:before.bank.facts.length,oldLessonIds:preservedLessons,catalogOnly:'INSERT; no schema/user updates; not executed'}));
