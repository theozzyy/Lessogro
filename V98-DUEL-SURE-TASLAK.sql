-- LOCAL REVIEW DRAFT. NOT APPLIED. No account/match rows are updated.
-- New matches: 20 seconds. Existing 15-second matches retain their stored duration.
-- The speed-bonus expression (100 + up to 20, original 15-second decay) is UNCHANGED.
begin;
do $v98$
declare current_def text; expected_def text;
begin
 select pg_get_constraintdef(oid) into current_def from pg_constraint
 where conrelid='lessogro_private.duel_matches_v85'::regclass and conname='duel_matches_v85_seconds_check';
 if current_def='CHECK ((seconds = 15))' then
  alter table lessogro_private.duel_matches_v85 drop constraint duel_matches_v85_seconds_check;
  alter table lessogro_private.duel_matches_v85 add constraint duel_matches_v85_seconds_check check(seconds in(15,20));
 elsif current_def is distinct from 'CHECK ((seconds = ANY (ARRAY[15, 20])))' then
  raise exception 'V98_SECONDS_CONSTRAINT_CHANGED_REVIEW_REQUIRED';
 end if;
 select pg_get_constraintdef(oid) into current_def from pg_constraint
 where conrelid='lessogro_private.duel_answers_v85'::regclass and conname='duel_answers_v85_elapsed_ms_check';
 if current_def='CHECK (((elapsed_ms >= 0) AND (elapsed_ms <= 15000)))' then
  alter table lessogro_private.duel_answers_v85 drop constraint duel_answers_v85_elapsed_ms_check;
  alter table lessogro_private.duel_answers_v85 add constraint duel_answers_v85_elapsed_ms_check check(elapsed_ms between 0 and 20000);
 elsif current_def is distinct from 'CHECK (((elapsed_ms >= 0) AND (elapsed_ms <= 20000)))' then
  raise exception 'V98_ELAPSED_CONSTRAINT_CHANGED_REVIEW_REQUIRED';
 end if;
 alter table lessogro_private.duel_matches_v85 alter column seconds set default 20;
 -- Patch only the timing tokens of the actual installed bodies; preserve all other code/ACLs.
 current_def:=pg_get_functiondef('lessogro_private.duel_tick_v85(uuid)'::regprocedure);
 if position('question_until=starts_at+interval ''15 seconds''' in current_def)>0 then
  expected_def:=replace(current_def,'question_until=starts_at+interval ''15 seconds''','question_until=starts_at+make_interval(secs=>m.seconds)');
  expected_def:=replace(expected_def,'null,false,0,15000,m.question_until,true','null,false,0,m.seconds*1000,m.question_until,true');
  expected_def:=replace(expected_def,'question_until=stamp+interval ''16 seconds''','question_until=stamp+make_interval(secs=>m.seconds+1)');
  if position('null,false,0,m.seconds*1000,m.question_until,true' in expected_def)=0
   or position('question_until=stamp+make_interval(secs=>m.seconds+1)' in expected_def)=0
  then raise exception 'V98_TICK_BODY_CHANGED_REVIEW_REQUIRED';end if;
  execute expected_def;
 elsif position('question_until=starts_at+make_interval(secs=>m.seconds)' in current_def)=0 then
  raise exception 'V98_TICK_BODY_CHANGED_REVIEW_REQUIRED';
 end if;
 current_def:=pg_get_functiondef('lessogro_private.duels_v85(text,uuid,jsonb)'::regprocedure);
 if position('least(15000,floor(extract(epoch from(clock_timestamp()-m.question_at))*1000)::integer)' in current_def)>0 then
  expected_def:=replace(current_def,'least(15000,floor(extract(epoch from(clock_timestamp()-m.question_at))*1000)::integer)',
   'least(m.seconds*1000,floor(extract(epoch from(clock_timestamp()-m.question_at))*1000)::integer)');
  execute expected_def;
 elsif position('least(m.seconds*1000,floor(extract(epoch from(clock_timestamp()-m.question_at))*1000)::integer)' in current_def)=0 then
  raise exception 'V98_ANSWER_BODY_CHANGED_REVIEW_REQUIRED';
 end if;
 current_def:=pg_get_functiondef('lessogro_private.duel_match_json_v85(uuid,uuid)'::regprocedure);
 if position('''seconds'',m.seconds' in current_def)=0 then
  expected_def:=replace(current_def,'''status'',m.status,''phase'',m.phase','''seconds'',m.seconds,''status'',m.status,''phase'',m.phase');
  if expected_def=current_def then raise exception 'V98_MATCH_JSON_CHANGED_REVIEW_REQUIRED';end if;
  execute expected_def;
 end if;
end $v98$;
commit;
