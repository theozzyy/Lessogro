/* V86 invitation codes / lobby; V85: server-owned friends/duels. No local opponent, score, wallet delta or reward fallback. */
(() => {
 'use strict';
 const $=id=>document.getElementById(id),UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const readActions=new Set(['status','search','profile','queue_ping']);
 let state=null,owner='',epoch=0,view='play',service='loading',notice='',busy=false,pollJob=null,pollDue=0;
 let resultMatch=null,clockFrame=0,clockCue=null,rpcTail=Promise.resolve(),pollFailures=0,answerDraft=null,renderedQuestion='';
 let topic='*',randomTopics=false,course='',level='',search='',results=[],friendProfile=null,reportUser=null,dismissed='',pendingCode='',lastHTML='';
 let clockAt=0,clockBase=0,transportFailed=false,searchTimer=null,allowNavigation=false,leaveDialog=null,reportDraft={reason:'harassment',details:''};
 const lobby=window.StudyDuelLobby,ui=window.StudyUI;
 const codesReady=()=>state?.inviteCodeVersion===86;
 const topicsReady=()=>state?.duelTopicsVersion===87;
 const selectionReady=()=>state?.duelSelectionVersion===93;
 const wildcardLevelReady=()=>state?.duelWildcardLevelVersion===94;
 const poolReady=()=>state?.duelPoolVersion===105;
 const topicValue=t=>poolReady()&&t.topicId?t.topicId:t.topic;
 function availableScopes(){
  const scopes=state?.scopes||[];
  if(!wildcardLevelReady())return scopes;
  const wild=[...new Set(scopes.filter(s=>s.level).map(s=>s.course))].map(course=>({course,level:'*'}));
  return [...wild,...scopes];
 }
 const scopePayload=(c=course,l=level,r=randomTopics,t=topic)=>({course:c,level:l,...(selectionReady()?{topic:t}:topicsReady()?{randomTopics:r}:{})});
 const page=()=>document.getElementById('duels-page');
 const active=()=>page()?.classList.contains('active')&&!document.hidden;
 const now=()=>clockBase?clockBase+Math.max(0,performance.now()-clockAt):Date.now();
 const shortName=p=>p?.username?'@'+p.username:'Hesap bulunamadı';
 const avatar=p=>'<span class="duel-avatar" aria-hidden="true">'+esc((p?.username||'?').slice(0,1).toLocaleUpperCase('tr'))+'</span>';
 const opponent=m=>m?.players?.find(p=>p.userId!==owner);
 const own=m=>m?.players?.find(p=>p.userId===owner);
 const formatDate=value=>{try{return new Intl.DateTimeFormat('tr-TR',{hour:'2-digit',minute:'2-digit'}).format(new Date(value));}catch{return '';}};
 const scopeLabel=(c=course,l=level)=>[c==='*'?'Tümü':c,l==='*'?(c==='Matematik'?'Tüm sınıflar':'Tüm seviyeler'):l].filter(Boolean).join(' · ');
 function message(error){const code=String(error?.message||error?.code||'');
  const values={AUTH_REQUIRED:'Hesabına yeniden giriş yap.',ACCOUNT_REQUIRED:'Bulut hesabın ve kullanıcı adın hazır olmalı.',SELF_REQUEST:'Kendine istek veya davet gönderemezsin.',
   ALREADY_FRIENDS:'Zaten arkadaşsınız.',REQUEST_PENDING:'Bu iki hesap arasında bekleyen bir istek var.',REQUEST_NOT_FOUND:'Bu istek artık beklemiyor.',
   REQUEST_COOLDOWN:'Reddedilen istek için bir gün bekle.',UNAVAILABLE_USER:'Bu hesapla işlem yapılamıyor. Engelleme veya hesap durumu değişmiş olabilir.',
   USER_NOT_FOUND:'Kullanıcı bulunamadı.',USERNAME_QUERY_REQUIRED:'Kullanıcı adının en az 3 karakterini yaz: a–z, 0–9 veya _.',
   FRIEND_REQUIRED:'Özel davet için önce arkadaşlık isteği kabul edilmiş olmalı.',FRIEND_LIMIT:'Günlük 20 arkadaşlık isteği sınırına ulaştın.',
   INVITE_LIMIT:'Bir saatte en fazla 20 davet oluşturabilirsin.',REPORT_LIMIT:'Günlük bildirim sınırına ulaştın.',RATE_LIMIT:'Çok sık istek gönderildi. Biraz bekleyip yeniden dene.',
   INVITE_INVALID:'Davet kodu geçersiz. 12 karakterlik kodu kontrol et.',INVITE_USED:'Bu kod daha önce kullanıldı. Yeni kod iste.',ROOM_FULL:'Bu oda dolu. Yeni bir davet kodu iste.',ROOM_STARTED:'Bu odanın maçı başladı; kodla katılım kapandı.',SELF_ROOM:'Kendi odana katılamazsın.',INVITE_REPLACED:'Bu kod iptal edildi veya yeni bir kodla değiştirildi.',INVITE_RATE_LIMIT:'Kod deneme sınırına ulaştın. Dakikada 5, saatte 30 deneme yapabilirsin.',INVITE_NOT_FOUND:'Davet kodu bulunamadı.',INVITE_EXPIRED:'Davet kodunun 10 dakikalık süresi doldu. Yeni kod iste.',INVITE_NOT_YOURS:'Bu davet başka bir arkadaş için oluşturulmuş.',
   QUEUE_SELECTION_CONFLICT:'Önce mevcut rakip aramasını durdur; ardından yeni ders veya konu seçimiyle ara.',NO_TOPIC_DIVERSITY:'Rastgele konular için iki oyuncunun en az iki ortak açık konusu ve beş uygun sorusu olmalı. Daha fazla ders tamamlayabilir veya mevcut ders havuzunu seçebilirsin.',INVALID_TOPIC_SELECTION:'Konu seçimi doğrulanamadı; yeniden seç.',
   NO_SHARED_QUESTIONS:poolReady()?'Bu seçimde iki oyuncunun aynı konudaki son düellosu dışında beş uygun soru bulunamadı. Başka konu veya Tümü seçebilirsin; başka dersten soru eklenmedi.':'Seçime uygun ortak açık bir konuda beş farklı soru bulunamadı. Tümü veya başka konu seçebilirsin.',PLAYER_BUSY:'Oyunculardan biri zaten bir maçta.',QUEUE_NOT_FOUND:'Arama kuyruğu sona erdi. Yeniden rakip ara.',
   MATCH_NOT_FOUND:'Bu maç hesabına ait değil veya artık bulunamıyor.',MATCH_NOT_CONFIRMING:'Eşleşmenin onay süresi sona erdi veya maç başladı.',
   QUESTION_CLOSED:'Bu sorunun süresi sona erdi. Güncel maç durumu alınıyor.',ANSWER_ALREADY_SUBMITTED:'Bu soruya cevabın zaten kaydedildi.',
   REQUEST_CONFLICT:'Aynı işlem kimliği farklı bir istekle kullanılamaz.',INVALID_ANSWER:'Cevap seçeneklerden biri olmalı.'};
  if(values[code])return values[code];
  for(const [k,v] of Object.entries(values))if(code.includes(k))return v;
  if(error?.code==='PGRST202'||error?.code==='42883'||/schema cache|does not exist/.test(code))return 'Arkadaşlar ve Düello sunucu kurulumu bekleniyor. Henüz eşleşme, ücret veya ödül işlemi yapılmadı.';
  return 'Bağlantı doğrulanamadı. Maç varsa yeniden bağlan; sunucu yanıtı alınmadan ücret veya sonuç varsayılmaz.';
 }
 function reset(){busy=false;rpcTail=Promise.resolve();pollJob=null;pollFailures=0;answerDraft=null;renderedQuestion='';document.body.classList.remove('duel-focus');stopClock();clockCue=null;resultMatch=null;view='play';topic='*';randomTopics=false;course='';level='';epoch++;owner=window.StudyAccount?.owner()||'';state=null;service='loading';notice='';results=[];friendProfile=null;dismissed='';reportUser=null;lastHTML='';lobby.reset(owner);clockBase=0;transportFailed=false;render();}
 function validate(data,id){return data?.version===85&&data.ownerId===id&&Number.isSafeInteger(data.serverTime)
  &&(!data.match||UUID.test(data.match.id)&&Array.isArray(data.match.players)&&data.match.players.length===2)
  &&(!data.friends||Array.isArray(data.friends)&&Number.isSafeInteger(data.friendCount));}
 function call(action,payload={},request=null){
  // One ordered RPC stream per account/session. Late snapshots cannot undo a cancel,
  // answer or new match, and an old account's request never starts under a new login.
  const token=epoch,id=StudyAccount.owner();
  const run=rpcTail.catch(()=>{}).then(()=>{
   if(token!==epoch||id!==StudyAccount.owner())throw Error('AUTH_REQUIRED');
   return performCall(action,payload,request);
  });
  rpcTail=run.catch(()=>{});return run;
 }
 async function performCall(action,payload={},request=null){
  if(!StudyAccount.isCloud()||!StudyAccount.isReady()||!UUID.test(StudyAccount.owner()||''))throw Error('ACCOUNT_REQUIRED');
  const id=StudyAccount.owner(),token=epoch,sent=performance.now();
  const c=await SupabaseLeague.getClient();
  if(token!==epoch||id!==StudyAccount.owner())throw Error('AUTH_REQUIRED');
  const pending=c.rpc('lessogro_duels_v85',{p_action:action,p_request:readActions.has(action)?null:request||crypto.randomUUID(),p_payload:payload});
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);let r;
  try{r=await (typeof pending.abortSignal==='function'?pending.abortSignal(controller.signal):pending);}finally{clearTimeout(timeout);}
  if(token!==epoch||id!==StudyAccount.owner())throw Error('AUTH_REQUIRED');
  if(r.error)throw r.error;if(!validate(r.data,id))throw Error('INVALID_DUEL_RESPONSE');
  if(state?.serverTime>r.data.serverTime)return state;
  // serverTime is an estimate for display; all deadlines and scoring remain authoritative in SQL.
  clockBase=r.data.serverTime+Math.max(0,(performance.now()-sent)/2);clockAt=performance.now();
  const before=state;state={...(state||{}),...r.data};service='ready';transportFailed=false;
  if(answerDraft&&(state.match?.id!==answerDraft.matchId||state.match?.question?.number!==answerDraft.number||state.match?.phase==='reveal'))answerDraft=null;
  if(!topicsReady())randomTopics=false;
  if(state.match&&['confirming','countdown','active'].includes(state.match.status)){view='play';dismissed='';resultMatch=null;}
  else if(state.match&&['completed','cancelled'].includes(state.match.status)){
   // Only an observed live -> terminal transition opens a result. Boot snapshots are history.
   if(active()&&before?.match?.id===state.match.id&&['confirming','countdown','active'].includes(before.match.status)&&dismissed!==state.match.id)resultMatch=state.match;
   else if(resultMatch?.id===state.match.id)resultMatch=state.match;
  }
  if(!course&&state.scopes?.length){const s=StudyScope.get(),same=state.scopes.find(x=>x.course===s.course&&x.level===s.level);course=(same||state.scopes[0]).course;level=(same||state.scopes[0]).level;}
  if(before?.match?.status!==state.match?.status||['match_accept','match_leave','match_decline'].includes(action)){
   StudyAccount.sync().catch(()=>{});window.StudyQuests?.refresh();
  }
  if(r.data.errorCode){const error=Error(r.data.errorCode);error.serverReply=true;throw error;}
  lobby.state(before,state,owner);
  return state;
 }
 async function refresh(brief=false){
  if(StudyAccount.owner()!==owner)reset();
  if(!StudyAccount.isCloud()||!StudyAccount.isReady()){service=StudyAccount.isCloud()?'loading':'guest';render();return;}
  if(pollJob)return pollJob;
  const token=epoch;
  pollJob=(async()=>{try{
   const payload={active:active(),brief};
   if(state?.queue&&active())await call('queue_ping',payload);else await call('status',payload);
   if(token===epoch){pollFailures=0;if(!busy)notice='';render();}
  }catch(e){if(token===epoch){pollFailures++;transportFailed=true;service=state?'cached':(['PGRST202','42883'].includes(e?.code)?'setup':'error');notice=message(e);render();}}
  finally{if(token===epoch){pollJob=null;pollDue=performance.now()+pollDelay();}}})();return pollJob;
 }
 async function mutate(action,payload={}){
  if(busy)return null;if(['invite_create','invite_redeem'].includes(action)&&!codesReady()){notice='Davet kodu için V86 sunucu güncellemesi gerekiyor. Mevcut rastgele düello korunuyor.';render();return null;}busy=true;notice='İşlem doğrulanıyor…';render();
  const token=epoch,key=(action.startsWith('invite_')?'DersKaydir_DuelPending_v86::':'DersKaydir_DuelPending_v85::')+owner;let request=crypto.randomUUID(),answer=null;
  try{const old=JSON.parse(StudyStorage.getItem(key)||'null');if(old?.action===action&&UUID.test(old.request)&&JSON.stringify(old.payload)===JSON.stringify(payload))request=old.request;
   StudyStorage.setItem(key,JSON.stringify({action,payload,request}));}catch{}
  // A transport retry reuses this immutable request ID; no new score or wallet delta is sent.
  try{try{answer=await call(action,payload,request);}catch(e){if(e?.name==='AbortError'||/fetch|network|timeout/i.test(String(e?.message||'')))answer=await call(action,payload,request);else throw e;}
   if(token!==epoch)return null;notice='';try{const old=JSON.parse(StudyStorage.getItem(key)||'null');if(old?.request===request)StudyStorage.removeItem(key);}catch{}
   if(action==='block'){await window.LessogroSafety?.refresh();friendProfile=null;reportUser=null;}
   if(action==='report'){notice='Bildirimin mevcut moderasyon kuyruğuna kaydedildi.';reportUser=null;}
   if(action==='invite_create'&&answer.outcome?.code){pendingCode='';notice='Davet kodu oluşturuldu. Önceki kullanılmamış kodun geçersiz. Kabul edilmiş arkadaşın 10 dakika içinde katılabilir.';}
   return answer;
  }catch(e){if(token===epoch){notice=message(e);transportFailed=!e.serverReply;if(e.serverReply)try{StudyStorage.removeItem(key);}catch{}}return null;}
  finally{if(token===epoch){busy=false;pollDue=0;render();}}
 }
 const button=(label,action,data='',kind='')=>'<button type="button" class="duel-button '+kind+'" data-duel-action="'+action+'" '+data+' '+(busy||(action==='invite_create'&&!codesReady())?'disabled':'')+'>'+esc(label)+'</button>';
 function selection(){
  const scopes=availableScopes(),topicOptions=(state?.topicOptions||[]).filter(s=>s.course===course&&(level==='*'||s.level===level));
  if(selectionReady()){
   const courses=[...new Set((state.scopes||[]).map(x=>x.course))];
   const levels=[...new Set([(level!=='*'?level:null),...(state.scopes||[]).filter(x=>course==='*'||x.course===course).map(x=>x.level)].filter(x=>x!==null&&(course!=='*'||x!=='')))];
   const topics=(state.topicOptions||[]).filter(x=>(course==='*'||x.course===course)&&(level==='*'||x.level===level));
   const uniqueTopics=[...new Map(topics.map(x=>[topicValue(x),x])).values()];
   const exhausted=poolReady()&&topics.some(x=>topicValue(x)===topic&&x.available===false);
   return '<div class="duel-scope"><label class="duel-scope-main"><span class="study-field-icon" aria-hidden="true">'+ui.icon('book')+'</span><span class="study-sr-only">Ders</span><select id="duel-scope" aria-label="Düello dersi" '+(busy?'disabled':'')+'><option value="*" '+(course==='*'?'selected':'')+'>Tümü</option>'+courses.map(c=>'<option value="'+esc(c)+'" '+(course===c?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select></label>'+
    '<label class="duel-level-select"><span>Seviye / sınıf</span><select id="duel-level" aria-label="Düello seviyesi veya sınıfı" '+(busy?'disabled':'')+'><option value="*" '+(level==='*'?'selected':'')+'>Tümü</option>'+levels.map(l=>'<option value="'+esc(l)+'" '+(level===l?'selected':'')+'>'+esc(l||'Genel')+'</option>').join('')+'</select></label>'+
    '<label class="duel-topic-select"><span class="study-field-icon" aria-hidden="true">'+ui.icon('random')+'</span><span>Konu</span><select id="duel-topics" aria-label="Düello konu seçimi" '+(busy?'disabled':'')+'><option value="*" '+(topic==='*'?'selected':'')+'>Tümü · Rastgele tek konu</option>'+uniqueTopics.map(t=>'<option value="'+esc(topicValue(t))+'" '+(topic===topicValue(t)?'selected':'')+'>'+esc(t.topic)+(poolReady()&&(course==='*'||level==='*')?' · '+esc(scopeLabel(t.course,t.level)):'')+(poolReady()&&t.available===false?' · Yeni soru yetersiz':'')+'</option>').join('')+'</select></label></div><p class="duel-muted">'+(exhausted?'Bu konuda önceki maç dışında beş uygun soru kalmadı. Başka konu veya Tümü seç.':'Tümü yalnız seçildiği alanı serbest bırakır. Ortak uygun havuzdan tek ders, seviye ve konuda aynı 5 soru seçilir.')+'</p>';
  }
  return '<div class="duel-scope"><label class="duel-scope-main"><span class="study-field-icon" aria-hidden="true">'+ui.icon('book')+'</span><span class="study-sr-only">Ders ve seviye / sınıf</span><select id="duel-scope" aria-label="Düello dersi ve seviye / sınıf" '+(busy?'disabled':'')+'><option disabled>Tümü · Sunucu güncellemesi bekleniyor</option>'+scopes.map((s,i)=>'<option value="'+i+'" '+(s.course===course&&s.level===level?'selected':'')+'>'+esc(scopeLabel(s.course,s.level))+'</option>').join('')+'</select></label>'+
   '<label class="duel-topic-select"><span class="study-field-icon" aria-hidden="true">'+ui.icon('random')+'</span><span>Rastgele konu</span><select id="duel-topics" aria-label="Düello konu seçimi" '+(busy||!topicsReady()?'disabled':'')+'><option value="pool" '+(!randomTopics?'selected':'')+'>Mevcut ders havuzu</option><option value="random" '+(randomTopics?'selected':'')+'>Rastgele konular</option></select></label></div>'+(!topicsReady()?'<p class="duel-muted">Rastgele konular için sunucu güncellemesi bekleniyor. Mevcut düello kullanılabilir.</p>':'');
 }
 function peerRow(p,type='friend'){
  const name='<button type="button" class="duel-name" data-duel-profile="'+esc(p.userId)+'">'+esc(shortName(p))+'</button>';
  let actions='';
  if(type==='incoming')actions=button('Kabul et','friend_accept','data-user="'+p.userId+'"','primary')+button('Reddet','friend_decline','data-user="'+p.userId+'"');
  else if(type==='outgoing')actions='<span class="duel-muted">İstek bekliyor</span>';
  else if(type==='search')actions=(state.friends||[]).some(x=>x.userId===p.userId)?'<span>✓ Arkadaş</span>':button('Arkadaş ekle','friend_request','data-user="'+p.userId+'"');
  else actions=button('Düello davet et','invite_create','data-user="'+p.userId+'"','primary');
  return '<li class="duel-peer">'+avatar(p)+'<div class="duel-peer-name">'+name+'</div><div class="duel-peer-actions">'+actions+'</div></li>';
 }
 function inviteList(){
  const list=codesReady()?(state?.invites||[]):[];if(!list.length)return '';
  return '<section class="duel-panel"><h2>Davetler</h2><ul class="duel-list">'+list.map(i=>'<li class="duel-invite"><div><strong>'+esc(i.sender.userId===owner?'Gönderdiğin davet':shortName(i.sender))+'</strong><p>'+esc(scopeLabel(i.course,i.level))+' · Ücretsiz · '+formatDate(i.expiresAt)+'’e kadar</p></div>'+
   (i.sender.userId===owner?button('Kodu kopyala','copy_code','data-code="'+i.code+'"')+button('İptal','invite_cancel','data-invite="'+i.id+'"'):button('Düelloya katıl','invite_redeem','data-code-id="'+i.id+'"','primary'))+'</li>').join('')+'</ul></section>';
 }
 function friendsHTML(){
  if(friendProfile){const p=friendProfile,friend=(state.friends||[]).some(x=>x.userId===p.userId);
   return '<section class="duel-panel">'+button('Arkadaş listesine dön','friends_back')+'<div class="duel-friend-profile">'+avatar(p)+'<h2>'+esc(shortName(p))+'</h2><p>'+ (friend?'✓ Arkadaşınız':'Herkese açık kullanıcı adı')+'</p></div>'+selection()+
    (friend?button('Ücretsiz düelloya davet et','invite_create','data-user="'+p.userId+'"','primary')+button('Arkadaşlıktan çıkar','friend_remove','data-user="'+p.userId+'"'):button('Arkadaş ekle','friend_request','data-user="'+p.userId+'"'))+
    '<details class="duel-safety"><summary>Güvenlik seçenekleri</summary>'+button('Kullanıcıyı bildir','report_open','data-user="'+p.userId+'"')+button('Engelle','block','data-user="'+p.userId+'"')+'</details>'+
    (reportUser===p.userId?'<form id="duel-report"><label>Bildirim nedeni<select id="duel-report-reason" name="reason">'+[['harassment','Taciz'],['spam','Spam / yanıltıcı davranış'],['unsafe','Zararlı davranış'],['other','Diğer']].map(([v,t])=>'<option value="'+v+'" '+(v===reportDraft.reason?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>Açıklama<textarea id="duel-report-details" name="details" maxlength="1000">'+esc(reportDraft.details)+'</textarea></label><button class="duel-button" type="submit">Bildirimi gönder</button></form>':'')+'</section>'+inviteList();
  }
  return '<section class="duel-panel"><h2>Arkadaş bul</h2><form id="duel-search"><label>Kullanıcı adı<input id="duel-search-text" type="search" value="'+esc(search)+'" minlength="3" maxlength="20" autocomplete="off" placeholder="En az 3 karakter"></label><button type="submit" class="duel-button">Ara</button></form>'+
   '<ul class="duel-list">'+results.map(p=>peerRow(p,'search')).join('')+'</ul>'+(search&&results.length===0?'<p class="duel-muted">Arama sonuçları burada görünür; eşleşme yoksa kullanıcı adını kontrol et.</p>':'')+'</section>'+
   ((state.incoming||[]).length?'<section class="duel-panel"><h2>Gelen istekler</h2><ul class="duel-list">'+state.incoming.map(p=>peerRow(p,'incoming')).join('')+'</ul></section>':'')+
   '<section class="duel-panel"><h2>Arkadaşların · '+state.friendCount+'</h2>'+selection()+'<ul class="duel-list">'+(state.friends||[]).map(p=>peerRow(p)).join('')+'</ul>'+(!state.friendCount?'<p>Henüz arkadaşın yok. Kullanıcı adıyla arama yapıp istek gönderebilirsin.</p>':'')+'</section>'+
   ((state.outgoing||[]).length?'<section class="duel-panel"><h2>Gönderilen istekler</h2><ul class="duel-list">'+state.outgoing.map(p=>peerRow(p,'outgoing')).join('')+'</ul></section>':'')+inviteList();
 }
 function topicHTML(m){
  const topics=Array.isArray(m?.topics)?m.topics.filter(t=>typeof t==='string'&&t.trim()):[];
  return (m?.repeatWarning?'<p class="duel-repeat-warning" role="status">'+esc(m.repeatWarning)+'</p>':'')+(m?.selectionVersion===93?'<p class="duel-muted">5 soru · Tek konu · Aynı soru sırası</p>':'')+(m?.randomTopics?'<strong class="duel-topic-label">Rastgele konular</strong>':'')+(topics.length?'<ul class="duel-topic-list" aria-label="Maçta seçilen konular">'+topics.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'');
 }
 function startHTML(m){
  return '<section class="duel-intro" aria-labelledby="duel-intro-title"><p class="duel-topic-label">'+(m.kind==='ranked'?'Sıralamalı düello':'Ücretsiz arkadaş maçı')+'</p><h2 id="duel-intro-title" tabindex="-1">Düello başlıyor</h2><p>'+esc(scopeLabel(m.course,m.level))+'</p>'+topicHTML(m)+
   '<div class="duel-players duel-intro-players">'+m.players.map(p=>'<div>'+avatar(p)+'<strong>'+esc(shortName(p))+'</strong></div>').join('<span class="duel-vs">VS</span>')+'</div>'+
   (m.kind==='friend'?lobby.render(state.room,m,owner):'')+'<div class="duel-countdown" role="timer" aria-live="polite" aria-atomic="true" aria-label="Maç başlangıcına kalan süre" data-duel-countdown="'+esc(m.startsAt)+'">3</div><p>5 soru · Her soruda '+questionSeconds(m)+' saniye</p>'+button('Başlamadan vazgeç','match_decline','data-match="'+m.id+'"')+'</section>';
 }
 function battleHTML(m){
  const q=m.question,me=own(m),reveal=m.phase==='reveal',response=q.responses?.find(x=>x.userId===owner);
  const draft=answerDraft?.matchId===m.id&&answerDraft.number===q.number?answerDraft.choice:null;
  const selected=q.selectedChoice??draft,locked=busy||me?.submitted||reveal||selected!=null;
  const players=[opponent(m),me].filter(Boolean).map(p=>'<div class="duel-contestant '+(p.userId===owner?'is-self':'')+'">'+avatar(p)+'<strong>'+esc(p.userId===owner?'Sen':shortName(p))+'</strong><span>'+esc(p.score)+' puan</span></div>').join('<span class="duel-versus" aria-hidden="true">VS</span>');
  const status=reveal?(response?.timedOut?'Süre doldu':response?.correct?'Doğru yanıt':'Yanlış yanıt'):(me?.submitted?'Yanıtın gönderildi · Rakibin düşünüyor':selected!=null?'Yanıtın doğrulanıyor…':'Yanıtını seç');
  return '<section class="duel-battle" aria-label="Düello maçı"><div class="duel-battle-players">'+players+'</div>'+
   '<div class="duel-clock-row"><div class="duel-time" role="progressbar" aria-valuemin="0" aria-valuemax="'+questionSeconds(m)+'" aria-valuenow="0" data-duel-progress="'+esc(q.endsAt)+'" aria-label="Soru için kalan süre"><span class="duel-time-fill" aria-hidden="true"></span></div><div class="duel-seconds" role="timer" aria-label="Kalan süre" data-duel-question-left><strong data-duel-seconds></strong><span>sn</span></div></div>'+
   '<section class="duel-question-card"><div class="duel-question-context"><span>'+ui.icon('book')+esc(scopeLabel(m.course,m.level))+'</span>'+(m.topics?.length?'<small>'+esc(m.topics.join(' · '))+'</small>':'')+'</div><h2 id="duel-question-title" tabindex="-1" class="duel-question" lang="'+esc(q.language||'tr')+'">'+esc(q.prompt)+'</h2>'+
   '<div class="duel-options" role="group" aria-label="Cevap seçenekleri">'+q.choices.map((choice,i)=>'<button type="button" data-duel-answer="'+i+'" aria-pressed="'+(selected===choice)+'" class="'+(selected===choice?'is-selected ':'')+(reveal&&q.answer===choice?'is-correct':'')+'" '+(locked?'disabled':'')+'><span aria-hidden="true">'+('ABCD'[i]||String(i+1))+'</span><span class="duel-option-copy">'+esc(choice)+'</span></button>').join('')+'</div>'+
   '<div class="duel-answer-status" role="status"><span>'+esc(status)+'</span>'+(!reveal&&me?.submitted?'<span class="duel-thinking" aria-hidden="true"><i></i><i></i><i></i></span>':'')+'</div>'+
   (reveal?'<div class="duel-feedback"><p>Doğru cevap: '+esc(q.answer)+'</p><p>Bu sorudan '+esc(response?.points||0)+' puan</p>'+sourceLink(q)+'</div>':'')+'</section>'+
   '<div class="duel-battle-exit">'+button('Maçtan ayrıl','leave_confirm','','subtle')+'</div></section>';
 }
 function queueHTML(q){
  const poolMessage=poolReady()?'Aynı konuda, iki oyuncunun bu kapsamdaki son düellosu dışında 5 uygun soru aranıyor. Ders, seviye ve konu tercihlerin korunur. Uygun rakip veya soru havuzu yoksa arama sürer.':'Ortak açık konuda 5 soru aranıyor. Ders, seviye ve konu tercihlerin korunur. Uygun rakip yoksa arama sürer.';
  return '<section class="duel-panel duel-searching"><div class="duel-search-orbit" aria-hidden="true"><span></span><i></i></div><h2>Uygun rakip aranıyor</h2><p class="duel-search-selection">'+esc(scopeLabel(q.course,q.level))+'</p><p class="duel-search-topic">'+esc(!q.topic||q.topic==='*'?'Tümü · Rastgele tek konu':q.topic)+'</p><p>Rakip bulunmadan Sikke kesilmez. Eşleşme bulununca maçın konusu ve iki taraflı 10 Sikke onayı otomatik açılır.</p><p class="duel-muted">'+esc(poolMessage)+'</p>'+button('Aramayı durdur','queue_leave')+'</section>';
 }
 function matchHTML(m){
  if(m.status==='countdown')return startHTML(m);
  if(m.status==='active'&&m.question)return battleHTML(m);
  if(m.status==='active')return '<section class="duel-panel"><h2>Maça yeniden bağlanılıyor</h2><p>Soru verisi henüz doğrulanamadı. Sunucudaki maç ve süre korunuyor.</p>'+button('Durumu yenile','refresh')+'</section>';
  const me=own(m),rival=opponent(m),fee=m.fee?'Oyuncu başına 10 Sikke':'Ücretsiz arkadaş maçı';
  const players='<div class="duel-players">'+m.players.map(p=>'<div>'+avatar(p)+'<strong>'+esc(p.userId===owner?'Sen':shortName(p))+'</strong><span>'+p.score+' puan · '+p.correct+' doğru</span>'+
   (m.status==='confirming'?'<small>'+ (p.accepted?'✓ Kabul etti':'Onay bekleniyor')+'</small>':'')+'</div>').join('<span class="duel-vs">VS</span>')+'</div>';
  let html='<section class="duel-panel duel-match"><h2>'+esc(scopeLabel(m.course,m.level))+'</h2><p class="duel-muted">'+fee+'</p>'+(['confirming'].includes(m.status)?topicHTML(m):'')+(['confirming','countdown'].includes(m.status)&&m.kind==='friend'?lobby.render(state.room,m,owner):'')+players;
  if(m.status==='confirming')return html+'<p>5 soru · Her soruda '+questionSeconds(m)+' saniye</p><p>İki oyuncu da kabul ettiğinde maç otomatik başlar. Şu an ücret kesilmedi.</p><p data-duel-deadline="'+esc(m.expiresAt)+'"></p>'+(!me?.accepted?button(m.fee?'10 Sikke ile kabul et':'Ücretsiz maçı kabul et','match_accept','data-match="'+m.id+'"','primary'):'<p>✓ Onayın kaydedildi; rakibin bekleniyor.</p>')+button('Vazgeç','match_decline','data-match="'+m.id+'"')+'</section>';
  const reasons={finished:'Beş soru tamamlandı.',forfeit:'Oyunculardan biri maç başladıktan sonra ayrıldı. Hükmen sonuç; maç XP’si yok.',declined:'Maç başlamadan vazgeçildi.',offer_expired:'Eşleşmenin onay süresi doldu.',connection_unverified:'İki oyuncunun bağlantısı doğrulanamadı. Teknik iptal; XP verilmedi.',balance_unavailable:'Oyunculardan birinin 10 Sikke bakiyesi yok; maç başlamadı.',blocked:'Engelleme nedeniyle maç başlamadı.',account_deleted:'Oyunculardan birinin hesabı kaldırıldı; maç iptal edildi.'};
  const result=m.status==='cancelled'?'Maç iptal':m.winner===null?'Berabere':m.winner===owner?'Kazandın':'Kaybettin';
  return html+'<h3 class="duel-result">'+result+'</h3><p>'+esc(reasons[m.reason]||'Sunucu sonucu kaydetti.')+'</p>'+ (m.refunded?'<p>✓ 10 Sikke giriş bedelin iade edildi.</p>':'')+
   '<p>Maç XP’si: +'+m.myXP+(m.xpReason==='daily_cap'?' · Günlük 3 maç XP sınırına ulaştın.':'')+'</p>'+
   '<p class="duel-muted">Düello puanı normal test, ders ve lig ilerlemesine eklenmez.</p>'+button('Tekrar oyna','rematch','data-match="'+m.id+'"','primary')+button('Düello ekranına dön','dismiss_match')+
   (m.review?.length?'<details class="duel-review"><summary>Soruları gözden geçir</summary>'+m.review.map(q=>'<article><strong>'+q.number+'. '+esc(q.prompt)+'</strong><p>Yanıt: '+esc(q.answer)+'</p>'+sourceLink(q)+'</article>').join('')+'</details>':'')+'</section>';
 }
 function sourceLink(q){try{const u=new URL(q.sourceUrl);if(u.protocol!=='https:')return '';return '<a href="'+esc(u.href)+'" target="_blank" rel="noopener noreferrer">'+esc(q.sourceTitle||'Bilginin kaynağı')+'</a>';}catch{return '';}}
 function playHTML(){
  const m=state?.match;if(m&&['confirming','countdown','active'].includes(m.status))return matchHTML(m);
  if(state.room?.status==='waiting'&&!state.queue)return waitingHTML(state.room);
  // Queue/room/live match always take precedence over an explicitly opened result.
  if(resultMatch&&!state.queue)return matchHTML(resultMatch);
  if(state.queue)return queueHTML(state.queue);
  const last=state.recent?.[0];
  return '<section class="duel-home" aria-label="Düello seçenekleri">'+selection()+'<div class="duel-modes"><article class="duel-mode-friend">'+ui.art('duel-friends')+'<div class="duel-mode-copy"><h2>Arkadaşla düello</h2><p>Kabul edilmiş arkadaşına özel maç.</p><p class="duel-mode-scope">'+esc(scopeLabel())+'</p><strong>Ücretsiz</strong>'+button('Arkadaş seç','friends_open','','primary')+'</div></article><article class="duel-mode-random">'+ui.art('duel-orbit')+'<div class="duel-mode-copy"><h2>Rastgele rakip</h2><p>'+ (course==='*'?'Ortak açık bir konuda aktif rakiple oyna.':'Seçili ders ve seviyede aktif rakiple oyna.')+'</p><p class="duel-mode-scope">'+esc(scopeLabel())+'</p><strong>Oyuncu başına 10 Sikke</strong>'+button('Rakip bul','queue_join','','primary')+'</div></article></div></section>'+inviteList()+
   '<section class="duel-panel duel-code-entry"><h2>'+ui.icon('share',20)+' Davet kodu</h2><p class="duel-code-caption">Arkadaşının davet kodunu gir.</p><form id="duel-code"><label><span class="study-sr-only">Arkadaşının davet kodu</span><input id="duel-invite-code" aria-label="Arkadaşının davet kodu" value="'+esc(pendingCode)+'" autocomplete="off" maxlength="24" autocapitalize="characters" spellcheck="false" placeholder="12 karakterlik kod" '+(!codesReady()?'disabled':'')+'></label><button class="duel-button" type="submit" '+(!codesReady()?'disabled':'')+'>Katıl</button></form>'+button('Davet kodu oluştur','invite_create','','subtle')+'<details class="duel-code-help"><summary>Kod kuralları</summary><p class="duel-muted">Kod 10 dakika geçerli, tek kullanımlıktır. Kabul edilmiş arkadaşın katılabilir. Yeni kod, önceki kullanılmamış kodunu geçersiz kılar.</p></details></section>'+rewardedHTML()+
   '<details class="duel-panel duel-rules"><summary>Puan, Sikke ve bağlantı kuralları</summary><p>5 soru; süre maçın sunucu kaydından gösterilir. Doğru cevap 100 + sunucunun ölçtüğü hıza göre en fazla 20 puan; yanlış veya süre aşımı 0.</p><p>Eşit puanda doğru sayısı, ardından toplam sunucu yanıt süresi karşılaştırılır. Yine eşitse beraberliktir.</p><p>Giriş Sikkeleri kazanana aktarılmaz. Başlamayan/teknik iptal olan maçta ücret iade edilir. Başladıktan sonra açıkça ayrılmak hükmen sonuçtur ve maç XP’si kazandırmaz.</p><p>Tamamlanan maç: kazanan +10, kaybeden +3, beraberlikte +5 XP. Günde en fazla 3 maç için XP. Bugün ödüllendirilen maç: '+(state.duelXPCount||0)+' / 3.</p><p>Bağlantı kesilirse geri dönerek aynı maça bağlanabilirsin; sunucu süreleri devam eder. Süre sonunda iki tarafın da son 5 saniyede bağlantısı doğrulanamamışsa sonuç dayatılmaz; teknik iptal/iade uygulanır. Tek kopma otomatik hükmen kayıp değildir.</p></details>'+
   (last?'<section class="duel-panel duel-recent"><h2>Son maç</h2><p>'+esc(scopeLabel(last.course,last.level))+'</p>'+button('Sonucu aç','last_match')+'</section>':'');
 }
 function rewardedHTML(){
  const status=window.StudyRewardedAds?.status?.();
  // No real provider/verification contract is installed. Never simulate a viewing timer or grant.
  return '<details class="duel-panel duel-ad"><summary>Sikke seçenekleri</summary><button type="button" class="duel-button" data-duel-action="ad_info" aria-disabled="true">Reklam izle, 5 Sikke kazan · Kullanılamıyor</button><p class="duel-muted">'+esc(status?.message||'Ödüllü reklam sağlayıcısı henüz bağlı değil.')+' Reklam gösterilmez ve Sikke verilmez.</p></details>';
 }
 function waitingHTML(room){
  return '<section class="duel-panel"><h2>Arkadaşla düello · Ücretsiz</h2><p>'+esc(scopeLabel(room.course,room.level))+'</p>'+(room.randomTopics?'<p class="duel-topic-label">Rastgele konular</p>':'')+lobby.render(room,null,owner)+
   '<div class="duel-code-card"><strong>Davet kodun</strong><code class="duel-readable-code" tabindex="0">'+esc(lobby.format(room.code))+'</code><p data-room-expiry="'+esc(room.expiresAt)+'"></p>'+button('Kodu kopyala','copy_code','data-code="'+esc(room.code)+'"')+'</div>'+
   '<p class="duel-muted">Kod yalnız kabul edilmiş bir arkadaşını bu boş odaya alır. Rakibin katılması sunucudan doğrulanır. Yeni kod oluşturursan bu kod geçersiz olur.</p>'+button('Yeni kod oluştur','invite_create','data-room="'+room.id+'"')+button('Odayı kapat','invite_cancel','data-invite="'+room.id+'"')+'</section>';
 }
 function render(){
  const root=page();if(!root)return;renderCounter();
  const known=state?.ownerId===owner;
  let body='';if(!known)body='<section class="duel-panel"><h2>Arkadaşlar ve Düello</h2><p>'+esc(service==='guest'?'Arkadaşlık ve gerçek oyuncuyla düello için bulut hesabına giriş yap. Misafir rakip veya yerel ödül üretilmez.':notice||'Hesap ve sunucu kayıtları hazırlanıyor…')+'</p>'+button('Yeniden bağlan','refresh')+'</section>';
  else body=(view==='friends'?friendsHTML():playHTML());
  const wasStarting=root.classList.contains('duel-starting'),starting=known&&view==='play'&&state?.match?.status==='countdown';root.classList.toggle('duel-starting',!!starting);
  const playing=known&&view==='play'&&state?.match?.status==='active'&&!!state.match.question;
  const questionKey=playing?state.match.id+':'+state.match.question.number+':'+state.match.question.startsAt:'',newQuestion=!!questionKey&&renderedQuestion!==questionKey;
  renderedQuestion=questionKey;
  root.classList.toggle('duel-playing',!!playing);
  document.body.classList.toggle('duel-focus',!!active()&&(!!playing||!!starting));
  const html='<header class="duels-header study-masthead">'+ui.brand()+(window.StudyResources?.markup()||'')+'</header><div class="duels-heading"><h1>Düello</h1>'+
   (playing?'<strong class="duel-round" aria-label="Soru '+state.match.question.number+' / 5"><span>'+state.match.question.number+'</span> / 5</strong>':'<button type="button" class="duel-refresh" data-duel-action="refresh" aria-label="Arkadaşlar ve maç durumunu yenile">'+ui.icon('refresh',20)+'</button>')+'</div>'+
   (!playing?'<div class="duel-view-tabs" role="group" aria-label="Düello bölümü"><button type="button" data-duel-view="play" aria-pressed="'+(view==='play')+'">1v1 Düello</button><button type="button" data-duel-view="friends" '+(['confirming','countdown','active'].includes(state?.match?.status)?'disabled':'')+' aria-pressed="'+(view==='friends')+'">Arkadaşlar'+(known?' · '+state.friendCount:'')+'</button></div>':'')+
   '<p class="duel-status" role="status" aria-live="polite">'+esc(known&&!(playing&&answerDraft&&busy)?notice:'')+'</p>'+ (transportFailed&&known?'<p class="duel-offline">Bağlantı kesildi veya yanıt doğrulanamadı. Görünen son kayıt korunuyor; kalan süre sunucuda devam eder. '+button('Yeniden bağlan','refresh')+'</p>':'')+body;
  if(html===lastHTML){paintTimers();return;}
  const focus=document.activeElement,id=root.contains(focus)?focus.id:'',selection=id&&'selectionStart'in focus?[focus.selectionStart,focus.selectionEnd]:null;
  const oldLobby=root.querySelector('[data-room-stage]'),scroll=root.scrollTop;root.innerHTML=html;lastHTML=html;root.scrollTop=scroll;lobby.mount(root,oldLobby);
  if(id&&$(id)){if(id==='duel-search-text')$(id).value=search;$(id).focus({preventScroll:true});if(selection)$(id).setSelectionRange(...selection);}
  bind();paintTimers();ui.paint(root);ui.sync();if(starting&&!wasStarting){root.scrollTop=0;$('duel-intro-title')?.focus({preventScroll:true});}
  if(newQuestion&&active()){root.scrollTop=0;$('duel-question-title')?.focus({preventScroll:true});}
 }
 function renderCounter(){
  const header=document.querySelector('#profile-page .profile-header');if(!header)return;
  let wrap=header.querySelector('.profile-social-actions');if(!wrap){wrap=document.createElement('div');wrap.className='profile-social-actions';header.querySelector('#display-username')?.after(wrap);}
  let b=$('profile-friends');if(!b){b=document.createElement('button');b.id='profile-friends';b.type='button';b.className='profile-friends';wrap.append(b);b.onclick=()=>openFriends();}
  const frames=header.querySelector('.profile-frames-control');if(frames&&frames.parentElement!==wrap)wrap.append(frames);
  const known=state?.ownerId===owner;
  b.textContent=known?(state.friendCount?'Arkadaşlar '+state.friendCount:'Arkadaş ekle'):'Arkadaşlar';
  b.setAttribute('aria-label',known?state.friendCount+' kabul edilmiş arkadaş. Arkadaş listeni aç.':'Arkadaş listesini aç');
 }
 // Canonical timestamps are immutable for a question; RPC refreshes never restart its clock.
 function questionSeconds(m){const q=m?.question,d=(Date.parse(q?.endsAt)-Date.parse(q?.startsAt))/1000;return Number.isFinite(d)&&d>0?d:Number(m?.seconds)||15;}
 function stopClock(){if(clockCue)clockCue.skipBeat=true;if(clockFrame)cancelAnimationFrame(clockFrame);clockFrame=0;if(clockCue?.audible){window.LessogroAudio?.stopDuelClock?.();clockCue.audible=false;}}
 function paintClock(){
  const m=state?.match,q=m?.question,node=page()?.querySelector('[data-duel-progress]');
  if(!active()||view!=='play'||m?.status!=='active'||!q||!node){stopClock();return;}
  const start=Date.parse(q.startsAt),end=Date.parse(q.endsAt),duration=end-start;
  if(!Number.isFinite(duration)||duration<=0){stopClock();return;}
  const t=now(),left=Math.max(0,Math.min(duration,end-t)),seconds=left/1000,key=owner+':'+m.id+':'+q.number+':'+start;
  const beat=Math.max(0,Math.floor((t-start)/1000)),eligible=t>=start&&t<end&&m.phase!=='reveal'&&!own(m)?.submitted&&!busy&&!transportFailed;
  if(clockCue?.key!==key){stopClock();clockCue={key,beat,at:-Infinity,left,audible:false,ended:false};}
  node.style.setProperty('--duel-remaining',String(left/duration));
  const mix=(a,b,n)=>a.map((x,i)=>Math.round(x+(b[i]-x)*Math.max(0,Math.min(1,n))));
  const green=[63,195,135],orange=[239,161,66],red=[228,96,88];
  const rgb=seconds>10?mix(green,orange,(12-seconds)/2):mix(orange,red,(7-seconds)/2);
  node.style.setProperty('--duel-clock-color','rgb('+rgb.join(',')+')');
  node.style.setProperty('--duel-clock-glow',String(Math.max(0,Math.min(.22,(10-seconds)*.022))));
  node.style.setProperty('--duel-clock-pulse',String(Math.max(.025,Math.min(.13,(10-seconds)*.0105+.025))));
  node.dataset.warning=String(eligible&&seconds<=10);node.dataset.urgent=String(eligible&&seconds<=5);node.dataset.running=String(eligible);
  const whole=Math.ceil(seconds),label=page()?.querySelector('[data-duel-question-left]'),number=label?.querySelector('[data-duel-seconds]');if(number){number.textContent=String(whole);label.setAttribute('aria-label',whole+' saniye kaldı');label.style.setProperty('--duel-remaining',String(left/duration));label.style.setProperty('--duel-clock-color','rgb('+rgb.join(',')+')');}else if(label)label.textContent=whole>0?whole+' sn kaldı':'Sunucu sonucu bekleniyor…';if(node.getAttribute('aria-valuenow')!==String(whole)){node.setAttribute('aria-valuenow',String(whole));node.setAttribute('aria-valuetext',whole+' saniye kaldı');}
  if(clockCue.skipBeat){clockCue.beat=beat;clockCue.skipBeat=false;}
  if(!eligible){if(clockCue.audible){window.LessogroAudio?.stopDuelClock?.();clockCue.audible=false;}
   if(left===0&&clockCue.left>0&&!clockCue.ended&&m.phase!=='reveal'&&!own(m)?.submitted&&!busy&&!transportFailed){clockCue.ended=true;lobby.timeout?.(m);clockCue.audible=true;}
  }else if(beat!==clockCue.beat&&performance.now()-clockCue.at>=950){
   // Never replay missed beats after tab return, clock correction, slow polling or a muted interval.
   if(beat===clockCue.beat+1&&window.StudyPreferences?.get().effects){if(seconds<=5&&window.StudySound)window.StudySound.play('duelTick');else window.LessogroAudio?.sfx(beat%2?'duel-tick':'duel-tock');clockCue.audible=true;clockCue.at=performance.now();}
  }
  clockCue.beat=beat;clockCue.left=left;
  if(left>0&&!clockFrame){clockFrame=requestAnimationFrame(()=>{clockFrame=0;paintClock();});}
 }
 function paintTimers(){
  window.StudyResources?.paint(page());
  const t=now();page()?.querySelectorAll('[data-duel-deadline]').forEach(n=>{const left=Math.max(0,Math.ceil((Date.parse(n.dataset.duelDeadline)-t)/1000));n.textContent=left>0?left+' sn kaldı':'Sunucu sonucu bekleniyor…';});
  page()?.querySelectorAll('[data-duel-countdown]').forEach(n=>{const left=Math.max(0,Math.ceil((Date.parse(n.dataset.duelCountdown)-t)/1000)),text=left?String(left):'Başlangıç doğrulanıyor…';if(n.textContent!==text)n.textContent=text;n.classList.toggle('is-waiting',left===0);lobby.countdown(state?.match,left);});
  paintClock();
  page()?.querySelectorAll('[data-room-expiry]').forEach(n=>{const seconds=Math.max(0,Math.ceil((Date.parse(n.dataset.roomExpiry)-t)/1000));n.textContent=seconds?Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+' kaldı':'Kodun süresi doldu; sunucu durumu yenileniyor.';});
  const m=state?.match,q=m?.question,closed=!q||t<Date.parse(q.startsAt)||t>=Date.parse(q.endsAt)||m.phase==='reveal'||own(m)?.submitted||(answerDraft?.matchId===m?.id&&answerDraft.number===q?.number)||q?.selectedChoice!=null;
  page()?.querySelectorAll('[data-duel-answer]').forEach(b=>b.disabled=busy||closed||transportFailed);
 }
 function bind(){
  const root=page();root.querySelectorAll('[data-duel-view]').forEach(b=>b.onclick=()=>{view=b.dataset.duelView;friendProfile=null;render();refresh();});
  root.querySelectorAll('[data-duel-profile]').forEach(b=>b.onclick=async()=>{const id=b.dataset.duelProfile;const p=[...(state.friends||[]),...(state.incoming||[]),...(state.outgoing||[]),...results].find(x=>x.userId===id);if(p){friendProfile=p;view='friends';render();}});
  root.querySelectorAll('[data-duel-answer]').forEach(b=>b.onclick=async()=>{window.StudySound?.play?.('tap');window.StudyHaptics?.impact?.('light');const m=state?.match,q=m?.question;if(!q||b.disabled)return;stopClock();answerDraft={matchId:m.id,number:q.number,choice:q.choices[Number(b.dataset.duelAnswer)]};await mutate('answer',{matchId:m.id,number:q.number,answer:answerDraft.choice});});
  root.querySelectorAll('[data-duel-action]').forEach(b=>b.onclick=()=>act(b.dataset.duelAction,b));
  $('duel-scope')?.addEventListener('change',e=>{
   if(selectionReady()){course=e.target.value;if(course==='*'&&level==='')level='*';topic='*';randomTopics=false;render();return;}
   const scope=availableScopes()[Number(e.target.value)];if(scope){course=scope.course;level=scope.level;topic='*';randomTopics=false;render();}
  });
  $('duel-level')?.addEventListener('change',e=>{level=e.target.value;topic='*';render();});
  $('duel-topics')?.addEventListener('change',e=>{if(selectionReady())topic=e.target.value;else randomTopics=e.target.value==='random'&&topicsReady();render();});
  $('duel-resource-pill')?.addEventListener('click',()=>window.StudyResources?.open());
  $('duel-search')?.addEventListener('submit',e=>{e.preventDefault();runSearch();});
  $('duel-search-text')?.addEventListener('input',e=>{search=e.target.value;clearTimeout(searchTimer);if(search.trim().length>=3)searchTimer=setTimeout(runSearch,500);else{results=[];}});
  $('duel-code')?.addEventListener('submit',e=>{e.preventDefault();pendingCode=lobby.normalize($('duel-invite-code').value);if(!lobby.valid(pendingCode)){notice='12 karakterlik davet kodunu yaz veya yapıştır.';render();return;}redeem(pendingCode);});
  $('duel-invite-code')?.addEventListener('input',e=>{const node=e.target,pos=node.selectionStart;pendingCode=lobby.normalize(node.value);const next=lobby.normalize(node.value.slice(0,pos)).length;node.value=pendingCode;node.setSelectionRange(next,next);});
  $('duel-report')?.addEventListener('submit',e=>{e.preventDefault();mutate('report',{userId:reportUser,reason:e.target.elements.reason.value,details:e.target.elements.details.value.trim()});});
  $('duel-report')?.addEventListener('input',e=>{reportDraft={reason:e.currentTarget.elements.reason.value,details:e.currentTarget.elements.details.value};});
 }
 async function runSearch(){const query=search.trim().toLowerCase(),token=epoch;try{const r=await call('search',{query});if(token===epoch&&query===search.trim().toLowerCase()){results=r.outcome?.search||[];notice=results.length?'':'Bu kullanıcı adıyla sonuç bulunamadı.';render();}}catch(e){notice=message(e);render();}}
 async function redeem(code){const r=await mutate('invite_redeem',{code});if(r){dismissed='';view='play';pendingCode='';render();}}
 async function copyCode(code){
  if(!lobby.valid(code))return;try{await navigator.clipboard.writeText(lobby.format(code));notice='Davet kodu kopyalandı.';}
  catch{notice='Kopyalama izni yok. Ekrandaki kodu seçip kopyalayabilirsin: '+lobby.format(code);}render();
 }
 async function act(action,b){
  if(action==='ad_info'){notice='Ödüllü reklam sağlayıcısı henüz bağlı değil. Reklam gösterilmedi ve Sikke eklenmedi.';render();return;}
  if(action==='refresh'){await refresh();return;}
  if(action==='friends_open'){openFriends();return;}
  if(action==='friends_back'){friendProfile=null;reportUser=null;render();return;}
  if(action==='report_open'){reportUser=b.dataset.user;reportDraft={reason:'harassment',details:''};render();return;}
  if(action==='dismiss_match'){dismissed=resultMatch?.id||state?.match?.id||'';resultMatch=null;view='play';stopClock();render();return;}
  if(action==='last_match'){resultMatch=state.recent?.[0]||null;dismissed='';view='play';render();return;}
  if(action==='leave_confirm'){askLeave();return;}
  if(action==='copy_code'){await copyCode(b.dataset.code);return;}
  if(action==='rematch'){const m=resultMatch;if(!m)return;course=m.course;level=m.level;topic=m.selectionVersion===93?(poolReady()?m.topicIds?.[0]||m.topics?.[0]:m.topics?.[0])||'*':'*';randomTopics=m.randomTopics===true;dismissed=m.id;
   resultMatch=null;view='play';stopClock();notice='Seçimin hazır. Yeni maç için Arkadaş seç veya Rakip bul düğmesini kullan.';render();return;}
  if(action==='invite_redeem'){const i=state.invites.find(x=>x.id===b.dataset.codeId);if(!i)return;
   // The invited player receives the UUID invitation ID; redeem resolves it without disclosing another target's token.
   const r=await mutate('invite_redeem',{inviteId:i.id});if(r){view='play';dismissed='';render();}return;}
  let payload={};
  if(b.dataset.room&&state.room)payload={...scopePayload(state.room.course,state.room.level,state.room.randomTopics===true,(poolReady()?state.room.topicId:state.room.topic)||'*'),...(state.room.targetId?{userId:state.room.targetId}:{})};
  if((action==='queue_join'||action==='invite_create')&&!b.dataset.room)payload=scopePayload();
  if(b.dataset.user)payload.userId=b.dataset.user;if(b.dataset.match)payload.matchId=b.dataset.match;if(b.dataset.invite)payload.inviteId=b.dataset.invite;
  const r=await mutate(action,payload);if(r&&action==='invite_create'){view='play';friendProfile=null;dismissed=state.match?.id||'';render();}
  if(r&&['queue_join','queue_leave'].includes(action)){view='play';render();}
 }
 function openFriends(){view='friends';friendProfile=null;window.switchTab('duels');render();refresh();}
 function askLeave(next=null){
  const m=state?.match;if(!m||!['confirming','countdown','active'].includes(m.status)){if(next)next();return;}
  if(leaveDialog)return;
  const d=document.createElement('dialog');d.className='duel-leave';d.setAttribute('aria-labelledby','duel-leave-title');
  d.innerHTML='<h2 id="duel-leave-title">Maçtan ayrıl</h2><p>'+ (m.status==='active'?'Maç başladı. Ayrılırsan hükmen kaybedersin; giriş Sikkesi iade edilmez ve maç XP’si verilmez.':'Maç henüz başlamadı. Vazgeçersen ücret alınmaz; kesilmiş giriş bedeli iade edilir.')+'</p><p role="status"></p><button type="button" data-stay>Maça dön</button><button type="button" data-leave>Ayrıl</button>';
  const opener=document.activeElement;leaveDialog=d;document.body.append(d);d.querySelector('[data-stay]').onclick=()=>d.close();
  d.querySelector('[data-leave]').onclick=async()=>{const b=d.querySelector('[data-leave]');b.disabled=true;const r=await mutate('match_leave',{matchId:m.id});if(r){d.close();if(next){allowNavigation=true;try{next();}finally{allowNavigation=false;}}}else{d.querySelector('[role=status]').textContent=notice;b.disabled=false;}};
  d.addEventListener('close',()=>{leaveDialog=null;d.remove();opener?.isConnected&&opener.focus({preventScroll:true});},{once:true});d.showModal();d.querySelector('[data-stay]').focus();
 }
 const originalSwitch=window.switchTab;
 window.switchTab=function(t){
  if(t!=='duels'&&active()&&!allowNavigation&&state?.match&&['confirming','countdown','active'].includes(state.match.status))return askLeave(()=>window.switchTab(t));
  if(t!=='duels'&&active()&&state?.queue)mutate('queue_leave').catch(()=>{});
  if(t!=='duels'){document.body.classList.remove('duel-focus');stopClock();if(resultMatch){dismissed=resultMatch.id;resultMatch=null;}}originalSwitch(t);if(t==='duels'){render();refresh();}
 };
 window.StudyDuels=Object.freeze({openFriends,refresh:()=>refresh(),status:()=>({installed:service==='ready',ownerId:owner})});
 window.addEventListener('lessogro:account-ready',()=>{reset();refresh();if(pendingCode)window.switchTab('duels');});
 window.addEventListener('lessogro:cloud-auth',()=>{reset();refresh();});
 window.addEventListener('lessogro:account-data',()=>window.StudyResources?.paint(page()));
 window.addEventListener('lessogro:safety-changed',()=>refresh());window.addEventListener('online',()=>refresh());
 window.addEventListener('lessogro:page-changed',e=>{if(e.detail?.page!=='duels')document.body.classList.remove('duel-focus');if(['duels','profile'].includes(e.detail?.page))refresh();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stopClock();if(resultMatch){dismissed=resultMatch.id;resultMatch=null;lastHTML='';}}else refresh();});
 window.addEventListener('pagehide',()=>{stopClock();if(resultMatch){dismissed=resultMatch.id;resultMatch=null;lastHTML='';}});
 window.addEventListener('lessogro:effects-changed',()=>{if(!window.StudyPreferences?.get().effects)stopClock();});
 function pollDelay(){
  if(pollFailures)return Math.min(10000,1500*2**Math.min(pollFailures,3));
  if(['confirming','countdown','active'].includes(state?.match?.status))return 1200;
  if(state?.queue||state?.room?.status==='waiting')return 3000;
  return 8000;
 }
 setInterval(()=>{if(!active()||busy||pollJob||performance.now()<pollDue)return;
  const live=!!(state?.queue||state?.room?.status==='waiting'||['confirming','countdown','active'].includes(state?.match?.status));
  refresh(live);
 },400);
 setInterval(()=>{if(active())paintTimers();},200);
 reset();refresh();
})();

