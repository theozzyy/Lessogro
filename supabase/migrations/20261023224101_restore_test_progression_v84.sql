-- V84: restore the installed test contract after legacy installation overwrote it.
-- Changes FOUR existing function bodies only. No tables, data, grants, RLS or scoring formula change.
-- Restore v53 success / v79 optional retry, real answer verification and independent CEFR paths.
-- The existing disabled unverified ad-claim rule is retained in the shared account operation.
-- Existing results, completions, wallet/XP, ink, lesson IDs and scoring functions are preserved.
-- Run only this reviewed migration, never the old installation scripts.
begin;

do $v84$
begin
  if md5(pg_get_functiondef('lessogro_private.account_apply_test(uuid,text)'::regprocedure)) <> '93aad11ec784a7ccd96b4a9783d233c6' then
    raise exception 'V84_BASE_MISMATCH: lessogro_private.account_apply_test';
  end if;
end $v84$;
CREATE OR REPLACE FUNCTION lessogro_private.account_apply_test(p_uid uuid, p_client_id text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare r public.leaderboard_rounds%rowtype;l lessogro_private.account_lessons%rowtype;h lessogro_private.account_history%rowtype;
  p jsonb;old jsonb;c jsonb;receipts jsonb;fresh boolean;latest boolean;pts integer;first_n integer;retry_n integer;
  baseline_before timestamptz;progression_at timestamptz;
begin
  select * into r from public.leaderboard_rounds where owner_id=p_uid and client_id=p_client_id;
  if not found then
    -- Eski hafta için lig katkısı verilmeyen sonuç kişisel geçmişte korunur.
    select * into h from lessogro_private.account_history where owner_id=p_uid and client_id=p_client_id and kind='lesson';
    if not found then return;end if;
    r.test_id:=h.test_id;r.attempt_points:=h.attempt_points;r."first":=h.first_correct;r."retry":=h.retry_correct;r."total":=h.total;r.created_at:=h.at;
  end if;
  if r.test_id is null then return;end if;
  select * into l from lessogro_private.account_lessons where test_id=r.test_id;
  if not found or r."total" is distinct from 5 or r."first" is null or r."retry" is null or r.attempt_points is null or r."first" not between 0 and 5
    or r."retry" not between 0 and 5 or r."first"+r."retry">5
    or r.attempt_points is distinct from least(100,round(20*(r."first"+r."retry"*0.48))::integer) then return; end if;
  select progress,legacy_progress_before into p,baseline_before from lessogro_private.account_state where owner_id=p_uid;
  insert into lessogro_private.account_applied_tests(owner_id,client_id) values(p_uid,p_client_id)
    on conflict do nothing;
  -- Sınırlı yerel makbuz listesi eski toplamın bütünlüğünü belirleyemez.
  -- Eski uzak/haftası geçmiş kayıt tekilleştirilir; aktarılmış toplam yeniden artırılmaz.
  fresh:=found and (baseline_before is null or r.created_at>=baseline_before);
  if jsonb_typeof(p) is distinct from 'object' then p:='{}';end if;
  old:=coalesce(p->'lessons'->l.lesson_id,'{}');c:=coalesce(p->'courses'->l.course,'{}');
  pts:=r.attempt_points;first_n:=r."first";retry_n:=r."retry";
  -- V53_SUCCESS_APPLY: yalnız yeni makbuzlarda başarı eşiği uygulanır.
  select * into h from lessogro_private.account_history where owner_id=p_uid and client_id=p_client_id and kind='lesson';
  -- Yeni doğrulanmış sonucu istemcinin geriye aldığı tarihle atlamak mümkün değildir.
  -- Eski sunucu makbuzları kendi özgün tarihini korur.
  progression_at:=case when h.details->>'progressionPolicyVersion'='v53' then now() else r.created_at end;
  if fresh and (h.details->>'progressionPolicyVersion'='v53'
    or r.created_at>=(select cutoff from lessogro_private.account_migrations where version='v53-success')) then
    if first_n+retry_n<3 and progression_at>=greatest(
      coalesce((old->>'lastCompletedAt')::timestamptz,'-infinity'::timestamptz),
      coalesce((p->'pendingFailure'->>'at')::timestamptz,'-infinity'::timestamptz)) then
      select coalesce(jsonb_agg(jsonb_build_object('key',value->>'key','kind',value->>'kind') order by ord),'[]')
        into receipts from jsonb_array_elements(coalesce(h.details->'questions','[]')) with ordinality q(value,ord);
      if jsonb_array_length(receipts)<>5 then raise exception 'UNVERIFIED_SCORE';end if;
      p:=p||jsonb_build_object('pendingFailure',jsonb_build_object('policyVersion','v53',
        'testId',l.test_id,'lessonId',l.lesson_id,'clientId',p_client_id,'at',progression_at,
        'correct',first_n+retry_n,'questions',receipts));
    elsif first_n+retry_n>=3 and p->'pendingFailure'->>'testId'=l.test_id
      and progression_at>=coalesce((p->'pendingFailure'->>'at')::timestamptz,'-infinity'::timestamptz) then
      p:=p-'pendingFailure';
    end if;
  end if;

  -- V79_OPTIONAL_RETRY: access record only; failed attempts do not complete lessons.
  if h.details->>'progressionPolicyVersion'='v53' and h.total=5
    and extract(epoch from r.created_at)*1000>=(case
      when jsonb_typeof(p->'attemptedLessons'->l.lesson_id->'at')='number'
        and p->'attemptedLessons'->l.lesson_id->>'at' ~ '^[0-9]{1,16}$'
      then (p->'attemptedLessons'->l.lesson_id->>'at')::numeric else 0 end) then
    p:=p||jsonb_build_object('attemptedLessons',coalesce(p->'attemptedLessons','{}')||
      jsonb_build_object(l.lesson_id,jsonb_build_object('testId',l.test_id,'course',l.course,
        'total',5,'done',5,'correct',first_n+retry_n,'clientId',p_client_id,
        'at',floor(extract(epoch from r.created_at)*1000)::bigint)));
  end if;

  latest:=r.created_at>=coalesce((old->>'lastCompletedAt')::timestamptz,'-infinity'::timestamptz);
  receipts:=coalesce(old->'receipts','[]');
  if jsonb_typeof(receipts)<>'array' then receipts:='[]';end if;
  if not receipts @> jsonb_build_array(p_client_id) then receipts:=receipts||jsonb_build_array(p_client_id);end if;
  select coalesce(jsonb_agg(value),'[]') into receipts from
    (select value from jsonb_array_elements(receipts) with ordinality a(value,ord) order by ord desc limit 256) q;

  if first_n+retry_n>=3 or (h.details->>'progressionPolicyVersion' is distinct from 'v53'
    and r.created_at<(select cutoff from lessogro_private.account_migrations where version='v53-success')) then
  old:=old||jsonb_build_object('completed',true,'total',5,'done',5,'course',l.course,'unitId',l.unit_id,
    'completedAt',coalesce(old->>'completedAt',r.created_at::text),'lastCompletedAt',case when latest then r.created_at::text else old->>'lastCompletedAt' end,
    'clientId',case when latest then p_client_id else old->>'clientId' end,'first',case when latest then first_n else (old->>'first')::integer end,'bestFirst',greatest(coalesce((old->>'bestFirst')::integer,0),first_n),
    'pts',case when latest then pts else (old->>'pts')::integer end,'bestPts',greatest(coalesce((old->>'bestPts')::integer,0),pts),
    'rounds',coalesce((old->>'rounds')::integer,0)+case when fresh then 1 else 0 end,'receipts',receipts);
  p:=jsonb_set(p,'{lessons}',coalesce(p->'lessons','{}')||jsonb_build_object(l.lesson_id,old),true);
  end if;
  p:=p||jsonb_build_object('best',greatest(coalesce((p->>'best')::integer,0),first_n),
    'bestPts',greatest(coalesce((p->>'bestPts')::integer,0),pts));
  if fresh and (first_n+retry_n>=3 or (h.details->>'progressionPolicyVersion' is distinct from 'v53' and r.created_at<(select cutoff from lessogro_private.account_migrations where version='v53-success'))) then
    p:=p||jsonb_build_object('played',coalesce((p->>'played')::bigint,0)+1);
    c:=c||jsonb_build_object('played',coalesce((c->>'played')::bigint,0)+1,
      'bestPts',greatest(coalesce((c->>'bestPts')::integer,0),pts),
      'answered',coalesce((c->>'answered')::bigint,0)+5,'first',coalesce((c->>'first')::bigint,0)+first_n,
      'retry',coalesce((c->>'retry')::bigint,0)+retry_n);
    p:=jsonb_set(p,'{courses}',coalesce(p->'courses','{}')||jsonb_build_object(l.course,c),true);
  end if;
  receipts:=coalesce(p->'roundReceipts','[]');
  if not receipts @> jsonb_build_array(p_client_id) then receipts:=receipts||jsonb_build_array(p_client_id);end if;
  select coalesce(jsonb_agg(value),'[]') into receipts from
    (select value from jsonb_array_elements(receipts) with ordinality a(value,ord) order by ord desc limit 256) q;
  p:=p||jsonb_build_object('roundReceipts',receipts);
  update lessogro_private.account_state set progress=p where owner_id=p_uid;
end $function$;


do $v84$
begin
  if md5(pg_get_functiondef('lessogro_private.account_guard_progression_v53(uuid,text,jsonb)'::regprocedure)) <> 'ba0673bcccccf99edd7de56515783aba' then
    raise exception 'V84_BASE_MISMATCH: lessogro_private.account_guard_progression_v53';
  end if;
end $v84$;
CREATE OR REPLACE FUNCTION lessogro_private.account_guard_progression_v53(p_uid uuid, p_test text, p_questions jsonb)
 RETURNS void
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare failure jsonb;canonical jsonb;
begin
  select progress->'pendingFailure' into failure from lessogro_private.account_state where owner_id=p_uid;
  if failure is null or failure->>'policyVersion' is distinct from 'v53' then return;end if;
  -- V79_OPTIONAL_RETRY: a failed lesson never locks a different lesson.
  if failure->>'testId' is distinct from p_test then return;end if;
  if jsonb_typeof(p_questions) is distinct from 'array' or jsonb_array_length(p_questions)<>5 then
    raise exception 'FAILED_QUESTION_SET_REQUIRED';end if;
  select jsonb_agg(jsonb_build_object('key',value->>'key','kind',value->>'kind') order by ord)
    into canonical from jsonb_array_elements(p_questions) with ordinality q(value,ord);
  if canonical is distinct from failure->'questions' then raise exception 'FAILED_QUESTION_SET_REQUIRED';end if;
end $function$;


do $v84$
begin
  if md5(pg_get_functiondef('lessogro_private.account_snapshot(uuid)'::regprocedure)) <> '23f65e4f526ef805033b306d3ba57e63' then
    raise exception 'V84_BASE_MISMATCH: lessogro_private.account_snapshot';
  end if;
end $v84$;
CREATE OR REPLACE FUNCTION lessogro_private.account_snapshot(p_uid uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s lessogro_private.account_state%rowtype;ink jsonb;daily jsonb;history_page jsonb;consumed jsonb;purchases jsonb;rewarded jsonb;
begin
  select * into s from lessogro_private.account_state where owner_id=p_uid;
  if not found then raise exception 'ACCOUNT_REQUIRED';end if;
  select coalesce(jsonb_agg(natural_key),'[]') into consumed from (select natural_key from lessogro_private.account_operations
    where owner_id=p_uid and kind='ink_consume' order by created_at desc limit 512) q;
  select coalesce(jsonb_agg(natural_key),'[]') into purchases from (select natural_key from lessogro_private.account_operations
    where owner_id=p_uid and kind='ink_purchase' order by created_at desc limit 512) q;
  select coalesce(jsonb_agg(client_id),'[]') into rewarded from (select client_id from lessogro_private.account_test_rewards
    where owner_id=p_uid order by day desc,client_id limit 64) q;
  ink:=jsonb_build_object('version',1,'level',s.ink_level,
    'nextAt',case when s.ink_next_at is null then 0 else round(extract(epoch from s.ink_next_at)*1000)::bigint end,
    'lastObservedAt',round(extract(epoch from now())*1000)::bigint,'consumed',consumed,'purchases',purchases);
  daily:=jsonb_build_object('economyVersion',1,'walletBalance',s.wallet_balance,'rewardDay',s.reward_day,
    'dailyTestCoinsEarned',s.daily_test_coins,'lastLoginDate',coalesce(s.last_login_day::text,''),
    'rewardedTestRounds',rewarded,'ink',ink);
  history_page:=lessogro_private.account_history_page(p_uid,null,100);
  return jsonb_build_object('ownerId',p_uid,'revision',s.revision,'serverTime',round(extract(epoch from now())*1000)::bigint,
    'timezone',s.timezone,'walletBalance',s.wallet_balance,'ink',ink,'daily',daily,'progress',s.progress||jsonb_build_object('progressionPolicyVersion','v53','progressionAccessVersion','v79') /* V79_OPTIONAL_RETRY */,
    'streak',lessogro_private.account_streak(p_uid),'quiz',jsonb_build_object('correct',s.quiz_correct,'wrong',s.quiz_wrong,'answered',s.quiz_answered),
    'history',history_page->'history','historyCursor',history_page->'cursor','historyHasMore',history_page->'hasMore',
    'imported',s.imported_at is not null,
    'preferences',jsonb_build_object('guide',jsonb_build_object('version',1,'completedAt',s.guide_completed_at)));
end $function$;


do $v84$
begin
  if md5(pg_get_functiondef('public.lessogro_account_operation(text,text,jsonb)'::regprocedure)) <> 'd98ddd14a2ae9b9a47f2ce39ed2de23e' then
    raise exception 'V84_BASE_MISMATCH: public.lessogro_account_operation';
  end if;
end $v84$;
CREATE OR REPLACE FUNCTION public.lessogro_account_operation(p_kind text, p_operation_id text, p_payload jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare uid uuid:=auth.uid();s lessogro_private.account_state%rowtype;op lessogro_private.account_operations%rowtype;
  v_natural_key text;round_id text;qkey text;ad_id text;start_op lessogro_private.account_operations%rowtype;
  outcome jsonb;result jsonb;payload jsonb:=coalesce(p_payload,'{}');delta bigint:=0;ok boolean:=true;reason text:='ok';
  today date;coins integer:=0;requested integer:=0;remaining integer;receipt public.leaderboard_rounds%rowtype;
  l lessogro_private.account_lessons%rowtype;score jsonb;cutoff timestamptz;first_n integer;retry_n integer;points_n integer;
  quick_key text;correct boolean;seen integer;event_at timestamptz;millis bigint;event_day date;
  v84_validation jsonb;arr jsonb;positions jsonb;v jsonb;item jsonb;details jsonb;legacy_ids text[]:='{}';
begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501';end if;
  if p_operation_id is null or length(p_operation_id) not between 6 and 256
    or jsonb_typeof(payload)<>'object' or octet_length(payload::text)>65536 then raise exception 'INVALID_OPERATION';end if;
  if p_kind is null or p_kind not in ('login','hint','ad_start','ad_claim','ink_consume','ink_purchase','test_complete','quick_history','activity') then
    raise exception 'INVALID_OPERATION_KIND';end if;
  -- Mevcut v41 skor/profil RPC ile aynı kilit sırası: UID advisory -> hesap satırı -> skor satırı.
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  select * into s from lessogro_private.account_state where owner_id=uid for update;
  if not found then raise exception 'ACCOUNT_REQUIRED';end if;
  perform lessogro_private.account_refresh(uid);perform lessogro_private.account_backfill(uid);
  select * into s from lessogro_private.account_state where owner_id=uid for update;
  today:=(now() at time zone s.timezone)::date;

  if p_kind in ('hint','ink_consume') then
    round_id:=payload->>'roundId';qkey:=payload->>'questionKey';
    if round_id is null or length(round_id) not between 6 and 128 or not exists(select 1 from lessogro_private.account_questions where question_key=qkey) then
      raise exception 'INVALID_QUESTION_OPERATION';end if;
    v_natural_key:=jsonb_build_array(round_id,qkey)::text;
  elsif p_kind='ink_purchase' then
    v_natural_key:=coalesce(payload->>'transactionId',p_operation_id);
    if length(v_natural_key) not between 1 and 256 then raise exception 'INVALID_OPERATION';end if;
  elsif p_kind in ('ad_start','ad_claim') then
    ad_id:=coalesce(payload->>'adId',p_operation_id);
    if length(ad_id) not between 6 and 256 then raise exception 'INVALID_AD';end if;v_natural_key:=ad_id;
  elsif p_kind='test_complete' then
    v_natural_key:=payload->>'clientId';if v_natural_key is null or length(v_natural_key) not between 6 and 128 then raise exception 'INVALID_ROUND';end if;
  elsif p_kind='quick_history' then
    v_natural_key:=coalesce(payload->>'clientId',p_operation_id);if length(v_natural_key) not between 6 and 128 then raise exception 'INVALID_QUICK';end if;
  elsif p_kind='login' then
    event_day:=coalesce(lessogro_private.account_date(payload->>'day'),today);
    if event_day>today then raise exception 'INVALID_OPERATION';end if;
    v_natural_key:=event_day::text;
  else
    qkey:=payload->>'key';
    select question_key into qkey from lessogro_private.account_questions where question_key=qkey or note_id::text=qkey limit 1;
    if not found then raise exception 'INVALID_ACTIVITY';end if;
    millis:=lessogro_private.account_int(payload->'at',1,round(extract(epoch from now())*1000)::bigint+300000);
    event_at:=case when millis is null then now() else to_timestamp(millis/1000.0) end;
    if event_at<now()-interval '7 days' then raise exception 'EXPIRED_ACTIVITY';end if;
    event_day:=(least(event_at,now()) at time zone s.timezone)::date;
    v_natural_key:=jsonb_build_array(event_day,qkey)::text;
  end if;
  select * into op from lessogro_private.account_operations
    where owner_id=uid and (operation_id=p_operation_id or (kind=p_kind and natural_key=v_natural_key)) order by operation_id=p_operation_id desc limit 1;
  if found then
    if op.kind<>p_kind or op.natural_key is distinct from v_natural_key or (p_kind<>'activity' and op.payload is not null and op.payload<>payload) then
      raise exception 'REQUEST_CONFLICT';end if;
    outcome:=op.outcome;result:=coalesce(outcome->'result','{}');
    if coalesce((outcome->>'ok')::boolean,false) then
      result:=result||jsonb_build_object('reason',case when p_kind='test_complete' or p_kind='login' then 'claimed' else 'duplicate' end);
      if p_kind in ('test_complete','ad_claim','login') then result:=result||jsonb_build_object('coins',0);end if;
    end if;
    return outcome||jsonb_build_object('delta',0,'balance',s.wallet_balance,'persistent',true,'duplicate',true,
      'result',result,'snapshot',lessogro_private.account_snapshot(uid));
  end if;

  if p_kind='login' then
    if event_day<today or s.last_login_day>=today then coins:=0;reason:='claimed';else
      delta:=3;coins:=3;update lessogro_private.account_state set last_login_day=today where owner_id=uid;
    end if;
    result:=jsonb_build_object('kind','login','coins',coins,'reason',reason);
  elsif p_kind='ink_consume' then
    if s.ink_level=0 then reason:='empty';ok:=false;else
      update lessogro_private.account_state set ink_level=ink_level-1,
        ink_next_at=case when ink_level=5 then now()+interval '30 minutes' else ink_next_at end where owner_id=uid;
      reason:='consumed';
    end if;
    result:=jsonb_build_object('kind','ink','action','consume','reason',reason,'consumed',ok,'receipt',v_natural_key);
  elsif p_kind='ink_purchase' then
    if s.ink_level=5 then reason:='full';ok:=false;
    elsif s.wallet_balance<30 then reason:='insufficient';ok:=false;
    else
      delta:=-30;reason:='purchased';
      update lessogro_private.account_state set ink_level=ink_level+1,
        ink_next_at=case when ink_level+1=5 then null else ink_next_at end where owner_id=uid;
    end if;
    result:=jsonb_build_object('kind','ink','action','purchase','reason',reason,'purchased',ok,'transactionId',v_natural_key,
      'cost',case when ok then 30 else 0 end,'added',case when ok then 1 else 0 end);
  elsif p_kind='hint' then
    if payload->>'kind' is null or payload->>'kind' not in ('mc','cloze') or jsonb_typeof(payload->'positions') is distinct from 'array'
      or jsonb_array_length(payload->'positions') not between 1 and 2 then raise exception 'INVALID_HINT';end if;
    positions:='[]';
    for v in select value from jsonb_array_elements(payload->'positions') loop
      if lessogro_private.account_int(v,0,63) is null or positions @> jsonb_build_array(v) then raise exception 'INVALID_HINT';end if;
      positions:=positions||jsonb_build_array(v);
    end loop;
    if payload->>'kind'='mc' and (jsonb_array_length(positions)<>2 or exists(select 1 from jsonb_array_elements(positions) x where x::text::integer>3)) then
      raise exception 'INVALID_HINT';end if;
    if s.wallet_balance<10 then reason:='insufficient';ok:=false;else delta:=-10;reason:='used';end if;
    result:=jsonb_build_object('kind','hint','reason',reason,'positions',positions,'cost',case when ok then 10 else 0 end);
  elsif p_kind='ad_start' then
    reason:='started';result:=jsonb_build_object('kind','ad','reason',reason,'adId',ad_id,
      'startedAt',round(extract(epoch from now())*1000)::bigint,'claimAfterMs',2500);
  elsif p_kind='ad_claim' then
    select * into start_op from lessogro_private.account_operations where owner_id=uid and kind='ad_start' and natural_key=ad_id;
    if not found then raise exception 'AD_NOT_STARTED';end if;
    if now()<start_op.created_at+interval '2.5 seconds' then
      return jsonb_build_object('ok',false,'reason','waiting','balance',s.wallet_balance,'persistent',true,'delta',0,
        'result',jsonb_build_object('kind','ad','reason','waiting','retryAfterMs',ceil(extract(epoch from(start_op.created_at+interval '2.5 seconds'-now()))*1000)::integer),
        'snapshot',lessogro_private.account_snapshot(uid));
    end if;
    delta:=0;coins:=0;reason:='disabled';ok:=false;result:=jsonb_build_object('kind','ad','reason',reason,'coins',0,'adId',ad_id);
  elsif p_kind='test_complete' then
    select * into l from lessogro_private.account_lessons where test_id=payload->>'testId' and lesson_id=payload->>'lessonId';
    if not found then raise exception 'INVALID_TEST_ID';end if;
    first_n:=lessogro_private.account_int(payload->'first',0,5)::integer;
    retry_n:=lessogro_private.account_int(payload->'retry',0,5)::integer;
    points_n:=lessogro_private.account_int(payload->'points',0,100)::integer;
    if first_n is null or retry_n is null or first_n+retry_n>5 or payload->>'total' is distinct from '5'
      or points_n is distinct from least(100,round(20*(first_n+retry_n*0.48))::integer) then raise exception 'INVALID_ROUND';end if;
    -- V84: the canonical validator below owns course/level prerequisites and optional failed retries.
    if payload ? 'legacyClientIds' then
      if jsonb_typeof(payload->'legacyClientIds')<>'array' or jsonb_array_length(payload->'legacyClientIds')>256 then raise exception 'INVALID_LEGACY_IDS';end if;
      for v in select value from jsonb_array_elements(payload->'legacyClientIds') loop
        if jsonb_typeof(v)<>'string' or length(v#>>'{}') not between 6 and 128 then raise exception 'INVALID_LEGACY_IDS';end if;
        legacy_ids:=array_append(legacy_ids,v#>>'{}');
      end loop;
    end if;
    -- Aynı clientId/backend kuyruğu v41 makbuzunu tekrar kullanır; 100 puan tavanı değişmez.
    begin
      -- V84: verify actual answers through the existing V79 course/level validator.
      if not exists(select 1 from public.leaderboard_rounds where owner_id=uid and client_id=v_natural_key) then
        v84_validation:=lessogro_private.league_validate_lesson_v46(l.test_id,payload);
        if first_n is distinct from (v84_validation->>'first')::integer
          or retry_n is distinct from (v84_validation->>'retry')::integer
          or points_n is distinct from (v84_validation->>'points')::integer then
          raise exception 'ANSWER_COUNT_MISMATCH';end if;
      end if;
      score:=lessogro_private.league_submit_test_v46(payload->>'username',l.test_id,v_natural_key,points_n,
        lessogro_private.account_date(payload->>'week'),first_n,retry_n,5,legacy_ids);
    exception when others then
      if sqlerrm<>'EXPIRED_SCORE' then raise;end if;
      score:=jsonb_build_object('saved',false,'code','EXPIRED_SCORE','delta',0,'testId',l.test_id,'clientId',v_natural_key);
    end;
    select * into receipt from public.leaderboard_rounds where owner_id=uid and client_id=v_natural_key;
    if not found and score->>'code'='EXPIRED_SCORE' then
      receipt.test_id:=l.test_id;receipt.attempt_points:=points_n;receipt."first":=first_n;receipt."retry":=retry_n;receipt."total":=5;receipt.points:=0;
      millis:=lessogro_private.account_int(payload->'completedAt',1,round(extract(epoch from now())*1000)::bigint+300000);
      receipt.created_at:=case when millis is null then now() else least(to_timestamp(millis/1000.0),now()) end;
    end if;
    if receipt.test_id is distinct from l.test_id or receipt.attempt_points is distinct from points_n
      or receipt."first" is distinct from first_n or receipt."retry" is distinct from retry_n or receipt."total" is distinct from 5 then
      raise exception 'UNVERIFIED_TEST_RECEIPT';end if;
    details:=jsonb_build_object('course',l.course,'unitId',l.unit_id,'title',l.title,'score',score,
      'progressionPolicyVersion','v53','passed',first_n+retry_n>=3);
    if payload ? 'questions' then
      if jsonb_typeof(payload->'questions')<>'array' or jsonb_array_length(payload->'questions')<>5 then raise exception 'INVALID_ANSWERS';end if;
      arr:='[]';positions:='[]';seen:=0;remaining:=0;
      for item in select value from jsonb_array_elements(payload->'questions') loop
        qkey:=item->>'key';
        if qkey is null or not l.fact_keys @> jsonb_build_array(qkey) or positions @> jsonb_build_array(qkey)
          or item->>'kind' is null or item->>'status' is null or item->>'kind' not in ('mc','cloze') or item->>'status' not in ('first','retry','wrong') then raise exception 'INVALID_ANSWERS';end if;
        positions:=positions||jsonb_build_array(qkey);
        seen:=seen+case when item->>'status'='first' then 1 else 0 end;
        remaining:=remaining+case when item->>'status'='retry' then 1 else 0 end;
        if jsonb_typeof(item->'attempts')='array' and jsonb_array_length(item->'attempts')<=2 then
          for v in select value from jsonb_array_elements(item->'attempts') loop
            if length(coalesce(v->>'answer',''))>1000 then raise exception 'INVALID_ANSWERS';end if;
          end loop;
        elsif item ? 'attempts' then raise exception 'INVALID_ANSWERS';end if;
        arr:=arr||jsonb_build_array(jsonb_build_object('key',qkey,'kind',item->>'kind','status',item->>'status','attempts',coalesce(item->'attempts','[]')));
      end loop;
      if seen<>first_n or remaining<>retry_n then raise exception 'ANSWER_COUNT_MISMATCH';end if;
      details:=details||jsonb_build_object('questions',arr);
    end if;
    insert into lessogro_private.account_history(owner_id,client_id,kind,test_id,lesson_id,attempt_points,delta,first_correct,retry_correct,total,at,details,source)
    values(uid,v_natural_key,'lesson',l.test_id,l.lesson_id,points_n,receipt.points,first_n,retry_n,5,receipt.created_at,details,'v44')
    on conflict(owner_id,client_id) do update set details=excluded.details,
      source=case when lessogro_private.account_history.source='legacy' then 'legacy' else 'v44' end;
    perform lessogro_private.account_apply_test(uid,v_natural_key);
    select m.cutoff into cutoff from lessogro_private.account_migrations m where version='v44';
    if first_n+retry_n<3 then reason:='failed';coins:=0;
    elsif score->>'code'='EXPIRED_SCORE' then reason:='date';coins:=0;
    elsif exists(select 1 from lessogro_private.account_test_rewards where owner_id=uid and client_id=v_natural_key) or receipt.created_at<cutoff then
      reason:='claimed';coins:=0;
    elsif (receipt.created_at at time zone s.timezone)<today::timestamp then reason:='date';coins:=0;
    else
      requested:=case when points_n>=80 then 2 when points_n>=50 then 1 else 0 end;
      remaining:=10-s.daily_test_coins;coins:=least(requested,remaining);
      reason:=case when remaining<=0 then 'cap' when requested=0 then 'score' else 'earned' end;
    end if;
    insert into lessogro_private.account_test_rewards(owner_id,client_id,coins,day,source)
      values(uid,v_natural_key,coins,today,case when receipt.created_at<cutoff then 'legacy' else 'v44' end) on conflict do nothing;
    if coins>0 then delta:=coins;update lessogro_private.account_state set daily_test_coins=daily_test_coins+coins where owner_id=uid;end if;
    result:=jsonb_build_object('kind','test','reason',reason,'coins',coins,'dailyEarned',s.daily_test_coins+coins,
      'capped',s.daily_test_coins+coins=10,'score',score,'testId',l.test_id,'clientId',v_natural_key);
  elsif p_kind='quick_history' then
    quick_key:=coalesce(payload->>'key',payload->>'questionKey');
    if quick_key is null and payload->>'testId' like 'quick:%' then quick_key:=substring(payload->>'testId' from 7);end if;
    if not exists(select 1 from lessogro_private.account_questions where question_key=quick_key)
      or jsonb_typeof(payload->'correct') is distinct from 'boolean' then raise exception 'INVALID_QUICK';end if;
    correct:=(payload->>'correct')::boolean;
    -- Hızlı testte eski +10 / best farkı backend score kuyruğunda kalır; burada ikinci puan yok.
    insert into lessogro_private.account_applied_quick(owner_id,client_id) values(uid,v_natural_key) on conflict do nothing;
    if found then
      update lessogro_private.account_state set quiz_correct=quiz_correct+case when correct then 1 else 0 end,
        quiz_wrong=quiz_wrong+case when correct then 0 else 1 end where owner_id=uid;
    end if;
    insert into lessogro_private.account_history(owner_id,client_id,kind,test_id,attempt_points,total,at,details,source)
    values(uid,v_natural_key,'quick','quick:'||quick_key,case when correct then 10 else 0 end,1,now(),
      jsonb_build_object('key',quick_key,'correct',correct,'answer',left(coalesce(payload->>'answer',''),1000)),'v44')
      on conflict(owner_id,client_id) do update set details=lessogro_private.account_history.details||excluded.details;
    result:=jsonb_build_object('kind','quick','reason','recorded','correct',correct);
  else
    insert into lessogro_private.account_views(owner_id,day,question_key,observed_at) values(uid,event_day,qkey,least(event_at,now())) on conflict do nothing;
    select count(*) into seen from lessogro_private.account_views where owner_id=uid and day=event_day;
    insert into lessogro_private.account_activity_days(owner_id,day,qualified) values(uid,event_day,seen>=5)
      on conflict(owner_id,day) do update set qualified=lessogro_private.account_activity_days.qualified or excluded.qualified;
    result:=jsonb_build_object('kind','activity','reason','recorded','day',event_day,'viewed',seen,'qualified',seen>=5);
  end if;
  -- Başarısız bakiye/kapasite denemesi ücret kesmez ve doğal soru kimliğini tüketmez.
  -- Kullanıcı aynı ipucunu veya bekleyen mürekkep kaydını bakiye/yenilenme sonrası deneyebilir.
  if not ok then
    return jsonb_build_object('ok',false,'reason',reason,'persistent',true,'delta',0,'balance',s.wallet_balance,
      'result',result,'snapshot',lessogro_private.account_snapshot(uid));
  end if;
  if s.wallet_balance+delta not between 0 and 9007199254740991 then raise exception 'BALANCE_LIMIT';end if;
  update lessogro_private.account_state set wallet_balance=wallet_balance+delta where owner_id=uid;
  outcome:=jsonb_build_object('ok',ok,'reason',reason,'persistent',true,'delta',delta,'result',result);
  insert into lessogro_private.account_operations(owner_id,operation_id,kind,natural_key,payload,outcome)
    values(uid,p_operation_id,p_kind,v_natural_key,payload,outcome);
  perform lessogro_private.account_touch(uid);
  select wallet_balance into s.wallet_balance from lessogro_private.account_state where owner_id=uid;
  return outcome||jsonb_build_object('balance',s.wallet_balance,'snapshot',lessogro_private.account_snapshot(uid));
end $function$;

notify pgrst,'reload schema';
commit;
