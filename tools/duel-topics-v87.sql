-- V87 LOCAL DRAFT: only common topic selection and match presentation metadata.
-- No new questions, wallet/XP/score formulas, Cron, account or progression writes.
begin;
-- BASELINE_GUARD
alter table lessogro_private.duel_invites_v85 add column if not exists random_topics_v87 boolean not null default false;
alter table lessogro_private.duel_queue_v85 add column if not exists random_topics_v87 boolean not null default false;
alter table lessogro_private.duel_matches_v85 add column if not exists random_topics_v87 boolean not null default false,
 add column if not exists topics_v87 text[] not null default '{}';

-- Use authored unit titles, NEVER account_questions.topic (legacy values may be the answer).
create or replace function lessogro_private.duel_pool_topics_v87(a uuid,b uuid,c text,lev text)
returns table(question_key text,topic text) language sql stable set search_path='' as $$
 with aa as materialized(select lesson_id from lessogro_private.quest_open_lessons_v82(a)),
 bb as materialized(select lesson_id from lessogro_private.quest_open_lessons_v82(coalesce(b,a)))
 select distinct k.key,nullif(btrim(l.unit_title),'')
 from lessogro_private.duel_lessons_v85 d join lessogro_private.account_lessons l using(lesson_id)
 join aa using(lesson_id) join bb using(lesson_id)
 cross join lateral jsonb_array_elements_text(l.fact_keys) k(key)
 join lessogro_private.duel_questions_v85 q on q.question_key=k.key
 where d.course=c and d.level=lev;
$$;

create or replace function lessogro_private.duel_pick_v87(a uuid,b uuid,c text,lev text,mixed boolean)
returns table(question_keys text[],topics text[]) language plpgsql set search_path='' as $$
declare keys_n text[];topics_n text[];
begin
 if mixed then
  with pool as materialized(select p.question_key,min(p.topic) topic
   from lessogro_private.duel_pool_topics_v87(a,b,c,lev) p where p.topic is not null group by p.question_key),
  ranked as(select *,row_number() over(partition by topic order by random()) tier,random() draw from pool),
  picked as(select question_key,topic from ranked order by tier,draw limit 5)
  select array_agg(question_key order by random()),array_agg(distinct topic order by topic) into keys_n,topics_n from picked;
  if cardinality(topics_n)<2 then raise exception 'NO_TOPIC_DIVERSITY';end if;
 else
  select array_agg(k) into keys_n from(select v k from lessogro_private.duel_pool_v85(a,b,c,lev) v order by random() limit 5)x;
  select array_agg(distinct p.topic order by p.topic) into topics_n from lessogro_private.duel_pool_topics_v87(a,b,c,lev) p
   where p.question_key=any(keys_n) and p.topic is not null;
 end if;
 if cardinality(keys_n) is distinct from 5 then raise exception 'NO_SHARED_QUESTIONS';end if;
 return query select keys_n,coalesce(topics_n,'{}'::text[]);
end $$;

create or replace function lessogro_private.duel_create_v87(a uuid,b uuid,c text,lev text,mode text,mixed boolean) returns uuid
language plpgsql set search_path='' as $$
declare keys_n text[];topics_n text[];mid uuid;
begin
 perform lessogro_private.duel_lock_v85(a,b);
 if a=b or lessogro_private.duel_blocked_v85(a,b) then raise exception 'UNAVAILABLE_USER';end if;
 if exists(select 1 from lessogro_private.duel_members_v85 where owner_id in(a,b)) then raise exception 'PLAYER_BUSY';end if;
 begin
  select p.question_keys,p.topics into keys_n,topics_n from lessogro_private.duel_pick_v87(a,b,c,lev,mixed) p;
 exception when raise_exception then
  -- Preserve V86's structured eligibility error/receipt, so a known code with
  -- insufficient shared topics cannot roll back its code-attempt quota.
  if sqlerrm='NO_TOPIC_DIVERSITY' then raise exception 'NO_SHARED_QUESTIONS';else raise;end if;
 end;
 insert into lessogro_private.duel_matches_v85(kind,course,level,player_a,player_b,question_keys,random_topics_v87,topics_v87)
  values(mode,c,lev,a,b,keys_n,mixed,topics_n) returning id into mid;
 insert into lessogro_private.duel_members_v85 values(a,mid),(b,mid);
 delete from lessogro_private.duel_queue_v85 where owner_id in(a,b);
 return mid;
end $$;

-- PAIR_FUNCTION
-- ENTRY_FUNCTION

create or replace function lessogro_private.duel_match_meta_v87(uid uuid,data jsonb) returns jsonb
language plpgsql stable set search_path='' as $$
declare m lessogro_private.duel_matches_v85%rowtype;
begin
 if data is null or data='null'::jsonb then return data;end if;
 select * into m from lessogro_private.duel_matches_v85 where id=(data->>'id')::uuid and uid in(player_a,player_b);
 if not found then return data;end if;
 return data||jsonb_build_object('randomTopics',m.random_topics_v87,'topics',to_jsonb(m.topics_v87));
end $$;

create or replace function lessogro_private.duel_decorate_v87(uid uuid,data jsonb) returns jsonb
language plpgsql stable set search_path='' as $$
declare value_n jsonb;flag boolean;
begin
 if data->>'ownerId' is distinct from uid::text then raise exception 'AUTH_REQUIRED';end if;
 data:=data||jsonb_build_object('duelTopicsVersion',87,'match',lessogro_private.duel_match_meta_v87(uid,data->'match'));
 if jsonb_typeof(data->'recent')='array' then
  select coalesce(jsonb_agg(lessogro_private.duel_match_meta_v87(uid,v) order by n),'[]') into value_n
   from jsonb_array_elements(data->'recent') with ordinality a(v,n);
  data:=jsonb_set(data,'{recent}',value_n);
 end if;
 if jsonb_typeof(data->'queue')='object' then
  select q.random_topics_v87 into flag from lessogro_private.duel_queue_v85 q where owner_id=uid;
  data:=jsonb_set(data,'{queue}',(data->'queue')||jsonb_build_object('randomTopics',coalesce(flag,false)));
 end if;
 if jsonb_typeof(data->'room')='object' then
  select i.random_topics_v87 into flag from lessogro_private.duel_invites_v85 i where id=(data->'room'->>'id')::uuid and uid in(sender,target);
  data:=jsonb_set(data,'{room}',(data->'room')||jsonb_build_object('randomTopics',coalesce(flag,false)));
 end if;
 return data;
end $$;

create or replace function lessogro_private.duels_v87(p_action text,p_request uuid default null,p_payload jsonb default '{}') returns jsonb
language plpgsql security definer set search_path='' as $$
declare uid uuid:=lessogro_private.safety_uid_v64();data jsonb;
begin
 -- V86 still owns code normalization, expiry, friendship, rate limits and receipt handling.
 -- Separate SPI statements: stable metadata reads must see the preceding mutation.
 data:=lessogro_private.duels_v86(p_action,p_request,p_payload);
 return lessogro_private.duel_decorate_v87(uid,data);
end $$;
create or replace function public.lessogro_duels_v85(p_action text,p_request uuid default null,p_payload jsonb default '{}') returns jsonb
language sql security invoker set search_path='' as $$select lessogro_private.duels_v87(p_action,p_request,p_payload)$$;
revoke all on function lessogro_private.duel_pool_topics_v87(uuid,uuid,text,text),
 lessogro_private.duel_pick_v87(uuid,uuid,text,text,boolean),lessogro_private.duel_create_v87(uuid,uuid,text,text,text,boolean),
 lessogro_private.duel_match_meta_v87(uuid,jsonb),lessogro_private.duel_decorate_v87(uuid,jsonb),
 lessogro_private.duels_v87(text,uuid,jsonb) from public,anon,authenticated;
revoke execute on function lessogro_private.duels_v86(text,uuid,jsonb) from authenticated;
grant execute on function lessogro_private.duels_v87(text,uuid,jsonb),public.lessogro_duels_v85(text,uuid,jsonb) to authenticated;
revoke execute on function public.lessogro_duels_v85(text,uuid,jsonb) from public,anon;
notify pgrst,'reload schema';
commit;
