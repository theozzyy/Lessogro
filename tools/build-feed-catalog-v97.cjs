/* Add existing quest catalog INSERTs to the feed builder's V97 DML draft.
   No schema, network, server execution or reward change. */
'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert'),crypto=require('crypto');
const root=path.resolve(__dirname,'..'),file=path.join(root,'V97-KESFET-KATALOG.sql');let s=fs.readFileSync(file,'utf8');
if(!s.includes('V97_QUEST_POST_CONFLICT_NO_OVERWRITE')){
 const required=" if to_regclass('lessogro_private.account_questions') is null then raise exception 'EXISTING_ACCOUNT_CATALOG_REQUIRED'; end if;";
 assert(s.includes(required)&&s.includes('end $v97$;'));
 s=s.replace(required,required+"\n if to_regclass('lessogro_private.quest_post_catalog_v82') is null then raise exception 'EXISTING_QUEST_POST_CATALOG_REQUIRED'; end if;");
 s=s.replace('end $v97$;'," if exists(select 1 from jsonb_to_recordset(rows) as x(question_key text,course text) join lessogro_private.quest_post_catalog_v82 q on q.post_key=x.question_key where q.course is distinct from x.course) then raise exception 'V97_QUEST_POST_CONFLICT_NO_OVERWRITE'; end if;\n insert into lessogro_private.quest_post_catalog_v82(post_key,course) select x.question_key,x.course from jsonb_to_recordset(rows) as x(question_key text,course text) on conflict(post_key) do nothing;\nend $v97$;");
 s=s.replace('-- Şema, işlev, RLS, eski kayıt, hesap, bakiye veya ilerleme değiştirilmez.','-- quest_post_catalog_v82 mevcut tablosuna aynı 30 anahtar/ders de eklenir.\n-- Şema, işlev, RLS, eski kayıt, hesap, bakiye, ödül veya ilerleme değiştirilmez.');
}
fs.writeFileSync(file,s);console.log(JSON.stringify({draftOnly:true,tables:['account_questions','quest_post_catalog_v82'],newRowsPerTable:30,sha256:crypto.createHash('sha256').update(s).digest('hex')}));
