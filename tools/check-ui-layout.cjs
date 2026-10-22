'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.resolve(process.env.UI_CHECK_OUTPUT||path.join(root,'verification-v75'));
fs.mkdirSync(path.join(out,'screens'),{recursive:true});
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const exported=`
window.Ui75Check={
 select(course){StudyScope.set({course,level:''});showPath();selection={course,unit:'',topic:'',level:''};refreshSelection();},
 question(key,kind){const f=StudyBank.facts.find(f=>f.key===key),q=makeQ({f,i:f.key},kind);S={q,questions:[q],total:5,practice:true,chars:[],start:0,done:0,first:0,retryOk:0,history:[],queue:[],user:me(),economyOwner:economyOwner(),testId:'local-only',clientId:'local-only'};setView('quiz');drawQuestion(q);return {kind:q.kind,word:q.word,opts:q.opts};},
 bank(){return StudyBank.facts.filter(StudyBank.valid).map(f=>({key:f.key,course:f.course,stem:!!f.questionStem,word:f.blank}));},
 state:()=>({kind:S?.q?.kind,status:S?.q?.status,word:S?.q?.word}),
 path:showPath
};
`;
function routeSource(name){
 let s=read(name);
 if(name==='app.js')s=s.replace("document.addEventListener('DOMContentLoaded',startApplication,{once:true});","window.Ui75OfflineBoot=startApplication;");
 if(name==='cloze.js'){const i=s.lastIndexOf('\ninit();');assert(i>0);s=s.slice(0,i)+exported+s.slice(i);}
 if(name==='profile-frames.js')s=s.replace('    window.ProfileFrames=Object.freeze',`    window.Ui75FrameFixture={show(){mount();owner='00000000-0000-4000-8000-000000000001';inventory=readInventory({schemaVersion:46,ownerId:owner,frames:[{id:'monthly:2026-10:rank:1',rank:1,month:'2026-10',seasonNumber:1,seasonName:'Sezon 1'},{id:'monthly:2026-09:rank:2',rank:2,month:'2026-09',seasonNumber:2,seasonName:'Sezon 2'}],equippedFrameId:null},owner);renderAvatar();},clear(){owner=null;inventory=null;renderAvatar();}};\n    window.ProfileFrames=Object.freeze`);
 return s;
}
async function run(){
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
 const report={testedAtUTC:new Date().toISOString(),browser:browser.version(),scope:'Yerel Chrome; gerçek index/renderer/stiller/içerikler; ağ ve oturum açılışı yalıtıldı. Lig yerleşimi açıkça sentetik kontrol verisidir, uygulamaya veri eklenmez. Fiziksel cihaz/canlı hesap kontrolü değildir.',viewports:[],errors:[],blockedExternalRequests:0,serverWrites:0};
 try{
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),p=await context.newPage();
 p.on('pageerror',e=>report.errors.push(e.message));
 await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='ui.local.invalid'){report.blockedExternalRequests++;return r.abort();}if(r.request().method()!=='GET')throw Error('Unexpected write in UI fixture');let f=decodeURIComponent(u.pathname);if(f==='/')f='/index.html';const name=path.resolve(root,'.'+f);if(!name.startsWith(root+path.sep)||!fs.existsSync(name)||!fs.statSync(name).isFile())return r.fulfill({status:404,body:'Not a local UI file'});return r.fulfill({body:['app.js','cloze.js','profile-frames.js'].includes(path.basename(name))?routeSource(path.basename(name)):fs.readFileSync(name),contentType:({'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4','.vtt':'text/vtt'})[path.extname(name)]||'application/octet-stream'});});
 await p.goto('https://ui.local.invalid/');await p.waitForFunction(()=>window.Ui75Check && typeof loadInitialReels==='function');
 await p.evaluate(()=>{currentUser='_guest';loadUserState();checkUserSetup();loadProfilePic();updateProfileUI();loadInitialReels();StudyBoot.ready();});
 await p.waitForTimeout(350);const skip=p.getByRole('button',{name:'Şimdi değil',exact:true});if(await skip.count())await skip.last().click();
 async function settle(){await p.waitForTimeout(180);}
 async function bounds(name){const b=await p.evaluate(()=>{const nav=document.querySelector('.bottom-nav'),page=document.querySelector('.page.active'),r=page.getBoundingClientRect(),n=nav.getBoundingClientRect();return {windowWidth:innerWidth,scrollWidth:document.documentElement.scrollWidth,pageWidth:page.scrollWidth,clientWidth:page.clientWidth,navTop:n.top,pageBottom:r.bottom,navOverflow:nav.scrollHeight>nav.clientHeight+2};});assert(b.scrollWidth<=b.windowWidth+1,name+': horizontal page overflow');assert(b.pageWidth<=b.clientWidth+1,name+': horizontal panel overflow');assert(!b.navOverflow,name+': navigation labels cut off');return b;}
 async function shot(name,width,theme){await p.screenshot({path:path.join(out,'screens',`${name}-${width}-${theme}.png`)});}
 const bank=await p.evaluate(()=>Ui75Check.bank()),mcKey='v74-en-b2-u04-q01',clozeKey=bank.find(f=>f.course==='Biyoloji'&&!f.stem&&String(f.word).length>5&&String(f.word).length<10).key;
 const period={id:'fixture-week',startAt:'2026-10-19T00:00:00Z',endAt:'2026-10-26T00:00:00Z',status:'closed',seasonNumber:1,awardsEnabled:false};
 const rows=Array.from({length:10},(_,i)=>({rank:i+1,username:'kontrol_'+(i+1),ownerId:'fixture-'+i,score:100-i*7}));
 const board={schemaVersion:46,scope:'league',source:'cache',period,rows,me:rows[5],league:'Meraklı',players:rows.length,archives:[],tieRule:'Yerel yerleşim kontrolü; canlı lig verisi değildir.'};
 for(const [width,height] of [[320,568],[360,800],[390,844],[430,932]])for(const theme of ['dark','light']){
  await p.setViewportSize({width,height});await p.evaluate(t=>StudyPreferences.setTheme(t),theme);await settle();const item={width,height,theme};
  await p.getByRole('button',{name:'Profil',exact:true}).click();await settle();item.profile=await bounds('profile');assert.equal(await p.locator('#nav-profile').getAttribute('aria-current'),'page');
  for(const tab of ['profile-liked-tab','profile-saved-tab','profile-my-posts-tab']){await p.locator('#'+tab).click();assert.equal(await p.locator('#'+tab).getAttribute('aria-selected'),'true');}
  if(theme==='light')assert.notEqual(await p.locator('.profile-masthead>[data-wordmark]').evaluate(e=>getComputedStyle(e).backgroundColor),'rgba(0, 0, 0, 0)','White wordmark must have a contrasting surface');
  await shot('profile',width,theme);
  await p.getByRole('button',{name:'Ayarları aç'}).click();await settle();assert.equal(await p.locator('#settings-modal .settings-group').count(),6);assert.equal(await p.locator('#settings-modal .settings-option').count(),12);
  const stored=await p.evaluate(()=>({effects:StudyPreferences.get().effects,theme:StudyPreferences.get().theme}));await p.locator('#pref-effects-toggle').click();assert.equal(await p.evaluate(()=>StudyPreferences.get().effects),!stored.effects);await p.locator('#pref-effects-toggle').click();
  assert.equal(await p.locator('#pref-theme-'+theme).getAttribute('aria-pressed'),'true');
  item.settings=await p.locator('#settings-modal').evaluate(e=>({width:e.scrollWidth,client:e.clientWidth,bottom:e.getBoundingClientRect().bottom,nav:document.querySelector('.bottom-nav').getBoundingClientRect().top}));assert(item.settings.width<=item.settings.client+1);assert(item.settings.bottom<=item.settings.nav+1);
  await shot('settings',width,theme);await p.keyboard.press('Escape');assert(!(await p.locator('#settings-modal').evaluate(e=>e.classList.contains('active'))));assert.equal(await p.evaluate(()=>document.activeElement.getAttribute('aria-label')),'Ayarları aç');
  await p.locator('.profile-empty-action').click();assert.equal(await p.locator('.page.active').getAttribute('id'),'add-page');assert(await p.locator('#nav-add').evaluate(e=>e.classList.contains('active')));item.addPreserved=true;
  await p.getByRole('button',{name:'Öğren',exact:true}).click();await p.evaluate(()=>Ui75Check.select('Matematik'));await settle();item.learn=await bounds('learn');assert(await p.locator('.lp-test-rule').count());assert((await p.locator('.lp-test-locked').count())>0);await shot('learn',width,theme);
  const q=await p.evaluate(k=>Ui75Check.question(k,'mc'),mcKey);await settle();assert.equal(q.kind,'mc');assert.equal(await p.locator('#cz-step').innerText(),'Soru 1/5');assert.equal(await p.locator('#cz-mc .cz-opt').count(),4);
  const option=p.locator('#cz-mc .cz-opt').filter({hasText:q.word});assert.equal(await option.count(),1);await option.click();assert(await option.evaluate(e=>e.classList.contains('is-selected')));assert(!(await p.locator('#cz-check').isDisabled()));item.quiz=await bounds('quiz');
  await p.locator('#cz-stage').evaluate(e=>{e.scrollTop=0;});await settle();await shot('test',width,theme);
  await p.locator('#cz-check').scrollIntoViewIfNeeded();assert(await p.locator('#cz-check').isVisible());item.quizMainScrollReachesCheck=true;
 const typed=await p.evaluate(k=>Ui75Check.question(k,'cloze'),clozeKey);await settle();assert.equal(typed.kind,'cloze');item.typedQuestionVisible=await p.locator('#cz-cloze').isVisible();assert(item.typedQuestionVisible);if(await p.locator('#cz-answer-text').isVisible())await p.locator('#cz-answer-text').fill(typed.word);else await p.keyboard.type(typed.word);assert(!(await p.locator('#cz-check').isDisabled()));item.typedInputWorks=true;await bounds('typed question');
  await p.evaluate(()=>Ui75Check.path());await p.locator('#cz-tab-board').click();await settle();
  await p.evaluate(async data=>{await League.render(document.getElementById('cz-board'),'_guest',async()=>data,{scope:'league',liveState:'offline'});},board);await settle();item.league=await bounds('league');assert.equal(await p.locator('.lg-podium>.lg-podium-place').count(),3);assert.equal(await p.locator('.lg-my-position .cz-row').count(),0);
  const ranks=await p.locator('.lg-podium-position').allTextContents();assert.deepEqual(ranks,['1','2','3']);await shot('league-fixture',width,theme);
  await p.getByRole('button',{name:'Ana sayfa (yenile)',exact:true}).click();await settle();item.feed=await bounds('feed');await shot('feed',width,theme);
  report.viewports.push(item);
 }
 // Font enlargement: the existing page scroller keeps actual controls reachable.
 report.largeText=[];
 for(const font of [24,32]) {
  await p.setViewportSize({width:320,height:740});await p.evaluate(n=>{document.documentElement.style.fontSize=n+'px';StudyPreferences.setTheme('light');},font);await p.getByRole('button',{name:'Profil',exact:true}).click();await settle();await bounds('profile large text '+font);await p.getByRole('button',{name:'Ayarları aç'}).click();await settle();
  const metrics={rootFont:font,width:320,settingsHorizontalOverflow:await p.locator('#settings-modal').evaluate(e=>e.scrollWidth>e.clientWidth+1)};assert(!metrics.settingsHorizontalOverflow);report.largeText.push(metrics);await shot('settings-large-text-'+font,320,'light');await p.keyboard.press('Escape');
 }
 await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'));
 const pass=await p.evaluate(()=>Array.from({length:6},(_,n)=>({correct:n,passes:StudyLessons.passes({total:5,done:5,first:n,retryOk:0})})));assert.deepEqual(pass.map(x=>x.passes),[false,false,false,true,true,true]);report.threshold=pass;
 report.progression=await p.evaluate(()=>{const l=StudyLessons.unitsFor('Tarih')[0].lessons[0],other=StudyLessons.unitsFor('Tarih')[0].lessons[1],keys=l.factKeys.slice(0,5),p={pendingFailure:{lessonId:l.id,testId:'lesson:'+l.id,policyVersion:'v53',correct:2,questions:keys.map(key=>({key,kind:'cloze'}))}};const failed={lessonId:l.id,ended:true,total:5,done:5,first:2,retryOk:0,clientId:'ui75-local-fail',pts:0};const rejected=StudyLessons.complete(p,l,failed)===false;const old={lessons:{[l.id]:{completed:true,total:5,done:5,correct:2}}};return {failureRejected:rejected,noCompletion:!p.lessons,sameLessonAvailable:StudyLessons.state(l,p)==='retry',followingAvailable:StudyLessons.state(other,p)==='next',sameFiveKeys:StudyLessons.pendingFailure(p).questions.map(q=>q.key).join('|')===keys.join('|'),oldCompletedRecordPreserved:StudyLessons.state(l,old)==='completed'};});assert(Object.values(report.progression).every(Boolean));
 const lessons=await p.evaluate(()=>StudyLessons.courses.flatMap(c=>StudyLessons.unitsFor(c).flatMap(u=>u.lessons)).map(l=>({id:l.id,pool:l.factKeys.length,session:StudyBank.take('ui75-contract::'+l.id,l.facts,5,'_guest').length})));assert(lessons.every(l=>l.pool>=5&&l.session===5));report.fiveQuestionLessons=lessons.length;report.legacyPoolsOverFive=lessons.filter(l=>l.pool>5).length;
 const fileChooser=p.waitForEvent('filechooser');await p.locator('.profile-pic-wrapper').click();assert(await fileChooser);report.avatarFileChooserPreserved=true;
 await p.evaluate(()=>Ui75FrameFixture.show());assert(await p.locator('.profile-earned').isVisible());assert.equal(await p.locator('.profile-earned-card').count(),2);await bounds('earned frame preview');await shot('profile-earned-fixture',320,'light');await p.evaluate(()=>Ui75FrameFixture.clear());assert(!(await p.locator('.profile-earned').isVisible()));report.earnedFramesPreview={onlyInventoryFrames:true,fixtureCount:2,clearedOnNoInventory:true};
 assert.equal(report.errors.length,0,JSON.stringify(report.errors));fs.writeFileSync(path.join(out,'ui-check.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({viewports:report.viewports.length,largeText:report.largeText,fiveQuestionLessons:report.fiveQuestionLessons,threshold:pass,errors:report.errors,blockedExternalRequests:report.blockedExternalRequests}));
 }finally{await browser.close();}
}
run().catch(e=>{console.error(e.stack);process.exitCode=1;});

