/* Lessogro v46 · Profil çerçevesinin sahibi ve takılı çerçeve Supabase'den gelir.
 * Tarayıcı sahiplik üretmez; ödül dağıtımı aylık kapanışta sunucuda yapılır. */
(() => {
    'use strict';
    const ROOT = 'assets/frames/', RANKS = Object.freeze({
        1:{name:'Altın',asset:'monthly-gold.svg'},
        2:{name:'Gümüş',asset:'monthly-silver.svg'},
        3:{name:'Bronz',asset:'monthly-bronze.svg'}
    });
    const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    let owner = null, epoch = 0, revision = 0, state = 'idle', inventory = null;
    let fetchJob = null, saveJob = null, refreshTimer = 0, lastFetch = 0;
    let launcher = null, caption = null, overlay = null, dialog = null, returnFocus = null, preview = null;
    const currentOwner = () => {
        const account = window.StudyAccount;
        const id = account?.isCloud?.() ? account.owner?.() : null;
        return typeof id === 'string' && UUID.test(id) ? id : null;
    };
    const active = (id,token) => id === owner && id === currentOwner() && token === epoch;
    const node = (tag,className,text) => {
        const element=document.createElement(tag);
        if(className) element.className=className;
        if(text != null) element.textContent=text;
        return element;
    };
    // month alanı kararlı kimlik için korunur. Görünen sezon adını sunucu verir.
    const seasonName = frame => frame.seasonName;
    const label = frame => seasonName(frame)+' · Genel '+frame.rank+'. sıra';
    function errorMessage(error) {
        const value=String(error?.code || '')+' '+String(error?.message || '');
        if(/PGRST20[245]|42P01|42883|schema cache|does not exist|MIGRATION_REQUIRED/.test(value))
            return 'Profil çerçeveleri için REHBER-SEZON-GOCU.sql veritabanı güncellemesi gerekli.';
        if(/INVALID_FRAME_RESPONSE/.test(value))return 'Çerçeve sezon bilgileri doğrulanamadı. Veritabanı güncellemesini kontrol edip yeniden dene.';
        if(/AUTH_REQUIRED|PGRST301|JWT|401/.test(value))return 'Oturum doğrulanamadı. Yeniden giriş yapmalısın.';
        if(/FRAME_NOT_OWNED|INVALID_FRAME/.test(value))return 'Bu çerçeve hesabına ait değil. Envanterini yenileyebilirsin.';
        return 'Çerçeveler eşitlenemedi. Bağlantını kontrol edip yeniden dene.';
    }
    let lastError = '';
    function readInventory(data,id) {
        if(!data || data.schemaVersion !== 46 || data.ownerId !== id || !Array.isArray(data.frames))
            throw new Error('INVALID_FRAME_RESPONSE');
        const frames=[],ids=new Set();
        for(const frame of data.frames) {
            if(!frame || ![1,2,3].includes(frame.rank) || !/^\d{4}-(0[1-9]|1[0-2])$/.test(frame.month || '')
                || frame.id !== 'monthly:'+frame.month+':rank:'+frame.rank || ids.has(frame.id)
                || typeof frame.seasonName !== 'string' || !frame.seasonName.trim()
                || !(frame.seasonNumber === null || Number.isSafeInteger(frame.seasonNumber) && frame.seasonNumber>=1))
                throw new Error('INVALID_FRAME_RESPONSE');
            ids.add(frame.id);frames.push({...frame});
        }
        frames.sort((a,b)=>b.month.localeCompare(a.month) || a.rank-b.rank);
        const equippedFrameId=data.equippedFrameId ?? null;
        if(equippedFrameId !== null && !ids.has(equippedFrameId))throw new Error('INVALID_FRAME_RESPONSE');
        return {frames,equippedFrameId};
    }
    async function clientFor(id) {
        const client=await SupabaseLeague.getClient();
        const result=await client.auth.getSession();
        if(result.error)throw result.error;
        if(result.data?.session?.user?.id !== id || id !== currentOwner())throw new Error('AUTH_REQUIRED');
        return client;
    }
    function alignOwner() {
        const id=currentOwner();
        if(id === owner)return false;
        owner=id;epoch++;revision++;inventory=null;state=id?'idle':'guest';lastError='';
        fetchJob=null;saveJob=null;lastFetch=0;clearTimeout(refreshTimer);refreshTimer=0;
        close();return true;
    }
    function renderAvatar() {
        const frame=inventory?.frames.find(item=>item.id === inventory.equippedFrameId);
        if(overlay) {
            overlay.hidden=!frame;
            if(frame) {overlay.src=ROOT+RANKS[frame.rank].asset;overlay.alt=label(frame)+' profil çerçevesi';}
            else {overlay.removeAttribute('src');overlay.alt='';}
        }
        if(caption) {
            caption.hidden=!frame;
            caption.textContent=frame?label(frame):'';
        }
        if(launcher) {
            launcher.parentElement.hidden=!owner;
            launcher.hidden=!owner;
            launcher.innerHTML=Ico.html('pencil',18)+'<span>Profili düzenle</span>';launcher.setAttribute('aria-label','Profili düzenle: profil çerçeveleri');
            launcher.disabled=state === 'loading' && !inventory;
        }
        if(preview) {
            preview.hidden=!owner || !inventory?.frames.length;
            const list=preview.querySelector('.profile-earned-list');list.replaceChildren();
            for(const earned of (inventory?.frames || []).slice(0,3)) {
                const card=node('button','profile-earned-card');card.type='button';
                card.setAttribute('aria-label',label(earned)+' · çerçeveleri aç');
                const image=node('img');image.src=ROOT+RANKS[earned.rank].asset;image.alt='';image.width=64;image.height=64;
                card.append(image,node('span','',label(earned)));card.addEventListener('click',open);list.append(card);
            }
        }
    }
    function renderDialog() {
        if(!dialog?.open)return;
        const body=dialog.querySelector('.profile-frames-body');body.replaceChildren();
        const saving=!!saveJob;
        const status=node('p','profile-frames-status');status.setAttribute('role','status');
        if(!owner) status.textContent='Çerçevelerini görmek için hesabına giriş yap.';
        else if(state === 'loading' && !inventory) status.textContent='Çerçevelerin yükleniyor…';
        else if(state === 'error')status.textContent=lastError;
        else if(saving)status.textContent='Profil çerçeven kaydediliyor…';
        else status.textContent='Genel sıralamada sezonu ilk üçte tamamlayarak çerçeve kazanabilirsin. Kazandığın çerçeveler hesabında kalır.';
        body.append(status);
        if(state === 'error') {
            const retry=node('button','profile-frame-retry','Yeniden dene');retry.type='button';
            retry.disabled=saving;retry.addEventListener('click',()=>refresh(true));body.append(retry);
            if(inventory)body.append(node('p','profile-frames-muted','Son doğrulanmış envanter gösteriliyor. Seçim yapmak için yeniden eşitle.'));
        }
        if(!inventory)return;
        if(!inventory.frames.length) {
            body.append(node('p','profile-frame-empty','Henüz kazanılmış çerçeven yok. Ödüller sezon bittikten sonra kesinleşir.'));
            return;
        }
        const canSave=state === 'ready' && !saving && !!StudyAccount.isReady?.();
        const list=node('div','profile-frames-list');
        for(const frame of inventory.frames) {
            const selected=frame.id === inventory.equippedFrameId;
            const row=node('div','profile-frame-row');
            const preview=node('div','profile-frame-preview');
            const avatar=node('span','profile-frame-preview-avatar');avatar.textContent='L';avatar.setAttribute('aria-hidden','true');
            const image=node('img','');image.src=ROOT+RANKS[frame.rank].asset;image.alt='';image.setAttribute('aria-hidden','true');
            preview.append(avatar,image);
            const copy=node('div','profile-frame-copy');
            copy.append(node('strong','',RANKS[frame.rank].name+' · '+frame.rank+'. sıra'),node('span','',seasonName(frame)+' · Genel sıralama'));
            const button=node('button','profile-frame-choice',selected?'Takılı':'Tak');button.type='button';
            button.disabled=!canSave || selected;button.setAttribute('aria-label',label(frame)+(selected?' çerçevesi takılı':' çerçevesini tak'));
            button.addEventListener('click',()=>equip(frame.id));
            row.classList.toggle('is-equipped',selected);row.append(preview,copy,button);list.append(row);
        }
        body.append(list);
        if(inventory.equippedFrameId) {
            const remove=node('button','profile-frame-remove','Çerçeveyi çıkar');remove.type='button';remove.disabled=!canSave;
            remove.addEventListener('click',()=>equip(null));body.append(remove);
        }
    }
    function render() {renderAvatar();renderDialog();}
    async function refresh(force=false) {
        alignOwner();
        if(!owner || document.hidden || saveJob || !window.StudyAccount?.isReady?.()) {render();return null;}
        if(fetchJob)return fetchJob;
        if(!force && inventory && Date.now()-lastFetch < 5000) {render();return inventory;}
        const id=owner, token=epoch, request=++revision;
        state='loading';lastError='';render();
        const job=(async()=>{
            try {
                const client=await clientFor(id);
                if(!active(id,token))return null;
                const response=await client.rpc('lessogro_profile_frames');
                if(response.error)throw response.error;
                if(!active(id,token) || request !== revision)return null;
                inventory=readInventory(response.data,id);lastFetch=Date.now();state='ready';return inventory;
            } catch(error) {
                if(active(id,token) && request === revision) {state='error';lastError=errorMessage(error);}
                return null;
            } finally {
                if(active(id,token) && fetchJob === job)fetchJob=null;
                if(active(id,token))render();
            }
        })();
        fetchJob=job;return job;
    }
    async function equip(id) {
        alignOwner();
        if(saveJob || !owner || state !== 'ready' || !inventory || !StudyAccount.isReady?.())return;
        if(id !== null && !inventory.frames.some(frame=>frame.id === id))return;
        if(id === inventory.equippedFrameId)return;
        const targetOwner=owner, token=epoch;
        // Eski envanter isteğinin sonradan gelip yeni seçimi geri çevirmesini önle.
        revision++;fetchJob=null;
        const job=(async()=>{
            try {
                const client=await clientFor(targetOwner);
                if(!active(targetOwner,token))return;
                const response=await client.rpc('lessogro_equip_profile_frame',{p_frame_id:id});
                if(response.error)throw response.error;
                if(!active(targetOwner,token))return;
                inventory=readInventory(response.data,targetOwner);lastFetch=Date.now();state='ready';lastError='';
                window.showToast?.(id?'Profil çerçeven takıldı.':'Profil çerçeven çıkarıldı.');
            } catch(error) {
                if(active(targetOwner,token)) {state='error';lastError=errorMessage(error);}
            } finally {
                if(active(targetOwner,token) && saveJob === job) {saveJob=null;render();}
            }
        })();
        saveJob=job;render();return job;
    }
    function ensureDialog() {
        if(dialog)return;
        dialog=node('dialog','profile-frames-dialog');dialog.id='profile-frames-dialog';
        dialog.setAttribute('aria-labelledby','profile-frames-title');
        const head=node('div','profile-frames-heading');
        const title=node('h2','','Profil çerçeveleri');title.id='profile-frames-title';
        const exit=node('button','profile-frames-close','×');exit.type='button';exit.setAttribute('aria-label','Çerçeveleri kapat');
        exit.addEventListener('click',close);head.append(title,exit);
        dialog.append(head,node('div','profile-frames-body'));document.body.append(dialog);
        dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
        dialog.addEventListener('click',event=>{if(event.target === dialog) {const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom)close();}});
        dialog.addEventListener('keydown',event=>{
            if(event.key === 'Escape') {event.preventDefault();close();return;}
            if(event.key !== 'Tab')return;
            const controls=[...dialog.querySelectorAll('button:not(:disabled)')].filter(element=>element.getClientRects().length);
            const first=controls[0],last=controls[controls.length-1];
            if(!first) {event.preventDefault();return;}
            if(event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {event.preventDefault();last.focus();}
            else if(!event.shiftKey && document.activeElement === last) {event.preventDefault();first.focus();}
        });
    }
    function open() {
        mount();if(!owner)return;
        ensureDialog();returnFocus=document.activeElement;
        if(!dialog.open)dialog.showModal();renderDialog();refresh(true);
    }
    function close() {
        if(dialog?.open)dialog.close();
        if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null;
    }
    function mount() {
        const wrapper=document.querySelector('#profile-page .profile-pic-wrapper');
        const username=document.getElementById('display-username');
        if(!wrapper || !username)return;
        alignOwner();
        if(!overlay) {
            overlay=node('img','profile-monthly-frame');overlay.hidden=true;overlay.alt='';wrapper.append(overlay);
        }
        if(!launcher) {
            const control=node('div','profile-frames-control');
            caption=node('p','profile-frame-caption');caption.hidden=true;
            launcher=node('button','profile-frames-launch');launcher.innerHTML=Ico.html('pencil',18)+'<span>Profili düzenle</span>';launcher.setAttribute('aria-label','Profili düzenle: profil çerçeveleri');launcher.type='button';
            launcher.setAttribute('aria-haspopup','dialog');launcher.setAttribute('aria-controls','profile-frames-dialog');
            launcher.addEventListener('click',open);control.append(caption,launcher);username.after(control);
        }
        if(!preview) {
            preview=node('section','profile-earned');preview.hidden=true;preview.setAttribute('aria-label','Kazanılmış profil çerçeveleri');
            const head=node('div','profile-earned-heading');head.append(node('h3','','Kazanılmış çerçeveler'));
            const all=node('button','','Tümünü gör');all.type='button';all.addEventListener('click',open);head.append(all);
            preview.append(head,node('div','profile-earned-list'));document.querySelector('#profile-page .profile-tabs').after(preview);
        }
        render();
        if(owner && StudyAccount.isReady?.() && (!inventory || Date.now()-lastFetch > 60000))refresh();
    }
    function queueRefresh(force=false) {
        clearTimeout(refreshTimer);
        refreshTimer=setTimeout(()=>{refreshTimer=0;mount();refresh(force);},250);
    }
    window.addEventListener('lessogro:cloud-auth',()=>{alignOwner();mount();queueRefresh(true);});
    window.addEventListener('lessogro:account-data',event=>{
        if(event.detail?.ownerId === currentOwner())queueRefresh(true);
    });
    window.addEventListener('lessogro:account-status',()=>{alignOwner();render();if(StudyAccount.isReady?.())queueRefresh();});
    window.addEventListener('online',()=>queueRefresh(true));
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)queueRefresh(true);});
    window.ProfileFrames=Object.freeze({mount,open,refresh});
})();
