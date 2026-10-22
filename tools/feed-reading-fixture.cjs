'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert');
function fixture(version){
const root=path.resolve(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8'),app=read('app.js'),index=read('index.html');
const extract=(a,b)=>{const start=app.indexOf(a),end=app.indexOf(b,start);if(start<0||end<0)throw Error('Renderer markers changed; review feed fixture and contract');return app.slice(start,end);};
const css=[...index.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map(m=>m[1]).filter(x=>!/^https?:/.test(x));
const modules=new Set(['brand.js','icons.js','answer-policy.js','content-engine.js','media-catalog.js','media-sources.js','fallback-scenes.js','fallback-visuals.js','feed-diagrams.js','media-engine.js','photos.js','feed-reading.js','feed-videos.js','safety.js','ads-screen.js','information-sources-v70.js']);
const scripts=[...index.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(m=>m[1]).filter(x=>modules.has(x)||/^(facts|extra-facts[^/]*|answer-metadata[^/]*|licensed-media[^/]*|unique-media[^/]*)\.js$/.test(x));

const header=index.slice(index.indexOf('<div id="top-controls"'),index.indexOf('<div id="reels-page"'));
const nav=index.slice(index.indexOf('<nav class="bottom-nav"'),index.indexOf('</nav>',index.indexOf('<nav class="bottom-nav"'))+6);
const chromeSource="const FocusAudio={toggleMusic(){}},g=$;const SVG = (p) => `<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">${p}</svg>`;\nconst ICON_MUSIC = SVG('<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>');\nconst MUSIC_BUTTON_CONTENT = ICON_MUSIC.replace('<svg ', '<svg class=\"focus-music-icon\" aria-hidden=\"true\" ') + '<span class=\"focus-music-dot\" aria-hidden=\"true\"></span>';\n\n\n    const header = document.querySelector('.top-header-row');\n    if (header && !g('focus-music-btn')) {\n        const controls = document.createElement('div'); controls.className = 'top-right';\n        header.append(controls);\n        const music = document.createElement('button');\n        music.type = 'button'; music.id = 'focus-music-btn'; music.className = 'focus-music-btn';\n        music.innerHTML = MUSIC_BUTTON_CONTENT; music.onclick = () => FocusAudio.toggleMusic();\n        controls.append(music);\n    }\n\n\nwindow.StudyFeed={getSelected:()=> 'all',getCourses:()=>Object.keys(StudyBank.counts),getRemovedCount:()=>0,getRemovedDistance:()=>0,select(){}};\n";
const setup=`const $=id=>document.getElementById(id),reelsContainer=$('reels-container');let uidCounter=0,modalUid,currentCommentNoteId,likedNoteIds=[],savedNoteIds=[];const renderedNotes={};
const gradientFor=()=> '#111c26',currentTrack=()=>null,esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reelObserver={observe(){}};let playback=0;function togglePlayback(){playback++;}function updateProfileUI(){}function showToast(){}function showBigHeart(){}const LIKES_KEY='likes',SAVES_KEY='saves',saveUser=(key,value)=>{window.lastSave={key,value};};const currentUser='local-fixture';const saveDB=()=>{};
${extract('const svgHeart =','function preloadNextImage(')}
${extract('function buildDatabase()','// Hazır ders metinleri')}
${extract('function attachImageFallback(','// ---------- MÜZİK')}
${extract('function createReelElement(','// Videoya dokununca duraklat')}
${extract('function syncFeedButtons()','// ---------- Profil ----------')}
${extract('async function shareNote(','// Bellek penceresi')}
${extract('// Klavye ile gezinme (masaüstü)','// ---------- Sekmeler ----------')}
${chromeSource}
const learn=document.createElement('button');learn.type='button';learn.className='nav-btn';learn.id='nav-cloze';learn.innerHTML='<span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z"/><path d="M12 5v15"/></svg></span><span class="nav-label">Öğren</span>';document.querySelector('.bottom-nav').insertBefore(learn,document.getElementById('nav-profile'));const notesDatabase=buildDatabase();Object.defineProperty(navigator,'share',{value:async data=>{window.sharedNote=data;}});
window.gotoCard=i=>{const r=reelsContainer.children[i];reelsContainer.scrollTop+=r.getBoundingClientRect().top-reelsContainer.getBoundingClientRect().top;};
window.mountDeck=(long=false)=>{reelsContainer.replaceChildren();let notes;
if(long){const note=[...notesDatabase].filter(n=>n.cardTitle).sort((a,b)=>b.text.length-a.text.length)[0];notes=[note,...notesDatabase.filter(n=>n!==note).slice(0,11)];}
else{const pick=test=>notesDatabase.find(test);notes=[pick(n=>n.course==='Coğrafya'&&n.cardTitle&&/eğim|izohips/i.test(n.cardTitle+' '+n.text)),pick(n=>/lac operonu/i.test(n.cardTitle||n.text)),pick(n=>n.contentKey==='legacy-10010'),pick(n=>n.contentKey==='v57-matematik-t01-q1'),pick(n=>n.course==='Sanat'),...notesDatabase.slice(3,10)];}
notes.filter(Boolean).forEach(n=>createReelElement(n));reelsContainer.firstElementChild.classList.add('active-reel');window.dispatchEvent(new Event('resize'));};
window.fixtureState=()=>({liked:[...likedNoteIds],saved:[...savedNoteIds],playback});mountDeck();`;
const html=`<!doctype html><html lang="tr" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${css.map(x=>`<link rel="stylesheet" href="/${x}">`).join('')}</head><body><div class="app-container">${header}<div id="reels-page" class="page active"><div id="reels-container" class="reels-container"></div></div>${nav}</div><div id="comments-modal" class="comments-modal"><div class="comments-content"><button onclick="closeComments()">Kapat</button><div id="comments-list"></div><input id="comment-input"></div></div><script>window.LessogroAudio={managesMusic:true,setFlowActive(){}};window.StudyStorage={getItem:()=>null,setItem(){}};window.reportCalls=[];window.SupabaseLeague={getClient:async()=>({auth:{getUser:async()=>({data:{user:{id:'00000000-0000-4000-8000-000000000001'}}})},rpc:async(name,args)=>{window.reportCalls.push({name,args});return {data:{received:true}};}})};</script>${scripts.map(x=>`<script src="/${x}"></script>`).join('')}<script>${setup}</script><script src="/course-search.js"></script><script src="/viewport.js"></script></body></html>`;
return{root,html};}

module.exports=fixture;
