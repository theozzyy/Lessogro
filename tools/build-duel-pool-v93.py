from pathlib import Path
import json,hashlib,re
r=Path(__file__).resolve().parents[1]
live=json.loads((r/'tools/duel-baseline-v93.json').read_text(encoding='utf-8'))
base={d['proname']:d for d in live}
def once(s,a,b):
    assert s.count(a)==1,a[:150]
    return s.replace(a,b,1)
entry=base['duels_v85']['definition'].rstrip()+';\n'
entry=once(entry," if p_payload ? 'randomTopics'", " if p_action in('queue_join','invite_create') and(p_payload ? 'topic' and(jsonb_typeof(p_payload->'topic')<>'string' or length(p_payload->>'topic') not between 1 and 240) or p_payload->>'course'='*' and coalesce(p_payload->>'level','')<>'') then raise exception 'INVALID_TOPIC_SELECTION';end if;\n if p_payload ? 'randomTopics'")
entry=once(entry,"if(select count(*) from lessogro_private.duel_pool_v85(uid,other,course_n,level_n))<5", "if not exists(select 1 from lessogro_private.duel_options_v93(uid,other,course_n,level_n,coalesce(p_payload->>'topic','*'),'*','','*'))")
entry=once(entry,"   if p_payload->'randomTopics'='true'::jsonb then perform lessogro_private.duel_pick_v87(uid,other,course_n,level_n,true);end if;\n",'')
entry=once(entry,'insert into lessogro_private.duel_invites_v85(sender,target,course,level,random_topics_v87) values(uid,other,course_n,level_n,coalesce(p_payload->\'randomTopics\'=\'true\'::jsonb,false))', "insert into lessogro_private.duel_invites_v85(sender,target,course,level,random_topics_v87,topic_v93) values(uid,other,course_n,level_n,false,coalesce(p_payload->>'topic','*'))")
entry=once(entry,"lessogro_private.duel_create_v87(inv.sender,uid,inv.course,inv.level,'friend',inv.random_topics_v87)","lessogro_private.duel_create_v93(inv.sender,uid,inv.course,inv.level,inv.topic_v93,'*','','*','friend')")
entry=once(entry,"if(select count(*) from lessogro_private.duel_pool_v85(uid,null,course_n,level_n))<5", "if not exists(select 1 from lessogro_private.duel_options_v93(uid,null,course_n,level_n,coalesce(p_payload->>'topic','*'),'*','','*'))")
entry=once(entry,"where b.owner_id=uid and d.course=course_n and d.level=level_n;","where b.owner_id=uid and(course_n='*' or(d.course=course_n and d.level=level_n));")
entry=once(entry,"    if p_payload->'randomTopics'='true'::jsonb then perform lessogro_private.duel_pick_v87(uid,null,course_n,level_n,true);end if;\n",'')
entry=once(entry,"insert into lessogro_private.duel_queue_v85(owner_id,course,level,skill,random_topics_v87) values(uid,course_n,level_n,skill_n,coalesce(p_payload->'randomTopics'='true'::jsonb,false))", "insert into lessogro_private.duel_queue_v85(owner_id,course,level,skill,random_topics_v87,topic_v93) values(uid,course_n,level_n,skill_n,false,coalesce(p_payload->>'topic','*'))")
entry=once(entry,"lessogro_private.duel_queue_v85.random_topics_v87=excluded.random_topics_v87;", "lessogro_private.duel_queue_v85.topic_v93=excluded.topic_v93;")
decorate=base['duel_decorate_v87']['definition'].rstrip()+';\n'
decorate=once(decorate,"'duelTopicsVersion',87,", "'duelTopicsVersion',87,'duelSelectionVersion',93,")
decorate=decorate.replace("lessogro_private.duel_match_meta_v87(uid,data->'match')", "lessogro_private.duel_meta_v93(uid,lessogro_private.duel_match_meta_v87(uid,data->'match'))")
decorate=decorate.replace('lessogro_private.duel_match_meta_v87(uid,v)', 'lessogro_private.duel_meta_v93(uid,lessogro_private.duel_match_meta_v87(uid,v))')
decorate=once(decorate,' return data;\nend ',''' if jsonb_typeof(data->'queue')='object' then
  data:=jsonb_set(data,'{queue}',(data->'queue')||jsonb_build_object('topic',(select q.topic_v93 from lessogro_private.duel_queue_v85 q where owner_id=uid)));
 end if;
 if jsonb_typeof(data->'room')='object' then
  data:=jsonb_set(data,'{room}',(data->'room')||jsonb_build_object('topic',(select i.topic_v93 from lessogro_private.duel_invites_v85 i where id=(data->'room'->>'id')::uuid and uid in(sender,target))));
 end if;
 if jsonb_typeof(data->'scopes')='array' then
  select coalesce(jsonb_agg(to_jsonb(x) order by x.course,x.level,x.topic),'[]') into value_n
  from lessogro_private.duel_options_v93(uid,null,'*','','*','*','','*') x;
  data:=data||jsonb_build_object('topicOptions',value_n);
 end if;
 return data;
end ''')
sql=(r/'tools/duel-scope-pool-v93.sql').read_text(encoding='utf-8').replace('-- ENTRY_FUNCTION',entry).replace('-- DECORATE_FUNCTION',decorate)
body=lambda s:re.search(r'AS (\$[^$]*\$)([\s\S]*?)\1',s,re.I)[2]
md5=lambda s:hashlib.md5(s.encode()).hexdigest()
pair=re.search(r'create or replace function lessogro_private\.duel_pair_v85\([\s\S]*?end \$\$;',sql)[0]
sig={'duels_v85':'text,uuid,jsonb','duel_pair_v85':'uuid','duel_decorate_v87':'uuid,jsonb'}
guards=[]
for name,definition in [('duels_v85',entry),('duel_pair_v85',pair),('duel_decorate_v87',decorate)]:
    guards.append(" if(select md5(prosrc) from pg_proc where oid='lessogro_private.%s(%s)'::regprocedure) not in('%s','%s') then raise exception 'V93_BASELINE_CHANGED: %s';end if;"%(name,sig[name],base[name]['body_md5'],md5(body(definition)),name))
sql=sql.replace('-- BASELINE_GUARDS','do $$begin\n'+'\n'.join(guards)+'\nend $$;')
names=re.findall(r'create or replace function lessogro_private\.([a-z0-9_]+)\((.*?)\)\s*returns',sql,re.I|re.S)
permissions=[]
for name,args in names:
    if name in sig:continue
    types=','.join(a.strip().split()[1] for a in args.split(','))
    permissions.append(f'revoke all on function lessogro_private.{name}({types}) from public,anon,authenticated;')
sql=sql.replace('-- INTERNAL_PERMISSIONS','\n'.join(permissions))
rows=json.loads((r/'tools/duel-questions-v93-authored.json').read_text(encoding='utf-8')) if (r/'tools/duel-questions-v93-authored.json').exists() else []
quote=lambda x:"'"+str(x).replace("'","''")+"'"
content=[]
recovered=json.loads((r/'tools/duel-source-recovery-v93.json').read_text(encoding='utf-8'))
if recovered:
    refs=','.join('('+','.join(map(quote,[ref['key'],ref['title'],ref['url']]))+')' for ref in recovered)
    content.append('update lessogro_private.duel_questions_v85 d set source_title=r.title,source_url=r.url from(values '+refs+")r(key,title,url) where d.question_key=r.key and d.source_title='' and d.source_url='';")
for q in rows:
    key=q['key'];answer=q['choices'][q['correct']]
    canonical=[key,q['noteId'],q['course'],q['topic'],json.dumps([answer],ensure_ascii=False),q.get('language','tr'),'{}']
    content.append('insert into lessogro_private.account_questions(question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy) values('+','.join(map(quote,canonical))+') on conflict(question_key) do nothing;')
    vals=[key,q['prompt'],json.dumps(q['choices'],ensure_ascii=False),q.get('language','tr'),q['sourceTitle'],q['sourceUrl']]
    content.append('insert into lessogro_private.duel_questions_v85(question_key,prompt,choices,language,source_title,source_url) values('+','.join(map(quote,vals))+') on conflict(question_key) do nothing;')
    provenance={k:q[k] for k in ['sourceTitle','sourceUrl','verificationNote','authorship','checkedOn','level']}
    content.append('insert into lessogro_private.duel_question_scopes_v93(question_key,lesson_id,explanation,provenance) values('+','.join(map(quote,[key,q['lessonId'],q['explanation'],json.dumps(provenance,ensure_ascii=False)]))+') on conflict(question_key) do nothing;')
if rows:
    keys=','.join(quote(q['key']) for q in rows)
    content.append("do $$begin if exists(select 1 from lessogro_private.duel_questions_v85 d join lessogro_private.account_questions q using(question_key) where d.question_key in("+keys+") and(select count(*) from jsonb_array_elements_text(d.choices)c where lessogro_private.account_answer_accepts_v45(c,q.accepted_answers,q.answer_language,q.answer_policy))<>1) then raise exception 'V93_INVALID_ANSWER';end if;end $$;")
    expected=[]
    for q in rows:
        value={'course':q['course'],'noteId':q['noteId'],'prompt':q['prompt'],'choices':q['choices'],'answers':[q['choices'][q['correct']]],
               'language':q['language'],'lesson':q['lessonId'],'explanation':q['explanation'],
               'sourceTitle':q['sourceTitle'],'sourceUrl':q['sourceUrl']}
        expected.append('('+quote(q['key'])+','+quote(json.dumps(value,ensure_ascii=False))+'::jsonb)')
    content.append("do $$begin if exists(select 1 from(values "+','.join(expected)+") e(key,expected) join lessogro_private.duel_questions_v85 d on d.question_key=e.key join lessogro_private.account_questions a on a.question_key=e.key join lessogro_private.duel_question_scopes_v93 s on s.question_key=e.key where e.expected is distinct from jsonb_build_object('course',a.course,'noteId',a.note_id,'prompt',d.prompt,'choices',d.choices,'answers',a.accepted_answers,'language',d.language,'lesson',s.lesson_id,'explanation',s.explanation,'sourceTitle',d.source_title,'sourceUrl',d.source_url)) then raise exception 'V93_CONTENT_COLLISION';end if;end $$;")
sql=sql.replace('-- CONTENT_INSERTS','\n'.join(content))
files=list((r/'supabase/migrations').glob('*_duel_scope_pool_v93.sql'));assert len(files)==1
files[0].write_text(sql,encoding='utf-8',newline='\n')
print(json.dumps({'file':files[0].name,'questions':len(rows),'changedExistingFunctions':list(sig),'bytes':len(sql.encode()),'liveApplied':False}))
