/* V106: Learn test presentation only. Reads the current question; never selects,
   grades, persists, spends, unlocks or completes anything. No network requests. */
(() => {
 'use strict';
 const g=id=>document.getElementById(id);
 const subjectIcons={Astronomi:'rocket',Fizik:'bolt',Psikoloji:'brain',Müzik:'music'};
 let currentKey='',mediaObserver=null;
 const svg=(body,view='160 280 590 470')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" fill="none" aria-hidden="true" focusable="false">'+body+'</svg>';
 function market(){
  // Original, unlabelled market illustration: no answer, price or historical logo.
  return svg('<defs><linearGradient id="qt106-canopy" x2="0" y2="1"><stop stop-color="#d59a49"/><stop offset="1" stop-color="#80532f"/></linearGradient><linearGradient id="qt106-paper" x2="0" y2="1"><stop stop-color="#f5d49b"/><stop offset="1" stop-color="#bd8e52"/></linearGradient></defs>'+
   '<path d="M74 274V126l96-40 108 45v143" fill="#102d41" stroke="#427283" stroke-width="2"/><path d="M128 270V169q0-42 42-42t42 42v101" fill="#071927"/><path d="M57 127 165 66l135 61-12 30H68Z" fill="url(#qt106-canopy)" stroke="#e1b16a" stroke-width="2"/><path d="m106 100-10 48m58-73-2 74m53-66 8 66m41-43 20 44" stroke="#513c2a" stroke-width="12" opacity=".65"/><path d="M73 151v125m213-125v125" stroke="#a77848" stroke-width="8"/>'+
   '<path d="M217 124v-11m55 14v-13" stroke="#e4bf7a" stroke-width="3"/><rect x="207" y="125" width="77" height="98" rx="5" fill="url(#qt106-paper)" stroke="#e3b673" stroke-width="2"/><path d="M245 143v30m-20-17 39 1m-30 0-10 17h20Zm25 1-10 17h20Zm-24 28h23m-30 11h38" stroke="#6b5335" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<path d="M65 253h226v39H65Z" fill="#6d4f37" stroke="#c39255" stroke-width="2"/><path d="M74 252q5-35 36-36t35 36m12 0q0-26 27-26t29 26m6 0q4-36 33-36t34 36" fill="#8f663e" stroke="#c69a60" stroke-width="2"/>'+
   '<g fill="#e8ba6c"><circle cx="94" cy="237" r="6"/><circle cx="108" cy="229" r="6"/><circle cx="121" cy="238" r="6"/><circle cx="173" cy="243" r="5"/><circle cx="185" cy="236" r="5"/><circle cx="197" cy="244" r="5"/></g><path d="M235 251q0-17 16-24 18 6 19 24" fill="#4d8b83"/><path d="M69 291h218" stroke="#f1cf8a" stroke-width="2" opacity=".45"/>','40 50 275 250');
 }
 function thematic(course,color){
  // Original subject vignettes are a conservative last resort. These depict
  // learning tools/context, not an answer, a measured graph or a named person.
  const paths={
   Astronomi:'<circle cx="141" cy="69" r="5"/><circle cx="242" cy="47" r="3"/><circle cx="270" cy="132" r="4"/><path d="m86 79 102-33 16 47-102 33Z" fill="#1e5267"/><path d="m95 107-16 5m116-65 11-4 17 48-14 4m-65 19 20 20m0 0-58 114m58-114 49 114m-49-114v114M105 246h18m77 0h20"/><circle cx="164" cy="134" r="13" fill="#cfad67"/>',
   Matematik:'<rect x="78" y="48" width="143" height="186" rx="14" fill="#13354c"/><rect x="94" y="66" width="111" height="39" rx="5" fill="#071d2d"/><g fill="#4d7b91"><rect x="97" y="125" width="23" height="23" rx="4"/><rect x="139" y="125" width="23" height="23" rx="4"/><rect x="181" y="125" width="23" height="23" rx="4"/><rect x="97" y="165" width="23" height="23" rx="4"/><rect x="139" y="165" width="23" height="23" rx="4"/><rect x="181" y="165" width="23" height="23" rx="4"/></g><path d="m232 104 23 5-25 123-24-5Z" fill="#b89754"/><path d="m233 130 9 2m-13 17 9 2m-13 17 9 2m-13 17 9 2m-13 17 9 2"/>',
   Fizik:'<path d="M73 224h153m-126 0V67h77m-44 0v32m-25 15h52l-8 80h-36Z" fill="#17384b"/><path d="M140 100q10-23 21-15m-32 58h22m-20 15h18m-15 16h12M186 67l24 3v79"/><circle cx="210" cy="169" r="20" fill="#c0a16a"/><path d="M171 200q39 30 78-3" stroke-dasharray="5 8"/>',
   Kimya:'<path d="M85 53h59m-48 1v78l-33 68q-12 25 16 25h78q25 0 14-25l-39-68V54" fill="#12384c"/><path d="M80 174h73l20 37q4 8-7 8H77q-10 0-6-8Z" fill="#3d988f" stroke="none"/><path d="M212 60v120q0 22 18 22t18-22V60m-42 0h48" fill="#173d54"/><path d="M216 143h28v38q0 14-14 14t-14-14Z" fill="#bfa268" stroke="none"/><circle cx="108" cy="192" r="4"/><circle cx="133" cy="205" r="5"/><circle cx="229" cy="129" r="4"/>',
   Biyoloji:'<path d="m112 50 21-11 42 77-21 11Zm39 77-14 16m-49 34h96m-69-31h38m-45 32q-30-66 34-104m26 49q67 53 4 93M93 216h103l20 18H72Z" fill="#184052"/><circle cx="166" cy="124" r="16" fill="#bc9f65"/><path d="M117 178v37m44-28v28"/>',
   Tıp:'<path d="M82 53v67q0 43 40 43t40-43V53m-79 0h17m45 0h17m-40 110v28q0 46 53 46t53-46v-34"/><circle cx="228" cy="139" r="26" fill="#153c52"/><circle cx="228" cy="139" r="15" fill="#bad7df" stroke="none"/><path d="M79 53v20m87-20v20" stroke="#bc9f65" stroke-width="10"/>',
   Coğrafya:'<circle cx="155" cy="136" r="79" fill="#153e52"/><ellipse cx="155" cy="136" rx="40" ry="79"/><path d="M79 113h152m-152 46h152m-78-101v156m-48-129q47-53 105-7m-1-12q62 46 32 114m-77 36v20m-42 2h85"/><path d="m207 49 12-11" stroke="#c6a46c"/>',
   Teknoloji:'<rect x="61" y="59" width="194" height="129" rx="11" fill="#153b52"/><rect x="75" y="73" width="166" height="99" rx="3" fill="#08202e"/><path d="M134 190v25m42-25v25m-63 5h85m-89-85h29m-29-23h64m-64-23h94"/><circle cx="222" cy="218" r="16" fill="#bf9e63"/>',
   Psikoloji:'<path d="M190 231v-52q37-17 34-61-2-68-74-68-68 0-72 67l-19 33h27v29q0 17 28 17v35" fill="#163b50"/><path d="M123 102q-8-28 17-26 9-23 28-5 29-5 29 20 23 20 0 35 0 28-27 19-22 14-33-8-26 0-24-22m37-36v49m20-54v58m-43-27h17m31 1h17"/>',
   Felsefe:'<path d="M62 69q0-17 17-17h121q17 0 17 17v72q0 17-17 17h-61l-34 26v-26H79q-17 0-17-17Z" fill="#183b51"/><path d="M145 178v20q0 15 16 15h48l30 25v-25h5q17 0 17-17v-65q0-15-17-15m-161-26h101m-101 28h77"/>',
   Vatandaşlık:'<path d="M83 129q0-29 27-29t27 29m-65 59v-28q0-26 38-26t38 26v28m16-70q0-29 27-29t27 29m-65 70v-27q0-26 38-26t38 26v27M85 211h126" fill="#173e50"/>',
   Sanat:'<path d="M177 61q-72-24-102 29-45 79 31 126 57 32 91-4 19-23-10-33-36-14-7-47 38-41-3-71Z" fill="#244a59"/><circle cx="109" cy="105" r="13" fill="#c5a266"/><circle cx="93" cy="144" r="12" fill="#609e98"/><circle cx="117" cy="182" r="12" fill="#9cb9c7"/><path d="m219 64 12 5-46 118-13-5Z" fill="#bc9f65"/><path d="M174 184q-17 8-14 31 25-2 27-25" fill="#b5d0db"/>',
   Müzik:'<path d="M85 204 130 54h35l44 150Z" fill="#173c51"/><path d="M108 176h78m-62-25h48m-39-25h30m-18 53 31-81M104 218h83"/><circle cx="175" cy="97" r="10" fill="#c0a16a"/>',
   Mimari:'<path d="M65 209h195m-169 0V89l134-30v150M91 89l67 39 67-69m-67 69v81m-43-98v27m20-15v27m44-46v28m21-39v28" fill="#13394b"/><path d="M91 230h134m-134-7v14m134-14v14"/>',
   Tarih:'<path d="M88 54h115q23 0 23 24v126H109q-22 0-22-22V78q0-24-22-24-18 0-18 24h40m22 126q-22 0-22 20h117q22 0 22-20m-96-99h68m-68 26h68m-68 26h42" fill="#224353"/><circle cx="192" cy="175" r="18" fill="#b69a63"/>'
  };
  const body=paths[course]||paths.Tarih;
  return svg('<g stroke="'+color+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+body+'</g>','40 28 240 230');
 }
 function concept(q){
  const f=q.f;
  const color=f.course==='Tarih'||f.course==='Edebiyat'?'#d9ae62':'#64bdd6';
  // Choose a scene from the visible question, never from its missing answer.
  const prompt=q.i>=0?f.text.slice(0,q.i)+' '+f.text.slice(q.i+q.word.length):'';
  const safe=value=>typeof value==='string'&&!window.StudyTestImages?.containsAnswer(value,q);
  const topic=[prompt,...[f.topic,f.visual?.focus].filter(safe)].filter(Boolean).join(' ');
  if(f.course==='Tarih'&&/narh|fiyat düzenle|fiyat kaydı/i.test(topic))return market();
  const scene=window.StudyScenes?.draw(f.visual?.kind,f.course,topic,color,0);
  if(scene)return svg(scene);
  // Reuse the established subject/visual vocabulary with no text or numeric
  // claims. These are conceptual illustrations, not invented data graphs.
  const kind=f.visual?.kind||'document';
  if(['book','document','english','timeline'].includes(kind))return svg(
   '<path d="M228 384q117-40 222 22 105-62 222-22v280q-108-34-222 25-114-59-222-25Z" fill="#173a50" stroke="'+color+'" stroke-width="7"/><path d="M450 406v283M263 443q80-20 148 18m-148 37q80-20 148 18m77-55q68-38 148-18m-148 73q68-38 148-18" stroke="#b7d1df" stroke-width="5" stroke-linecap="round"/><path d="m518 397 44-12 4 112-25-14-24 23Z" fill="#cda35e"/>');
  if(['map','architecture','museum'].includes(kind))return svg(
   '<path d="m235 415 140-50 150 50 140-50v290l-140 50-150-50-140 50Z" fill="#133348" stroke="'+color+'" stroke-width="6"/><path d="M375 365v290m150-240v290" stroke="#729bad" stroke-width="4"/><path d="M348 515q0-68 58-68t58 68q0 39-58 110-58-71-58-110Z" fill="#c4a264" stroke="#f2d9a3" stroke-width="4"/><circle cx="406" cy="509" r="20" fill="#143347"/>');
  // When the loader has no suitable image and no precise unlabelled scene
  // exists, use subject context, rather than inventing facts or a data graph.
  return thematic(f.course,color);
 }
 function ensure(){
  const play=g('cz-play'),sentence=g('cz-sentence'),figure=g('cz-art')?.closest('figure');
  if(!play||!sentence||!figure)return null;
  let hero=g('cz106-question-hero');
  if(!hero){
   hero=document.createElement('div');hero.id='cz106-question-hero';hero.className='cz106-question-hero';
   const art=document.createElement('div');art.id='cz106-question-art';art.className='cz106-question-art';
   const fallback=document.createElement('div');fallback.id='cz106-scene';fallback.className='cz106-scene';fallback.setAttribute('aria-hidden','true');
   play.insertBefore(hero,figure);hero.append(sentence,art);art.append(figure,fallback);
   const context=g('cz-question-context'),icon=document.createElement('span');icon.id='cz106-subject-icon';icon.className='cz106-subject-icon';icon.setAttribute('aria-hidden','true');context.prepend(icon);
   // The original media loader owns loading/credits. Only observe its ready state.
   mediaObserver=new MutationObserver(syncMedia);mediaObserver.observe(figure,{subtree:true,childList:true,attributes:true,attributeFilter:['data-media-state','class','hidden']});
   const hint=g('cz-hint-btn')?.querySelector('[aria-hidden]');
   if(hint)hint.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 15c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7m-8 0h8m-7 3h6m-5 3h4M10 5l-2 3"/></svg>';
  }
  return hero;
 }
 function syncMedia(){
  const figure=g('cz-art')?.closest('figure'),fallback=g('cz106-scene'),hero=g('cz106-question-hero');
  if(!figure||!fallback||!hero)return;
  const image=g('cz-art');
  const actual=!figure.hidden&&(!!figure.querySelector('.media-photo.media-ready:not([hidden]),.media-video.media-ready:not([hidden])')
   ||!!(image&&!image.hidden&&image.hasAttribute('src')&&image.complete&&image.naturalWidth));
  const hasScene=!!fallback.firstElementChild;
  fallback.hidden=actual||!hasScene;
  hero.classList.toggle('has-art',actual||hasScene);
  // Keep actual image labels and the existing attribution controls unobscured.
  hero.classList.toggle('has-source-media',actual);
  figure.classList.toggle('cz106-photo-ready',actual);
 }
 function sync(){
  const quiz=g('cz-quizview'),row=document.querySelector('#cloze-page .cz-brand-row'),button=g('cz-quiz-resources'),top=g('cz-test-top');
  const testing=quiz?.dataset.testView==='quiz'&&!quiz.hidden;
  if(button&&row&&top){const host=testing?row:top;if(button.parentElement!==host)host.append(button);}
  if(!testing){currentKey='';g('cz106-scene')?.replaceChildren();}
 }
 function paint(q){
  if(!q?.f)return;const hero=ensure();if(!hero)return;
  sync();
  const icon=g('cz106-subject-icon'),name=subjectIcons[q.f.course]||'book';icon.innerHTML=window.StudyUI?.icon(name,28)||window.Ico?.html(name,28)||'';
  const key=String(q.f.key||q.f.id||q.f.text);
  if(currentKey!==key){currentKey=key;g('cz106-scene').innerHTML=concept(q);}
  syncMedia();
 }
 window.StudyQuizPresentation=Object.freeze({paint});
 window.addEventListener('lessogro:learning-view',sync);
})();
