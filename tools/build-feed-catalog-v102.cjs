'use strict';
// Explicit review artifact only. No connection, credentials or SQL execution.
const fs=require('fs'),path=require('path'),assert=require('assert'),crypto=require('crypto');
const root=path.resolve(__dirname,'..'),m=JSON.parse(fs.readFileSync(path.join(root,'content-v102-manifest.json'),'utf8')),rows=m.reportingCatalog;
assert.equal(rows.length,131);assert.equal(new Set(rows.map(r=>r.question_key)).size,131);assert.equal(new Set(rows.map(r=>r.note_id)).size,131);
for(const r of rows)assert(r.question_key.startsWith('v102-')&&r.accepted_answers.length===0&&Object.keys(r.answer_policy).length===0&&r.answer_language==='tr');
const sql=`-- V102: YALNIZ İNCELEME İÇİN HAZIRLANDI; ayrı canlı SQL onayı bekleniyor.
-- Hedef: Lessogro / dodrflkwjekldjipgbqd. Mevcut iki özel kataloğa 131'şer kayıt.
-- Şema, RPC, RLS, test, kullanıcı, bakiye, XP veya ödül kuralı değiştirilmez.
-- Boş accepted_answers: puanlanabilir soru değildir. Eski kayıtlar korunur.
-- Aynı veriyle yeniden çalışır; anahtar/kimlik/içerik uyuşmazlığında tüm işlem durur.
-- Authored SHA-256: ${m.authoredSha256}
begin;
do $v102$
declare rows jsonb:=$records$${JSON.stringify(rows)}$records$;
 old_accounts text; old_quests text; new_accounts text; new_quests text;
begin
 perform pg_advisory_xact_lock(hashtextextended('konupik:feed:v102',0));
 if to_regclass('lessogro_private.account_questions') is null then raise exception 'EXISTING_ACCOUNT_CATALOG_REQUIRED'; end if;
 if to_regclass('lessogro_private.quest_post_catalog_v82') is null then raise exception 'EXISTING_QUEST_POST_CATALOG_REQUIRED'; end if;
 if jsonb_array_length(rows)<>131 then raise exception 'V102_EXPECTED_131_RECORDS'; end if;
 select md5(coalesce(string_agg(md5(to_jsonb(q)::text),'' order by question_key),'')) into old_accounts from lessogro_private.account_questions q where question_key not like 'v102-%';
 select md5(coalesce(string_agg(md5(to_jsonb(q)::text),'' order by post_key),'')) into old_quests from lessogro_private.quest_post_catalog_v82 q where post_key not like 'v102-%';
 if exists(select 1 from jsonb_to_recordset(rows) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) join lessogro_private.account_questions q on q.question_key=x.question_key where (q.note_id,q.course,q.topic,q.accepted_answers,q.answer_language,q.answer_policy) is distinct from (x.note_id,x.course,x.topic,x.accepted_answers,x.answer_language,x.answer_policy)) then raise exception 'V102_CONTENT_CONFLICT_NO_OVERWRITE'; end if;
 if exists(select 1 from jsonb_to_recordset(rows) as x(question_key text,note_id bigint) join lessogro_private.account_questions q on q.note_id=x.note_id where q.question_key<>x.question_key) then raise exception 'V102_ID_CONFLICT_NO_OVERWRITE'; end if;
 if exists(select 1 from jsonb_to_recordset(rows) as x(question_key text,course text) join lessogro_private.quest_post_catalog_v82 q on q.post_key=x.question_key where q.course is distinct from x.course) then raise exception 'V102_QUEST_POST_CONFLICT_NO_OVERWRITE'; end if;
 insert into lessogro_private.account_questions(question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy)
 select x.question_key,x.note_id,x.course,x.topic,x.accepted_answers,x.answer_language,x.answer_policy from jsonb_to_recordset(rows) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) on conflict(question_key) do nothing;
 insert into lessogro_private.quest_post_catalog_v82(post_key,course)
 select x.question_key,x.course from jsonb_to_recordset(rows) as x(question_key text,course text) on conflict(post_key) do nothing;
 if exists(select 1 from jsonb_to_recordset(rows) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) left join lessogro_private.account_questions q on q.question_key=x.question_key where (q.note_id,q.course,q.topic,q.accepted_answers,q.answer_language,q.answer_policy) is distinct from (x.note_id,x.course,x.topic,x.accepted_answers,x.answer_language,x.answer_policy)) then raise exception 'V102_FINAL_ACCOUNT_MISMATCH'; end if;
 if exists(select 1 from jsonb_to_recordset(rows) as x(question_key text,course text) left join lessogro_private.quest_post_catalog_v82 q on q.post_key=x.question_key where q.course is distinct from x.course) then raise exception 'V102_FINAL_QUEST_MISMATCH'; end if;
 select md5(coalesce(string_agg(md5(to_jsonb(q)::text),'' order by question_key),'')) into new_accounts from lessogro_private.account_questions q where question_key not like 'v102-%';
 select md5(coalesce(string_agg(md5(to_jsonb(q)::text),'' order by post_key),'')) into new_quests from lessogro_private.quest_post_catalog_v82 q where post_key not like 'v102-%';
 if old_accounts is distinct from new_accounts or old_quests is distinct from new_quests then raise exception 'V102_EXISTING_CATALOG_CHANGED'; end if;
end $v102$;
commit;
`;
fs.writeFileSync(path.join(root,'V102-KESFET-KATALOG.sql'),sql);console.log(JSON.stringify({file:'V102-KESFET-KATALOG.sql',sha256:crypto.createHash('sha256').update(sql).digest('hex'),accountRows:131,questRows:131,executed:false}));
