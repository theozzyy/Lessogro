-- V93 LOCAL REVIEW DRAFT. No live execution. Existing economy/timing/answer code is unchanged.
begin;
-- BASELINE_GUARDS
create table if not exists lessogro_private.duel_question_scopes_v93(
 question_key text primary key references lessogro_private.duel_questions_v85(question_key),
 lesson_id text not null references lessogro_private.duel_lessons_v85(lesson_id),
 explanation text not null,provenance jsonb not null
);
create index if not exists duel_question_lesson_v93 on lessogro_private.duel_question_scopes_v93(lesson_id);
alter table lessogro_private.duel_question_scopes_v93 enable row level security;
revoke all on lessogro_private.duel_question_scopes_v93 from public,anon,authenticated;
alter table lessogro_private.duel_queue_v85 add column if not exists topic_v93 text not null default '*';
alter table lessogro_private.duel_invites_v85 add column if not exists topic_v93 text not null default '*';
alter table lessogro_private.duel_matches_v85 add column if not exists selection_version_v93 integer not null default 0,
 add column if not exists repeated_questions_v93 integer not null default 0;

-- Only existing, explicitly scoped and accessible lessons are eligible. Supplementary
-- duel questions inherit ONE existing lesson's access, never open or complete lessons.
create or replace function lessogro_private.duel_pool_v93(a uuid,b uuid)
returns table(course text,level text,topic text,question_key text) language sql stable set search_path='' as $$
 with aa as materialized(select lesson_id from lessogro_private.quest_open_lessons_v82(a)),
 bb as materialized(select lesson_id from lessogro_private.quest_open_lessons_v82(coalesce(b,a))),
 eligible as materialized(select d.course,d.level,l.unit_title topic,l.lesson_id,l.fact_keys
 from lessogro_private.duel_lessons_v85 d join lessogro_private.account_lessons l using(lesson_id)
 join aa using(lesson_id) join bb using(lesson_id) where nullif(btrim(l.unit_title),'') is not null),
 candidates as(
 select e.course,e.level,e.topic,k.key from eligible e cross join lateral jsonb_array_elements_text(e.fact_keys) k(key)
 union select e.course,e.level,e.topic,q.question_key from eligible e
 join lessogro_private.duel_question_scopes_v93 q using(lesson_id))
 select distinct c.course,c.level,c.topic,c.key from candidates c
 join lessogro_private.duel_questions_v85 q on q.question_key=c.key
 join lessogro_private.account_questions answers on answers.question_key=c.key
 where(select count(*) from jsonb_array_elements_text(q.choices) v
 where lessogro_private.account_answer_accepts_v45(v,answers.accepted_answers,answers.answer_language,answers.answer_policy))=1;
$$;

create or replace function lessogro_private.duel_recent_keys_v93(uid uuid) returns setof text
language sql stable set search_path='' as $$
 select distinct k.key from(
 select question_keys,question_no from lessogro_private.duel_matches_v85
 where uid in(player_a,player_b) and question_at is not null
 order by created_at desc,id desc limit 3) m
 cross join lateral unnest(m.question_keys) with ordinality k(key,n) where k.n<=m.question_no+1;
$$;

create or replace function lessogro_private.duel_options_v93(a uuid,b uuid,ac text,al text,atopic text,bc text,bl text,btopic text)
returns table(course text,level text,topic text,question_count bigint) language sql stable set search_path='' as $$
 select p.course,p.level,p.topic,count(distinct md5(lower(regexp_replace(q.prompt,'\s+',' ','g')))) from lessogro_private.duel_pool_v93(a,b) p
 join lessogro_private.duel_questions_v85 q using(question_key)
 where (ac='*' or(p.course=ac and p.level=al)) and (bc='*' or(p.course=bc and p.level=bl))
 and(atopic='*' or p.topic=atopic) and(btopic='*' or p.topic=btopic)
 group by p.course,p.level,p.topic having count(distinct md5(lower(regexp_replace(q.prompt,'\s+',' ','g'))))>=5;
$$;

create or replace function lessogro_private.duel_choose_v93(a uuid,b uuid,ac text,al text,atopic text,bc text,bl text,btopic text)
returns table(course text,level text,topic text,keys text[],repeated integer) language plpgsql set search_path='' as $$
begin
 return query with recent as materialized(
 select md5(lower(regexp_replace(q.prompt,'\s+',' ','g'))) fingerprint from lessogro_private.duel_questions_v85 q
 where q.question_key in(select k from lessogro_private.duel_recent_keys_v93(a) k union select k from lessogro_private.duel_recent_keys_v93(b) k)),
 pool as materialized(
 select distinct on(p.course,p.level,p.topic,md5(lower(regexp_replace(q.prompt,'\s+',' ','g'))))
 p.*,exists(select 1 from recent r where r.fingerprint=md5(lower(regexp_replace(q.prompt,'\s+',' ','g')))) seen
 from lessogro_private.duel_pool_v93(a,b) p join lessogro_private.duel_questions_v85 q using(question_key)
 where(ac='*' or(p.course=ac and p.level=al)) and(bc='*' or(p.course=bc and p.level=bl))
 and(atopic='*' or p.topic=atopic) and(btopic='*' or p.topic=btopic)
 order by p.course,p.level,p.topic,md5(lower(regexp_replace(q.prompt,'\s+',' ','g'))),p.question_key),
 scope as(select p.course,p.level,p.topic from pool p group by p.course,p.level,p.topic having count(*)>=5
 order by (count(*) filter(where not p.seen)>=5) desc,random() limit 1),
 picked as(select p.* from pool p join scope s using(course,level,topic) order by p.seen,random() limit 5)
 select p.course,p.level,p.topic,array_agg(p.question_key order by random()),count(*) filter(where p.seen)::integer
 from picked p group by p.course,p.level,p.topic;
 if not found then raise exception 'NO_SHARED_QUESTIONS';end if;
end $$;

create or replace function lessogro_private.duel_create_v93(a uuid,b uuid,ac text,al text,atopic text,bc text,bl text,btopic text,mode text)
returns uuid language plpgsql set search_path='' as $$
declare picked record;mid uuid;
begin
 perform lessogro_private.duel_lock_v85(a,b);
 if a=b or lessogro_private.duel_blocked_v85(a,b) then raise exception 'UNAVAILABLE_USER';end if;
 if exists(select 1 from lessogro_private.duel_members_v85 where owner_id in(a,b)) then raise exception 'PLAYER_BUSY';end if;
 select * into strict picked from lessogro_private.duel_choose_v93(a,b,ac,al,atopic,bc,bl,btopic);
 insert into lessogro_private.duel_matches_v85(kind,course,level,player_a,player_b,question_keys,topics_v87,
 random_topics_v87,selection_version_v93,repeated_questions_v93)
 values(mode,picked.course,picked.level,a,b,picked.keys,array[picked.topic],false,93,picked.repeated) returning id into mid;
 insert into lessogro_private.duel_members_v85 values(a,mid),(b,mid);
 delete from lessogro_private.duel_queue_v85 where owner_id in(a,b);
 return mid;
end $$;

create or replace function lessogro_private.duel_pair_v85(uid uuid) returns uuid language plpgsql set search_path='' as $$
declare q lessogro_private.duel_queue_v85%rowtype;r lessogro_private.duel_queue_v85%rowtype;mid uuid;radius integer;
begin
 -- Cross-scope wildcard matching needs one short pool transaction lock before
 -- ordered player/account locks. No waiting transaction holds an account lock.
 perform pg_advisory_xact_lock(hashtextextended('duel:pool:v93',0));
 select * into q from lessogro_private.duel_queue_v85 where owner_id=uid;
 if not found then return null;end if;
 radius:=least(100,15+15*floor(extract(epoch from(clock_timestamp()-q.joined_at))/30)::integer);
 for r in select * from lessogro_private.duel_queue_v85 v where v.owner_id<>uid
 and(q.course='*' or v.course='*' or(v.course=q.course and v.level=q.level))
 and(q.topic_v93='*' or v.topic_v93='*' or v.topic_v93=q.topic_v93)
 and v.seen_at>clock_timestamp()-interval '15 seconds' and abs(v.skill-q.skill)<=greatest(radius,
 least(100,15+15*floor(extract(epoch from(clock_timestamp()-v.joined_at))/30)::integer))
 and not lessogro_private.duel_blocked_v85(uid,v.owner_id) order by v.joined_at limit 12 loop
  perform lessogro_private.duel_lock_v85(uid,r.owner_id);
  if not exists(select 1 from lessogro_private.duel_queue_v85 where owner_id=uid) then return null;end if;
  if not exists(select 1 from lessogro_private.duel_queue_v85 where owner_id=r.owner_id and seen_at>clock_timestamp()-interval '15 seconds')
   or exists(select 1 from lessogro_private.duel_members_v85 where owner_id in(uid,r.owner_id)) then continue;end if;
  if not exists(select 1 from lessogro_private.duel_options_v93(uid,r.owner_id,q.course,q.level,q.topic_v93,r.course,r.level,r.topic_v93)) then continue;end if;
  begin mid:=lessogro_private.duel_create_v93(uid,r.owner_id,q.course,q.level,q.topic_v93,r.course,r.level,r.topic_v93,'ranked');
  exception when raise_exception then if sqlerrm='NO_SHARED_QUESTIONS' then continue;else raise;end if;end;
  return mid;
 end loop;return null;
end $$;

-- ENTRY_FUNCTION

create or replace function lessogro_private.duel_meta_v93(uid uuid,data jsonb) returns jsonb
language plpgsql stable set search_path='' as $$
declare m lessogro_private.duel_matches_v85%rowtype;
begin
 if data is null or data='null'::jsonb then return data;end if;
 select * into m from lessogro_private.duel_matches_v85 where id=(data->>'id')::uuid and uid in(player_a,player_b);
 if not found then return data;end if;
 return data||jsonb_build_object('selectionVersion',m.selection_version_v93,'repeatedQuestions',m.repeated_questions_v93,
 'repeatWarning',case when m.repeated_questions_v93>0 then 'Ortak açık konu havuzu sınırlı: son üç maçta görülen sorulardan '||m.repeated_questions_v93||' tanesi tekrar edebilir.' else null end);
end $$;

-- DECORATE_FUNCTION
-- CONTENT_INSERTS
-- INTERNAL_PERMISSIONS
notify pgrst,'reload schema';
commit;
