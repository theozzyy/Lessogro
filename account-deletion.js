/* Kullanıcının açık isteği + yeniden parola doğrulaması; hesap kimliği istemciden seçilmez. */
(() => {
 'use strict';
 const MESSAGE='HESABIMI SİL';let busy=false;
 const prefixKeys=['DersKaydir_QuestLocal_v82::','DersKaydir_Quests_v82::','DersKaydir_Quests_v82::posts::','DersKaydir_Quests_v82::seen::','DersKaydir_LearningLedger_v1::','DersKaydir_Badges_v1::','DersKaydir_LearningHistory_v1::','Lessogro_AccountCache_v1::','Lessogro_AccountPending_v1::','Lessogro_AccountLocalMigration_v1::',
  'Lessogro_Streak_v1::','Lessogro_Sikke_v1::','Lessogro_ClozeProg_v1::','Lessogro_Streak_v3::','Lessogro_Quiz_v3::'];
 function clearAccountCache(uid,username){
  for(const prefix of prefixKeys)for(const suffix of [uid,username].filter(Boolean))StudyStorage.removeItem(prefix+suffix);
  // Harici silme sayfasında app.js yüklü değildir; hesaba ayrılmış sosyal
  // önbelleği burada da temizle. Diğer hesaplar ve genel cihaz ayarları kalır.
  if(username){for(const key of ['Lessogro_Likes_v3::','Lessogro_Saves_v3::'])StudyStorage.removeItem(key+username);StudyStorage.removeItem('LessogroPP_'+username);}
  // Auth çıkışı SDK tarafından yapılır. Başka hesaplar ve genel tercihler temizlenmez.
  window.StudyAccount?.reset();window.LessogroStudio?.clear();
  window.dispatchEvent(new CustomEvent('lessogro:account-deleted',{detail:{ownerId:uid,username}}));
 }
 function message(error){
  const s=String(error?.message||'');
  if(/invalid.*credentials|Invalid login credentials/i.test(s))return 'E-posta veya şifre doğru değil. Hesabın silinmedi.';
  if(/REAUTH_REQUIRED/.test(s))return 'Parolanı yeniden doğrulayıp tekrar dene. Hesabın silinmedi.';
  if(/MFA_REQUIRED/.test(s))return 'Hesabının ek güvenlik doğrulaması gerekli. Silme başvurusu için lessogro@gmail.com adresine yazabilirsin.';
  if(/STORAGE_CLEANUP_REQUIRED/.test(s))return 'Dosyaların önce güvenli biçimde temizlenmeli. Silme başvurusu için lessogro@gmail.com adresine yazabilirsin; hesabın silinmiş sayılmadı.';
  if(/PGRST202|function .*does not exist|schema cache/i.test(s)||error?.code==='PGRST202')return 'Hesap silme servisi henüz kurulmamış. Hesabın silinmedi. lessogro@gmail.com adresinden silme başvurusu yapabilirsin.';
  return 'İşlem doğrulanamadı; silindiğini varsayma. Bağlantını kontrol edip yeniden dene veya lessogro@gmail.com adresine yaz.';
 }
 async function submit(form,expectedOwner=null){
  if(busy)return;const status=form.querySelector('[data-delete-status]'),button=form.querySelector('[type=submit]'),password=form.elements.password;
  if(!form.reportValidity()||form.elements.confirmation.value!==MESSAGE){status.textContent='Onay alanına HESABIMI SİL yaz.';return;}
  busy=true;button.disabled=true;status.textContent='Kimliğin doğrulanıyor…';
  try{
   const c=await SupabaseLeague.getClient();
   const signed=await c.auth.signInWithPassword({email:form.elements.email.value.trim(),password:password.value});
   password.value='';if(signed.error)throw signed.error;
   const user=signed.data?.user;if(!user?.id||user.is_anonymous)throw Error('AUTH_REQUIRED');
   if(expectedOwner&&user.id!==expectedOwner)throw Error('ACCOUNT_CHANGED');
   const verified=await c.auth.getUser();if(verified.error||verified.data?.user?.id!==user.id)throw Error('AUTH_REQUIRED');
   const profile=await c.rpc('lessogro_my_profile');const username=profile.data?.username||null;
   status.textContent='Hesabın ve ilişkili kayıtlar siliniyor…';
   const result=await c.rpc('lessogro_delete_my_account',{p_confirmation:MESSAGE});if(result.error)throw result.error;
   if(result.data?.deleted!==true)throw Error('DELETE_NOT_CONFIRMED');
   await c.auth.signOut({scope:'local'}).catch(()=>{});clearAccountCache(user.id,username);
   form.reset();form.querySelector('fieldset').disabled=true;
   status.textContent='Hesabın ve uygulamadaki bağlı kişisel kayıtların silindi. Hizmet sağlayıcıların güvenlik günlükleri ve yedek döngüleri ayrı saklama koşullarına tabidir; anında silindikleri iddia edilmez.';
   form.dataset.deleted='true';
  }catch(error){status.textContent=error?.message==='ACCOUNT_CHANGED'?'Farklı bir hesaba giriş yapıldı; silme işlemi yapılmadı. Kendi hesabınla yeniden başlat.':message(error);}
  finally{password.value='';busy=false;if(form.dataset.deleted!=='true')button.disabled=false;}
 }
 function panel(){
  const box=document.createElement('div');box.className='safety-panel';box.innerHTML=`<h2 id="delete-account-title">Hesabımı sil</h2>
   <p>Bu işlem geri alınamaz. Profilin, paylaşımların, test geçmişin, ilerlemen, cüzdanın, seri ve çerçeve kayıtların hesabınla birlikte kaldırılır. Başka kişilerin hesaplarına dokunulmaz.</p>
   <p>Silme işlemi tamamlandığında diğer oturumların da sonlandırılır. Güvenlik günlükleri ve yedeklerin saklama süreleri ayrıca doğrulanmalıdır; tüm yedeklerin anında silindiği vaat edilmez.</p>
   <form data-account-delete><fieldset><label>E-posta<input name="email" type="email" autocomplete="username" required></label>
   <label>Güncel şifre<input name="password" type="password" autocomplete="current-password" required></label>
   <label>Onay için HESABIMI SİL yaz<input name="confirmation" autocomplete="off" required pattern="HESABIMI SİL"></label>
   <button type="submit" class="safety-danger">Hesabımı kalıcı olarak sil</button></fieldset><p data-delete-status role="status" aria-live="polite"></p></form>
   <p>Giriş yapamıyorsan <a href="mailto:lessogro@gmail.com?subject=DersKayd%C4%B1r%20hesap%20silme%20ba%C5%9Fvurusu">e-posta ile silme başvurusu</a> yapabilirsin. Parolanı e-posta ile gönderme. Kimlik doğrulanmadan hesap silinmez.</p>`;
  return box;
 }
 async function open(){
  const owner=window.StudyAccount?.owner();if(!owner||!StudyAccount.isCloud()){window.showToast?.('Hesabını silmek için kendi bulut hesabına giriş yap.');return;}
  const dialog=document.createElement('dialog');dialog.className='safety-dialog';dialog.setAttribute('aria-labelledby','delete-account-title');
  const close=document.createElement('button');close.type='button';close.className='safety-close';close.textContent='Vazgeç';close.onclick=()=>{if(!busy)dialog.close();};
  const content=panel(),form=content.querySelector('form');form.onsubmit=e=>{e.preventDefault();submit(form,owner);};
  dialog.append(close,content);document.body.append(dialog);dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
  dialog.addEventListener('close',()=>{form.elements.password.value='';dialog.remove();},{once:true});dialog.showModal();
  try{const c=await SupabaseLeague.getClient(),r=await c.auth.getUser();if(r.data?.user?.id===owner){form.elements.email.value=r.data.user.email||'';form.elements.email.readOnly=true;}}catch{}
 }
 window.LessogroAccountDeletion=Object.freeze({open});
 const host=document.querySelector('[data-delete-page]');if(host){host.append(panel());const form=host.querySelector('form');form.onsubmit=e=>{e.preventDefault();submit(form);};}
})();
