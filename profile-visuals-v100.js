/* Profile presentation only. Uses the level already rendered by quests.js;
   does not calculate XP, award badges, write storage or call a service. */
(() => {
 'use strict';
 const path='assets/profile-v100/',previous=window.ProfileBadgeArt;
 const tiers=Object.freeze([
  {id:'bronze',name:'Bronz',min:1,max:4},{id:'silver',name:'Gümüş',min:5,max:9},
  {id:'gold',name:'Altın',min:10,max:19},{id:'diamond',name:'Elmas',min:20,max:20},
  {id:'purple-obsidian',name:'Mor obsidyen',min:21,max:29},{id:'black-obsidian',name:'Siyah obsidyen',min:30,max:Infinity}
 ].map(Object.freeze));
 const tierFor=n=>Number.isSafeInteger(n)&&n>=1?tiers.find(t=>n>=t.min&&n<=t.max):null;
 const palettes={star:['#fff0ac','#ffc43c','#92570f'],trophy:['#d9f4ff','#48bdf5','#175782'],target:['#c9fff6','#42d2dc','#176774'],flame:['#fff0ae','#f6b82c','#88551a']};
 const outer={star:'M48 5 83 25v46L48 92 13 71V25Z',trophy:'M48 5 82 22v33c0 19-19 29-34 37-15-8-34-18-34-37V22Z',target:'M48 4 84 25v46L48 93 12 71V25Z',flame:'M48 4 80 22l5 33-15 25-22 13-22-13-15-25 5-33Z'};
 const motifs={
  star:'<path d="m48 25 7 14 16 2-12 11 3 17-14-8-14 8 3-17-12-11 16-2Z" fill="url(#FACE)" stroke="#fff2bc" stroke-width="1.5"/><path d="m48 29-3 14-13 1 12 5 4 13V29Z" fill="#fff6cf" opacity=".6"/><path d="m48 49 11 4 2 12-13-7Z" fill="#8f5812" opacity=".35"/>',
  trophy:'<path d="M34 28h28v17c0 11-7 17-14 17s-14-6-14-17Z" fill="url(#FACE)" stroke="#c9edff" stroke-width="1.5"/><path d="M34 33H24v8c0 10 7 14 14 14m24-22h10v8c0 10-7 14-14 14" fill="none" stroke="#90d8fc" stroke-width="4"/><path d="M48 62v9m-11 5h22" fill="none" stroke="url(#FACE)" stroke-width="5" stroke-linecap="round"/><path d="M40 31v14c0 7 3 10 5 12" fill="none" stroke="#f4fcff" stroke-width="2.5" opacity=".8"/>',
  target:'<circle cx="48" cy="49" r="25" fill="#0c3547" stroke="url(#FACE)" stroke-width="5"/><circle cx="48" cy="49" r="16" fill="#185363" stroke="#b2f8f2" stroke-width="5"/><circle cx="48" cy="49" r="6" fill="url(#FACE)"/><path d="m52 45 17-17m-7 2 8-3-2 8" fill="none" stroke="#effff9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 43a19 19 0 0 1 16-13" fill="none" stroke="#eaffff" stroke-width="2" opacity=".6"/>',
  flame:'<path d="M47 20c3 17 18 18 14 35 6-3 9-7 9-13 10 21-2 35-21 35-18 0-29-15-22-30 2 8 4 9 7 10-3-15 9-22 13-37Z" fill="url(#FACE)" stroke="#ffeab0" stroke-width="1.4"/><path d="M48 48c2 9 10 11 8 18-1 6-5 8-9 8s-8-3-8-8c0-7 6-10 9-18Z" fill="#fff1af"/><path d="M43 35c-5 9-7 16-5 22" fill="none" stroke="#fff5cb" stroke-width="2.2" stroke-linecap="round" opacity=".65"/>'
 };
 function badge(icon,key){
  if(!motifs[icon])return previous?.render(icon,key)||'';
  const id='p100-'+String(key).replace(/[^a-zA-Z0-9_-]/g,''),p=palettes[icon];
  const motif=motifs[icon].replaceAll('#FACE','#'+id+'-face'),rim=outer[icon];
  return '<svg class="profile-badge-art" viewBox="0 0 96 108" aria-hidden="true" focusable="false"><defs>'+
   '<linearGradient id="'+id+'-rim" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+p[0]+'"/><stop offset=".28" stop-color="'+p[1]+'"/><stop offset=".5" stop-color="'+p[2]+'"/><stop offset=".73" stop-color="'+p[1]+'"/><stop offset="1" stop-color="'+p[2]+'"/></linearGradient>'+
   '<linearGradient id="'+id+'-face" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="'+p[0]+'"/><stop offset=".55" stop-color="'+p[1]+'"/><stop offset="1" stop-color="'+p[2]+'"/></linearGradient>'+
   '<radialGradient id="'+id+'-inner" cx=".3" cy=".2" r=".9"><stop stop-color="'+p[2]+'"/><stop offset="1" stop-color="#071b2b"/></radialGradient></defs>'+
   '<ellipse cx="48" cy="100" rx="37" ry="6" fill="#03101d" opacity=".75"/><ellipse cx="48" cy="97" rx="36" ry="5" fill="'+p[2]+'" opacity=".65"/>'+
   '<path d="'+rim+'" transform="translate(0 3)" fill="#03121f" stroke="'+p[2]+'" stroke-width="4"/>'+
   '<path d="'+rim+'" fill="url(#'+id+'-rim)" stroke="'+p[1]+'" stroke-width="1.6"/>'+
   '<path d="'+rim+'" transform="translate(4.8 4.8) scale(.9)" fill="url(#'+id+'-inner)" stroke="'+p[0]+'" stroke-width="1.5"/>'+
   '<path d="'+rim+'" transform="translate(7.7 7.7) scale(.84)" fill="none" stroke="'+p[1]+'" stroke-width="1" opacity=".55"/>'+
   '<path d="m19 29 29-18 27 17M19 31v33" fill="none" stroke="'+p[0]+'" stroke-width="1.4" opacity=".6"/>'+motif+'</svg>';
 }
 window.ProfileBadgeArt=Object.freeze({render:badge});
 window.ProfileLevelEmblems=Object.freeze({tierFor});
 const root=document.getElementById('profile-page');if(!root)return;
 const plane='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 18-7-7 18-3-8-8-3Z"/><path d="m11 13 10-10"/></svg>';
 function paint(){
  const emblem=root.querySelector('.xp-level'),head=root.querySelector('.xp-head h3');
  if(emblem){const raw=emblem.querySelector('.profile-level-number')?.textContent||emblem.textContent,n=/^\d+$/.test(raw.trim())?Number(raw):NaN,tier=tierFor(n);
   if(tier&&emblem.dataset.level!==String(n)){
    emblem.dataset.level=String(n);emblem.dataset.tier=tier.id;
    const image=new Image();image.src=path+'levels/'+tier.id+'.png';image.alt='';image.width=391;image.height=495;image.decoding='async';image.className='profile-level-art';
    const num=document.createElement('span');num.className='profile-level-number';num.textContent=String(n);num.dataset.digits=String(n).length;emblem.replaceChildren(image,num);
    if(head){const title=document.createElement('span'),material=document.createElement('small');title.className='profile-level-title';title.textContent='Seviye '+n;material.className='profile-level-material';material.textContent=tier.name;head.replaceChildren(title,material);}
   }
  }
  const books=root.querySelector('.learning-summary-art');if(books&&!books.dataset.art100){books.dataset.art100='1';const img=new Image();img.src=path+'books.svg';img.alt='';img.width=72;img.height=72;books.replaceChildren(img);}
  const note=root.querySelector('.profile-empty-notebook');if(note&&!note.dataset.art100){note.dataset.art100='1';note.src=path+'learning-note.svg';}
  const action=root.querySelector('.profile-empty-action');if(action&&!action.dataset.art100){action.dataset.art100='1';action.insertAdjacentHTML('afterbegin',plane);}
  const labels=root.querySelectorAll('.profile-stats>.stat>span');labels.forEach((label,i)=>{if(i>2||label.dataset.art100)return;label.dataset.art100='1';const copy=document.createElement('span');copy.textContent=label.textContent;label.replaceChildren(copy);const source=i===1?root.querySelector('#profile-liked-tab svg'):i===2?root.querySelector('#profile-saved-tab svg'):null;
   if(source){const icon=source.cloneNode(true);icon.setAttribute('aria-hidden','true');label.prepend(icon);}else label.insertAdjacentHTML('afterbegin',plane);
  });
 }
 let pending=false;
 function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;paint();});}
 new MutationObserver(schedule).observe(root,{subtree:true,childList:true});
 for(const name of ['lessogro:profile-updated','lessogro:account-data','lessogro:page-changed'])window.addEventListener(name,schedule);
 schedule();
})();
