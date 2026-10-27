/* Called by the existing feed builder after its account catalog output.
   Existing two catalogs only: no network, SQL execution or schema change. */
'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert'),crypto=require('crypto');
module.exports=function(root){
 const file=path.join(root,'V96-KESFET-KATALOG.sql');let s=fs.readFileSync(file,'utf8');
 if(!s.includes('V96_QUEST_POST_CONFLICT_NO_OVERWRITE')){
  s=s.replace('-- Şema, işlev, RLS, eski kayıt, hesap, bakiye veya ilerleme değiştirilmez.','-- Mevcut quest_post_catalog_v82 tablosuna aynı 40 gönderinin anahtar/ders kayıtları da eklenir.\n-- Şema, işlev, RLS, eski kayıt, hesap, bakiye, ödül kuralı veya ilerleme değiştirilmez.');
  const required=" if to_regclass('lessogro_private.account_questions') is null then raise exception 'EXISTING_ACCOUNT_CATALOG_REQUIRED'; end if;";
  assert(s.includes(required));s=s.replace(required,required+"\n if to_regclass('lessogro_private.quest_post_catalog_v82') is null then raise exception 'EXISTING_QUEST_POST_CATALOG_REQUIRED'; end if;");
  assert(s.includes('end $v96$;'));
  s=s.replace('end $v96$;'," if exists(select 1 from jsonb_to_recordset(rows) as x(question_key text,course text) join lessogro_private.quest_post_catalog_v82 q on q.post_key=x.question_key where q.course is distinct from x.course) then raise exception 'V96_QUEST_POST_CONFLICT_NO_OVERWRITE'; end if;\n insert into lessogro_private.quest_post_catalog_v82(post_key,course) select x.question_key,x.course from jsonb_to_recordset(rows) as x(question_key text,course text) on conflict(post_key) do nothing;\nend $v96$;");
 }
 assert.equal(crypto.createHash('sha256').update(s).digest('hex'),'84a686fe891b0254abbf5fee980d84ab63138f77d07ecc5d9fe0e76af285903d','Approved/applied V96 SQL is immutable. Use a new batch for changes.');
 fs.writeFileSync(file,s);
};
