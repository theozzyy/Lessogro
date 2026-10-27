-- V95 review template. Never executes itself. No economy or lesson edits.
create table if not exists lessogro_private.duel_question_usage_v95(
 user_low uuid not null references auth.users(id) on delete cascade,
 user_high uuid not null references auth.users(id) on delete cascade,
 course text not null,level text not null,topic text not null,fingerprint text not null,
 seen_count bigint not null check(seen_count>0),last_seen timestamptz not null,
 primary key(user_low,user_high,course,level,topic,fingerprint),check(user_low<user_high)
);
create index if not exists duel_usage_high_v95 on lessogro_private.duel_question_usage_v95(user_high,course,level,topic);
create table if not exists lessogro_private.duel_seen_receipts_v95(
 match_id uuid not null references lessogro_private.duel_matches_v85(id) on delete cascade,
 question_no integer not null check(question_no between 0 and 4),primary key(match_id,question_no)
);
alter table lessogro_private.duel_question_usage_v95 enable row level security;
alter table lessogro_private.duel_seen_receipts_v95 enable row level security;
revoke all on lessogro_private.duel_question_usage_v95,lessogro_private.duel_seen_receipts_v95 from public,anon,authenticated;
comment on table lessogro_private.duel_question_usage_v95 is 'V95 compact pair/scope exposure counts; no answers/scores; persists beyond 90-day match cleanup; cascades on either account deletion.';
comment on table lessogro_private.duel_seen_receipts_v95 is 'V95 idempotence receipt per exposed match question; cascades with existing match retention.';

-- CONTENT_INSERT

create or replace function lessogro_private.duel_fingerprint_v95(key_n text)
returns text language sql stable set search_path='' as $$
 select coalesce(nullif(s.provenance->>'repeatFamilyV95',''),'stem:'||md5(lower(regexp_replace(q.prompt,'\s+',' ','g'))))
 from lessogro_private.duel_questions_v85 q left join lessogro_private.duel_question_scopes_v93 s using(question_key)
 where q.question_key=key_n;
$$;

-- POOL_FUNCTION
-- OPTIONS_FUNCTION

create or replace function lessogro_private.duel_record_seen_v95(mid uuid)
returns void language plpgsql set search_path='' as $$
declare m lessogro_private.duel_matches_v85%rowtype;k text;n integer;stamp timestamptz;topic_n text;fp text;claimed integer;
begin
 select * into m from lessogro_private.duel_matches_v85 where id=mid;
 if not found or m.question_at is null or m.player_a is null or m.player_b is null then return;end if;
 for n in 0..m.question_no loop
  k:=m.question_keys[n+1];fp:=lessogro_private.duel_fingerprint_v95(k);
  if fp is null then raise exception 'V95_MISSING_QUESTION_FINGERPRINT';end if;
  topic_n:=case when cardinality(m.topics_v87)=1 then m.topics_v87[1] else null end;
  if topic_n is null then
   select l.unit_title into topic_n from lessogro_private.account_lessons l
   join lessogro_private.duel_lessons_v85 d using(lesson_id)
   where d.course=m.course and d.level=m.level and
    (l.fact_keys @> jsonb_build_array(k) or exists(select 1 from lessogro_private.duel_question_scopes_v93 s where s.lesson_id=l.lesson_id and s.question_key=k))
   order by l.lesson_id limit 1;
  end if;
  if topic_n is null then continue;end if;
  select coalesce(min(received_at-elapsed_ms*interval '1 millisecond'),m.question_at)
   into stamp from lessogro_private.duel_answers_v85 where match_id=mid and question_no=n;
  insert into lessogro_private.duel_seen_receipts_v95 values(mid,n) on conflict do nothing;
  get diagnostics claimed=row_count;
  if claimed=1 then
   insert into lessogro_private.duel_question_usage_v95(user_low,user_high,course,level,topic,fingerprint,seen_count,last_seen)
   values(least(m.player_a,m.player_b),greatest(m.player_a,m.player_b),m.course,m.level,topic_n,fp,1,stamp)
   on conflict(user_low,user_high,course,level,topic,fingerprint) do update
   set seen_count=lessogro_private.duel_question_usage_v95.seen_count+1,
       last_seen=greatest(lessogro_private.duel_question_usage_v95.last_seen,excluded.last_seen);
  end if;
 end loop;
end $$;

create or replace function lessogro_private.duel_seen_trigger_v95()
returns trigger language plpgsql set search_path='' as $$
begin
 perform lessogro_private.duel_record_seen_v95(new.id);return null;
end $$;
-- Brief write lock closes the backfill/trigger race; no historical match is updated.
lock table lessogro_private.duel_matches_v85 in share row exclusive mode;
drop trigger if exists duel_seen_v95 on lessogro_private.duel_matches_v85;
create trigger duel_seen_v95 after insert or update of question_no,question_at on lessogro_private.duel_matches_v85
 for each row when(new.question_at is not null) execute function lessogro_private.duel_seen_trigger_v95();
do $$declare mid uuid;begin
 for mid in select id from lessogro_private.duel_matches_v85 where question_at is not null order by created_at,id loop
  perform lessogro_private.duel_record_seen_v95(mid);
 end loop;
end $$;

create or replace function lessogro_private.duel_choose_v93(a uuid,b uuid,ac text,al text,atopic text,bc text,bl text,btopic text)
returns table(course text,level text,topic text,keys text[],repeated integer) language plpgsql set search_path='' as $$
begin
 return query with base as materialized(
  select p.*,lessogro_private.duel_fingerprint_v95(p.question_key) fp from lessogro_private.duel_pool_v93(a,b) p
  where(ac='*' or p.course=ac) and(al='*' or(ac='*' and al='') or p.level=al)
   and(bc='*' or p.course=bc) and(bl='*' or(bc='*' and bl='') or p.level=bl)
   and(atopic='*' or p.topic=atopic) and(btopic='*' or p.topic=btopic)),
 pair_use as materialized(select u.* from lessogro_private.duel_question_usage_v95 u
  where u.user_low=least(a,b) and u.user_high=greatest(a,b)),
 personal as materialized(select u.course,u.level,u.topic,u.fingerprint,
  sum(u.seen_count) uses,max(u.last_seen) last_seen
  from lessogro_private.duel_question_usage_v95 u
  where u.user_low in(a,b) or u.user_high in(a,b)
  group by u.course,u.level,u.topic,u.fingerprint),
 pool as materialized(
  select distinct on(p.course,p.level,p.topic,p.fp) p.*,
   coalesce(u.seen_count,0) pair_count,u.last_seen pair_last,
   coalesce(h.uses,0) personal_count,h.last_seen personal_last
  from base p left join pair_use u on u.course=p.course and u.level=p.level and u.topic=p.topic and u.fingerprint=p.fp
  left join personal h on h.course=p.course and h.level=p.level and h.topic=p.topic and h.fingerprint=p.fp
  where p.fp is not null order by p.course,p.level,p.topic,p.fp,p.question_key),
 scope as(select p.course,p.level,p.topic from pool p group by p.course,p.level,p.topic having count(*)>=5
  order by(count(*) filter(where pair_count=0)>=5) desc,
   (count(*) filter(where personal_count=0)>=5) desc,random() limit 1),
 picked as(select p.* from pool p join scope s using(course,level,topic)
  order by p.pair_count,case when p.pair_count=0 then p.personal_count else 0 end,
   p.pair_last asc nulls first,p.personal_last asc nulls first,random() limit 5)
 select p.course,p.level,p.topic,array_agg(p.question_key order by random()),
  count(*) filter(where p.personal_count>0)::integer from picked p group by p.course,p.level,p.topic;
 if not found then raise exception 'NO_SHARED_QUESTIONS';end if;
end $$;

-- META_FUNCTION

revoke all on function lessogro_private.duel_fingerprint_v95(text),lessogro_private.duel_record_seen_v95(uuid),lessogro_private.duel_seen_trigger_v95() from public,anon,authenticated;
-- VERIFY_CONTENT
