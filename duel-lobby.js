/* V86 presentation only: canonical server room/match state, existing SFX channel. */
(() => {
 'use strict';
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let owner='',seen=new Set(),shown=new Set();
 const visible=()=>!document.hidden&&document.getElementById('duels-page')?.classList.contains('active');
 const normalize=value=>String(value||'').toUpperCase().replace(/[\s\-‐‑‒–—−]/gu,'');
 const format=value=>normalize(value).match(/.{1,4}/g)?.join('-')||'';
 const valid=value=>/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{12}$/.test(normalize(value));
 function reset(id){owner=id;shown=new Set();try{seen=new Set(JSON.parse(StudyStorage.getItem('DersKaydir_DuelCues_v86::'+owner)||'[]'));}catch{seen=new Set();}}
 function once(key,kind,play=true){
  if(seen.has(key))return;seen.add(key);if(seen.size>160)seen=new Set([...seen].slice(-120));
  try{StudyStorage.setItem('DersKaydir_DuelCues_v86::'+owner,JSON.stringify([...seen]));}catch{}
  if(play&&visible()&&window.StudyPreferences?.get().effects)window.LessogroAudio?.sfx(kind);
 }
 function state(before,after,id){
  if(owner!==id)reset(id);
  const m=after?.match,b=before?.match;
  if(!m)return;
  if(m.kind==='friend'&&['confirming','countdown','active'].includes(m.status)){
   once(m.id+':joined','duel-joined',!!before&&m.status==='confirming');
  }
  if(m.status==='countdown')once(m.id+':touch','duel-touch',!!before);
  if(m.status==='active'){
   const justStarted=m.question?.number===1&&after.serverTime-Date.parse(m.question.startsAt)<2000;
   once(m.id+':start','duel-start',!!before&&justStarted);
   const response=m.question?.responses?.find(r=>r.userId===id);
   if(m.phase==='reveal'&&response)once(m.id+':answer:'+m.question.number,response.timedOut?'duel-timeout':response.correct?'ok':'bad',
    b?.id===m.id&&b.phase!=='reveal'&&b.question?.number===m.question.number);
  }
 }
 const sword='<svg viewBox="0 0 100 100" aria-hidden="true"><path class="lobby-gold" d="M48 23 72 10 67 35 38 64 27 53Z"/><path class="lobby-shine" d="m35 53 30-30"/><path class="lobby-guard" d="m22 48 25 25-7 7-25-25Z"/><path class="lobby-handle" d="m20 59 15 15-14 14-11-11Z"/><circle class="lobby-gold" cx="12" cy="86" r="7"/></svg>';
 const hammer='<svg viewBox="0 0 100 100" aria-hidden="true"><path class="lobby-handle" d="m41 45 13-9 35 45-12 10Z"/><path class="lobby-steel" d="m16 26 18-15 40 36-18 18Z"/><path class="lobby-shine" d="m24 27 34 30"/><path class="lobby-gold" d="m29 17 9-7 37 34-8 9Z"/><circle class="lobby-gold" cx="44" cy="37" r="8"/></svg>';
 function render(room,match,id){
  if(match&&room?.matchId!==match.id)room=null;
  const waiting=!match,stage=waiting?'waiting':match.status==='countdown'?'ready':'joined';
  const host=room?.host||match?.players?.find(p=>p.userId===match.hostId),guest=room?.guest||match?.players?.find(p=>p.userId===match.guestId);
  if(!host)return '';
  const key=(room?.id||match.id)+':'+stage;
  const label=p=>p?(p.userId===id?'Sen':'@'+p.username):'Rakip bekleniyor';
  return '<div class="duel-lobby" data-room-stage="'+esc(key)+'" data-stage="'+stage+'" role="group" aria-label="Düello bekleme odası">'+
   '<div class="duel-lobby-tools"><div class="duel-lobby-slot host">'+sword+'<strong>'+esc(label(host))+'</strong><small>Kılıç · Davet eden</small></div>'+
   '<span class="duel-lobby-ring" aria-hidden="true"></span><div class="duel-lobby-slot guest '+(guest?'occupied':'empty')+'">'+(guest?hammer:'<span class="duel-lobby-dots" aria-hidden="true">···</span>')+
   '<strong>'+esc(label(guest))+'</strong><small>'+(guest?'Çekiç · Katılan':'Boş rakip yuvası')+'</small></div></div>'+
   '<p class="duel-lobby-label" role="status">'+(waiting?'Rakip bekleniyor':stage==='ready'?'Düello başlıyor':'Rakip katıldı!')+'</p></div>';
 }
 function mount(root,old){
  const next=root.querySelector('[data-room-stage]');if(!next)return;
  if(old&&old.dataset.roomStage===next.dataset.roomStage){next.replaceWith(old);return;}
  if(!shown.has(next.dataset.roomStage)&&visible()){next.dataset.animate='true';shown.add(next.dataset.roomStage);}
 }
 function countdown(match,left){
  if(match?.status==='countdown'&&left>=1&&left<=3)once(match.id+':count:'+left,'duel-count');
 }
 function timeout(match){if(match?.question)once(match.id+':answer:'+match.question.number,'duel-timeout');}
 function motion(){const root=document.getElementById('duels-page');if(root)root.toggleAttribute('data-lobby-paused',document.hidden);}
 document.addEventListener('visibilitychange',motion);
 window.StudyDuelLobby=Object.freeze({normalize,format,valid,render,mount,state,reset,countdown,timeout});
})();
