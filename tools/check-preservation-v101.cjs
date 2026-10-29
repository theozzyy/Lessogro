'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert'),crypto=require('crypto');
const root=path.resolve(__dirname,'..'),baseline=path.resolve(root,'../../DersKaydir-profile-emblems-v100/dersreels');
process.argv[2]=baseline;const before=require(path.join(baseline,'tools/audit-content.cjs'));
process.argv[2]=root;const after=require(path.join(root,'tools/audit-content.cjs'));
const canonical=o=>JSON.stringify(o,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b))):v);
const current=new Map(after.bank.facts.map(f=>[f.key,f]));
for(const f of before.bank.facts)assert.equal(canonical(current.get(f.key)),canonical(f),'Old record changed: '+f.key);
for(const e of before.registry.entries)assert.equal(canonical(after.registry.entries.find(a=>a.id===e.id)),canonical(e),'Old media entry changed: '+e.id);
assert.equal(after.report.activeCards-before.report.activeCards,150);assert.equal(after.report.bankRecords-before.report.bankRecords,150);
assert.equal(after.report.questionCount,before.report.questionCount);assert.equal(after.report.tests,before.report.tests);
assert.equal(canonical(after.context.window.StudyLessons.courses),canonical(before.context.window.StudyLessons.courses));
const added=after.bank.facts.filter(f=>f.key.startsWith('v101-'));assert.equal(added.length,150);
for(const f of added){assert(f.feedOnly&&!f.feedHidden&&!after.bank.valid(f));assert.equal(f.blank,'');assert.equal(f.wrong.length,0);}
const ignore=new Set(['node_modules','www','.git']),list=(dir,prefix='')=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>ignore.has(e.name)?[]:e.isDirectory()?list(path.join(dir,e.name),prefix+e.name+'/'):[prefix+e.name]);
const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const oldFiles=list(baseline),changed=[],missing=[];
for(const f of oldFiles){if(!fs.existsSync(path.join(root,f)))missing.push(f);else if(sha(path.join(root,f))!==sha(path.join(baseline,f)))changed.push(f);}
assert.deepEqual(missing,[]);assert.deepEqual(changed.sort(),['.vercelignore','AGENTS.md','index.html','sw.js','tools/build-feed-batch.cjs'].sort());
const report={checkedAt:'2026-10-29',baseline:'V100',oldRecordsPreserved:before.bank.facts.length,oldMediaEntriesPreserved:before.registry.entries.length,oldFilesPreserved:oldFiles.length-changed.length,modifiedExistingFiles:changed,deletedExistingFiles:missing,activeBefore:before.report.activeCards,activeAfter:after.report.activeCards,newFeedOnly:150,validQuestions:after.report.questionCount,tests:after.report.tests,noNewSQL:!fs.existsSync(path.join(root,'V101-KESFET-KATALOG.sql')),scope:'Local files and actual StudyBank/media/lesson loaders. No account or live service access.'};
assert(report.noNewSQL);fs.writeFileSync(path.join(root,'verification-v101/preservation.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
