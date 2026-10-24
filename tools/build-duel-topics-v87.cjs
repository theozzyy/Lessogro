/* Local-only generator. Changes two existing bodies narrowly; no remote calls or content writes. */
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.resolve(__dirname,'..'),base=fs.readFileSync(__dirname+'/duels-v85.sql','utf8');
const extract=name=>{const re=new RegExp('create function lessogro_private\\.'+name+'\\([\\s\\S]*?end \\$\\$;');const m=base.match(re);if(!m)throw Error('Missing '+name);return m[0];};
function once(s,a,b){if(s.split(a).length!==2)throw Error('Baseline changed: '+a.slice(0,80));return s.replace(a,()=>b);}
const oldPair=extract('duel_pair_v85'),oldEntry=extract('duels_v85');
let pair=oldPair.replace('create function','create or replace function');
pair=once(pair,'v.level=q.level\n','v.level=q.level and v.random_topics_v87=q.random_topics_v87\n');
pair=once(pair,"  mid:=lessogro_private.duel_create_v85(uid,r.owner_id,q.course,q.level,'ranked');",`  if q.random_topics_v87 and(select count(distinct p.topic) from lessogro_private.duel_pool_topics_v87(uid,r.owner_id,q.course,q.level) p)<2 then continue;end if;
  mid:=lessogro_private.duel_create_v87(uid,r.owner_id,q.course,q.level,'ranked',q.random_topics_v87);`);
let entry=oldEntry.replace('create function','create or replace function');
entry=once(entry," if p_payload is null",` if p_payload ? 'randomTopics' and jsonb_typeof(p_payload->'randomTopics')<>'boolean' then raise exception 'INVALID_TOPIC_SELECTION';end if;
 if p_payload is null`);
entry=once(entry,'insert into lessogro_private.duel_invites_v85(sender,target,course,level) values(uid,other,course_n,level_n)',`if p_payload->'randomTopics'='true'::jsonb then perform lessogro_private.duel_pick_v87(uid,other,course_n,level_n,true);end if;
   insert into lessogro_private.duel_invites_v85(sender,target,course,level,random_topics_v87) values(uid,other,course_n,level_n,coalesce(p_payload->'randomTopics'='true'::jsonb,false))`);
entry=once(entry,"lessogro_private.duel_create_v85(inv.sender,uid,inv.course,inv.level,'friend')","lessogro_private.duel_create_v87(inv.sender,uid,inv.course,inv.level,'friend',inv.random_topics_v87)");
entry=once(entry,'insert into lessogro_private.duel_queue_v85(owner_id,course,level,skill) values(uid,course_n,level_n,skill_n)',`if p_payload->'randomTopics'='true'::jsonb then perform lessogro_private.duel_pick_v87(uid,null,course_n,level_n,true);end if;
    insert into lessogro_private.duel_queue_v85(owner_id,course,level,skill,random_topics_v87) values(uid,course_n,level_n,skill_n,coalesce(p_payload->'randomTopics'='true'::jsonb,false))`);
entry=once(entry,'lessogro_private.duel_queue_v85.level=excluded.level;','lessogro_private.duel_queue_v85.level=excluded.level and lessogro_private.duel_queue_v85.random_topics_v87=excluded.random_topics_v87;\n    if not found then raise exception \'QUEUE_SELECTION_CONFLICT\';end if;');
const body=s=>s.slice(s.indexOf('as $$')+5,s.lastIndexOf('$$;')),md5=s=>crypto.createHash('md5').update(s).digest('hex');
const source86=fs.readFileSync(root+'/supabase/migrations/20261024144316_duel_invite_codes_v86.sql','utf8'),entry86=source86.match(/create function lessogro_private\.duels_v86\([\s\S]*?end \$\$;/)[0];
const public86="select lessogro_private.duels_v86(p_action,p_request,p_payload)",public87="select lessogro_private.duels_v87(p_action,p_request,p_payload)";
const guards=[[oldPair,pair,'lessogro_private.duel_pair_v85(uuid)'],[oldEntry,entry,'lessogro_private.duels_v85(text,uuid,jsonb)'],[entry86,entry86,'lessogro_private.duels_v86(text,uuid,jsonb)']].map(([a,b,sig])=>` if(select md5(prosrc) from pg_proc where oid='${sig}'::regprocedure) not in('${md5(body(a))}','${md5(body(b))}') then raise exception 'V87_BASELINE_CHANGED: ${sig}';end if;`).join('\n')+`\n if(select md5(prosrc) from pg_proc where oid='public.lessogro_duels_v85(text,uuid,jsonb)'::regprocedure) not in('${md5(public86)}','${md5(public87)}') then raise exception 'V87_BASELINE_CHANGED: public router';end if;`;
let sql=fs.readFileSync(__dirname+'/duel-topics-v87.sql','utf8').replace('-- BASELINE_GUARD',()=>`do $$begin\n${guards}\nend $$;`).replace('-- PAIR_FUNCTION',()=>pair).replace('-- ENTRY_FUNCTION',()=>entry);
const files=fs.readdirSync(root+'/supabase/migrations').filter(f=>f.endsWith('_duel_topics_start_v87.sql'));if(files.length!==1)throw Error('Create migration with CLI first');
fs.writeFileSync(root+'/supabase/migrations/'+files[0],sql);
console.log(JSON.stringify({migration:files[0],bytes:Buffer.byteLength(sql),changedExistingPrivateFunctions:['duel_pair_v85','duels_v85'],liveApplied:false}));
