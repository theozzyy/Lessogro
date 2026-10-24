/* Builds presentation metadata for EXISTING verified questions. No content generation or network/SQL execution. */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const canonicalFile=process.argv[2];if(!canonicalFile)throw Error('Supply a read-only export of the current canonical question metadata; no service key is used.');
const canonical=new Map(JSON.parse(fs.readFileSync(canonicalFile,'utf8')).map(q=>[q.question_key,q]));
const context=vm.createContext({window:{addEventListener(){}},document:{baseURI:'https://lessogro.local/'},URL,
  StudyStorage:{getItem:()=>null,setItem:()=>true},StudyPreferences:{get:()=>({feedCourse:'all'}),setScope(){}}});
const allowed=/^(facts\.js|extra-facts[^/]*\.js|answer-metadata-v45\.js|answer-policy\.js|content-engine\.js|learning-scope\.js|math-curriculum-v73\.js|learning-path\.js)$/;
for(const [,file] of html.matchAll(/<script\b[^>]*src="([^"]+)"/g))if(allowed.test(file)){
  vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
  for(const key of ['StudyBank','StudyScope','StudyLessons','StudyMathCurriculum'])if(context.window[key])context[key]=context.window[key];
}
const bank=context.window.StudyBank,scope=context.window.StudyScope,lessons=context.window.StudyLessons;
if(!lessons)throw Error('Existing lesson catalog is required');
const presentation=new Map(),eligible=[],excluded=[];
for(const f of bank.facts){
  const known=canonical.get(f.key);if(!known||known.course!==f.course)continue;
  if(f.feedOnly||f.quizDisabled||!bank.valid(f)||[f.blank,...f.wrong.slice(0,3)].some(x=>String(x).length>220))continue;
  const i=bank.locate(f.text,f.blank,f.language);if(i<0)continue;
  // Replace EVERY exact authored answer, including repeated mentions, using the existing locator.
  let prompt='',cursor=0,at;
  while((at=bank.locate(f.text.slice(cursor),f.blank,f.language))>=0){
    prompt+=f.text.slice(cursor,cursor+at)+'_____';cursor+=at+f.blank.length;
  }
  prompt+=f.text.slice(cursor);
  if(f.questionStem)prompt=f.questionStem;
  prompt=prompt.replace(/\s+/g,' ').trim();if(prompt.length>520||prompt.length<12)continue;
  const choices=[f.blank,...f.wrong.slice(0,3)].map(String).sort();
  const matchFact={...f,blank:'',language:known.answer_language,acceptedAnswers:known.accepted_answers,answerPolicy:known.answer_policy};
  if(context.window.StudyAnswers.candidate(f.blank,matchFact,{allowReview:false}).status!=='correct'
    ||choices.filter(x=>context.window.StudyAnswers.candidate(x,matchFact,{allowReview:false}).status==='correct').length!==1)continue;
  presentation.set(f.key,{key:f.key,prompt,choices,language:f.language==='en'?'en':'tr',sourceTitle:f.sourceTitle||f.verification?.sourceTitle||'',sourceUrl:f.sourceUrl||f.informationSource?.url||''});
}
for(const l of lessons.courses.flatMap(course=>lessons.unitsFor(course).flatMap(unit=>unit.lessons))){
  const levels=[...new Set(l.facts.map(f=>scope.factLevel(f)))];
  const level=levels.length===1?levels[0]:'';
  if(['İngilizce','Matematik'].includes(l.course)&&(!level||levels.length!==1)){
    excluded.push({id:l.id,reason:'Explicit consistent level/grade is absent'});continue;
  }
  if(l.facts.length!==5||!l.facts.every(f=>presentation.has(f.key))){excluded.push({id:l.id,reason:'Not five existing short valid masked questions'});continue;}
  eligible.push({id:l.id,course:l.course,level,keys:l.facts.map(f=>f.key)});
}
const used=new Set(eligible.flatMap(l=>l.keys)),questions=[...presentation.values()].filter(f=>used.has(f.key));
const quote=x=>"'"+String(x).replaceAll("'","''")+"'";
const qsql='insert into lessogro_private.duel_questions_v85(question_key,prompt,choices,language,source_title,source_url) values\n'+questions.map(q=>'('+[q.key,q.prompt,JSON.stringify(q.choices),q.language,q.sourceTitle,q.sourceUrl].map(quote).join(',')+')').join(',\n')+';';
const lsql='insert into lessogro_private.duel_lessons_v85(lesson_id,course,level) values\n'+eligible.map(l=>'('+[l.id,l.course,l.level].map(quote).join(',')+')').join(',\n')+';';
const files=fs.readdirSync(path.join(root,'supabase/migrations')).filter(n=>n.endsWith('_friends_duels_v85.sql'));if(files.length!==1)throw Error('Create the migration via CLI first');
const template=fs.readFileSync(path.join(__dirname,'duels-v85.sql'),'utf8');
fs.writeFileSync(path.join(root,'supabase/migrations',files[0]),template.replace('-- QUESTIONS_INSERT',qsql).replace('-- LESSONS_INSERT',lsql));
const groups={};for(const l of eligible){const k=l.course+' · '+(l.level||'Ders düzeyi');groups[k]=(groups[k]||0)+1;}
const manifest={version:85,migration:files[0],liveApplied:false,existingQuestions:questions.length,eligibleLessons:eligible.length,groups,excluded,
  source:'Current StudyBank + StudyLessons + explicit StudyScope metadata + read-only canonical answer catalog',canonicalRows:canonical.size,newEducationalContent:0,
  questionKeysSHA256:crypto.createHash('sha256').update([...used].sort().join('\n')).digest('hex')};
fs.writeFileSync(path.join(root,'DUELS-V85-CATALOG.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({questions:questions.length,lessons:eligible.length,excluded:excluded.length,groups,liveWrites:0}));
