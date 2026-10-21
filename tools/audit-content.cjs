'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(m=>m[1]);
const context=vm.createContext({window:{},document:{baseURI:'https://lessogro.local/'},URL,StudyStorage:{getItem:()=>null,setItem:()=>true}});
function run(f){context.StudyBank=context.window.StudyBank;vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});}
for(const f of scripts.filter(f=>/^(facts\.js|extra-facts[^/]*\.js|content-engine\.js|math-curriculum[^/]*\.js|learning-path\.js|licensed-media[^/]*\.js|unique-media[^/]*\.js)$/.test(f)))run(f);
const bank=context.window.StudyBank,registry=context.window.LessogroLicensedMedia;
const facts=bank.facts.filter(f=>f.feedHidden!==true),missing=[],incomplete=[],wrongHash=[],repeated=[],texts=new Map(),files=new Map(),sources=new Map(),hashes=new Map(),byCourse={};
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const rows=facts.map(f=>{const note={id:f.id,contentKey:f.key,course:f.course,text:f.feedCard?.text||f.text},m=registry.get(note);byCourse[f.course]=(byCourse[f.course]||0)+1;
 const norm=note.text.normalize('NFKC').toLocaleLowerCase('tr').replace(/\s+/g,' ').trim();if(texts.has(norm))repeated.push({kind:'text',key:f.key,previous:texts.get(norm)});texts.set(norm,f.key);
 if(!m){missing.push(f.key);return{key:f.key,course:f.course,media:null};}
 const file=path.resolve(root,m.url),a=m.attribution||{};if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){missing.push(f.key);return{key:f.key,course:f.course,media:m.url,missing:true};}
 const hash=sha(fs.readFileSync(file));if(m.sha256&&m.sha256!==hash)wrongHash.push(f.key);
 for(const [kind,map,token]of[['file',files,m.url],['hash',hashes,hash],['source',sources,m.sourceIdentity||a.source]])if(token){if(map.has(token))repeated.push({kind,key:f.key,previous:map.get(token)});map.set(token,f.key);}
 if(!a.author||!a.source||!a.license||!a.licenseUrl)incomplete.push(f.key);
 return{key:f.key,id:f.id,course:f.course,media:m.url,sha256:hash,kind:m.kind,sourceIdentity:m.sourceIdentity||null,attribution:a};});
const version=Math.max(64,...scripts.flatMap(f=>{const m=/^(?:extra-facts|unique-media)-v(\d+)\.js$/.exec(f);return m?[Number(m[1])]:[];}));
const report={version,target:10000,activeCards:facts.length,uniqueExactTexts:texts.size,remainingToTarget:Math.max(0,10000-facts.length),bankRecords:bank.facts.length,questionCount:bank.facts.filter(bank.valid).length,feedOnlyCards:facts.filter(f=>f.feedOnly===true).length,tests:context.window.StudyLessons.courses.reduce((n,c)=>n+context.window.StudyLessons.unitsFor(c).reduce((n,u)=>n+u.lessons.length,0),0),byCourse,missingMedia:missing,incompleteAttribution:incomplete,hashMismatches:wrongHash,duplicates:repeated,mediaFiles:files.size,coveragePercent:+((facts.length-missing.length)/10000*100).toFixed(2),scope:'File existence, byte hashes, registry ownership, exact text/source duplication. Does not independently certify every historical license or semantic uniqueness. questionCount includes only StudyBank.valid questions; bankRecords also includes feed-only lessons.',rows};
if(require.main===module){
 if(process.argv[3])fs.writeFileSync(path.resolve(process.argv[3]),JSON.stringify(report,null,2));
 console.log(JSON.stringify({...report,rows:undefined,duplicates:repeated.slice(0,15)},null,2));
 if(missing.length||incomplete.length||wrongHash.length||repeated.length)process.exitCode=1;
}
module.exports={root,context,bank,registry,report};
