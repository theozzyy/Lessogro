'use strict';
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),out=path.join(root,'verification-v101');fs.mkdirSync(out,{recursive:true});
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH});
 try{
  const p=await browser.newPage({viewport:{width:640,height:410}}),errors=[];
  const cards=JSON.parse(fs.readFileSync(path.join(root,'content-v101-authored.json'),'utf8'));
  for(const c of cards){
   await p.setContent('<style>body{margin:0}svg{width:640px;height:410px;display:block}</style>'+fs.readFileSync(path.join(root,'assets/lessons-v101/'+c.slug+'.svg'),'utf8'));
   const bad=await p.evaluate(()=>{
    const all=[...document.querySelectorAll('text')].map(n=>({text:n.textContent,b:n.getBoundingClientRect().toJSON()}));
    const outside=all.filter(x=>x.b.left<0||x.b.right>640||x.b.top<0||x.b.bottom>410),collisions=[];
    for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
     const a=all[i],b=all[j];if(Math.min(a.b.right,b.b.right)-Math.max(a.b.left,b.b.left)>2&&Math.min(a.b.bottom,b.b.bottom)-Math.max(a.b.top,b.b.top)>2)collisions.push([a.text,b.text]);
    }return {outside,collisions};
   });
   if(bad.outside.length||bad.collisions.length)errors.push({slug:c.slug,...bad});
   await p.screenshot({path:path.join(out,c.slug+'.png')});
  }
  fs.writeFileSync(path.join(out,'drawing-geometry.json'),JSON.stringify({cards:cards.length,errors},null,2));console.log(JSON.stringify(errors));
  if(errors.length)process.exitCode=1;
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
