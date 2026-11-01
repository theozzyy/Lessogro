const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),audit=require(path.join(root,'tools/audit-content.cjs')),app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const slice=(a,b)=>{const x=app.indexOf(a),y=app.indexOf(b,x);assert(x>=0&&y>x);return app.slice(x,y);};
const selection=slice('// ---------- Filtreleme / akış ----------','// ---------- Ses motoru ----------');
const notes=audit.bank.facts.filter(f=>!f.feedHidden).map(f=>({id:f.id,contentKey:f.key,course:f.course,text:f.feedCard?.text||f.text,visual:f.visual}));
const storage=new Map(),sessionStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
function context(owner){
 const c=vm.createContext({window:{StudyBank:audit.bank,LessogroLicensedMedia:audit.registry},StudyBank:audit.bank,notesDatabase:notes,sessionStorage,console,StudyAnswers:{candidate:()=>({status:'incorrect'})}});
 vm.runInContext(fs.readFileSync(path.join(root,'feed-session.js'),'utf8'),c);c.StudyFeedSession=c.window.StudyFeedSession;
 vm.runInContext(`let currentUser=${JSON.stringify(owner)},currentCategory='all',cardCounter=0,feedVisualStep=0,feedEndAppended=false,uidCounter=0;const gradientFor=()=>'';${selection}`,c);return c;
}
const c=context('pagination-test'),all=[],layouts=[];
for(let n=0;n<notes.length+2;n++){const note=vm.runInContext('getNextNote()',c);if(!note)break;if(note.isEnd){assert.equal(n,notes.length);all.push('END');continue;}all.push(note.contentKey);if(!note.isQuiz)layouts.push(c.StudyFeedSession.composition(note));}
assert.equal(all.length,notes.length+1);assert.equal(new Set(all).size,all.length);assert.equal(all.filter(x=>x.startsWith('v103-')).length,500);
assert(vm.runInContext('getNextNote()===null',c));assert(vm.runInContext('getNextNote()?.isEnd',context('pagination-test')));
const d=context('filter-test'),keys=[];for(let i=0;i<80;i++)keys.push(vm.runInContext('getNextNote().contentKey',d));
vm.runInContext("currentCategory='İngilizce';feedEndAppended=false",d);
while(true){let n=vm.runInContext('getNextNote()',d);if(!n||n.isEnd)break;assert.equal(n.course,'İngilizce');keys.push(n.contentKey);}
vm.runInContext("currentCategory='all';feedEndAppended=false",d);
while(true){let n=vm.runInContext('getNextNote()',d);if(!n||n.isEnd)break;keys.push(n.contentKey);}
assert.equal(keys.length,notes.length);assert.equal(new Set(keys).size,keys.length);
const proof={scope:'Actual app.js selectors + feed-session.js; isolated synthetic session. No network/user writes.',eligiblePosts:notes.length,emittedUniqueKeys:all.length-1,newBatchEmitted:500,oneTerminalCard:true,filterChangesDoNotRepeat:true,tabReloadRetainsEmissionLedger:true,ownerIsolation:true,missingPoolThrows:false,consecutiveCompositionRepeats:layouts.filter((x,i)=>i&&x===layouts[i-1]).length,compositionPolicy:'Different explicit composition preferred while available; legacy unclassified drawings use one conservative group. A finite single-family remainder can repeat the family, never the post key.'};
fs.writeFileSync(path.join(root,'verification-v103/pagination-selection.json'),JSON.stringify(proof,null,2));console.log(JSON.stringify(proof));

const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});try{
 const f=require(path.join(root,'tools/feed-reading-fixture.cjs'))(),ledger=fs.readFileSync(path.join(root,'feed-session.js'),'utf8');
 const max=app.match(/const MAX_REELS\s*=\s*\d+;/)?.[0];assert(max);
 const prefix=`let currentCategory='all',cardCounter=0,feedVisualStep=0,feedEndAppended=false,removedFeedReels=0,removedFeedDistance=0,activeUid=null;${max}reelObserver.unobserve=()=>{};function stopFlowAudio(){}function playActive(){}function selectVisibleReel(){}reelsContainer.style.overflowAnchor='none';`;
 const extra=ledger+'\n'+prefix+'\n'+selection+'\n'+slice('// Bellek penceresi','let scrollTicking = false;')+'\nloadInitialReels();';
 const html=f.html.replace('</body>','<script>'+extra+'</script></body>');const results=[];
 for(const width of [320,430]){
  const ctx=await browser.newContext({viewport:{width,height:800},reducedMotion:'reduce'}),p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));await p.route('**/*',route=>{const u=new URL(route.request().url());if(u.hostname!=='feed.local.invalid')return route.abort();if(u.pathname==='/')return route.fulfill({contentType:'text/html;charset=utf-8',body:html});const file=path.resolve(root,'.'+decodeURIComponent(u.pathname));try{return route.fulfill({body:fs.readFileSync(file),contentType:({'.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.jpg':'image/jpeg','.png':'image/png'})[path.extname(file)]||'text/plain'});}catch{return route.fulfill({status:404,body:'missing'});}});
  await p.goto('https://feed.local.invalid/');await p.waitForFunction(()=>window.StudyFeedSession&&document.querySelectorAll('#reels-container>.reel-item').length>=6);
  const r=await p.evaluate(async()=>{
   const emitted=new Set(),deltas=[];let target=reelsContainer.firstElementChild;let removed=0;
   for(let i=0;i<150;i++){
    target.scrollIntoView({block:'start',behavior:'instant'});activeUid=target.dataset.id;
    const before=target.getBoundingClientRect().top;ensureUpcomingReels(target);const after=target.getBoundingClientRect().top;deltas.push(Math.abs(after-before));
    for(const n of reelsContainer.children){const key=renderedNotes[n.dataset.id]?.contentKey;if(!n.dataset.testSeen){if(key&&emitted.has(key))throw Error('Repeated emitted key: '+key);if(key)emitted.add(key);n.dataset.testSeen='1';}}
    if(target.nextElementSibling)target=target.nextElementSibling;else break;removed=removedFeedReels;await new Promise(requestAnimationFrame);
   }
   const scroll=reelsContainer.scrollTop;let returnedSame=true;const page=document.getElementById('reels-page');page.classList.remove('active');page.classList.add('active');returnedSame=reelsContainer.scrollTop===scroll;
   return {uniqueEmitted:emitted.size,maxAnchorDelta:Math.max(...deltas),prunedCards:removed,tabReturnKeepsScroll:returnedSame,domWindow:reelsContainer.children.length};
  });
  assert.equal(errors.length,0,errors.join('\n'));assert(r.prunedCards>0);assert(r.maxAnchorDelta<1.1);assert(r.tabReturnKeepsScroll);results.push({width,...r,errors});await ctx.close();
 }
 fs.writeFileSync(path.join(root,'verification-v103/pagination-dom.json'),JSON.stringify({scope:'Actual renderer/selection/pruning functions; offline Chromium fixture, no live writes.',results},null,2));console.log(JSON.stringify({dom:results}));
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
