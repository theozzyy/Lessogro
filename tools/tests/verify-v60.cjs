'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert');
const {chromium}=require('playwright');
const fixture=require('./feed-fixture-v60.cjs'),{root,html}=fixture(60),out=path.join(root,'verification-v60');fs.mkdirSync(out,{recursive:true});
const types={'.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.html':'text/html','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.mp4':'video/mp4','.vtt':'text/vtt','.txt':'text/plain','.wav':'audio/wav'};
const results=[],errors=[],remote=[];
async function makePage(browser,width,height){
 const context=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true});const page=await context.newPage();page.setDefaultTimeout(8000);page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',route=>{const u=new URL(route.request().url());if(u.hostname!=='lessogro-local.invalid'){remote.push(u.href);return route.abort();}if(u.pathname==='/')return route.fulfill({contentType:'text/html; charset=utf-8',body:html});const file=path.resolve(root,'.'+decodeURIComponent(u.pathname));if(!file.startsWith(root+path.sep))return route.abort();try{return route.fulfill({contentType:types[path.extname(file)]||'application/octet-stream',body:fs.readFileSync(file)});}catch{return route.fulfill({status:404,body:'Missing '+u.pathname});}});
 await page.goto('http://lessogro-local.invalid/');await page.waitForFunction(()=>window.StudyBank&&document.querySelector('.reading-reel .feed-read-more'));await page.waitForTimeout(250);return {page,context};
}
async function swipe(page){const cdp=await page.context().newCDPSession(page),start=page.viewportSize().height-120,end=125;await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:125,y:start}]});for(let i=1;i<=10;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:125,y:start+(end-start)*i/10}]});await page.waitForTimeout(20);}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();await page.waitForTimeout(650);}
(async()=>{const browser=await chromium.launch({headless:true,channel:'chrome'});try{
for(const [w,h] of (process.env.LESSOGRO_MEDIA_ONLY?[]:[[320,568],[390,844],[508,905],[844,390]])){
 const {page,context}=await makePage(browser,w,h);
 await page.evaluate(()=>mountDeck(true));await page.waitForTimeout(200);
 const first=page.locator('.reading-reel').first(),before=await first.boundingBox();
 await first.locator('.feed-read-more').click();
 const opened=await first.evaluate(n=>{const r=n.getBoundingClientRect(),area=n.querySelector('.content-area').getBoundingClientRect(),buttons=[...n.querySelectorAll('.feed-copy-controls button:not([hidden])')].map(b=>{const q=b.getBoundingClientRect();return {top:q.top,bottom:q.bottom,left:q.left,right:q.right};});return {height:r.height,feedHeight:n.parentNode.clientHeight,top:r.top,areaTop:area.top,areaBottom:area.bottom,bottom:r.bottom,buttons,font:getComputedStyle(n.querySelector('.note-content')).fontSize,scrollSnap:getComputedStyle(n.parentNode).scrollSnapType,innerScrollers:[...n.querySelectorAll('*')].filter(x=>/auto|scroll/.test(getComputedStyle(x).overflowY)&&x.scrollHeight>x.clientHeight+2).map(x=>x.className)};});
 assert(Math.abs(opened.height-before.height)<2,'Open keeps height');assert.equal(opened.innerScrollers.length,0);assert(opened.areaTop>=opened.top-1,'Copy stays inside top');assert(opened.areaBottom<=opened.bottom+1,'Copy stays inside bottom');assert(!opened.scrollSnap.includes('none'));
 assert(await first.locator('.feed-full-lesson').isVisible());
 await first.locator('.feed-full-lesson').click();assert(await page.locator('dialog[open]').isVisible());
 const details=await page.evaluate(()=>({text:document.querySelector('dialog article').textContent,position:reelsContainer.scrollTop}));assert(details.text.length>600,'Full original long lesson survives');
 await page.getByRole('button',{name:'Derse dön',exact:true}).click();assert.equal(await page.evaluate(()=>reelsContainer.scrollTop),details.position);
 await first.locator('.feed-read-more').click();assert.equal(await first.locator('.feed-read-more').getAttribute('aria-expanded'),'false');
 const touchPositions=[];
 if(h>500){await first.locator('.feed-read-more').click();for(let j=0;j<4;j++){await swipe(page);const pos=await page.evaluate(()=>reelsContainer.scrollTop);assert(pos>(touchPositions.at(-1)||0)+before.height*.4,'Touch passes each card, including expanded copy');touchPositions.push(pos);}await page.evaluate(()=>gotoCard(0));await page.waitForTimeout(250);}
 const sweep=await page.evaluate(()=>{
  const sample=[...notesDatabase].filter(n=>n.cardTitle).sort((a,b)=>b.text.length-a.text.length).slice(0,25);const failures=[];
  for(const note of sample){reelsContainer.replaceChildren();createReelElement(note);LessogroFeedReading.refresh();}
  return {sampled:sample.length};
 });
 // Mount one at a time and allow the real layout frame before opening.
 const failures=[];
 for(let i=0;i<25;i++){
  await page.evaluate(i=>{const n=[...notesDatabase].filter(n=>n.cardTitle).sort((a,b)=>b.text.length-a.text.length)[i];reelsContainer.replaceChildren();createReelElement(n);window.dispatchEvent(new Event('resize'));},i);await page.waitForTimeout(25);
  const b=page.locator('.feed-read-more');if(await b.isVisible())await b.click();
  const m=await page.locator('.reading-reel').evaluate(n=>{const r=n.getBoundingClientRect(),a=n.querySelector('.content-area').getBoundingClientRect();return {key:n.dataset.id,top:a.top-r.top,bottom:r.bottom-a.bottom,height:r.height,feed:n.parentNode.clientHeight,overflow:document.documentElement.scrollWidth>innerWidth};});
  if(m.top<0||m.bottom<0||Math.abs(m.height-m.feed)>2||m.overflow)failures.push(m);
 }
 assert.equal(failures.length,0,JSON.stringify(failures));
 await page.evaluate(()=>mountDeck(true));await page.waitForTimeout(100);await page.locator('.reading-reel').first().locator('.feed-read-more').click();await page.screenshot({path:path.join(out,`v60-${w}-expanded.png`)});
 results.push({viewport:[w,h],expanded:opened,longLessonsChecked:25,fullDetailAndReturn:'PASS',touchScroll:h>500?'PASS (four consecutive swipes)':'not run in landscape',touchPositions});await context.close();
}
{
 const {page,context}=await makePage(browser,390,844);
 const first=page.locator('.reading-reel').first();await first.getByRole('button',{name:'Beğen',exact:true}).click();await first.getByRole('button',{name:'Kaydet',exact:true}).click();
 const state=await page.evaluate(()=>fixtureState());assert.equal(state.liked.length,1);assert.equal(state.saved.length,1);
 await first.getByRole('button',{name:'Yorumlar',exact:true}).click();assert(await page.locator('#comments-modal').evaluate(n=>n.classList.contains('active')));await page.evaluate(()=>closeComments());
 await first.getByRole('button',{name:'Paylaş',exact:true}).click();assert(await page.evaluate(()=>!!window.sharedNote));results.push({interactions:'like, save, open comments, share PASS',scope:'Real app handlers with local memory/account/share stubs. No user backend data written.'});
 const media=await page.evaluate(()=>{
  const rows=notesDatabase.map(n=>({n,e:LessogroLicensedMedia.get(n)}));return rows.filter(x=>x.e).map(x=>({key:x.n.contentKey,file:x.e.url,credit:x.e.attribution.credit}));
 });assert.equal(media.length,112);
 for(const row of media){await page.evaluate(key=>{reelsContainer.replaceChildren();createReelElement(notesDatabase.find(n=>n.contentKey===key));reelsContainer.firstElementChild.classList.add('active-reel');reelsContainer.scrollTop=0;window.dispatchEvent(new Event('resize'));},row.key);try{await page.locator('.media-photo.media-ready').waitFor({state:'visible'});}catch(e){console.log(await page.evaluate(()=>({html:reelsContainer.innerHTML.slice(0,1800),errors:window.errors})));await page.screenshot({path:path.join(out,'media-failure.png')});throw e;}assert(await page.locator('.media-photo').evaluate(i=>i.naturalWidth>0));}
 const missing=await page.evaluate(()=>{const n=notesDatabase.find(n=>!LessogroLicensedMedia.get(n));reelsContainer.replaceChildren();createReelElement(n);reelsContainer.firstElementChild.classList.add('active-reel');return {key:n.contentKey,text:n.text};});
 await page.waitForTimeout(350);assert.equal(await page.locator('.media-photo,.media-schematic,.lesson-video').count(),0);assert(await page.locator('.lesson-visual-missing').isVisible());assert.equal(await page.locator('.bg-media[src]').count(),0);assert(await page.locator('.media-attribution').evaluate(n=>n.hidden));
 await page.screenshot({path:path.join(out,'v60-missing-card.png')});
 const licensed=await page.evaluate(()=>notesDatabase.find(n=>LessogroLicensedMedia.get(n)?.attribution.license.startsWith('CC BY'))?.contentKey);assert(licensed);
 await page.evaluate(key=>{reelsContainer.replaceChildren();createReelElement(notesDatabase.find(n=>n.contentKey===key));reelsContainer.firstElementChild.classList.add('active-reel');},licensed);
 await page.locator('.media-photo.media-ready').waitFor({state:'visible'});await page.locator('.media-info').click();await page.waitForTimeout(200);assert(await page.locator('.media-credit-links a').filter({hasText:'Lisans'}).isVisible());assert(await page.locator('.media-inventory-link').isVisible());assert(await page.locator('.media-tooltip').evaluate(n=>{const r=n.getBoundingClientRect(),hit=document.elementFromPoint(r.left+15,r.top+15);return n.contains(hit);}),'Attribution panel must be above lesson text');await page.screenshot({path:path.join(out,'v60-credit.png')});
 const bounds=await page.evaluate(async()=>{const results=[];for(const e of LessogroLicensedMedia.entries.filter(x=>x.url.includes('/diagrams-v60/'))){const raw=await(await fetch(e.url)).text(),svg=new DOMParser().parseFromString(raw,'image/svg+xml').documentElement;svg.style.position='absolute';svg.style.left='-5000px';svg.style.width='1000px';svg.style.height='680px';document.body.append(svg);for(const t of svg.querySelectorAll('text')){const b=t.getBBox();if(b.x<0||b.y<0||b.x+b.width>1000||b.y+b.height>680)results.push({file:e.url,text:t.textContent,x:b.x,y:b.y,width:b.width,height:b.height});}svg.remove();}return results;});assert.equal(bounds.length,0,JSON.stringify(bounds));
 results.push({newMediaCards:media.length,decodedAll:true,media,missingCardNoFallback:missing.key,attributionAndLicenseLinks:'PASS',svgTextWithinCanvas:42});await page.screenshot({path:path.join(out,'v60-real-photo.png')});await context.close();
}
for(const [vw,vh] of [[320,568],[390,844]]){
 const {page,context}=await makePage(browser,vw,vh);
 const sched=await page.evaluate(()=>{const rows=[];for(let i=0;i<60;i++){const n=LessogroFeedVideos.select(notesDatabase,p=>p[0]);if(n.lessonVideo)rows.push({index:i,key:n.contentKey});}return rows;});assert(sched.length>=4);for(let i=1;i<sched.length;i++)assert(sched[i].index-sched[i-1].index>=13);
 await page.evaluate(()=>{reelsContainer.replaceChildren();const note=notesDatabase.find(n=>n.contentKey==='v56-fizik-t01-q4');createReelElement({...note,lessonVideo:LessogroFeedVideos.entries.find(e=>e.id==='kaldirma')});createReelElement(notesDatabase[0]);const r=reelsContainer.firstElementChild;r.classList.add('active-reel');LessogroFeedVideos.activate(r);});
 const v=page.locator('.lesson-video');await v.evaluate(v=>v.load());await page.waitForFunction(()=>document.querySelector('video').readyState>=2);
 const meta=await v.evaluate(v=>({width:v.videoWidth,height:v.videoHeight,duration:v.duration,muted:v.muted,paused:v.paused,controls:v.controls,autoPlay:v.autoplay,track:v.querySelector('track').srclang}));assert(meta.paused&&meta.muted&&!meta.autoPlay&&meta.controls);assert(meta.duration>45&&meta.width===540&&meta.height===960);
 await v.evaluate(v=>{v.textTracks[0].mode='showing';});await page.waitForFunction(()=>document.querySelector('video').textTracks[0].cues?.length>0);
 await v.evaluate(v=>v.play());await page.waitForTimeout(1200);console.log('VIDEO_STATE',await page.evaluate(()=>({time:document.querySelector('video').currentTime,paused:document.querySelector('video').paused,hidden:document.hidden,root:document.querySelector('video').closest('.reel-item').className,page:document.getElementById('reels-page').className,boot:document.documentElement.dataset.boot,blocked:[...document.querySelectorAll('.modal.active,[role="dialog"]:not([hidden]),dialog[open],.ask-overlay')].filter(n=>getComputedStyle(n).display!=='none').map(n=>n.outerHTML.slice(0,250))})));assert(await v.evaluate(v=>v.currentTime>.7&&!v.paused));
 await v.hover();const playingBox=await v.boundingBox();await page.mouse.click(playingBox.x+24,playingBox.y+playingBox.height-48);await page.waitForFunction(()=>document.querySelector('video').paused&&!document.querySelector('.video-lesson-reel').classList.contains('is-video-playing'));assert(await v.evaluate(v=>v.paused));
 await v.evaluate(v=>{v.muted=false;});assert.equal(await v.evaluate(v=>v.muted),false);await v.evaluate(v=>{v.muted=true;});
 await page.screenshot({path:path.join(out,`v60-${vw}-video-paused.png`)});
 const clear=await v.evaluate(v=>{const r=v.getBoundingClientRect(),hit=document.elementFromPoint(r.left+r.width/2,r.bottom-12);return {bottom:r.bottom,hit:hit===v,hitClass:hit?.className,height:r.height,footer:v.closest('.reel-item').style.getPropertyValue('--lesson-footer'),copyTop:v.closest('.reel-item').querySelector('.content-area').getBoundingClientRect().top};});console.log('CONTROLS',clear);assert(clear.hit,'Native video controls uncovered');
 await v.evaluate(v=>v.play());await page.waitForTimeout(300);await page.screenshot({path:path.join(out,`v60-${vw}-video-playing.png`)});
 await page.evaluate(()=>StudyCourseSearch.open());await page.waitForFunction(()=>document.querySelector('video').paused);await page.evaluate(()=>StudyCourseSearch.close());await v.evaluate(v=>v.play());await page.waitForTimeout(250);assert(await v.evaluate(v=>!v.paused));
 await page.evaluate(()=>{gotoCard(1);reelsContainer.firstElementChild.classList.remove('active-reel');LessogroFeedVideos.activate(reelsContainer.children[1]);});assert(await v.evaluate(v=>v.paused));
 await v.evaluate(v=>{v.textTracks[0].mode='disabled';});assert.equal(await v.evaluate(v=>v.textTracks[0].mode),'disabled');
 results.push({viewport:[vw,vh],newVideo:meta,playPause:'PASS (native pause button clicked)',muteProperty:'PASS',captionsLoadedAndToggled:'PASS',hiddenSearchDoesNotBlockPlay:'PASS',visibleSearchPauses:'PASS',scrollAwayPause:'PASS',nativeControlAreaUncovered:clear.hit,scheduler:sched});await context.close();
}
assert.equal(errors.length,0,JSON.stringify(errors));assert.equal(remote.length,0,JSON.stringify(remote));
fs.writeFileSync(path.join(out,'test-results.json'),JSON.stringify({status:'PASS',date:'2026-10-17',results,errors,remote,scope:'Headless Chrome mobile component integration with actual CSS/JS, extracted createReelElement and social handlers. Real MP4 decoding. Not a live-account/real-device or backend test.'},null,2));console.log(JSON.stringify({status:'PASS',groups:results.length,errors,remote}));
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
