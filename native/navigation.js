// Native paylaşımda https://localhost dışarı gönderilmez. Dosyalar değiştirilmez.
export function publicShareData(data, localOrigin, publicOrigin) {
 const result={title:data?.title,text:data?.text,url:data?.url};
 if(result.url){
  const url=new URL(result.url,localOrigin);
  if(url.origin===localOrigin){result.url=new URL(url.pathname+url.search+url.hash,publicOrigin).href;}
 }
 return result;
}

// Geri tuşu önce açık arayüzü kapatır; gezinme/hesap API'si çağırmaz.
export function dismissOverlay(win,doc) {
 const dialog=[...doc.querySelectorAll('dialog[open]')].pop();
 if(dialog){if(dialog.requestClose)dialog.requestClose();else dialog.close();return true;}
 if(win.LessogroSafety?.dismissOptions?.())return true;
 const visible=(id,cls='active')=>doc.getElementById(id)?.classList.contains(cls);
 if(visible('comments-modal')){win.closeComments?.();return true;}
 if(visible('settings-modal')){win.closeSettings?.();return true;}
 const resources=doc.getElementById('cz-resource-overlay');
 if(resources&&!resources.hidden){doc.getElementById('cz-resource-close')?.click();return true;}
 const search=doc.querySelector('.course-search-overlay:not([hidden])');
 if(search){win.StudyCourseSearch?.close();return true;}
 if(visible('single-note-modal')){win.closeSingleNote?.();return true;}
 if(win.OwlGuide?.status().active){win.OwlGuide.close();return true;}
 return false;
}
