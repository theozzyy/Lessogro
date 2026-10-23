-- V82 DRAFT. This file is local and has NOT been applied to production.
-- Additive private ledgers + authenticated RPC. Existing score/coin/test RPCs unchanged.
begin;
do $$ begin
  if to_regclass('lessogro_private.account_applied_tests') is null
    or to_regclass('lessogro_private.league_rankings_v46') is null then
    raise exception 'V82 requires the existing account and period schemas';
  end if;
end $$;

create table lessogro_private.quest_config_v82 (
  version integer primary key check(version=82), enabled_at timestamptz not null default now()
);
insert into lessogro_private.quest_config_v82(version) values(82);
create table lessogro_private.quest_templates_v82 (
  task_id text primary key, definition jsonb not null check(jsonb_typeof(definition)='object')
);
-- RULES_INSERT
create table lessogro_private.quest_post_catalog_v82 (post_key text primary key,course text not null);
-- POSTS_INSERT
create table lessogro_private.quest_periods_v82 (
  owner_id uuid not null references auth.users(id) on delete cascade,
  period_id text not null,kind text not null check(kind in ('daily','weekly')),
  start_at timestamptz not null,end_at timestamptz not null check(end_at>start_at),
  timezone text not null,assignments jsonb not null check(jsonb_typeof(assignments)='array' and jsonb_array_length(assignments)<=3),
  created_at timestamptz not null default now(),primary key(owner_id,period_id)
);
create table lessogro_private.quest_post_views_v82 (
  owner_id uuid not null references auth.users(id) on delete cascade,
  day date not null,post_key text not null references lessogro_private.quest_post_catalog_v82(post_key),
  observed_at timestamptz not null,primary key(owner_id,day,post_key)
);
create index quest_post_views_period_v82 on lessogro_private.quest_post_views_v82(owner_id,observed_at);
create table lessogro_private.xp_events_v82 (
  owner_id uuid not null references auth.users(id) on delete cascade,event_key text not null,
  xp integer not null check(xp>=0),coins integer not null default 0 check(coins>=0),
  earned_at timestamptz not null default now(),primary key(owner_id,event_key)
);
-- No client table access, even if a private schema is accidentally exposed later.
alter table lessogro_private.quest_config_v82 enable row level security;
alter table lessogro_private.quest_templates_v82 enable row level security;
alter table lessogro_private.quest_post_catalog_v82 enable row level security;
alter table lessogro_private.quest_periods_v82 enable row level security;
alter table lessogro_private.quest_post_views_v82 enable row level security;
alter table lessogro_private.xp_events_v82 enable row level security;
revoke all on lessogro_private.quest_config_v82,lessogro_private.quest_templates_v82,
  lessogro_private.quest_post_catalog_v82,lessogro_private.quest_periods_v82,
  lessogro_private.quest_post_views_v82,lessogro_private.xp_events_v82 from public,anon,authenticated;

-- Only canonical full five-question receipts are eligible. No progress-total guesses/imports.
create function lessogro_private.xp_lessons_v82(p_uid uuid)
returns table(test_id text,lesson_id text,course text,correct integer,at timestamptz)
language sql stable set search_path='' as $$
  select h.test_id,h.lesson_id,l.course,h.first_correct+h.retry_correct,h.at
  from lessogro_private.account_history h
  join lessogro_private.account_lessons l on l.lesson_id=h.lesson_id and l.test_id=h.test_id
  join lessogro_private.account_applied_tests a on a.owner_id=h.owner_id and a.client_id=h.client_id
  where h.owner_id=p_uid and h.kind='lesson' and h.total=5 and h.source<>'legacy'
    and h.details->>'progressionPolicyVersion'='v53'
    and jsonb_typeof(h.details->'questions')='array' and jsonb_array_length(h.details->'questions')=5
    and h.first_correct between 0 and 5 and h.retry_correct between 0 and 5
    and h.first_correct+h.retry_correct<=5
    and h.attempt_points=least(100,round(20*(h.first_correct+h.retry_correct*0.48))::integer);
$$;

create function lessogro_private.quest_open_lessons_v82(p_uid uuid)
returns setof lessogro_private.account_lessons language sql stable set search_path='' as $$
  with verified as materialized(select distinct lesson_id from lessogro_private.xp_lessons_v82(p_uid))
  select l.* from lessogro_private.account_lessons l
  join lessogro_private.account_state s on s.owner_id=p_uid
  where coalesce((s.progress->'lessons'->l.lesson_id->>'completed')::boolean,false)
    or not exists(select 1 from lessogro_private.account_lessons prev
      where prev.course=l.course and prev.ordinal<l.ordinal
        and lessogro_private.curriculum_track_v73(prev.course,prev.unit_id)=lessogro_private.curriculum_track_v73(l.course,l.unit_id)
        and not (coalesce((s.progress->'lessons'->prev.lesson_id->>'completed')::boolean,false)
          or exists(select 1 from verified h where h.lesson_id=prev.lesson_id)));
$$;

create function lessogro_private.quest_assign_v82(p_uid uuid,p_day date,p_timezone text)
returns void language plpgsql set search_path='' as $$
declare course_order text[]:=array['Türkçe','Tarih','İngilizce','Matematik'];course_text text;previous_course text;
  chosen jsonb:='[]';item jsonb;ids jsonb;offset_n integer;i integer;available integer;course_count integer;
  week_day date;week_zone text;start_time timestamptz;end_time timestamptz;
begin
  -- The account advisory + row lock is held by the sole authenticated entry point.
  if not exists(select 1 from lessogro_private.quest_periods_v82 where owner_id=p_uid and period_id='daily:'||p_day) then
    select value->>'course' into previous_course from lessogro_private.quest_periods_v82 p,
      lateral jsonb_array_elements(p.assignments) value
      where p.owner_id=p_uid and p.period_id='daily:'||(p_day-1) and value->>'pool'='course' limit 1;
    offset_n:=mod((p_day-date '2026-01-01')+mod(abs(hashtextextended(p_uid::text,82)::numeric),4)::integer,4);
    for i in 0..3 loop
      course_text:=course_order[mod(offset_n+i,4)+1];
      if course_text=previous_course then continue;end if;
      select coalesce(jsonb_agg(l.lesson_id order by l.ordinal),'[]') into ids
        from lessogro_private.quest_open_lessons_v82(p_uid) l where l.course=course_text;
      if jsonb_array_length(ids)>0 then
        select definition||jsonb_build_object('lessonIds',ids) into item
          from lessogro_private.quest_templates_v82 where definition->>'pool'='course' and definition->>'course'=course_text;
        chosen:=chosen||jsonb_build_array(item);exit;
      end if;
    end loop;
    select coalesce(jsonb_agg(l.lesson_id order by l.course,l.ordinal),'[]'),count(*),count(distinct l.course)
      into ids,available,course_count from lessogro_private.quest_open_lessons_v82(p_uid) l;
    if available>0 then
      select definition||jsonb_build_object('lessonIds',ids) into item from lessogro_private.quest_templates_v82
        where definition->>'pool'='test' and ((definition->>'metric'<>'testCourses' and (definition->>'goal')::integer<=available)
          or (definition->>'metric'='testCourses' and course_count>=2))
        order by md5(p_uid::text||p_day::text||task_id) limit 1;
      if item is not null then chosen:=chosen||jsonb_build_array(item);end if;
    end if;
    select definition into item from lessogro_private.quest_templates_v82 where definition->>'pool'='feed'
      order by md5(p_uid::text||p_day::text||task_id) limit 1;
    chosen:=chosen||jsonb_build_array(item);
    -- No locked course is substituted when the rotating course is unavailable.
    -- Fill remaining slots with distinct accessible feed activities instead.
    while jsonb_array_length(chosen)<3 loop
      select definition into item from lessogro_private.quest_templates_v82 t
        where definition->>'pool'='feed' and not exists(select 1 from jsonb_array_elements(chosen) v where v->>'id'=t.task_id)
        order by md5(p_uid::text||p_day::text||task_id) limit 1;
      chosen:=chosen||jsonb_build_array(item);
    end loop;
    insert into lessogro_private.quest_periods_v82(owner_id,period_id,kind,start_at,end_at,timezone,assignments)
      values(p_uid,'daily:'||p_day,'daily',p_day::timestamp at time zone p_timezone,(p_day+1)::timestamp at time zone p_timezone,p_timezone,chosen)
      on conflict do nothing;
  end if;
  -- Match the existing Monday-start Istanbul league calendar, not an invented rolling 7-day period.
  select timezone into week_zone from lessogro_private.league_config_v46 where version='v46';
  if week_zone is null then raise exception 'LEAGUE_CALENDAR_REQUIRED';end if;
  week_day:=date_trunc('week',now() at time zone week_zone)::date;
  start_time:=week_day::timestamp at time zone week_zone;
  end_time:=(week_day+7)::timestamp at time zone week_zone;
  select coalesce(jsonb_agg(l.lesson_id order by l.course,l.ordinal),'[]') into ids from lessogro_private.quest_open_lessons_v82(p_uid) l;
  select jsonb_agg(definition||jsonb_build_object('lessonIds',ids) order by task_id) into chosen
    from lessogro_private.quest_templates_v82 where definition->>'pool'='weekly';
  insert into lessogro_private.quest_periods_v82(owner_id,period_id,kind,start_at,end_at,timezone,assignments)
    values(p_uid,'weekly:'||week_day,'weekly',start_time,end_time,week_zone,chosen) on conflict do nothing;
end $$;

create function lessogro_private.quest_metric_v82(p_uid uuid,p_task jsonb,p_start timestamptz,p_end timestamptz,p_zone text,p_kind text)
returns integer language plpgsql stable set search_path='' as $$
declare metric text:=p_task->>'metric';n integer;
begin
  if metric in ('tests','passes','testCourses','passCourses','testDays') then
    select case when metric in ('testCourses','passCourses') then count(distinct h.course)
      when metric='testDays' then count(distinct (h.at at time zone p_zone)::date)
      else count(distinct h.test_id) end into n
    from lessogro_private.xp_lessons_v82(p_uid) h
    where h.at>=p_start and h.at<p_end
      and (not(p_task ? 'course') or h.course=p_task->>'course')
      and (metric not in ('passes','passCourses') or h.correct>=3)
      and (p_kind='weekly' or coalesce(p_task->'lessonIds','[]') @> jsonb_build_array(h.lesson_id));
  elsif metric in ('posts','postCourses') then
    select case when metric='posts' then count(distinct v.post_key) else count(distinct c.course) end into n
    from lessogro_private.quest_post_views_v82 v join lessogro_private.quest_post_catalog_v82 c using(post_key)
    where v.owner_id=p_uid and v.observed_at>=p_start and v.observed_at<p_end;
  elsif metric in ('quick','quickCourses') then
    -- quick_history.correct alone is client-reported. Require the independent validated score receipt too.
    select case when metric='quick' then count(distinct r.test_id) else count(distinct q.course) end into n
    from public.leaderboard_rounds r
    join lessogro_private.account_history h on h.owner_id=r.owner_id and h.client_id=r.client_id and h.kind='quick'
    join lessogro_private.account_questions q on 'quick:'||q.question_key=r.test_id
    where r.owner_id=p_uid and r.score_mode='quick' and r.attempt_points=10
      and h.total=1 and h.details->>'correct'='true'
      and h.at>=p_start and h.at<p_end;
  else raise exception 'UNKNOWN_QUEST_METRIC';end if;
  return coalesce(n,0);
end $$;

create function lessogro_private.quests_v82(p_post_key text default null,p_post_at bigint default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid();s lessogro_private.account_state%rowtype;today date;enabled timestamptz;event_time timestamptz;
  p lessogro_private.quest_periods_v82%rowtype;task jsonb;tasks jsonb;periods jsonb:='[]';n integer;done_n integer;
  reward_row record;award integer;new_coins bigint:=0;inserted integer;key_text text;total_xp bigint;
  complete boolean;bonus boolean;ids jsonb;count_n integer;result jsonb;week_zone text;
begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501';end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  select * into s from lessogro_private.account_state where owner_id=uid for update;
  if not found then raise exception 'ACCOUNT_REQUIRED';end if;
  select enabled_at into enabled from lessogro_private.quest_config_v82 where version=82;
  today:=(now() at time zone s.timezone)::date;
  if p_post_key is not null then
    if length(p_post_key) not between 1 and 200 or not exists(select 1 from lessogro_private.quest_post_catalog_v82 where post_key=p_post_key)
      then raise exception 'INVALID_QUEST_POST';end if;
    if p_post_at is null or p_post_at<extract(epoch from now()-interval '7 days')*1000
      or p_post_at>extract(epoch from now()+interval '5 minutes')*1000 then raise exception 'EXPIRED_QUEST_VIEW';end if;
    event_time:=least(to_timestamp(p_post_at/1000.0),now());
    if event_time>=enabled then
      insert into lessogro_private.quest_post_views_v82(owner_id,day,post_key,observed_at)
        values(uid,(event_time at time zone s.timezone)::date,p_post_key,event_time) on conflict do nothing;
    end if;
  end if;
  perform lessogro_private.quest_assign_v82(uid,today,s.timezone);
  -- Reliable historical five-question receipts count for base test XP once, including failure then pass.
  insert into lessogro_private.xp_events_v82(owner_id,event_key,xp,earned_at)
    select uid,'test:complete:'||test_id,3,min(at) from lessogro_private.xp_lessons_v82(uid) group by test_id on conflict do nothing;
  insert into lessogro_private.xp_events_v82(owner_id,event_key,xp,earned_at)
    select uid,'test:pass:'||test_id,2,min(at) from lessogro_private.xp_lessons_v82(uid) where correct>=3 group by test_id on conflict do nothing;
  -- Old closed leagues do not generate retroactive rewards. Never infer closure from the client clock.
  select timezone into week_zone from lessogro_private.league_config_v46 where version='v46';
  for reward_row in
    select lp.*,r.rank_no from lessogro_private.league_periods_v46 lp
      left join lessogro_private.league_rankings_v46 r on r.period_id=lp.period_id and r.owner_id=uid
    where lp.finalized_at is not null and lp.end_at<=now() and lp.end_at>enabled
      and (lp.kind='weekly' or (lp.kind='monthly' and lp.awards_enabled
        and (lp.start_at at time zone week_zone)=date_trunc('month',lp.start_at at time zone week_zone)
        and (lp.end_at at time zone week_zone)=(lp.start_at at time zone week_zone)+interval '1 month'))
  loop
    award:=case when reward_row.kind='weekly' then
      case reward_row.rank_no when 1 then 50 when 2 then 30 when 3 then 20 else case when reward_row.rank_no between 4 and 10 then 10 else 0 end end
      else case reward_row.rank_no when 1 then 100 when 2 then 70 when 3 then 50 else case when reward_row.rank_no between 4 and 10 then 25 else 0 end end end;
    if award=0 then
      select count(distinct h.test_id) into count_n from lessogro_private.xp_lessons_v82(uid) h
        where h.at>=reward_row.start_at and h.at<reward_row.end_at;
      if count_n>=(case when reward_row.kind='weekly' then 3 else 10 end)
        and exists(select 1 from lessogro_private.league_scores_v46 where owner_id=uid and period_id=reward_row.period_id)
        then award:=case when reward_row.kind='weekly' then 5 else 10 end;end if;
    end if;
    if award>0 then insert into lessogro_private.xp_events_v82(owner_id,event_key,xp)
      values(uid,'league:'||reward_row.period_id,award) on conflict do nothing;end if;
  end loop;
  -- Reconcile every assigned period, including an offline completion acknowledged after its end.
  for p in select * from lessogro_private.quest_periods_v82 where owner_id=uid
    and end_at>now()-interval '7 days' order by start_at loop
    tasks:='[]';done_n:=0;
    for task in select value from jsonb_array_elements(p.assignments) loop
      n:=lessogro_private.quest_metric_v82(uid,task,greatest(p.start_at,enabled),p.end_at,
        case when task->>'metric'='testDays' then s.timezone else p.timezone end,p.kind);
      complete:=n>=(task->>'goal')::integer;key_text:='quest:'||p.period_id||':'||(task->>'id');
      if complete then
        done_n:=done_n+1;
        insert into lessogro_private.xp_events_v82(owner_id,event_key,xp,coins)
          values(uid,key_text,(task->>'xp')::integer,(task->>'coins')::integer) on conflict do nothing;
        get diagnostics inserted=row_count;
        if inserted=1 then new_coins:=new_coins+(task->>'coins')::integer;end if;
      end if;
      -- Recommend available tests not yet satisfying this task in this period; never force a retry.
      select coalesce(jsonb_agg(l.lesson_id order by l.ordinal),'[]') into ids
        from lessogro_private.quest_open_lessons_v82(uid) l
        where (not(task ? 'course') or l.course=task->>'course')
          and (p.kind='weekly' or coalesce(task->'lessonIds','[]') @> jsonb_build_array(l.lesson_id))
          and not exists(select 1 from lessogro_private.xp_lessons_v82(uid) h
            where (case when task->>'metric' in ('testCourses','passCourses') then h.course=l.course else h.lesson_id=l.lesson_id end)
            and h.at>=p.start_at and h.at<p.end_at and (task->>'metric' not in ('passes','passCourses') or h.correct>=3));
      tasks:=tasks||jsonb_build_array(task||jsonb_build_object('progress',least(n,(task->>'goal')::integer),'completed',complete,'lessonIds',ids));
    end loop;
    bonus:=p.kind='daily' and jsonb_array_length(p.assignments)=3 and done_n=3;
    if bonus then insert into lessogro_private.xp_events_v82(owner_id,event_key,xp)
      values(uid,'quest:'||p.period_id||':all',5) on conflict do nothing;end if;
    if now()>=p.start_at and now()<p.end_at then
      periods:=periods||jsonb_build_array(jsonb_build_object('id',p.period_id,'kind',p.kind,'label',
        case when p.kind='daily' then (p.start_at at time zone p.timezone)::date::text else
          (p.start_at at time zone p.timezone)::date::text||' – '||((p.end_at at time zone p.timezone)::date-1)::text end,
        'startAt',p.start_at,'endAt',p.end_at,'timezone',p.timezone,'tasks',tasks,'bonusAwarded',bonus));
    end if;
  end loop;
  if new_coins>0 then
    if s.wallet_balance+new_coins>9007199254740991 then raise exception 'BALANCE_LIMIT';end if;
    update lessogro_private.account_state set wallet_balance=wallet_balance+new_coins where owner_id=uid;
    perform lessogro_private.account_touch(uid);
  end if;
  select coalesce(sum(xp),0) into total_xp from lessogro_private.xp_events_v82 where owner_id=uid;
  select revision into s.revision from lessogro_private.account_state where owner_id=uid;
  return jsonb_build_object('version',82,'ownerId',uid,'totalXP',total_xp,'periods',periods,
    'serverTime',floor(extract(epoch from now())*1000)::bigint,'walletRevision',s.revision);
end $$;

-- Public invoker wrapper; the sole private definer entry point derives ownership from auth.uid().
create function public.lessogro_quests_v82(p_post_key text default null,p_post_at bigint default null)
returns jsonb language sql security invoker set search_path='' as $$
  select lessogro_private.quests_v82(p_post_key,p_post_at);
$$;
revoke all on function lessogro_private.xp_lessons_v82(uuid),lessogro_private.quest_open_lessons_v82(uuid),
  lessogro_private.quest_assign_v82(uuid,date,text),lessogro_private.quest_metric_v82(uuid,jsonb,timestamptz,timestamptz,text,text),
  lessogro_private.quests_v82(text,bigint),public.lessogro_quests_v82(text,bigint) from public,anon,authenticated;
grant usage on schema lessogro_private to authenticated;
grant execute on function lessogro_private.quests_v82(text,bigint),public.lessogro_quests_v82(text,bigint) to authenticated;
commit;
