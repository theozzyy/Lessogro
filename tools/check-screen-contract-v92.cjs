'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert'),crypto=require('crypto');
const root=path.resolve(__dirname,'..'),base=path.resolve(root,'../../DersKaydir-bottom-nav-v91/dersreels');
const read=(d,f)=>fs.readFileSync(path.join(d,f),'utf8').replace(/\r\n/g,'\n');
const src=f=>read(root,f),old=f=>read(base,f);let checks=0;
function same(a,b,label){assert.equal(a,b,label);checks++;}
function yes(a,label){assert(a,label);checks++;}
function between(s,a,b){const x=s.indexOf(a),y=s.indexOf(b,x+a.length);assert(x>=0&&y>x,'Missing protected region: '+a);return s.slice(x,y);}
for(const f of ['app.js','cloze.js','supabase.js','account-sync.js','ink-engine.js','test-scores.js','preferences.js','learning-scope.js','profile-learning.js','profile-frames.js','league.js','quest-rules-v82.js','quests-local.js','duel-lobby.js','duel-lobby.css','feed-reading.js','feed-reading.css','feed-diagrams.js','study-motion.js','bottom-navigation.css','study-ui.css','design-system.css','icons.js','brand.css'])same(src(f),old(f),'Unchanged '+f);
same(between(src('duels.js'),' function message(',' const button='),between(old('duels.js'),' function message(',' const button='),'Duel permissions, transport, idempotent mutations and wallet paths unchanged');
same(between(src('duels.js'),' function peerRow(',' function playHTML('),between(old('duels.js'),' function peerRow(',' function playHTML('),'Friends, match countdown/questions, score and result render unchanged');
same(src('duels.js').slice(src('duels.js').indexOf(' async function runSearch(')),old('duels.js').slice(old('duels.js').indexOf(' async function runSearch(')),'Code validation, requests, event handlers and lifecycle unchanged');
same(between(src('duels.js'),' function selection(',' function peerRow('),between(old('duels.js'),' function selection(',' function peerRow('),'Server-owned course/level and topic selections unchanged');
same(between(src('duels.js'),' function renderCounter(',' function bind('),between(old('duels.js'),' function renderCounter(',' function bind('),'Friend count and canonical deadline updates unchanged');
same(between(src('quests.js'),'(() => {','    function taskHTML('),between(old('quests.js'),'(() => {','    function taskHTML('),'Quest sync, reward reads, local day/week selection and start actions unchanged');
same(between(src('quests.js'),'    function xpHTML(','    const info='),between(old('quests.js'),'    function xpHTML(','    const info='),'Level and XP markup still use the same computed values');
const normalizedInfo=src('quests.js').replace('<summary aria-label="XP nasıl kazanılır?" title="XP nasıl kazanılır?">\'+StudyUI.icon(\'info\',16)+\'<span class="study-sr-only">XP nasıl kazanılır?</span></summary>','<summary>XP nasıl kazanılır?</summary>');
same(between(normalizedInfo,'    const info=','        page.innerHTML='),between(old('quests.js'),'    const info=','        page.innerHTML='),'XP guidance, real task counts/rewards/periods and validity calculations unchanged');
same(src('quests.js').slice(src('quests.js').indexOf("        page.querySelectorAll('[data-quest-period]')")),old('quests.js').slice(old('quests.js').indexOf("        page.querySelectorAll('[data-quest-period]')")),'Quest period, task start and sync handlers unchanged');

let learning=src('learning-path.js');
learning=learning.replace("        hero.insertAdjacentHTML('beforeend',window.StudyUI?.art('learning-trail') || '');\n",'');
learning=learning.replace('summary.append(summaryCopy,bar); hero.append(summary);','summary.append(summaryCopy,bar); container.append(summary);');
learning=learning.replace("            heading.insertAdjacentHTML('afterbegin','<span class=\"lp-current-marker\" aria-hidden=\"true\">'+(window.Ico?.html('target',26) || '')+'</span>');\n",'');
learning=learning.replace('            heading.append(owl);','            heading.append(owl); activeSection.append(heading);');
learning=learning.replace('card.append(heading,lessonCopy(current,true));','card.append(lessonCopy(current,true));');
const newAccess="                if (status === 'locked') {\n                    const access = element('details','lp-access-note');\n                    access.append(element('summary','','Kilitli · Ön koşul'),element('p','lp-test-requirement',requirement(lesson)));\n                    copy.append(access);\n                }\n                row.append(element('span','lp-test-order',String(lesson.index)),icon,copy);";
const oldAccess="                if (status === 'locked') copy.append(element('p','lp-test-requirement',requirement(lesson)));\n                row.append(icon,copy);";
yes(learning.includes(newAccess),'Expected native prerequisite presentation');learning=learning.replace(newAccess,oldAccess);
same(learning,old('learning-path.js'),'Entire lesson model, order, access, attempts, 5/3 pass logic and callbacks unchanged after presentation normalization');
const link='    <link rel="stylesheet" href="screen-composition.css" data-app-style media="print" onload="this.media=\'all\';this.dataset.ready=\'1\'" onerror="this.dataset.failed=\'1\'">\n';
yes(src('index.html').includes(link),'New stylesheet uses the existing boot loader');same(src('index.html').replace(link,''),old('index.html'),'Only one stylesheet registration in HTML; all original page/nav SVG and handlers unchanged');
const added="\nSHELL.push('screen-composition.css','bottom-navigation.css','ui-art-provenance-v92.json','assets/ui-v92/duel-friends.svg','assets/ui-v92/duel-orbit.svg','assets/ui-v92/quest-calendar.svg','assets/ui-v92/learning-trail.svg');\nif (!SHELL.includes('lydia-coin.svg')) SHELL.push('lydia-coin.svg');";
same(src('sw.js').replace("const CACHE = 'derskaydir-v92-screen-composition';","const CACHE = 'derskaydir-v90-brand-ui';").replace(added,''),old('sw.js'),'Service Worker changes only cache key and local presentation resources');
yes(!/\.rpc\(|fetch\(|localStorage\.setItem|StudyStorage\.setItem/.test(src('study-ui.js')),'Shared UI has no new server/storage/reward write path');
for(const name of ['inkwell-pair.png','mascot-owl.png','lydia-coin.svg'])same(fs.readFileSync(path.join(root,name)).toString('base64'),fs.readFileSync(path.join(base,name)).toString('base64'),'Original asset bytes: '+name);
const css=src('screen-composition.css');yes(!/--nav-(height|total)\s*:/.test(css),'Navigation dimensions not changed');yes(!/#(?:reels-page|single-note-container)\b/.test(css),'Feed content not selected');
yes(!/#(?:7156e8|a48bff|eee8ff|ff9caa|ff806b)\b/i.test(css),'No previous purple/pink palette');
const art=JSON.parse(src('ui-art-provenance-v92.json'));
for(const a of art.assets){same(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,a.file))).digest('hex'),a.sha256,'New original SVG provenance '+a.file);yes(a.sourceUrl===null&&a.kind==='Original code-authored decorative SVG','No external media or mascot substitution');}
const skip=new Set(['node_modules','www','.git','build','.gradle','.temp','.idea']);
function walk(d,prefix=''){const rows=[];for(const e of fs.readdirSync(d,{withFileTypes:true})){if(skip.has(e.name)||e.isSymbolicLink())continue;const name=prefix+e.name;if(e.isDirectory())rows.push(...walk(path.join(d,e.name),name+'/'));else rows.push(name);}return rows;}
const allowed=new Set(['AGENTS.md','BRAND-CONTRACT.md','duels.js','quests.js','learning-path.js','study-ui.js','index.html','sw.js']);
const modified=[],removed=[];let preserved=0;
for(const name of walk(base)){if(!fs.existsSync(path.join(root,name))){removed.push(name);continue;}if(fs.readFileSync(path.join(root,name)).equals(fs.readFileSync(path.join(base,name))))preserved++;else{modified.push(name);yes(allowed.has(name),'Unexpected inherited file modification: '+name);}}
same(removed.length,0,'No file or user content removed');
const output={passed:true,checks,modified,preservedInheritedFiles:preserved,removed,newOriginalSVGs:art.assets.length,newMascots:0,originalOwlRestoration:'Deferred by prior explicit owner choice; not reactivated',liveRequests:0,liveWrites:0,scope:'Existing Node source/region comparisons and original asset hashes; browser geometry is separate'};
fs.mkdirSync(path.join(root,'verification-v92'),{recursive:true});fs.writeFileSync(path.join(root,'verification-v92/contracts.json'),JSON.stringify(output,null,2)+'\n');console.log(JSON.stringify(output));
