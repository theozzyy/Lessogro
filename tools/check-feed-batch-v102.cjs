const fs=require('fs'),path=require('path'),assert=require('assert'),vm=require('vm');
const root=path.resolve(__dirname,'..');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fixture=require(path.join(root,'tools/feed-reading-fixture.cjs'))();
const out=path.join(root,'verification-v102');fs.mkdirSync(out,{recursive:true});
const cards=JSON.parse(fs.readFileSync(path.join(root,'content-v102-authored.json'),'utf8'));
async function run(){
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
 const results=[],drawingErrors=[],errors=[];
 try{
  const pg=await browser.newPage({viewport:{width:640,height:410}});
  for(const c of cards){
   const svg=fs.readFileSync(path.join(root,'assets/lessons-v102/'+c.slug+'.svg'),'utf8');
   await pg.setContent('<style>body{margin:0}svg{display:block;width:640px;height:410px}</style>'+svg);
   const bad=await pg.evaluate(()=>{
    const all=[...document.querySelectorAll('text')].map(n=>({text:n.textContent,b:n.getBoundingClientRect().toJSON()}));const outside=all.filter(x=>x.b.left<0||x.b.right>640||x.b.top<0||x.b.bottom>410);
    const collisions=[];for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const a=all[i],b=all[j];if(Math.min(a.b.right,b.b.right)-Math.max(a.b.left,b.b.left)>2&&Math.min(a.b.bottom,b.b.bottom)-Math.max(a.b.top,b.b.top)>2)collisions.push([a.text,b.text]);}
    return {outside,collisions};
   });
   if(bad.outside.length||bad.collisions.length)drawingErrors.push({slug:c.slug,...bad});
   await pg.screenshot({path:path.join(out,c.slug+'.png')});
  }
  await pg.close();
  for(const [width,height] of [[320,568],[360,800],[390,844],[430,932],[844,390]]){
   const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,reducedMotion:'reduce'}),p=await context.newPage();
   p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/*',route=>{
    const u=new URL(route.request().url());if(u.hostname!=='feed.local.invalid')return route.abort();
    if(u.pathname==='/')return route.fulfill({contentType:'text/html;charset=utf-8',body:fixture.html});
    const file=path.resolve(root,'.'+decodeURIComponent(u.pathname));if(!file.startsWith(root+path.sep))return route.abort();
    try{return route.fulfill({body:fs.readFileSync(file),contentType:({'.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.svg':'image/svg+xml','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.mp4':'video/mp4','.vtt':'text/vtt'})[path.extname(file)]||'text/plain'});}catch{return route.fulfill({status:404,body:'Missing'});}
   });
   await p.goto('https://feed.local.invalid/');await p.waitForFunction(()=>window.LessogroFeedReading);
   await p.evaluate(()=>{reelsContainer.replaceChildren();notesDatabase.filter(n=>n.contentKey.startsWith('v102-')).forEach(n=>createReelElement(n));LessogroFeedReading.refresh();});
   await p.waitForTimeout(800);
   const rows=await p.evaluate(async()=>{
    const results=[];const geo=r=>[r.querySelector(':scope>.actions'),...r.querySelectorAll(':scope>.actions .action-btn')].map(n=>{const b=n.getBoundingClientRect(),a=r.getBoundingClientRect();return [a.right-b.right,b.y-a.y,b.width,b.height];});
    for(const r of [...reelsContainer.children]){
     const note=renderedNotes[r.dataset.id];const t=r.querySelector('.note-content'),button=r.querySelector('.feed-read-more');const before={h:r.offsetHeight,scroll:reelsContainer.scrollTop,all:reelsContainer.scrollHeight,a:geo(r)};
     let needsOpen=!!button&&!button.hidden;if(needsOpen)button.click();
     const rail=r.querySelector(':scope>.actions').getBoundingClientRect(),body=r.querySelector('.feed-copy-full'),bb=body.getBoundingClientRect(),area=r.querySelector('.content-area');
     const a=geo(r),stable=a.every((x,i)=>x.every((v,j)=>Math.abs(v-before.a[i][j])<.5));
     const row={key:note.contentKey,expanded:needsOpen,fit:r.dataset.readingFit,font:parseFloat(getComputedStyle(t).fontSize),fullText:[...body.children].map(n=>n.textContent).join(' ').replace(/\s+/g,' ').trim()===note.text.replace(/\s+/g,' ').trim(),stableActions:stable,stableHeight:before.h===r.offsetHeight,stableScroll:before.scroll===reelsContainer.scrollTop&&before.all===reelsContainer.scrollHeight,nested:[body,t,area,r].some(n=>n.scrollHeight>n.clientHeight+1&&['scroll','auto'].includes(getComputedStyle(n).overflowY)),clear:!needsOpen||bb.right<=rail.left+.5||bb.bottom<=rail.top||bb.top>=rail.bottom,mediaLoaded:r.dataset.mediaState,hasLicense:!!r.querySelector('.media-attribution,.img-credit')};
     if(needsOpen)button.click();results.push(row);
    }return results;
   });
   results.push({width,height,rows});
   if(width===390){
    const loaded=[];
    for(const c of cards){
     await p.evaluate(key=>{reelsContainer.replaceChildren();createReelElement(notesDatabase.find(n=>n.contentKey===key));reelsContainer.firstElementChild.classList.add('active-reel');LessogroFeedReading.refresh();window.dispatchEvent(new Event('resize'));},'v102-'+c.slug);
     await p.waitForFunction(()=>document.querySelector('#reels-container>.reel-item').dataset.mediaState==='ready',null,{timeout:10000});
     loaded.push(c.slug);
     if(c.slug==='ma-kapsama')await p.screenshot({path:path.join(out,'feed-390.png')});
    }
    fs.writeFileSync(path.join(out,'visible-media.json'),JSON.stringify({actuallyDisplayed:loaded,viewport:{width,height},remoteRequestsBlocked:true},null,2));
   }
   await context.close();
  }
  const report={scope:'Local Chromium actual renderer and styles; network blocked, synthetic state, no live writes; not physical Android.',newCards:cards.length,drawingErrors,errors,results};
  fs.writeFileSync(path.join(out,'new-card-ui.json'),JSON.stringify(report,null,2));
  console.log(JSON.stringify({drawingErrors,errors,viewports:results.map(x=>({width:x.width,height:x.height,minFont:Math.min(...x.rows.map(r=>r.font)),failures:x.rows.filter(r=>!r.stableActions||!r.stableHeight||!r.stableScroll||!r.fullText||r.nested||!r.clear||r.fit==='overflow').map(r=>({key:r.key,stableActions:r.stableActions,fullText:r.fullText,nested:r.nested,clear:r.clear}))}))}));
  assert.equal(drawingErrors.length,0,'SVG label bounds/collisions');assert.equal(errors.length,0,'Browser errors');for(const result of results){assert.equal(result.rows.length,cards.length);for(const r of result.rows)assert(r.stableActions&&r.stableHeight&&r.stableScroll&&r.fullText&&!r.nested&&r.clear&&r.fit!=='overflow',JSON.stringify(r));}
 }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
