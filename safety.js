/* Sunucu kimliğiyle koşul kabulü, bildirim, engel ve moderasyon. Reklam/ödül içermez. */
(() => {
 'use strict';const VERSION='2026-10-19';let owner=null,epoch=0,state=null,job=null,termsJob=null;
 const blocked=new Set(),toast=m=>window.showToast?.(m),emit=()=>window.dispatchEvent(new Event('lessogro:safety-changed'));
 function errorMessage(e){const m=String(e?.message||'');
  if(/AUTH_REQUIRED/.test(m))return 'Bu işlem için kendi hesabına yeniden giriş yap.';
  if(/MODERATOR_REQUIRED/.test(m))return 'Bu hesap moderasyon yetkisine sahip değil.';
  if(/REPORT_LIMIT/.test(m))return 'Günlük bildirim sınırına ulaştın. Acil başvurunu lessogro@gmail.com adresine iletebilirsin.';
  if(/EDITOR_REVIEW_REQUIRED/.test(m))return 'Hazır ders için editör incelemesi gerekir; bildirim kaydı korunuyor.';
  if(e?.code==='PGRST202'||/schema cache|does not exist/.test(m))return 'Bildirim ve engelleme servisi henüz kurulmamış. Başvurunu lessogro@gmail.com adresine iletebilirsin.';
  return 'İşlem doğrulanamadı. Bağlantını kontrol edip tekrar dene; kayıt yapılmış sayılmadı.';
 }
 async function call(action,payload={},request=null){
  const c=await SupabaseLeague.getClient(),auth=await c.auth.getUser();
  const user=auth.data?.user;if(auth.error||!user?.id||user.is_anonymous)throw Error('AUTH_REQUIRED');
  const at=epoch;if(owner&&owner!==user.id)throw Error('AUTH_REQUIRED');
  const r=await c.rpc('lessogro_safety',{p_action:action,p_request:request,p_payload:payload});
  if(at!==epoch)throw Error('AUTH_REQUIRED');if(r.error)throw r.error;return{data:r.data,userId:user.id};
 }
 async function refresh(){
  if(job)return job;
  const at=epoch;job=(async()=>{try{
   const r=await call('status');if(at!==epoch)return;
   if(r.data?.installed!==true||r.data.ownerId!==r.userId)throw Error('INVALID_STATUS');
   const before=[...blocked].sort().join(',');owner=r.userId;state=r.data;blocked.clear();
   for(const id of state.blockedUserIds||[])if(/^[0-9a-f-]{36}$/i.test(id))blocked.add(id);
   const mod=document.getElementById('safety-moderation');if(mod)mod.hidden=state.moderator!==true;
   if(before!==[...blocked].sort().join(','))emit();
  }catch{if(!owner){state=null;blocked.clear();} /* Okuma akışını ağ hatasıyla kesme; son doğrulanmış engeller korunur. */}
  finally{job=null;}})();return job;
 }
 function dialog(title){
  const d=document.createElement('dialog');d.className='safety-dialog';
  const close=document.createElement('button');close.type='button';close.className='safety-close';close.textContent='Kapat';close.onclick=()=>d.close();
  const h=document.createElement('h2');h.id='safety-title-'+Math.random().toString(36).slice(2);h.textContent=title;d.setAttribute('aria-labelledby',h.id);
  const status=document.createElement('p');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  d.append(close,h);d.status=status;d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);return d;
 }
 function action(label,run){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=async()=>{b.disabled=true;try{await run();}catch(e){const d=b.closest('dialog');if(d&&!d.status.isConnected)d.append(d.status);if(d)d.status.textContent=errorMessage(e);}finally{b.disabled=false;}};return b;}
 async function ensureTerms(){
  await refresh();if(!state?.installed)throw Error('SERVICE_UNAVAILABLE');if(state.termsAccepted&&state.termsVersion===VERSION)return true;
  if(termsJob)return termsJob;
  termsJob=new Promise(resolve=>{
   const d=dialog('Paylaşım kuralları');const p=document.createElement('p');p.textContent='Yalnız paylaşma hakkına sahip olduğun metin, görsel ve sesleri yükle. Hak ihlali, taciz, nefret, tehlikeli içerik ve spam paylaşma. İçeriğin mülkiyeti sende kalır; KonuPik yalnız hizmet içinde barındırma ve gösterme izni alır.';
   const a=document.createElement('a');a.href='/kullanim-kosullari';a.target='_blank';a.rel='noopener';a.textContent='Kullanım koşulları ve içerik kuralları';
   const label=document.createElement('label'),check=document.createElement('input');check.type='checkbox';label.append(check,document.createTextNode(' Kuralları okudum; paylaştığım içerik için gerekli haklara sahibim.'));
   const accept=action('Kabul et ve devam et',async()=>{if(!check.checked)return;const r=await call('accept_terms',{version:VERSION});if(r.data?.accepted!==true)throw Error('NOT_CONFIRMED');state={...state,termsAccepted:true,termsVersion:VERSION};d.dataset.accepted='true';d.close();});accept.disabled=true;check.onchange=()=>accept.disabled=!check.checked;
   d.append(p,a,label,accept,d.status);d.addEventListener('close',()=>resolve(d.dataset.accepted==='true'),{once:true});d.showModal();
  }).finally(()=>termsJob=null);return termsJob;
 }
 function report(target){
  const d=dialog('İçeriği veya kullanıcıyı bildir'),form=document.createElement('form');
  form.innerHTML='<label>Bildirim nedeni<select name="reason" required><option value="spam">Spam / yanıltıcı içerik</option><option value="harassment">Taciz / kişilik hakkı</option><option value="copyright">Telif hakkı</option><option value="unsafe">Zararlı içerik</option><option value="other">Diğer</option></select></label><label>Açıklama<textarea name="details" maxlength="1000" placeholder="Kişisel veya hassas bilgileri gereksiz yere ekleme."></textarea></label><button type="submit">Bildirimi gönder</button>';
  let request=crypto.randomUUID(),last='';
  form.onsubmit=async e=>{e.preventDefault();const b=form.querySelector('button');if(b.disabled)return;b.disabled=true;
   const payload={target,reason:form.elements.reason.value,details:form.elements.details.value.trim()};const signature=JSON.stringify(payload);if(last&&last!==signature)request=crypto.randomUUID();last=signature;
   try{const r=await call('report',payload,request);if(r.data?.received!==true)throw Error('NOT_CONFIRMED');d.status.textContent='Bildirimin kaydedildi. İnceleme sonucu otomatik kaldırma garantisi değildir.';form.hidden=true;}
   catch(error){d.status.textContent=errorMessage(error);}finally{b.disabled=false;}
  };d.append(form,d.status);d.showModal();
 }
 function options(note){
  const d=dialog('İçerik seçenekleri'),target=note.cloudBacked?'post:'+note.id:'fact:'+note.contentKey;
  d.append(action('Bu içeriği bildir',()=>{d.close();report(target);}));
  if(note.cloudBacked&&note.ownerId&&note.ownerId!==owner){
   d.append(action('Kullanıcıyı bildir',()=>{d.close();report('user:'+note.ownerId);}));
   d.append(action('Bu kullanıcıyı engelle',async()=>{const r=await call('block',{userId:note.ownerId});if(r.data?.blocked!==true)throw Error('NOT_CONFIRMED');blocked.add(note.ownerId);emit();d.close();toast('Bu hesabın gönderileri gizlendi. Ayarlar’dan engeli kaldırabilirsin.');}));
  }
  const a=document.createElement('a');a.href='mailto:lessogro@gmail.com?subject=KonuPik%20i%C3%A7erik%20bildirimi';a.textContent='E-posta ile başvur';d.append(document.createElement('p'),a,d.status);d.showModal();
 }
 function mount(root,note){if(!root||root.querySelector('.safety-menu'))return;
  const tag=root.querySelector('.course-tag');if(!tag)return;const b=document.createElement('button');b.type='button';b.className='safety-menu';b.textContent='⋯';b.setAttribute('aria-label','İçerik seçenekleri: bildir veya engelle');b.onclick=e=>{e.stopPropagation();options(note);};tag.insertAdjacentElement('afterend',b);
 }
 async function showBlocks(){await refresh();const d=dialog('Engellenen hesaplar');
  if(!state){d.status.textContent='Hesabına giriş yap veya bağlantını kontrol et.';}
  else if(!blocked.size){d.status.textContent='Engellenen hesap yok.';}
  else for(const id of [...blocked]){const row=document.createElement('p');row.textContent='Engellenen hesap · '+id.slice(0,8)+'… ';row.append(action('Engeli kaldır',async()=>{const r=await call('unblock',{userId:id});if(r.data?.blocked!==false)throw Error('NOT_CONFIRMED');blocked.delete(id);row.remove();emit();}));d.append(row);}
  d.append(d.status);d.showModal();
 }
 async function moderation(){const d=dialog('İçerik bildirimlerini incele');d.append(d.status);d.showModal();
  try{const r=await call('moderation_queue');if(!Array.isArray(r.data))throw Error('NOT_CONFIRMED');if(!r.data.length)d.status.textContent='Bekleyen bildirim yok.';
   for(const item of r.data){const section=document.createElement('section');section.className='safety-report-row';const p=document.createElement('p');p.textContent=item.target+' · '+item.reason+'\n'+item.details;section.append(p);
    for(const[label,decision]of[['Kapat: ihlal yok','dismiss'],['Gönderiyi gizle','hide'],['Gönderiyi geri aç','restore']])section.append(action(label,async()=>{const res=await call('moderate',{reportId:String(item.id),decision});if(res.data?.resolved!==true)throw Error('NOT_CONFIRMED');section.remove();window.syncStudioPosts?.();}));d.append(section);
   }
  }catch(e){d.status.textContent=errorMessage(e);}
 }
 function clear(event){const next=event?.detail&&Object.prototype.hasOwnProperty.call(event.detail,'userId')?event.detail.userId:window.StudyAccount?.owner()??null;if(next===owner&&owner){refresh();return;}epoch++;owner=null;state=null;blocked.clear();job=null;const mod=document.getElementById('safety-moderation');if(mod)mod.hidden=true;emit();if(next)refresh();}
 window.addEventListener('lessogro:cloud-auth',clear);window.addEventListener('lessogro:account-ready',clear);
 window.addEventListener('online',refresh);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
 window.LessogroSafety=Object.freeze({refresh,ensureTerms,mount,showBlocks,moderation,isBlocked:note=>!!note?.ownerId&&blocked.has(note.ownerId)});
})();
