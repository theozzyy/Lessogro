"""Build the CLI-created local migration. No SQL execution or network access."""
from pathlib import Path
import hashlib,json,re
r=Path(__file__).resolve().parents[1]
files=list((r/'supabase/migrations').glob('*_duel_question_cycle_v95.sql'));assert len(files)==1
old93=(r/'supabase/migrations/20261025213703_duel_scope_pool_v93.sql').read_text(encoding='utf-8')
old94=(r/'supabase/migrations/20261026110736_duel_wildcards_english_v94.sql').read_text(encoding='utf-8')
def definition(name,source):
 return re.search(r'create or replace function lessogro_private\.'+name+r'\([\s\S]*?\bAS (\$[^$]*\$)[\s\S]*?\1;',source,re.I)[0]
def body(s):return re.search(r'\bAS (\$[^$]*\$)([\s\S]*?)\1',s,re.I)[2]
def once(s,a,b):assert s.count(a)==1,a;return s.replace(a,b,1)
pool=definition('duel_pool_v93',old93)
pool=once(pool,'cross join lateral jsonb_array_elements_text(e.fact_keys) k(key)',
          "cross join lateral jsonb_array_elements_text(e.fact_keys) k(key) where not(e.course='İngilizce' and e.level='B1')")
options=definition('duel_options_v93',old94)
options=options.replace("md5(lower(regexp_replace(q.prompt,'\\s+',' ','g')))","lessogro_private.duel_fingerprint_v95(q.question_key)")
meta=definition('duel_meta_v93',old93)
meta=once(meta,"'selectionVersion',m.selection_version_v93,","'selectionVersion',m.selection_version_v93,'repeatCycleVersion',95,")
meta=once(meta,"'Ortak açık konu havuzu sınırlı: son üç maçta görülen sorulardan '","'Ortak konu havuzunda daha önce görülen '")
meta=once(meta,"' tanesi tekrar edebilir.'","' soru var. Havuzun en az kullanılan ve en uzun süredir görülmeyen soruları önceliklendirildi.'")
template=(r/'tools/duel-cycle-v95.sql').read_text(encoding='utf-8')
template=template.replace('-- POOL_FUNCTION',pool).replace('-- OPTIONS_FUNCTION',options).replace('-- META_FUNCTION',meta)
rows=json.loads((r/'tools/duel-b1-questions-v95.json').read_text(encoding='utf-8'))
assert len(rows)==48 and all(q['reviewStatus']=='reviewed' for q in rows)
quote=lambda x:"'"+str(x).replace("'","''")+"'"
encode=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
inserts=[];expected=[]
for q in rows:
 key=q['key'];answers=[q['choices'][q['correct']]]
 provenance={k:q[k] for k in ['sourceTitle','sourceUrl','sourceRole','authorship','checkedOn','level','cefrSource','cefrRationale','reviewStatus','verificationNote','skill','supportingSources']}
 for table,cols,vals in [
  ('account_questions','question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy',[key,q['noteId'],q['course'],q['topic'],encode(answers),'en','{}']),
  ('duel_questions_v85','question_key,prompt,choices,language,source_title,source_url',[key,q['prompt'],encode(q['choices']),'en',q['sourceTitle'],q['sourceUrl']]),
  ('duel_question_scopes_v93','question_key,lesson_id,explanation,provenance',[key,q['lessonId'],q['explanation'],encode(provenance)])]:
  inserts.append('insert into lessogro_private.'+table+'('+cols+') values('+','.join(map(quote,vals))+') on conflict(question_key) do nothing;')
 expected.append('('+quote(key)+','+quote(encode({'noteId':q['noteId'],'course':q['course'],'topic':q['topic'],'answers':answers,'prompt':q['prompt'],'choices':q['choices'],'language':'en','lesson':q['lessonId'],'explanation':q['explanation'],'sourceTitle':q['sourceTitle'],'sourceUrl':q['sourceUrl'],'provenance':provenance}))+'::jsonb)')
family=['v94-b1perfect-02','v94-b1perfect-10','v94-b1perfect-18','v94-b1perfect-21']
inserts.append("do $$begin if(select count(*) from lessogro_private.duel_question_scopes_v93 where question_key in("+','.join(map(quote,family))+"))<>4 or exists(select 1 from lessogro_private.duel_question_scopes_v93 where question_key in("+','.join(map(quote,family))+") and coalesce(provenance->>'repeatFamilyV95','v95-b1-finished-past-form')<>'v95-b1-finished-past-form') then raise exception 'V95_FAMILY_BASELINE_CHANGED';end if;end $$;")
inserts.append("update lessogro_private.duel_question_scopes_v93 set provenance=provenance||'{\"repeatFamilyV95\":\"v95-b1-finished-past-form\"}'::jsonb where question_key in("+','.join(map(quote,family))+") and provenance->>'repeatFamilyV95' is distinct from 'v95-b1-finished-past-form';")
template=template.replace('-- CONTENT_INSERT','\n'.join(inserts))
verify="do $$begin if exists(select 1 from(values "+','.join(expected)+") e(key,want) join lessogro_private.account_questions a on a.question_key=e.key join lessogro_private.duel_questions_v85 q on q.question_key=e.key join lessogro_private.duel_question_scopes_v93 s on s.question_key=e.key where e.want is distinct from jsonb_build_object('noteId',a.note_id,'course',a.course,'topic',a.topic,'answers',a.accepted_answers,'prompt',q.prompt,'choices',q.choices,'language',q.language,'lesson',s.lesson_id,'explanation',s.explanation,'sourceTitle',q.source_title,'sourceUrl',q.source_url,'provenance',s.provenance)) then raise exception 'V95_CONTENT_COLLISION';end if;\n"
verify+=" if exists(select 1 from lessogro_private.duel_questions_v85 d join lessogro_private.account_questions a using(question_key) where d.question_key like 'v95-%' and(select count(*) from jsonb_array_elements_text(d.choices)c where lessogro_private.account_answer_accepts_v45(c,a.accepted_answers,a.answer_language,a.answer_policy))<>1) then raise exception 'V95_INVALID_ANSWER';end if;end $$;\n"
template=template.replace('-- VERIFY_CONTENT',verify)
old={'duel_pool_v93':definition('duel_pool_v93',old93),'duel_options_v93':definition('duel_options_v93',old94),'duel_choose_v93':definition('duel_choose_v93',old94),'duel_meta_v93':definition('duel_meta_v93',old93)}
sigs={'duel_pool_v93':'uuid,uuid','duel_options_v93':'uuid,uuid,text,text,text,text,text,text','duel_choose_v93':'uuid,uuid,text,text,text,text,text,text','duel_meta_v93':'uuid,jsonb'}
guards=[]
for name,s in old.items():
 hashes=[hashlib.md5(body(s).encode()).hexdigest(),hashlib.md5(body(definition(name,template)).encode()).hexdigest()]
 guards.append(" if(select md5(prosrc) from pg_proc where oid='lessogro_private.%s(%s)'::regprocedure) not in('%s','%s') then raise exception 'V95_BASELINE_CHANGED: %s';end if;"%(name,sigs[name],*hashes,name))
sql='-- V95 LOCAL REVIEW DRAFT. NOT APPLIED TO PRODUCTION.\nbegin;\ndo $$begin\n'+'\n'.join(guards)+'\nend $$;\n'+template+"\nnotify pgrst,'reload schema';\ncommit;\n"
files[0].write_text(sql,encoding='utf-8',newline='\n')
print(json.dumps({'file':files[0].name,'bytes':len(sql.encode()),'sha256':hashlib.sha256(sql.encode()).hexdigest(),'newQuestions':48,'newTables':2,'changedExistingFunctions':list(old),'liveApplied':False}))
