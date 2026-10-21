'use strict';
// Gerçek kart renderer'ı ve yerel stiller. Auth/rapor RPC'si yalnız test stub'ıdır.
const fs=require('fs'),path=require('path'),assert=require('assert');
let chromium;try{({chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'));}catch{throw Error('Playwright gerekli. PLAYWRIGHT_MODULE ile mevcut kurulumun mutlak yolunu belirtin.');}
const {root,html}=require('./feed-reading-fixture.cjs')();
const sizes=[[320,568],[320,740],[360,800],[390,844],[508,907],[520,907],[844,390],[1280,900]];
const out=path.resolve(process.env.FEED_CHECK_OUTPUT||path.join(root,'verification-v72'));
const norm=s=>String(s).replace(/\s+/g,' ').trim();
async function run(){
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
 const results=[],errors=[];fs.mkdirSync(out,{recursive:true});
 try{for(const [width,height] of sizes){
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,reducedMotion:'reduce'}),p=await context.newPage();
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',route=>{
   const url=new URL(route.request().url());if(url.hostname!=='feed.local.invalid')return route.abort();
   if(url.pathname==='/')return route.fulfill({contentType:'text/html;charset=utf-8',body:html});
   const file=path.resolve(root,'.'+decodeURIComponent(url.pathname));if(!file.startsWith(root+path.sep))return route.abort();
   try{return route.fulfill({body:fs.readFileSync(file),contentType:({'.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.mp4':'video/mp4','.vtt':'text/vtt'})[path.extname(file)]||'application/octet-stream'});}catch{return route.fulfill({status:404,body:'Missing local asset'});}
  });
  await p.goto('https://feed.local.invalid/');await p.waitForFunction(()=>window.LessogroFeedReading);
  await p.evaluate(()=>{
   // Sağ kenara uzaklığı ölç: mevcut yatay görünüm açık okumada kabuğu genişletir.
   window.actionGeometry=r=>{const rail=r.querySelector(':scope > .actions'),bounds=r.getBoundingClientRect(),buttons=[...rail?.querySelectorAll('.action-btn')||[]],copy=[...r.querySelectorAll('.note-content,.feed-read-more,.music-info,.img-credit')];const clear=buttons.every(n=>{const a=n.getBoundingClientRect();return copy.every(m=>{const b=m.getBoundingClientRect();return !b.width||!b.height||a.left>=b.right||a.right<=b.left||a.top>=b.bottom||a.bottom<=b.top;});});return {owned:!!rail&&rail.offsetParent===r,clear,position:rail&&getComputedStyle(rail).position,boxes:rail?[rail,...buttons].map(n=>{const b=n.getBoundingClientRect();return [bounds.right-b.right,b.y-bounds.y,b.width,b.height];}):[]};};
   window.sameActions=(a,b)=>a.owned&&b.owned&&a.clear&&b.clear&&a.position==='absolute'&&b.position==='absolute'&&a.boxes.length===5&&b.boxes.length===5&&a.boxes.every((box,i)=>box.every((n,j)=>Math.abs(n-b.boxes[i][j])<.5));
  });
  await p.evaluate(()=>mountDeck(true));await p.waitForTimeout(100);
  const card=p.locator('#reels-container>.reel-item').first(),more=card.locator('.feed-read-more');
  const geometry=()=>card.evaluate(r=>({height:r.getBoundingClientRect().height,total:r.parentElement.scrollHeight,scroll:r.parentElement.scrollTop,font:parseFloat(getComputedStyle(r.querySelector('.note-content')).fontSize),actions:actionGeometry(r)}));
  const closed=await geometry();await more.click();await p.waitForTimeout(100);const open=await geometry();
  assert.equal(open.height,closed.height);assert.equal(open.total,closed.total);assert.equal(open.scroll,closed.scroll);assert(open.font<closed.font);
  assert(await p.evaluate(([a,b])=>sameActions(a,b),[closed.actions,open.actions]),`Action rail moved on expand: ${width}x${height}`);
  assert.equal(await card.getAttribute('data-reading-fit'),'fit');
  await p.screenshot({path:path.join(out,`reading-${width}-${height}.png`)});
  await more.click();const collapsed=await geometry();assert.equal(collapsed.font,closed.font);assert.equal(collapsed.scroll,closed.scroll);
  assert(await p.evaluate(([a,b])=>sameActions(a,b),[closed.actions,collapsed.actions]),`Action rail moved on collapse: ${width}x${height}`);
  await more.click();await p.mouse.move(width/2,height*.55);await p.mouse.wheel(0,600);await p.waitForTimeout(350);const wheel=await p.evaluate(()=>reelsContainer.scrollTop);assert(wheel>100);
  let touchMoved=null;
  if(width<600){await p.evaluate(()=>reelsContainer.scrollTo({top:0,behavior:'instant'}));await p.waitForFunction(()=>Math.abs(reelsContainer.scrollTop)<1);await p.waitForTimeout(350);const cdp=await context.newCDPSession(p);const start=(height-66)*.88,end=(height-66)*.12;for(let i=0;i<=16;i++){await cdp.send('Input.dispatchTouchEvent',{type:i?'touchMove':'touchStart',touchPoints:[{x:width*.4,y:start+(end-start)*i/16}]});await p.waitForTimeout(22);}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(350);touchMoved=await p.evaluate(()=>reelsContainer.scrollTop);assert(touchMoved>80,JSON.stringify({width,height,touchMoved}));}
  await p.evaluate(()=>reelsContainer.scrollTo({top:0,behavior:'instant'}));await p.waitForTimeout(250);
  const actions=card.locator('.action-btn');await actions.nth(0).click();await actions.nth(2).click();
  assert.equal((await p.evaluate(()=>fixtureState().liked)).length,1);assert.equal((await p.evaluate(()=>fixtureState().saved)).length,1);
  await actions.nth(1).click();assert(await p.locator('#comments-modal').evaluate(n=>n.classList.contains('active')));await p.locator('#comments-modal button').click();await actions.nth(3).click();assert(await p.evaluate(()=>!!window.sharedNote));
  // Gerçek tıklama hedefleri iki durumda da erişilebilir; sunucu çağrıları fixture ile yalıtılır.
  for(const expanded of [false,true]){
   if(await more.getAttribute('aria-expanded')!==String(expanded))await more.click();
   const liked=(await p.evaluate(()=>fixtureState().liked)).length,saved=(await p.evaluate(()=>fixtureState().saved)).length;
   await actions.nth(0).click();await actions.nth(2).click();assert.notEqual((await p.evaluate(()=>fixtureState().liked)).length,liked);assert.notEqual((await p.evaluate(()=>fixtureState().saved)).length,saved);
   await actions.nth(1).click();assert(await p.locator('#comments-modal').evaluate(n=>n.classList.contains('active')));await p.locator('#comments-modal button').click();await p.evaluate(()=>window.sharedNote=null);await actions.nth(3).click();assert(await p.evaluate(()=>!!window.sharedNote));
  }
  await card.locator('.safety-menu').click();const menu=p.locator('.safety-options');await menu.getByRole('menuitem',{name:'Bu içeriği bildir',exact:true}).click();
  const sheet=p.locator('.safety-report-dialog[open]');assert.equal(await sheet.getAttribute('data-content-target'),await card.evaluate(r=>'fact:'+renderedNotes[r.dataset.id].contentKey));await p.keyboard.press('Escape');assert.equal(await p.evaluate(()=>reportCalls.length),0);
  await more.click();await p.evaluate(()=>document.activeElement.blur());await p.keyboard.press('ArrowDown');await p.waitForFunction(()=>reelsContainer.scrollTop>=reelsContainer.clientHeight-1);await p.waitForFunction(()=>document.querySelector('#reels-container .feed-read-more').getAttribute('aria-expanded')==='false');
  assert(await p.evaluate(()=>{const next=reelsContainer.children[1],button=next.querySelector('.actions .action-btn'),b=button.getBoundingClientRect();return button.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))&&actionGeometry(next).owned;}),'Actions must belong to the next visible card');
  await p.evaluate(()=>reelsContainer.scrollTo({top:0,behavior:'instant'}));await p.waitForTimeout(250);await more.click();
  const resized=width<600?{width:360,height:800}:{width:1024,height:768};await p.setViewportSize(resized);await p.waitForTimeout(250);
  assert.equal(await card.getAttribute('data-reading-fit'),'fit');assert.equal((await geometry()).height,await p.evaluate(()=>reelsContainer.clientHeight));assert(Math.abs((await geometry()).scroll)<1);
  await p.setViewportSize({width,height});await p.waitForTimeout(200);await more.click();assert.equal(await more.getAttribute('aria-expanded'),'false');
  // Her gerçek ders, aynı bileşende açılır. En uzun metinle sınırlı değildir.
  const count=await p.evaluate(()=>notesDatabase.length),failures=[];let checked=0,expanded=0,minFont=Infinity;
  for(let offset=0;offset<count;offset+=24){
   const batch=await p.evaluate(async offset=>{
    reelsContainer.replaceChildren();const notes=notesDatabase.slice(offset,offset+24);notes.forEach(n=>createReelElement(n));reelsContainer.scrollTop=0;LessogroFeedReading.refresh();await new Promise(requestAnimationFrame);
    return notes.map((note,i)=>{const r=reelsContainer.children[i],button=r.querySelector('.feed-read-more');if(button.hidden)return {key:note.contentKey,skipped:true};const before={h:r.clientHeight,total:reelsContainer.scrollHeight,scroll:reelsContainer.scrollTop,actions:actionGeometry(r)};button.click();
     const body=r.querySelector('.feed-copy-full'),area=r.querySelector('.content-area'),bounds=r.getBoundingClientRect(),full=body.getBoundingClientRect(),rect=area.getBoundingClientRect();
     const original=[note.intro&&!note.text.startsWith(note.intro)?note.intro:'',note.text].filter(Boolean).join('\n\n');
     const footer=r.querySelector('.feed-reading-footer').getBoundingClientRect();
     const row={key:note.contentKey,fit:r.dataset.readingFit,font:parseFloat(getComputedStyle(body).fontSize),text:[...body.children].map(n=>n.textContent).join('\n\n'),original,height:r.clientHeight,before,total:reelsContainer.scrollHeight,scroll:reelsContainer.scrollTop,stableActions:sameActions(before.actions,actionGeometry(r)),within:rect.top>=bounds.top+parseFloat(r.style.getPropertyValue('--feed-copy-header'))+48+7 && full.bottom<=bounds.bottom-44,mediaHeight:parseFloat(r.style.getPropertyValue('--feed-copy-media-height')),nested:[body,body.parentElement,area,r].some(n=>/auto|scroll/.test(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1),horizontal:r.scrollWidth>r.clientWidth+1||footer.right>bounds.right+1||full.right>bounds.right-58};button.click();row.stableActions=row.stableActions&&sameActions(before.actions,actionGeometry(r));return row;
    });
   },offset);
   for(const r of batch){checked++;if(r.skipped)continue;expanded++;minFont=Math.min(minFont,r.font);if(!r.stableActions||r.fit!=='fit'||!r.within||r.nested||r.horizontal||r.height!==r.before.h||r.total!==r.before.total||r.scroll!==r.before.scroll||norm(r.text)!==norm(r.original))failures.push({...r,text:undefined,original:undefined});}
  }
  const videoRows=await p.evaluate(async()=>{
   reelsContainer.replaceChildren();const notes=LessogroFeedVideos.entries.map(entry=>({...notesDatabase.find(n=>n.contentKey===entry.key),lessonVideo:entry}));notes.forEach(n=>createReelElement(n));LessogroFeedReading.refresh();await new Promise(requestAnimationFrame);
   return notes.map((n,i)=>{const r=reelsContainer.children[i],b=r.querySelector('.feed-read-more'),before=actionGeometry(r);b.click();const v=r.querySelector('video'),result={key:n.contentKey,fit:r.dataset.readingFit,paused:v.paused,controls:v.controls,muted:v.muted,captions:!!v.querySelector('track[kind=captions]'),font:parseFloat(getComputedStyle(r.querySelector('.note-content')).fontSize),stableActions:sameActions(before,actionGeometry(r))};b.click();result.stableActions=result.stableActions&&sameActions(before,actionGeometry(r));return result;});
  });
  for(const r of videoRows)if(!r.stableActions||r.fit!=='fit'||!r.paused||!r.controls||!r.muted||!r.captions)failures.push(r);
  const result={viewport:{width,height},checked,expanded,minFont,wheel,touchMoved,noToggleJump:true,unchangedPanelHeight:true,stableActions:failures.every(r=>r.stableActions!==false),resizePreservesCard:true,keyboardNavigation:true,socialControlsBothStates:true,reportTargetPreserved:true,noLiveReportWritten:true,videoRows,failures};results.push(result);console.log(JSON.stringify({...result,videoRows:undefined,failures:failures.slice(0,4)}));await context.close();
 }
 const report={date:'2026-10-21',status:errors.length||results.some(r=>r.failures.length)?'FAIL':'PASS',scope:'Local Chromium actual renderer/styles. External requests blocked, no real ad, auth or server write. Not physical Android device verification.',results,errors};fs.writeFileSync(path.join(out,'feed-reading-check.json'),JSON.stringify(report,null,2)+'\n');assert.equal(report.status,'PASS',JSON.stringify({errors,failed:results.map(r=>({size:r.viewport,n:r.failures.length}))}));
 }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});

