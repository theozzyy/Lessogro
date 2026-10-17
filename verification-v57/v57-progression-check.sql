-- Lessogro V57: isolated checks of the deployed progression functions.
-- Only metadata definitions are read from persistent schemas.
-- Fixture rows, function copies, indexes and results exist only in pg_temp.
-- No real account writes, permanent DDL, grants, policies or rewards.
-- The final ROLLBACK removes every temporary object and fixture.
begin;
set local statement_timeout='30s';
set local lock_timeout='3s';
set local search_path=pg_catalog,pg_temp;

create temp table account_state on commit drop as
  select * from lessogro_private.account_state where false;
create temp table account_history on commit drop as
  select * from lessogro_private.account_history where false;
create temp table account_migrations on commit drop as
  select * from lessogro_private.account_migrations where false;
create temp table account_lessons on commit drop as
  select * from lessogro_private.account_lessons where false;
create temp table account_applied_tests on commit drop as
  select * from lessogro_private.account_applied_tests where false;
create temp table leaderboard_rounds on commit drop as
  select * from public.leaderboard_rounds where false;
create unique index v57_check_applied_unique on pg_temp.account_applied_tests(owner_id,client_id);
create temp table v57_check_results(name text,ok boolean,details jsonb) on commit drop;

do $copy$
declare source text;copy_text text;target text;expected text;sig regprocedure;
  table_name text;dml_match text[];temp_relation_name text;entry record;
begin
  foreach temp_relation_name in array array['account_state','account_history','account_migrations',
    'account_lessons','account_applied_tests','leaderboard_rounds','v57_check_results'] loop
    if not exists(select 1 from pg_class where oid=to_regclass('pg_temp.'||temp_relation_name)
      and relnamespace=pg_my_temp_schema() and relpersistence='t') then
      raise exception 'NON_TEMP_RELATION:%',temp_relation_name;
    end if;
  end loop;
  for entry in select * from (values
    ('lessogro_private.account_apply_test(uuid,text)',
      'account_apply_test','test_apply','aea7a9b35316a3a8f6677d1b99256a0e'),
    ('lessogro_private.account_guard_progression_v53(uuid,text,jsonb)',
      'account_guard_progression_v53','test_guard','ba0673bcccccf99edd7de56515783aba')
  ) v(signature,original_name,copy_name,definition_md5) loop
    sig:=entry.signature::regprocedure;
    source:=pg_get_functiondef(sig);
    if md5(source)<>entry.definition_md5 then raise exception 'FUNCTION_CHANGED_SINCE_REVIEW:%',entry.original_name;end if;
    copy_text:=replace(source,'CREATE OR REPLACE FUNCTION lessogro_private.'||entry.original_name,
      'CREATE FUNCTION pg_temp.'||entry.copy_name);
    copy_text:=replace(copy_text,'SECURITY DEFINER','SECURITY INVOKER');
    foreach table_name in array array['account_state','account_history','account_migrations',
      'account_lessons','account_applied_tests'] loop
      copy_text:=replace(copy_text,'lessogro_private.'||table_name,'pg_temp.'||table_name);
    end loop;
    copy_text:=replace(copy_text,'public.leaderboard_rounds','pg_temp.leaderboard_rounds');
    if position('lessogro_private.' in copy_text)>0 or position('public.' in copy_text)>0
      or position('SECURITY DEFINER' in copy_text)>0
      or position('CREATE FUNCTION pg_temp.'||entry.copy_name in copy_text)<>1
      or copy_text~*'\m(execute|call|copy|notify|set_config|dblink|http_get|http_post)\M' then
      raise exception 'UNSAFE_FUNCTION_COPY:%',entry.original_name;
    end if;
    for dml_match in select regexp_matches(copy_text,
      '(insert[[:space:]]+into|update|delete[[:space:]]+from)[[:space:]]+([^[:space:](;]+)','gi') loop
      if dml_match[2] not like 'pg_temp.%' then
        raise exception 'NON_TEMP_DML_TARGET:%',dml_match[2];
      end if;
    end loop;
    execute copy_text;
    if not exists(select 1 from pg_proc where pronamespace=pg_my_temp_schema()
      and proname=entry.copy_name and not prosecdef) then
      raise exception 'COPY_NOT_TEMP_INVOKER:%',entry.copy_name;
    end if;
  end loop;
  if exists(select 1 from pg_trigger t join pg_class c on c.oid=t.tgrelid
    where c.relnamespace=pg_my_temp_schema() and not t.tgisinternal) then
    raise exception 'UNEXPECTED_TEMP_TRIGGER';
  end if;
end $copy$;

create function pg_temp.check_assert(p_name text,p_ok boolean,p_details jsonb default '{}'::jsonb)
returns void language plpgsql security invoker set search_path='' as $check$
begin
  if p_ok is not true then raise exception 'V57_ASSERTION_FAILED:%:%',p_name,p_details;end if;
  insert into pg_temp.v57_check_results(name,ok,details) values(p_name,true,p_details);
end $check$;

do $tests$
declare uid constant uuid:='00000000-0000-0000-0000-000000000057';
  test_id constant text:='lesson:v57-isolated-main';
  lesson_id constant text:='v57-isolated-main';
  other_id constant text:='lesson:v57-isolated-other';
  qs jsonb;altered jsonb;rich_qs jsonb;legacy jsonb;initial_progress jsonb;p jsonb;before_p jsonb;
  n integer;points_n integer;client text;blocked boolean;code text;
begin
  select jsonb_agg(jsonb_build_object('key','v57-fixture-q'||i,'kind','choice') order by i)
    into qs from generate_series(1,5) i;
  select jsonb_agg(value||jsonb_build_object('answer','fixture-answer','first',true) order by ord)
    into rich_qs from jsonb_array_elements(qs) with ordinality q(value,ord);
  legacy:=jsonb_build_object('completed',true,'done',5,'total',5,'course','Legacy fixture',
    'unitId','legacy-unit','rounds',9,'first',0,'bestFirst',1,'pts',0,'bestPts',20,
    'completedAt','2020-01-01T00:00:00Z','lastCompletedAt','2020-01-01T00:00:00Z',
    'clientId','legacy-client','receipts',jsonb_build_array('legacy-client'),'fixtureMarker','preserve-exactly');
  initial_progress:=jsonb_build_object('played',0,'best',0,'bestPts',0,
    'lessons',jsonb_build_object('legacy-completed',legacy),'courses','{}'::jsonb,'roundReceipts','[]'::jsonb);
  insert into pg_temp.account_state(owner_id,progress,legacy_progress_before,wallet_balance,daily_test_coins)
    values(uid,initial_progress,null,17,2);
  insert into pg_temp.account_migrations(version,cutoff) values('v53-success',now()-interval '1 day');
  insert into pg_temp.account_lessons(lesson_id,test_id,course,unit_id,unit_title,title,ordinal,fact_keys)
    select lesson_id,test_id,'V57 isolated fixture','v57-fixture-unit','Fixture unit','Fixture lesson',1,
      (select jsonb_agg(value->'key') from jsonb_array_elements(qs));
  insert into pg_temp.account_lessons(lesson_id,test_id,course,unit_id,unit_title,title,ordinal,fact_keys)
    select 'v57-isolated-other',other_id,'V57 isolated fixture','v57-fixture-unit','Fixture unit','Other lesson',2,
      (select jsonb_agg(value->'key') from jsonb_array_elements(qs));

  for n in 0..2 loop
    client:='v57-isolated-fail-'||n;points_n:=20*n;
    insert into pg_temp.leaderboard_rounds(owner_id,client_id,test_id,attempt_points,"first","retry","total",created_at)
      values(uid,client,test_id,points_n,n,0,5,now());
    insert into pg_temp.account_history(owner_id,client_id,kind,test_id,lesson_id,attempt_points,
      first_correct,retry_correct,total,at,details,source)
      values(uid,client,'lesson',test_id,lesson_id,points_n,n,0,5,now(),
        jsonb_build_object('progressionPolicyVersion','v53','questions',rich_qs),'isolated-fixture');
    perform pg_temp.test_apply(uid,client);
    select progress into p from pg_temp.account_state where owner_id=uid;
    perform pg_temp.check_assert('failure-'||n||'-not-completed',
      coalesce((p->'lessons'->lesson_id->>'completed')::boolean,false)=false,p);
    perform pg_temp.check_assert('failure-'||n||'-played-zero',coalesce((p->>'played')::integer,0)=0,p);
    perform pg_temp.check_assert('failure-'||n||'-course-played-zero',
      coalesce((p->'courses'->'V57 isolated fixture'->>'played')::integer,0)=0,p);
    perform pg_temp.check_assert('failure-'||n||'-pending-correct',
      p->'pendingFailure'->>'testId'=test_id and (p->'pendingFailure'->>'correct')::integer=n,p);
    perform pg_temp.check_assert('failure-'||n||'-same-canonical-five',p->'pendingFailure'->'questions'=qs,p);
    perform pg_temp.check_assert('failure-'||n||'-legacy-preserved',p->'lessons'->'legacy-completed'=legacy,p);
    perform pg_temp.check_assert('failure-'||n||'-applied-once',
      (select count(*) from pg_temp.account_applied_tests where owner_id=uid)=n+1);
    blocked:=false;code:=null;
    begin perform pg_temp.test_guard(uid,test_id,rich_qs);exception when others then code:=sqlerrm;blocked:=true;end;
    perform pg_temp.check_assert('failure-'||n||'-same-five-allowed',not blocked,jsonb_build_object('error',code));
    blocked:=false;code:=null;
    begin perform pg_temp.test_guard(uid,other_id,qs);exception when others then code:=sqlerrm;blocked:=code='FAILED_TEST_REQUIRED';end;
    perform pg_temp.check_assert('failure-'||n||'-other-test-blocked',blocked,jsonb_build_object('error',code));
    altered:=jsonb_set(qs,'{4,key}','"v57-fixture-different-q"');
    blocked:=false;code:=null;
    begin perform pg_temp.test_guard(uid,test_id,altered);exception when others then code:=sqlerrm;blocked:=code='FAILED_QUESTION_SET_REQUIRED';end;
    perform pg_temp.check_assert('failure-'||n||'-different-five-blocked',blocked,jsonb_build_object('error',code));
    blocked:=false;code:=null;
    begin perform pg_temp.test_guard(uid,test_id,qs-4);exception when others then code:=sqlerrm;blocked:=code='FAILED_QUESTION_SET_REQUIRED';end;
    perform pg_temp.check_assert('failure-'||n||'-four-questions-blocked',blocked,jsonb_build_object('error',code));
    altered:=jsonb_set(qs,'{0,kind}','"written"');
    blocked:=false;code:=null;
    begin perform pg_temp.test_guard(uid,test_id,altered);exception when others then code:=sqlerrm;blocked:=code='FAILED_QUESTION_SET_REQUIRED';end;
    perform pg_temp.check_assert('failure-'||n||'-changed-kind-blocked',blocked,jsonb_build_object('error',code));
    select jsonb_agg(value order by ord desc) into altered from jsonb_array_elements(qs) with ordinality q(value,ord);
    blocked:=false;code:=null;
    begin perform pg_temp.test_guard(uid,test_id,altered);exception when others then code:=sqlerrm;blocked:=code='FAILED_QUESTION_SET_REQUIRED';end;
    perform pg_temp.check_assert('failure-'||n||'-changed-order-blocked',blocked,jsonb_build_object('error',code));
    perform pg_temp.test_apply(uid,client);
    perform pg_temp.check_assert('failure-'||n||'-replay-does-not-apply-twice',
      (select count(*) from pg_temp.account_applied_tests where owner_id=uid)=n+1
      and (select (progress->>'played')::integer from pg_temp.account_state where owner_id=uid)=0);
  end loop;

  client:='v57-isolated-pass-three';
  perform pg_temp.test_guard(uid,test_id,rich_qs);
  insert into pg_temp.leaderboard_rounds(owner_id,client_id,test_id,attempt_points,"first","retry","total",created_at)
    values(uid,client,test_id,60,3,0,5,now());
  insert into pg_temp.account_history(owner_id,client_id,kind,test_id,lesson_id,attempt_points,
    first_correct,retry_correct,total,at,details,source)
    values(uid,client,'lesson',test_id,lesson_id,60,3,0,5,now(),
      jsonb_build_object('progressionPolicyVersion','v53','questions',rich_qs),'isolated-fixture');
  perform pg_temp.test_apply(uid,client);
  select progress into p from pg_temp.account_state where owner_id=uid;
  perform pg_temp.check_assert('three-correct-clears-pending',not(p?'pendingFailure'),p);
  perform pg_temp.check_assert('three-correct-completes-lesson',(p->'lessons'->lesson_id->>'completed')::boolean,p);
  perform pg_temp.check_assert('three-correct-played-one',(p->>'played')::integer=1,p);
  perform pg_temp.check_assert('three-correct-course-played-one',(p->'courses'->'V57 isolated fixture'->>'played')::integer=1,p);
  perform pg_temp.check_assert('three-correct-course-answered-five',(p->'courses'->'V57 isolated fixture'->>'answered')::integer=5,p);
  perform pg_temp.check_assert('three-correct-lesson-rounds-one',(p->'lessons'->lesson_id->>'rounds')::integer=1,p);
  perform pg_temp.check_assert('three-correct-legacy-preserved',p->'lessons'->'legacy-completed'=legacy,p);
  perform pg_temp.check_assert('three-correct-four-unique-receipts',
    (select count(*) from pg_temp.account_applied_tests where owner_id=uid)=4);
  perform pg_temp.check_assert('no-wallet-or-daily-reward-change',
    (select wallet_balance=17 and daily_test_coins=2 from pg_temp.account_state where owner_id=uid));
  perform pg_temp.test_apply(uid,client);
  select progress into p from pg_temp.account_state where owner_id=uid;
  perform pg_temp.check_assert('pass-replay-played-stays-one',(p->>'played')::integer=1,p);
  perform pg_temp.check_assert('pass-replay-course-played-stays-one',(p->'courses'->'V57 isolated fixture'->>'played')::integer=1,p);
  perform pg_temp.check_assert('pass-replay-lesson-rounds-stays-one',(p->'lessons'->lesson_id->>'rounds')::integer=1,p);
  perform pg_temp.check_assert('pass-replay-applied-count-stays-four',
    (select count(*) from pg_temp.account_applied_tests where owner_id=uid)=4);
  perform pg_temp.check_assert('pass-replay-legacy-preserved',p->'lessons'->'legacy-completed'=legacy,p);
  blocked:=false;code:=null;
  begin perform pg_temp.test_guard(uid,other_id,qs);exception when others then code:=sqlerrm;blocked:=true;end;
  perform pg_temp.check_assert('after-pass-other-test-allowed',not blocked,jsonb_build_object('error',code));

  -- Also exercise the function's history-only fallback, with a modern policy
  -- receipt whose client timestamp is older than the migration cutoff.
  -- All reset and fixture operations remain restricted to pg_temp.
  update pg_temp.account_state set progress=initial_progress where owner_id=uid;
  client:='v57-isolated-backdated-fail';
  insert into pg_temp.account_history(owner_id,client_id,kind,test_id,lesson_id,attempt_points,
    first_correct,retry_correct,total,at,details,source)
    values(uid,client,'lesson',test_id,lesson_id,40,2,0,5,now()-interval '30 days',
      jsonb_build_object('progressionPolicyVersion','v53','questions',rich_qs),'isolated-fixture');
  perform pg_temp.test_apply(uid,client);
  select progress into p from pg_temp.account_state where owner_id=uid;
  perform pg_temp.check_assert('history-backdated-v53-still-pending',
    p->'pendingFailure'->>'clientId'=client and (p->'pendingFailure'->>'correct')::integer=2,p);
  perform pg_temp.check_assert('history-backdated-v53-no-completion',
    coalesce((p->'lessons'->lesson_id->>'completed')::boolean,false)=false,p);
  perform pg_temp.check_assert('history-backdated-v53-played-zero',(p->>'played')::integer=0,p);
  perform pg_temp.check_assert('history-backdated-v53-policy-time-is-now',
    (p->'pendingFailure'->>'at')::timestamptz=now(),p);
  client:='v57-isolated-history-two-plus-one';
  perform pg_temp.test_guard(uid,test_id,qs);
  insert into pg_temp.account_history(owner_id,client_id,kind,test_id,lesson_id,attempt_points,
    first_correct,retry_correct,total,at,details,source)
    values(uid,client,'lesson',test_id,lesson_id,50,2,1,5,now(),
      jsonb_build_object('progressionPolicyVersion','v53','questions',rich_qs),'isolated-fixture');
  perform pg_temp.test_apply(uid,client);
  select progress into p from pg_temp.account_state where owner_id=uid;
  perform pg_temp.check_assert('history-two-plus-one-passes',
    (p->'lessons'->lesson_id->>'completed')::boolean and (p->>'played')::integer=1 and not(p?'pendingFailure'),p);
  perform pg_temp.check_assert('history-two-plus-one-keeps-retry-count',
    (p->'courses'->'V57 isolated fixture'->>'first')::integer=2
    and (p->'courses'->'V57 isolated fixture'->>'retry')::integer=1,p);
  perform pg_temp.check_assert('history-fallback-legacy-preserved',p->'lessons'->'legacy-completed'=legacy,p);
  perform pg_temp.check_assert('history-fallback-no-wallet-or-daily-reward-change',
    (select wallet_balance=17 and daily_test_coins=2 from pg_temp.account_state where owner_id=uid));
  perform pg_temp.check_assert('all-fixture-rows-have-only-fake-owner',
    not exists(select 1 from pg_temp.account_state where owner_id<>uid)
    and not exists(select 1 from pg_temp.account_history where owner_id<>uid)
    and not exists(select 1 from pg_temp.account_applied_tests where owner_id<>uid)
    and not exists(select 1 from pg_temp.leaderboard_rounds where owner_id<>uid));
  if (select count(*) from pg_temp.v57_check_results)<>66 then
    raise exception 'UNEXPECTED_ASSERTION_COUNT:%',(select count(*) from pg_temp.v57_check_results);
  end if;
end $tests$;

select count(*) as passed_assertions,bool_and(ok) as all_passed,
  jsonb_agg(jsonb_build_object('name',name,'ok',ok) order by name) as checks
from pg_temp.v57_check_results;
rollback;

-- This response can only be reached if all preceding assertions succeeded.
-- It verifies rollback cleanup and confirms persistent definitions are unchanged.
select 66 as passed_assertions,
  not exists(select 1 from pg_class where relnamespace=pg_my_temp_schema()
    and relname in ('account_state','account_history','account_migrations','account_lessons',
      'account_applied_tests','leaderboard_rounds','v57_check_results')) as temporary_relations_removed,
  not exists(select 1 from pg_proc where pronamespace=pg_my_temp_schema()
    and proname in ('test_apply','test_guard','check_assert')) as temporary_functions_removed,
  md5(pg_get_functiondef('lessogro_private.account_apply_test(uuid,text)'::regprocedure))=
    'aea7a9b35316a3a8f6677d1b99256a0e' as apply_definition_unchanged,
  md5(pg_get_functiondef('lessogro_private.account_guard_progression_v53(uuid,text,jsonb)'::regprocedure))=
    'ba0673bcccccf99edd7de56515783aba' as guard_definition_unchanged;
