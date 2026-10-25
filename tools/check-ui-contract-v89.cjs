'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert'),vm=require('vm'),crypto=require('crypto');
const root=path.resolve(__dirname,'..'),base=path.resolve(root,'../../DersKaydir-auth-mail-v88/dersreels');
const read=(dir,f)=>fs.readFileSync(path.join(dir,f),'utf8').replace(/\r\n/g,'\n');
const src=f=>read(root,f),old=f=>read(base,f);let checks=0;
function same(a,b,label){assert.equal(a,b,label);checks++;}
function yes(a,label){assert(a,label);checks++;}
const between=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
same(between(src('duels.js'),' function message(',' const button='),between(old('duels.js'),' function message(',' const button='),'Duel transport, state validation and mutations unchanged');
same(between(src('duels.js'),' function peerRow(',' function playHTML('),between(old('duels.js'),' function peerRow(',' function playHTML('),'Friends, invitations, scoring and match rendering unchanged');
same(src('duels.js').slice(src('duels.js').indexOf(' async function runSearch(')),old('duels.js').slice(old('duels.js').indexOf(' async function runSearch(')),'Code redemption/normalization, matchmaking actions and lifecycle unchanged');
same(between(src('duels.js'),' function renderCounter(',' function bind('),between(old('duels.js'),' function renderCounter(',' function bind('),'Friend count and canonical deadlines unchanged');
same(between(src('quests.js'),'(() => {','    function taskAction('),between(old('quests.js'),'(() => {','    function taskAction('),'XP calculation and quest state/period/reward reads unchanged');
same(between(src('quests.js'),'    function xpHTML(','    function render()'),between(old('quests.js'),'    function xpHTML(','    function render()'),'XP amounts and formulas unchanged');
same(src('quests.js').slice(src('quests.js').indexOf("        page.querySelectorAll('[data-quest-period]')")),old('quests.js').slice(old('quests.js').indexOf("        page.querySelectorAll('[data-quest-period]')")),'Quest start, period switching and sync handlers unchanged');
const beforeResources=s=>s.slice(0,s.indexOf('    window.StudyResources =')).replaceAll('assets/ui-v89/learning-owl.svg','mascot-owl.png');
same(beforeResources(src('cloze.js')),beforeResources(old('cloze.js')),'All solver/economy/progression code before shared read-only capsule unchanged');
same(src('cloze.js').slice(src('cloze.js').indexOf('    // Tasks can start')),old('cloze.js').slice(old('cloze.js').indexOf('    // Tasks can start')),'All solver/economy bindings after capsule unchanged');
same(src('learning-path.js').replace("owl.src = 'assets/ui-v89/learning-owl.svg'; owl.alt = ''; owl.width = 112; owl.height = 136;","owl.src = 'mascot-owl.png'; owl.alt = ''; owl.width = 1117; owl.height = 1368;"),old('learning-path.js'),'Lesson order/access/progression render unchanged except safe owl reference');
same(src('owl-guide.js').replaceAll('assets/ui-v89/learning-owl.svg','mascot-owl.png'),old('owl-guide.js'),'Guide interaction unchanged except safe owl reference');
for(const f of ['app.js','preferences.js','supabase.js','auth-mail.js','profile-learning.js','test-scores.js','ink-engine.js','account-sync.js','learning-scope.js','quest-rules-v82.js','quests-local.js','duel-lobby.js','league.js','feed-reading.js','feed-reading.css','feed-diagrams.js','study-motion.js'])same(src(f),old(f),f+' unchanged');
const shared=between(src('cloze.js'),'    window.StudyResources =','    // Tasks can start');
let balance=73,ink=4,ready=true,reads=0,opened='';
const capsules=Array.from({length:3},()=>{const data={coin:{},ink:{},well:{classList:{toggle(){}}}};return{data,querySelector:s=>s==='[data-duel-coins]'?data.coin:s==='[data-duel-ink]'?data.ink:data.well,setAttribute(){}};});
const c={window:{switchTab:name=>opened=name},economyOwner:()=> 'fixture-owner',cloudMode:()=>true,StudyAccount:{hasCache:()=>ready},readBalance:()=>{reads++;return balance;},inkState:()=>({level:ink}),inkCountdown:()=>'',coinIcon:()=>'<svg></svg>',g:id=>({id}),openResources:n=>opened+=':'+n.id};
vm.createContext(c);vm.runInContext(shared,c);const api=c.window.StudyResources;
for(const id of ['duel-resource-pill','quests-resource-pill','profile-resource-pill'])yes(api.markup(id).includes('id="'+id+'"'),'Unique existing resource capsule target');
same(api.markup('untrusted"onclick='),'','Unknown resource target rejected');
api.paint({querySelectorAll:()=>capsules});yes(capsules.every(n=>n.data.coin.textContent==='73'&&n.data.ink.textContent==='4/5'),'All headers read canonical data');same(reads,1,'One wallet read for several capsules');
balance=0;ink=0;api.paint({querySelectorAll:()=>capsules});yes(capsules.every(n=>n.data.coin.textContent==='0'&&n.data.ink.textContent==='0/5'),'Zero is preserved');
ready=false;api.paint({querySelectorAll:()=>capsules});yes(capsules.every(n=>n.data.coin.textContent==='—'&&n.data.ink.textContent==='—/5'),'Unknown account values remain unknown');
api.open();same(opened,'cloze:cz-resource-pill','Existing resource dialog entry preserved');
yes(!/\.rpc\(|fetch\(|StudyStorage\.setItem|localStorage\.setItem/.test(src('study-ui.js')),'Presentation module has no server/storage/economy write path');
const skip=new Set(['node_modules','www','.git','build','.gradle','.temp','.idea']);
function walk(dir,prefix=''){let rows=[];for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(skip.has(e.name)||e.isSymbolicLink())continue;const rel=prefix+e.name;if(e.isDirectory())rows.push(...walk(path.join(dir,e.name),rel+'/'));else rows.push(rel);}return rows;}
const allowed=new Set(['cloze.js','duels.js','quests.js','learning-path.js','owl-guide.js','index.html','sw.js','AGENTS.md','BRAND-CONTRACT.md','tools/check-duel-presentation-v87.cjs','tools/prepare-native.cjs','tools/check-duel-presentation-v87.cjs','tools/prepare-native.cjs']);
const baseFiles=walk(base),modified=[],removed=[];let preserved=0;
for(const f of baseFiles){if(!fs.existsSync(path.join(root,f))){removed.push(f);continue;}const a=fs.readFileSync(path.join(root,f)),b=fs.readFileSync(path.join(base,f));if(!a.equals(b)){modified.push(f);yes(allowed.has(f),'Unrelated file changed: '+f);}else preserved++;}
same(removed.length,0,'No prior source or user-content file deleted');
const provenance=JSON.parse(src('ui-art-provenance-v89.json'));
for(const a of provenance.assets){same(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,a.file))).digest('hex'),a.sha256,'SVG provenance hash '+a.file);yes(a.sourceUrl===null,'No external image source');}
const output={passed:true,checks,modified,preservedInheritedFiles:preserved,removed,liveRequests:0,liveWrites:0,originalSVGs:provenance.assets.length,scope:'Byte/region comparisons and actual shared UI API in a Node VM; browser geometry is separate'};
fs.mkdirSync(path.join(root,'verification-v89'),{recursive:true});fs.writeFileSync(path.join(root,'verification-v89/contracts.json'),JSON.stringify(output,null,2)+'\n');console.log(JSON.stringify(output));
