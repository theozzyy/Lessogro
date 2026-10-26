from pathlib import Path
import re,json,hashlib
r=Path(__file__).resolve().parents[1]
old=(r/'supabase/migrations/20261025213703_duel_scope_pool_v93.sql').read_text(encoding='utf-8')
names={'duel_options_v93':'uuid,uuid,text,text,text,text,text,text','duel_choose_v93':'uuid,uuid,text,text,text,text,text,text',
       'duel_pair_v85':'uuid','duels_v85':'text,uuid,jsonb','duel_decorate_v87':'uuid,jsonb'}
def definition(name):
 pattern=r'create or replace function lessogro_private\.'+name+r'\([\s\S]*?\bAS (\$[^$]*\$)[\s\S]*?\1;'
 return re.search(pattern,old,re.I)[0]
def body(sql):return re.search(r'\bAS (\$[^$]*\$)([\s\S]*?)\1',sql,re.I)[2]
def once(s,a,b):
 assert s.count(a)==1,a[:100];return s.replace(a,b,1)
changed={}
for name in ['duel_options_v93','duel_choose_v93']:
 s=definition(name)
 s=once(s,"(ac='*' or(p.course=ac and p.level=al))", "(ac='*' or p.course=ac) and(al='*' or(ac='*' and al='') or p.level=al)")
 s=once(s,"(bc='*' or(p.course=bc and p.level=bl))", "(bc='*' or p.course=bc) and(bl='*' or(bc='*' and bl='') or p.level=bl)")
 changed[name]=s
s=definition('duel_pair_v85')
s=once(s,"(q.course='*' or v.course='*' or(v.course=q.course and v.level=q.level))", "(q.course='*' or v.course='*' or v.course=q.course)\n and(q.level='*' or v.level='*' or(q.course='*' and q.level='') or(v.course='*' and v.level='') or v.level=q.level)")
changed['duel_pair_v85']=s
s=definition('duels_v85')
s=once(s," or p_payload->>'course'='*' and coalesce(p_payload->>'level','')<>''", " or p_payload ? 'level' and(jsonb_typeof(p_payload->'level')<>'string' or length(p_payload->>'level')>48)")
s=once(s,"where b.owner_id=uid and(course_n='*' or(d.course=course_n and d.level=level_n));", "where b.owner_id=uid and(course_n='*' or d.course=course_n)\n      and(level_n='*' or(course_n='*' and level_n='') or d.level=level_n);")
changed['duels_v85']=s
s=definition('duel_decorate_v87')
s=once(s,"'duelSelectionVersion',93,", "'duelSelectionVersion',93,'duelWildcardLevelVersion',94,")
changed['duel_decorate_v87']=s
guards=[]
for name,sig in names.items():
 hashes=[hashlib.md5(body(definition(name)).encode()).hexdigest(),hashlib.md5(body(changed[name]).encode()).hexdigest()]
 guards.append(" if (select md5(prosrc) from pg_proc where oid='lessogro_private.%s(%s)'::regprocedure) not in('%s','%s') then raise exception 'V94_BASELINE_CHANGED: %s';end if;"%(name,sig,*hashes,name))
sql='-- V94 LOCAL REVIEW DRAFT. Not applied to any live database.\n-- Independent wildcard filters and append-only original English questions.\nbegin;\ndo $$begin\n'+'\n'.join(guards)+'\nend $$;\n'
sql+='\n\n'.join(changed.values())+'\n'
quote=lambda value:"'"+str(value).replace("'","''")+"'"
rows=json.loads((r/'tools/duel-questions-v94-authored.json').read_text(encoding='utf-8'))
assert all(q['reviewStatus']=='second-review-complete' for q in rows),'Complete editorial review before building SQL'
expected=[]
for q in rows:
 key=q['key'];answer=q['choices'][q['correct']]
 canonical=[key,q['noteId'],q['course'],q['topic'],json.dumps([answer],ensure_ascii=False),'en','{}']
 sql+='insert into lessogro_private.account_questions(question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy) values('+','.join(map(quote,canonical))+') on conflict(question_key) do nothing;\n'
 vals=[key,q['prompt'],json.dumps(q['choices'],ensure_ascii=False),'en',q['sourceTitle'],q['sourceUrl']]
 sql+='insert into lessogro_private.duel_questions_v85(question_key,prompt,choices,language,source_title,source_url) values('+','.join(map(quote,vals))+') on conflict(question_key) do nothing;\n'
 provenance={k:q[k] for k in ['sourceTitle','sourceUrl','sourceRole','verificationNote','authorship','checkedOn','level','cefrSource','cefrRationale','reviewStatus','supportingSources']}
 sql+='insert into lessogro_private.duel_question_scopes_v93(question_key,lesson_id,explanation,provenance) values('+','.join(map(quote,[key,q['lessonId'],q['explanation'],json.dumps(provenance,ensure_ascii=False)]))+') on conflict(question_key) do nothing;\n'
 value=dict(course=q['course'],noteId=q['noteId'],topic=q['topic'],prompt=q['prompt'],choices=q['choices'],answers=[answer],language='en',lesson=q['lessonId'],explanation=q['explanation'],sourceTitle=q['sourceTitle'],sourceUrl=q['sourceUrl'],provenance=provenance)
 expected.append('('+quote(key)+','+quote(json.dumps(value,ensure_ascii=False))+'::jsonb)')
sql+="do $$begin if exists(select 1 from(values "+','.join(expected)+") e(key,expected) join lessogro_private.duel_questions_v85 d on d.question_key=e.key join lessogro_private.account_questions a on a.question_key=e.key join lessogro_private.duel_question_scopes_v93 s on s.question_key=e.key where e.expected is distinct from jsonb_build_object('course',a.course,'noteId',a.note_id,'topic',a.topic,'prompt',d.prompt,'choices',d.choices,'answers',a.accepted_answers,'language',d.language,'lesson',s.lesson_id,'explanation',s.explanation,'sourceTitle',d.source_title,'sourceUrl',d.source_url,'provenance',s.provenance)) then raise exception 'V94_CONTENT_COLLISION';end if;\n"
sql+=" if exists(select 1 from lessogro_private.duel_questions_v85 d join lessogro_private.account_questions a using(question_key) where d.question_key like 'v94-%' and(select count(*) from jsonb_array_elements_text(d.choices)c where lessogro_private.account_answer_accepts_v45(c,a.accepted_answers,a.answer_language,a.answer_policy))<>1) then raise exception 'V94_INVALID_ANSWER';end if;\nend $$;\nnotify pgrst,'reload schema';\ncommit;\n"
files=list((r/'supabase/migrations').glob('*_duel_wildcards_english_v94.sql'));assert len(files)==1
files[0].write_text(sql,encoding='utf-8',newline='\n')
print(json.dumps({'file':files[0].name,'bytes':len(sql.encode()),'newQuestions':len(rows),'changedExistingFunctions':list(names),'newTables':0,'liveApplied':False}))
