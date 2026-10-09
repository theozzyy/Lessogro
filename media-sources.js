/* Wikimedia konu çözümleyicisi: rastgele havuz yok; yalnız kartın kavramı aranır.
   Depoya fotoğraf/SVG yazmaz. Başarılı URL + lisans kaydı cihazda önbelleğe alınır. */
(() => {
  'use strict';
  const CACHE='Lessogro_MediaURLs_v3',TTL=7*86400000,queue=[],jobs=new Map(),owners=new Map(),failures=new Map(),priorities=new Map();
  const directSeeds=new Map(Object.entries(window.StudyMediaCatalog || {}).filter(([,e])=>e.bg && e.attribution?.license)
    .map(([key,e])=>[key,{bg:e.bg,attribution:e.attribution}]));
  let active=0,saved={},blockedUntil=0;try{saved=JSON.parse(StudyStorage.getItem(CACHE)) || {};}catch{}
  const clean=(value,max=180)=>{
    const doc=new DOMParser().parseFromString(String(value || ''),'text/html');
    doc.querySelectorAll('style,script,template').forEach(el=>el.remove());
    return (doc.body.textContent || '').replace(/\s+/g,' ').trim().slice(0,max);
  };
  const normalize=s=>String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const identity=r=>r.file?'commons:'+normalize(r.file):r.url?.split('?')[0];
  function claim(record,key) {
    const id=identity(record);if(!id || (owners.has(id) && owners.get(id)!==key))return false;
    owners.set(id,key);return true;
  }
  for(const [key,entry] of Object.entries(window.StudyMediaCatalog || {})) {
    if(entry.file)owners.set('commons:'+normalize(entry.file),key);
  }
  for(const [key,value] of Object.entries(saved)) {
    if(value.at && Date.now()-value.at<TTL && value.record?.url && claim(value.record,key))continue;
    delete saved[key];
  }
  function saveCache() {
    const recent=Object.entries(saved).filter(([,v])=>Date.now()-v.at<TTL)
      .sort((a,b)=>b[1].at-a[1].at).slice(0,96);
    StudyStorage.setItem(CACHE,JSON.stringify(Object.fromEntries(recent)));
  }
  function persist(key,record) {
    saved[key]={at:Date.now(),record};
    const entry=StudyMediaCatalog[key];if(entry){entry.bg=record.url;entry.attribution=record.attribution;}
    const fact=StudyBank.facts.find(f=>f.key===key);if(fact)fact.bg=record.url;
    saveCache();
  }
  function pump() {
    const priority=key=>Math.max(-1,...[...(priorities.get(key) || [])].map(fn=>fn()));
    queue.sort((a,b)=>priority(b.key)-priority(a.key));
    while(active<2 && queue.length) {
      const item=queue.shift();
      if(priority(item.key)<0){item.resolve(null);continue;}
      active++;
      Promise.resolve().then(item.run).then(item.resolve,()=>item.resolve(null)).finally(()=>{active--;pump();});
    }
  }
  async function api(language,parameters,signal) {
    const host=language==='commons'?'commons.wikimedia.org':language+'.wikipedia.org';
    const qs=new URLSearchParams({action:'query',format:'json',formatversion:'2',origin:'*',...parameters});
    const response=await fetch('https://'+host+'/w/api.php?'+qs,{signal,credentials:'omit'});
    if(response.status===429)blockedUntil=Date.now()+60000;
    if(!response.ok)throw new Error('MEDIA_UNAVAILABLE');
    const data=await response.json();if(data.error)throw new Error('MEDIA_UNAVAILABLE');return data;
  }
  const infoFields={prop:'imageinfo',iiprop:'url|size|mime|extmetadata',iiurlwidth:'960',
    iiextmetadatafilter:'Artist|LicenseShortName|LicenseUrl|ImageDescription',iiextmetadatalanguage:'en'};
  function recordFor(page,entry) {
    const info=page.imageinfo?.[0];if(!info || page.missing)return null;
    const extra=info.extmetadata || {},license=clean(extra.LicenseShortName?.value,80);
    // Wikipedia'daki adil kullanım görselleri veya belirsiz lisanslar seçilmez.
    if(!/^(CC[ -]?BY(?:[ -]?SA)?(?:\s|$)|CC0(?:\s|$)|Public domain(?:\s|$))/i.test(license))return null;
    const url=info.thumburl || info.url;
    try{const u=new URL(url);if(u.protocol!=='https:' || !/^(upload|thumb)\.wikimedia\.org$/.test(u.hostname))return null;}catch{return null;}
    if(!/^image\/(jpeg|png|webp|svg\+xml)$/.test(info.mime || ''))return null;
    if(info.width<900 && info.height<1200 && info.mime!=='image/svg+xml')return null;
    const author=clean(extra.Artist?.value,100).replace(/User:/gi,'').split(/no machine-readable|author provided|assumed/i)[0].trim();
    if(/^CC[ -]?BY/i.test(license) && !author)return null;
    let licenseUrl=extra.LicenseUrl?.value || '';
    try{const u=new URL(licenseUrl);if(u.protocol!=='https:' && u.protocol!=='http:')licenseUrl='';}catch{licenseUrl='';}
    return {url,originalUrl:url,file:String(page.title || '').replace(/^File:/,''),fit:info.mime==='image/svg+xml'?'contain':entry.fit || 'cover',
      width:info.width,height:info.height,attribution:{provider:'Wikimedia Commons',author,license,
        source:info.descriptionurl || 'https://commons.wikimedia.org/wiki/'+encodeURIComponent(page.title),licenseUrl}};
  }
  async function fileRecords(files,entry,signal) {
    if(!files.length)return [];
    const data=await api('commons',{...infoFields,titles:[...new Set(files)].slice(0,8).map(f=>'File:'+f).join('|')},signal);
    return (data.query?.pages || []).map(p=>recordFor(p,entry)).filter(Boolean);
  }
  async function articleFiles(language,titles,signal) {
    if(!titles.length)return [];
    const data=await api(language,{prop:'pageimages|pageprops',piprop:'name',redirects:'1',titles:titles.slice(0,4).join('|')},signal);
    return (data.query?.pages || []).filter(p=>!p.missing && !Object.prototype.hasOwnProperty.call(p.pageprops || {},'disambiguation')).map(p=>p.pageimage).filter(Boolean);
  }
  function pick(records,key) {
    // Uygun kayıtlarda dikeye yakın orijinal tercih edilir; dosya kimliği tekrar etmez.
    return records.slice().sort((a,b)=>Math.abs(a.width/a.height-9/16)-Math.abs(b.width/b.height-9/16)).find(r=>claim(r,key)) || null;
  }
  async function find(entry,key) {
    if(Date.now()<blockedUntil)return null;
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try {
      if(entry.attribution?.license && entry.bg) {
        const r={url:entry.bg,file:entry.file || null,fit:entry.fit,attribution:entry.attribution};if(claim(r,key))return r;
      }
      if(entry.file) {
        const selected=pick(await fileRecords([entry.file],entry,controller.signal),key);if(selected)return selected;
      }
      const language=entry.sourceWiki?.language || 'tr';
      const titles=entry.sourceWiki?[entry.sourceWiki.title]:entry.wikiTitles;
      const articles=await Promise.allSettled([articleFiles(language,titles,controller.signal),
        entry.englishTitle?articleFiles('en',[entry.englishTitle],controller.signal):Promise.resolve([])]);
      const files=articles.flatMap(result=>result.status==='fulfilled'?result.value:[]);
      let selected=pick(await fileRecords(files,entry,controller.signal),key);if(selected)return selected;
      const term=entry.englishTitle || entry.topic;
      // Sayısal cevap veya genel ders adına görsel aramak alakasız sonuç üretir.
      if(!/[\p{L}]{3}/u.test(term || '') || term.length>80 || StudyBank.counts[term])return null;
      const data=await api('commons',{...infoFields,generator:'search',gsrnamespace:'6',gsrlimit:'6',
        gsrsearch:'intitle:"'+String(term).replace(/["|]/g,'')+'" -filetype:pdf'},controller.signal);
      const pages=(data.query?.pages || []).filter(p=>normalize(p.title).includes(normalize(term)));
      selected=pick(pages.map(p=>recordFor(p,entry)).filter(Boolean),key);return selected;
    } catch {return null;}finally{clearTimeout(timer);}
  }
  function directUrl(value) {
    try {
      const u=new URL(value);if(u.protocol!=='https:')return '';
      if(u.hostname==='images.unsplash.com') {
        const quality=Math.min(76,Math.max(45,Number(u.searchParams.get('q')) || 68));
        u.searchParams.set('fm','webp');u.searchParams.set('q',String(quality));u.searchParams.set('fit','crop');
        u.searchParams.set('w','720');u.searchParams.set('h','1280');
      } else if(/^(thumb|upload)\.wikimedia\.org$/.test(u.hostname) && u.pathname.includes('/thumb/')) {
        // Commons yalnız standart thumbnail boyutlarını kabul eder; format eki uydurulmaz.
        u.pathname=u.pathname.replace(/\/\d+px-([^/]+)$/, '/960px-$1');
      }
      return u.href;
    }catch{return '';}
  }
  function direct(entry,key) {
    if(!entry?.bg || !entry.attribution?.license)return null;
    const url=directUrl(entry.bg);if(!url)return null;
    const record={url,originalUrl:entry.originalUrl || url,file:entry.file || null,fit:entry.fit,attribution:entry.attribution};
    return claim(record,key)?record:null;
  }
  function resolve(entry,key,priority=()=>0) {
    if(!entry)return Promise.resolve(null);
    // Dilbilgisi kartı: konuya ait örnek/çeviri şeması, alakasız fotoğraf araması yok.
    if(entry.localOnly)return Promise.resolve(null);
    const cached=saved[key];if(cached && Date.now()-cached.at<TTL){entry.bg=cached.record.url;return Promise.resolve(cached.record);}
    // Hazır URL, API kuyruğuna ya da Wikipedia hız sınırına takılmaz.
    const ready=direct(entry,key);if(ready)return Promise.resolve(ready);
    if(!navigator.onLine || Date.now()<blockedUntil)return Promise.resolve(null);
    if(Date.now()-(failures.get(key) || 0)<60000)return Promise.resolve(null);
    if(!priorities.has(key))priorities.set(key,new Set());
    priorities.get(key).add(priority);
    if(jobs.has(key))return jobs.get(key);
    const task=new Promise(resolve=>{queue.push({key,resolve,run:()=>find(entry,key)});pump();}).then(record=>{
      if(record){record.url=directUrl(record.url);record.originalUrl=entry.originalUrl || record.url;persist(key,record);}else failures.set(key,Date.now());return record;
    }).finally(()=>{jobs.delete(key);priorities.delete(key);});jobs.set(key,task);return task;
  }
  function invalidate(key) {
    delete saved[key];failures.set(key,Date.now());
    const entry=StudyMediaCatalog[key];if(entry){entry.bg='';entry.attribution=null;}
    saveCache();
  }
  window.addEventListener('online',()=>{
    failures.clear();blockedUntil=0;
    for(const [key,seed] of directSeeds)if(!saved[key] && StudyMediaCatalog[key])Object.assign(StudyMediaCatalog[key],seed);
  });
  window.StudyMediaSources={resolve,invalidate,directUrl};
})();
