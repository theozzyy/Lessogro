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
vm.runInContext(fs.readFileSync(path.join(root,'information-sources-v70.js'),'utf8'),context);
const refs=[];
for(const f of bank.facts){if(!canonical.has(f.key))continue;const value=context.window.KonuPikInformationSources.get(f),url=typeof value==='string'?value:value?.url;if(!url||!/^https?:\/\//.test(url))continue;refs.push({key:f.key,url,title:'Mevcut içerik kaynağı · '+new URL(url).hostname,status:'Recovered from existing V92 content metadata; not newly reverified'});}
fs.writeFileSync(path.join(root,'tools/duel-source-recovery-v93.json'),JSON.stringify(refs,null,2)+'\n');console.log(JSON.stringify({recordedSourceLinks:refs.length,liveWrites:0}));
