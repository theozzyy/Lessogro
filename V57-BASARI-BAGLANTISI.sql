-- V57: mevcut beş fonksiyonda eksik kalan 3/5 başarı bağlantısını tamamlar.
-- Tablo, sütun, izin veya geçmiş hesap kayıtları değiştirilmez.
-- Eski tamamlamalar korunur; yalnız yeni denemeler mevcut V53 kuralına bağlanır.
begin;
do $patch$
declare fn text;anchor text;replacement text;signature regprocedure;operation_key_name text;
begin
  signature:='lessogro_private.account_apply_test(uuid,text)'::regprocedure;
  fn:=replace(pg_get_functiondef(signature),E'\r\n',E'\n');
  if position('V53_SUCCESS_APPLY' in fn)=0 then
    anchor:='  baseline_before timestamptz;';
    if (length(fn)-length(replace(fn,anchor,'')))/length(anchor)<>1 then raise exception 'V53_APPLY_TIME_ANCHOR_MISMATCH';end if;
    fn:=replace(fn,anchor,'  baseline_before timestamptz;progression_at timestamptz;');
    anchor:='  pts:=r.attempt_points;first_n:=r."first";retry_n:=r."retry";';
    if (length(fn)-length(replace(fn,anchor,'')))/length(anchor)<>1 then raise exception 'V53_APPLY_ANCHOR_MISMATCH';end if;
    replacement:=anchor||$code$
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
$code$;
    fn:=replace(fn,anchor,replacement);
    anchor:='  old:=old||jsonb_build_object(''completed'',true,''total'',5,''done'',5,''course'',l.course,''unitId'',l.unit_id,';
    if position(anchor in fn)=0 then raise exception 'V53_COMPLETION_ANCHOR_MISMATCH';end if;
    fn:=replace(fn,anchor,$code$
  if first_n+retry_n>=3 or (h.details->>'progressionPolicyVersion' is distinct from 'v53'
    and r.created_at<(select cutoff from lessogro_private.account_migrations where version='v53-success')) then
$code$||anchor);
    anchor:='  p:=jsonb_set(p,''{lessons}'',coalesce(p->''lessons'',''{}'')||jsonb_build_object(l.lesson_id,old),true);';
    if position(anchor in fn)=0 then raise exception 'V53_LESSON_WRITE_ANCHOR_MISMATCH';end if;
    fn:=replace(fn,anchor,anchor||E'\n  end if;');
    anchor:='  if fresh then';
    if (length(fn)-length(replace(fn,anchor,'')))/length(anchor)<>1 then raise exception 'V53_STATS_ANCHOR_MISMATCH';end if;
    fn:=replace(fn,anchor,'  if fresh and (first_n+retry_n>=3 or (h.details->>''progressionPolicyVersion'' is distinct from ''v53'' and r.created_at<(select cutoff from lessogro_private.account_migrations where version=''v53-success''))) then');
    execute fn;
  end if;

  signature:='lessogro_private.account_snapshot(uuid)'::regprocedure;fn:=replace(pg_get_functiondef(signature),E'\r\n',E'\n');
  if position('progressionPolicyVersion' in fn)=0 then
    anchor:='''progress'',s.progress';
    if (length(fn)-length(replace(fn,anchor,'')))/length(anchor)<>1 then raise exception 'V53_SNAPSHOT_ANCHOR_MISMATCH';end if;
    fn:=replace(fn,anchor,'''progress'',s.progress||jsonb_build_object(''progressionPolicyVersion'',''v53'')');
    execute fn;
  end if;

  signature:='public.lessogro_account_operation(text,text,jsonb)'::regprocedure;fn:=replace(pg_get_functiondef(signature),E'\r\n',E'\n');
  -- V53_OPERATION_COMPAT_R2: canlı tanımda v_natural_key vardır ve eski
  -- gövde henüz metin cevaplarını doğrulamamaktadır. Yerel değişkeni yeniden
  -- adlandırmayız; sadece puan çağrısı öncesine mevcut v46 doğrulayıcısını
  -- ekleriz. Diğer hesap işlemleri ve tekilleştirme anahtarı aynı kalır.
  if position('lessogro_private.league_submit_test_v46' in fn)=0 then
    if position('  v_natural_key text;round_id text;' in fn)>0 then operation_key_name:='v_natural_key';
    elsif position('  operation_key text;round_id text;' in fn)>0 then operation_key_name:='operation_key';
    else raise exception 'V53_OPERATION_KEY_UNSUPPORTED: hesap RPC işlem anahtarı tanınmadı; veri değiştirilmedi.';
    end if;
    anchor:='  arr jsonb;positions jsonb;';
    if (length(fn)-length(replace(fn,anchor,'')))/length(anchor)<>1 then
      raise exception 'V53_COMPAT_DECLARATION_ANCHOR_MISMATCH';end if;
    fn:=replace(fn,anchor,'  v53_validation jsonb;arr jsonb;positions jsonb;');
    anchor:='      score:=public.lessogro_submit_test(payload->>''username'',l.test_id,'||operation_key_name||',points_n,';
    if (length(fn)-length(replace(fn,anchor,'')))/length(anchor)<>1 then
      raise exception 'V53_COMPAT_SCORE_ANCHOR_MISMATCH';end if;
    replacement:=
      '      -- V53_VERIFY_COMPLETE: yalnız yeni sonuçta gerçek cevap ve sayım doğrulanır.'||E'\n'||
      '      if not exists(select 1 from public.leaderboard_rounds where owner_id=uid and client_id='||operation_key_name||') then'||E'\n'||
      '        v53_validation:=lessogro_private.league_validate_lesson_v46(l.test_id,payload);'||E'\n'||
      '        if first_n is distinct from (v53_validation->>''first'')::integer'||E'\n'||
      '          or retry_n is distinct from (v53_validation->>''retry'')::integer'||E'\n'||
      '          or points_n is distinct from (v53_validation->>''points'')::integer then'||E'\n'||
      '          raise exception ''ANSWER_COUNT_MISMATCH'';end if;'||E'\n'||
      '      end if;'||E'\n'||
      '      score:=lessogro_private.league_submit_test_v46(payload->>''username'',l.test_id,'||operation_key_name||',points_n,';
    fn:=replace(fn,anchor,replacement);
  end if;
  if position('V53_SUCCESS_OPERATION' in fn)=0 then
    if position('lessogro_private.league_submit_test_v46' in fn)=0 then raise exception 'V53_V46_OPERATION_REQUIRED';end if;
    anchor:='    first_n:=lessogro_private.account_int(payload->''first'',0,5)::integer;';
    if (length(fn)-length(replace(fn,anchor,'')))/length(anchor)<>1 then raise exception 'V53_OPERATION_GUARD_ANCHOR_MISMATCH';end if;
    fn:=replace(fn,anchor,$code$
    -- V53_SUCCESS_OPERATION: sunucu kilidi altında farklı teste geçiş yok.
    perform lessogro_private.account_guard_progression_v53(uid,l.test_id,payload->'questions');
$code$||anchor);
    anchor:='    details:=jsonb_build_object(''course'',l.course,''unitId'',l.unit_id,''title'',l.title,''score'',score);';
    if position(anchor in fn)=0 then raise exception 'V53_OPERATION_DETAILS_ANCHOR_MISMATCH';end if;
    fn:=replace(fn,anchor,anchor||E'\n    details:=details||jsonb_build_object(''progressionPolicyVersion'',''v53'',''passed'',first_n+retry_n>=3);');
    anchor:='    if score->>''code''=''EXPIRED_SCORE'' then reason:=''date'';coins:=0;';
    if position(anchor in fn)=0 then raise exception 'V53_REWARD_ANCHOR_MISMATCH';end if;
    fn:=replace(fn,anchor,$code$
    if first_n+retry_n<3 then reason:='failed';coins:=0;
    elsif score->>'code'='EXPIRED_SCORE' then reason:='date';coins:=0;
$code$);
  end if;
  execute fn;

  signature:='lessogro_private.league_validate_lesson_v46(text,jsonb)'::regprocedure;fn:=replace(pg_get_functiondef(signature),E'\r\n',E'\n');
  if position('account_guard_progression_v53' in fn)=0 then
    anchor:='  if not found then raise exception ''INVALID_TEST_ID'';end if;';
    if (length(fn)-length(replace(fn,anchor,'')))/length(anchor)<>1 then raise exception 'V53_VALIDATOR_ANCHOR_MISMATCH';end if;
    fn:=replace(fn,anchor,anchor||E'\n  perform lessogro_private.account_guard_progression_v53(uid,p_test,p_validation->''questions'');');
    execute fn;
  end if;

  signature:='public.lessogro_submit_validated_test(text,text,integer,text,integer,integer,integer,text[],jsonb)'::regprocedure;
  fn:=replace(pg_get_functiondef(signature),E'\r\n',E'\n');
  if position('league_finish_validated_v53' in fn)=0 then
    anchor:='  return lessogro_private.league_submit_test_v46(p_username,p_test_id,p_client_id,p_points,null,p_first,p_retry,p_total,p_legacy_client_ids);'||E'\nend';
    if position(anchor in fn)=0 then raise exception 'V53_VALIDATED_FINISH_ANCHOR_MISMATCH';end if;
    fn:=replace(fn,anchor,'  return lessogro_private.league_finish_validated_v53(p_username,p_test_id,p_client_id,p_points,p_first,p_retry,p_total,p_legacy_client_ids,p_validation);'||E'\nend');
    execute fn;
  end if;
end $patch$;
notify pgrst,'reload schema';
commit;
