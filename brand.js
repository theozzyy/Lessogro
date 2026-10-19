/* Marka sunumu teknik kimlikleri veya özgün lisans kayıtlarını yeniden yazmaz. */
(()=>{'use strict';
 function ownCredit(meta){
  if(!meta||!/^Lessogro(?:$| özgün çizim)/.test(String(meta.provider||'')))return meta;
  const out={...meta};
  for(const key of ['provider','author','credit'])if(typeof out[key]==='string')out[key]=out[key].replace(/\bLessogro\b/g,'KonuPik');
  return out;
 }
 window.KonuPikBrand=Object.freeze({name:'KonuPik',ownCredit});
})();
