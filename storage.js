/* Tarayıcı depolaması kullanılamadığında oturum belleğiyle devam eder.
 * Yerel hesap, gönderi, beğeni ve bekleyen bulut puanları hiçbir zaman silinmez. */
(() => {
    'use strict';
    const transient=new Map();
    let issue=null;
    const disposable=key=>/^DersKaydir_LearningHistory_v1::/.test(key) || /^Lessogro_MediaURLs_v\d+$/.test(key) ||
        /^Lessogro_(?:CloudRead_v2|SupabaseBoard_v2|PublicBoard_v3)::/.test(key);
    function classify(error) {
        return error?.name==='QuotaExceededError' || error?.name==='NS_ERROR_DOM_QUOTA_REACHED'
            ? 'quota' : 'unavailable';
    }
    function pruneCaches(onlyObsolete=false) {
        try {
            const keys=[];
            for(let i=0;i<localStorage.length;i++)keys.push(localStorage.key(i));
            for(const key of keys)if(disposable(key) && (!onlyObsolete || /^Lessogro_MediaURLs_v[12]$|^Lessogro_CloudRead_v2::/.test(key))) {
                localStorage.removeItem(key);
            }
        } catch { /* Özel mod / engellenen depolama açılışı durdurmaz. */ }
    }
    function getItem(key) {
        key=String(key);
        if(transient.has(key))return transient.get(key);
        try{return localStorage.getItem(key);}catch{return null;}
    }
    function setItem(key,value) {
        key=String(key);value=String(value);
        try{localStorage.setItem(key,value);transient.delete(key);issue=null;return true;}
        catch(error) {
            issue=classify(error);
            if(issue==='quota') {
                pruneCaches();
                try{localStorage.setItem(key,value);transient.delete(key);issue=null;return true;}catch(next){issue=classify(next);}
            }
            transient.set(key,value);return false;
        }
    }
    function removeItem(key) {
        key=String(key);
        try{localStorage.removeItem(key);transient.delete(key);}catch{transient.set(key,null);}
    }
    // Diğer sekmelerdeki oturum / veri değişiklikleri eski bellek kaydıyla gölgelenmez.
    window.addEventListener('storage',event=>{
        if(event.key===null)transient.clear();else transient.delete(event.key);
    });
    pruneCaches(true);
    window.StudyStorage={getItem,setItem,removeItem,pruneCaches,
        isPersistent:key=>!transient.has(String(key)),get issue(){return issue;}};
})();
