-- V104 LOCAL DRAFT. Not applied to production. Five existing private functions only.
-- No tables, policies, grants, content, historical records, balance or scoring changes.
begin;
do $$begin
 if (select md5(prosrc) from pg_proc where oid='lessogro_private.duel_pair_v85(uuid)'::regprocedure) not in('4d8cb96476105fde6401fd8ffb8b1e2d','9d526563288fc3a8338c3a4c75d7560f') then raise exception 'V104_BASELINE_CHANGED: duel_pair_v85';end if;
 if (select md5(prosrc) from pg_proc where oid='lessogro_private.duels_v85(text,uuid,jsonb)'::regprocedure) not in('1bd3be3ee2aa9061f06ee81d0b0371ee','1343d6629ba3971249d937f5ad8c2b29') then raise exception 'V104_BASELINE_CHANGED: duels_v85';end if;
 if (select md5(prosrc) from pg_proc where oid='lessogro_private.duel_match_json_v85(uuid,uuid)'::regprocedure) not in('080af5ee963cddf295a16d6be3642dba','d5286ed54a2b9be51fe897b949e266f6') then raise exception 'V104_BASELINE_CHANGED: duel_match_json_v85';end if;
 if (select md5(prosrc) from pg_proc where oid='lessogro_private.duel_decorate_v87(uuid,jsonb)'::regprocedure) not in('66bf34c3a368c6526c853564b5aff0ee','06af901c490aeb0079b8074101dd307f') then raise exception 'V104_BASELINE_CHANGED: duel_decorate_v87';end if;
 if (select md5(prosrc) from pg_proc where oid='lessogro_private.duel_sweep_v85()'::regprocedure) not in('120805626b2c7f40764bfe19a024bf57','ae05a9bba6c85ed2916a8d166ae9e0f0') then raise exception 'V104_BASELINE_CHANGED: duel_sweep_v85';end if;
end $$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_pair_v85(uid uuid)
 RETURNS uuid LANGUAGE plpgsql SET search_path TO '' AS $function$
declare q lessogro_private.duel_queue_v85%rowtype;
 r lessogro_private.duel_queue_v85%rowtype; picked record; mid uuid; radius integer; own_scopes jsonb;
begin
 -- Queue join/ping/leave acquire this same lock before writing a queue row.
 -- Existing sorted player/account locks and unique membership remain authoritative.
 perform pg_advisory_xact_lock(hashtextextended('duel:pool:v93',0));
 select * into q from lessogro_private.duel_queue_v85 where owner_id=uid;
 if not found or exists(select 1 from lessogro_private.duel_members_v85 where owner_id=uid) then return null;end if;
 select coalesce(jsonb_agg(to_jsonb(s)),'[]'::jsonb) into own_scopes
 from lessogro_private.duel_options_v93(uid,null,q.course,q.level,q.topic_v93,'*','*','*') s;
 if jsonb_array_length(own_scopes)=0 then return null;end if;
 radius:=least(100,15+15*floor(extract(epoch from(clock_timestamp()-q.joined_at))/30)::integer);
 -- Do not stop at twelve incompatible users and starve later compatible users.
 for r in select * from lessogro_private.duel_queue_v85 v where v.owner_id<>uid
 and(q.course='*' or v.course='*' or v.course=q.course)
 and(q.level='*' or v.level='*' or(q.course='*' and q.level='') or(v.course='*' and v.level='') or v.level=q.level)
 and(q.topic_v93='*' or v.topic_v93='*' or v.topic_v93=q.topic_v93)
 and v.seen_at>clock_timestamp()-interval '15 seconds'
 and not exists(select 1 from lessogro_private.duel_members_v85 where owner_id=v.owner_id)
 and not lessogro_private.duel_blocked_v85(uid,v.owner_id)
 -- Cheap prefilter against this player's already-resolved scopes. The common
 -- resolver below still checks BOTH players' real access and five-question pool.
 and exists(select 1 from jsonb_to_recordset(own_scopes) s(course text,level text,topic text)
  where(v.course='*' or s.course=v.course)
   and(v.level='*' or(v.course='*' and v.level='') or s.level=v.level)
   and(v.topic_v93='*' or s.topic=v.topic_v93))
 order by v.joined_at,v.owner_id loop
  -- Compare both skills on each SAME compatible course/level, rather than
  -- comparing an all-course average with one course's average. Threshold is unchanged.
  select s.course,s.level,s.topic into picked
  from lessogro_private.duel_options_v93(uid,r.owner_id,q.course,q.level,q.topic_v93,r.course,r.level,r.topic_v93) s
  where abs(
   coalesce((select round(avg(b.best_points))::integer from public.lessogro_test_best b
    join lessogro_private.account_lessons l on l.test_id=b.test_id
    join lessogro_private.duel_lessons_v85 d using(lesson_id)
    where b.owner_id=uid and d.course=s.course and d.level=s.level),0)
   - coalesce((select round(avg(b.best_points))::integer from public.lessogro_test_best b
    join lessogro_private.account_lessons l on l.test_id=b.test_id
    join lessogro_private.duel_lessons_v85 d using(lesson_id)
    where b.owner_id=r.owner_id and d.course=s.course and d.level=s.level),0))
   <=greatest(radius,least(100,15+15*floor(extract(epoch from(clock_timestamp()-r.joined_at))/30)::integer))
  order by random() limit 1;
  if not found then continue;end if;
  perform lessogro_private.duel_lock_v85(uid,r.owner_id);
  if not exists(select 1 from lessogro_private.duel_queue_v85 where owner_id=uid) then return null;end if;
  if not exists(select 1 from lessogro_private.duel_queue_v85 where owner_id=r.owner_id and seen_at>clock_timestamp()-interval '15 seconds')
   or exists(select 1 from lessogro_private.duel_members_v85 where owner_id in(uid,r.owner_id)) then continue;end if;
  begin
   -- Existing authoritative chooser handles novelty/usage and selects exactly once.
   mid:=lessogro_private.duel_create_v93(uid,r.owner_id,picked.course,picked.level,picked.topic,
    picked.course,picked.level,picked.topic,'ranked');
  exception when raise_exception then
   if sqlerrm='NO_SHARED_QUESTIONS' then continue;else raise;end if;
  end;
  return mid;
 end loop;
 return null;
end $function$;

CREATE OR REPLACE FUNCTION lessogro_private.duels_v85(p_action text, p_request uuid DEFAULT NULL::uuid, p_payload jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare uid uuid:=lessogro_private.safety_uid_v64();other uuid;mid uuid;code_n uuid;
 m lessogro_private.duel_matches_v85%rowtype;inv lessogro_private.duel_invites_v85%rowtype;f lessogro_private.friendships_v85%rowtype;
 prior lessogro_private.duel_requests_v85%rowtype;outcome jsonb:='{}';course_n text;level_n text;value_n text;
 keys text[];inserted integer;elapsed integer;right_n boolean;score_n integer;u uuid;active boolean:=false;skill_n integer;
 quota text;hits_n integer;
begin
 if p_action in('queue_join','invite_create') and(p_payload ? 'topic' and(jsonb_typeof(p_payload->'topic')<>'string' or length(p_payload->>'topic') not between 1 and 240) or p_payload ? 'level' and(jsonb_typeof(p_payload->'level')<>'string' or length(p_payload->>'level')>48)) then raise exception 'INVALID_TOPIC_SELECTION';end if;
 if p_payload ? 'randomTopics' and jsonb_typeof(p_payload->'randomTopics')<>'boolean' then raise exception 'INVALID_TOPIC_SELECTION';end if;
 if p_payload is null or jsonb_typeof(p_payload)<>'object' or octet_length(p_payload::text)>8192 then raise exception 'INVALID_PAYLOAD';end if;
 if not exists(select 1 from lessogro_private.account_state where owner_id=uid)
 or not exists(select 1 from auth.users where id=uid and not coalesce(is_anonymous,false) and(banned_until is null or banned_until<clock_timestamp()))
 or not exists(select 1 from public.leaderboard where user_id=uid) then raise exception 'ACCOUNT_REQUIRED';end if;
 perform pg_advisory_xact_lock(hashtextextended('duel:request:v85:'||uid::text,0));
 quota:=case when p_action in('status','queue_ping') then 'poll' when p_action in('search','profile') then 'lookup' else 'write' end;
 insert into lessogro_private.duel_limits_v85(owner_id,bucket,kind,hits) values(uid,date_trunc('minute',clock_timestamp()),quota,1)
  on conflict(owner_id,bucket,kind) do update set hits=lessogro_private.duel_limits_v85.hits+1 returning hits into hits_n;
 if hits_n>(case when quota='poll' then 120 when quota='lookup' then 30 else 80 end) then raise exception 'RATE_LIMIT';end if;
 active:=p_payload->>'active'='true';
 if p_payload ? 'matchId' then mid:=(p_payload->>'matchId')::uuid;end if;
 if p_action not in('status','search','profile','queue_ping') then
  if p_request is null then raise exception 'REQUEST_ID_REQUIRED';end if;
  select * into prior from lessogro_private.duel_requests_v85 where owner_id=uid and request_id=p_request;
  if found then
   if prior.action<>p_action or prior.payload<>p_payload then raise exception 'REQUEST_CONFLICT';end if;
   return lessogro_private.duel_state_v85(uid,coalesce((prior.outcome->>'matchId')::uuid,mid))||jsonb_build_object('outcome',prior.outcome);
  end if;
  if(select count(*) from lessogro_private.duel_requests_v85 where owner_id=uid and created_at>clock_timestamp()-interval '1 minute')>=80 then raise exception 'RATE_LIMIT';end if;
 end if;
 if p_action='status' then
  -- Resume a live queue from a boot/reconnect status request as well as a ping.
  if active and exists(select 1 from lessogro_private.duel_queue_v85 where owner_id=uid) then
   perform pg_advisory_xact_lock(hashtextextended('duel:pool:v93',0));
   update lessogro_private.duel_queue_v85 set seen_at=clock_timestamp() where owner_id=uid;
   perform lessogro_private.duel_pair_v85(uid);
  end if;
  -- Polling a match acquires both account locks in sorted order through tick.
  -- Queue heartbeat/matching uses queue_ping, which acquires pool before rows.
  select match_id into mid from lessogro_private.duel_members_v85 where owner_id=uid;
  if mid is not null then
   perform lessogro_private.duel_tick_v85(mid);
   if active then update lessogro_private.duel_matches_v85 set last_seen_a=case when player_a=uid then clock_timestamp() else last_seen_a end,
     last_seen_b=case when player_b=uid then clock_timestamp() else last_seen_b end where id=mid;end if;
  end if;
 elsif p_action='search' then
  value_n:=lower(trim(coalesce(p_payload->>'query','')));
  if value_n !~ '^[a-z0-9_]{3,20}$' then raise exception 'USERNAME_QUERY_REQUIRED';end if;
  select coalesce(jsonb_agg(lessogro_private.duel_name_v85(user_id)),'[]') into outcome from(
   select distinct on(lb.user_id) lb.user_id from public.leaderboard lb join auth.users a on a.id=lb.user_id
   where lb.username like replace(value_n,'_','\_')||'%' and lb.user_id<>uid and not a.is_anonymous
   and(a.banned_until is null or a.banned_until<clock_timestamp())
   and not lessogro_private.duel_blocked_v85(uid,lb.user_id) order by lb.user_id,lb.week desc limit 10)x;
  outcome:=jsonb_build_object('search',outcome);
 elsif p_action in('friend_request','friend_accept','friend_decline','friend_remove','block','report','profile') then
  other:=(p_payload->>'userId')::uuid;
  if other is null or other=uid then raise exception 'SELF_REQUEST';end if;
  if not exists(select 1 from public.leaderboard where user_id=other) then raise exception 'USER_NOT_FOUND';end if;
  if p_action='block' then
   insert into lessogro_private.user_blocks(owner_id,blocked_id) values(uid,other) on conflict do nothing;
  elsif p_action='report' then
   if p_payload->>'reason' is null or p_payload->>'reason' not in('spam','harassment','copyright','unsafe','other') or length(coalesce(p_payload->>'details',''))>1000 then raise exception 'INVALID_REPORT';end if;
   perform pg_advisory_xact_lock(hashtextextended('lessogro:safety:'||uid::text,0));
   if(select count(*) from lessogro_private.content_reports where reporter_id=uid and created_at>clock_timestamp()-interval '1 day')>=20 then raise exception 'REPORT_LIMIT';end if;
   insert into lessogro_private.content_reports(reporter_id,request_id,target,reason,details)
    values(uid,p_request,'user:'||other::text,p_payload->>'reason',trim(coalesce(p_payload->>'details',''))) on conflict(reporter_id,request_id) do nothing;
   outcome:=jsonb_build_object('received',true);
  else
   if lessogro_private.duel_blocked_v85(uid,other) then raise exception 'UNAVAILABLE_USER';end if;
   if p_action='profile' then outcome:=jsonb_build_object('profile',lessogro_private.duel_name_v85(other),'isFriend',lessogro_private.duel_friend_v85(uid,other));
   else
    perform pg_advisory_xact_lock(hashtextextended('friend:v85:'||least(uid,other)::text||greatest(uid,other)::text,0));
    select * into f from lessogro_private.friendships_v85 where user_low=least(uid,other) and user_high=greatest(uid,other) for update;
    if p_action='friend_request' then
     if f.state='accepted' then raise exception 'ALREADY_FRIENDS';end if;
     if f.state='pending' then raise exception 'REQUEST_PENDING';end if;
     if(select count(*) from lessogro_private.duel_requests_v85 where owner_id=uid and action='friend_request' and created_at>clock_timestamp()-interval '1 day')>=20 then raise exception 'FRIEND_LIMIT';end if;
     if f.updated_at>clock_timestamp()-interval '1 day' and f.state='declined' then raise exception 'REQUEST_COOLDOWN';end if;
     insert into lessogro_private.friendships_v85(user_low,user_high,requester,state) values(least(uid,other),greatest(uid,other),uid,'pending')
      on conflict(user_low,user_high) do update set requester=uid,state='pending',updated_at=clock_timestamp();
    elsif p_action in('friend_accept','friend_decline') then
     if f.state is distinct from 'pending' or f.requester=uid then raise exception 'REQUEST_NOT_FOUND';end if;
     update lessogro_private.friendships_v85 set state=case when p_action='friend_accept' then 'accepted' else 'declined' end,updated_at=clock_timestamp()
      where user_low=least(uid,other) and user_high=greatest(uid,other);
    else update lessogro_private.friendships_v85 set state='removed',updated_at=clock_timestamp() where user_low=least(uid,other) and user_high=greatest(uid,other);end if;
   end if;
  end if;
 elsif p_action in('invite_create','invite_cancel','invite_redeem') then
  -- Friend creation also removes queue rows, so use the same pool-before-account order.
  perform pg_advisory_xact_lock(hashtextextended('duel:pool:v93',0));
  if p_action='invite_create' then
   other:=nullif(p_payload->>'userId','')::uuid;course_n:=p_payload->>'course';level_n:=coalesce(p_payload->>'level','');
   if other is not null and not lessogro_private.duel_friend_v85(uid,other) then raise exception 'FRIEND_REQUIRED';end if;
   if(select count(*) from lessogro_private.duel_requests_v85 where owner_id=uid and action='invite_create' and created_at>clock_timestamp()-interval '1 hour')>=20 then raise exception 'INVITE_LIMIT';end if;
   if not exists(select 1 from lessogro_private.duel_options_v93(uid,other,course_n,level_n,coalesce(p_payload->>'topic','*'),'*','','*')) then raise exception 'NO_SHARED_QUESTIONS';end if;
   insert into lessogro_private.duel_invites_v85(sender,target,course,level,random_topics_v87,topic_v93) values(uid,other,course_n,level_n,false,coalesce(p_payload->>'topic','*')) returning * into inv;
   outcome:=jsonb_build_object('inviteId',inv.id,'code',inv.code,'expiresAt',inv.expires_at);
  else
   if p_action='invite_cancel' then
    update lessogro_private.duel_invites_v85 set revoked=true where id=(p_payload->>'inviteId')::uuid and sender=uid;
   else
    code_n:=nullif(p_payload->>'code','')::uuid;
    select * into inv from lessogro_private.duel_invites_v85
      where(code_n is not null and code=code_n) or(code_n is null and id=(p_payload->>'inviteId')::uuid and target=uid) for update;
    if not found then raise exception 'INVITE_NOT_FOUND';end if;
    if inv.sender=uid then raise exception 'SELF_REQUEST';end if;
    if inv.expires_at<=clock_timestamp() or inv.revoked then raise exception 'INVITE_EXPIRED';end if;
    if inv.target is not null and inv.target<>uid then raise exception 'INVITE_NOT_YOURS';end if;
    if not lessogro_private.duel_friend_v85(uid,inv.sender) then raise exception 'FRIEND_REQUIRED';end if;
    if inv.match_id is null then
     mid:=lessogro_private.duel_create_v93(inv.sender,uid,inv.course,inv.level,inv.topic_v93,'*','','*','friend');
     update lessogro_private.duel_invites_v85 set match_id=mid,target=uid where id=inv.id;
    else mid:=inv.match_id;end if;
    outcome:=jsonb_build_object('matchId',mid);
   end if;
  end if;
 elsif p_action in('queue_join','queue_ping','queue_leave') then
  -- Acquire before UPDATE/INSERT/DELETE, not after locking one's queue row.
  perform pg_advisory_xact_lock(hashtextextended('duel:pool:v93',0));
  if p_action='queue_leave' then perform lessogro_private.duel_lock_v85(uid);delete from lessogro_private.duel_queue_v85 where owner_id=uid;
  else
   select match_id into mid from lessogro_private.duel_members_v85 where owner_id=uid;
   if mid is not null then
    if p_action='queue_ping' then
     perform lessogro_private.duel_tick_v85(mid);
     if active then update lessogro_private.duel_matches_v85
      set last_seen_a=case when player_a=uid then clock_timestamp() else last_seen_a end,
      last_seen_b=case when player_b=uid then clock_timestamp() else last_seen_b end where id=mid;end if;
     return lessogro_private.duel_state_v85(uid,mid,p_payload->>'brief'='true');end if;
    raise exception 'PLAYER_BUSY';end if;
   if p_action='queue_join' then course_n:=p_payload->>'course';level_n:=coalesce(p_payload->>'level','');
   else select course,level into course_n,level_n from lessogro_private.duel_queue_v85 where owner_id=uid;end if;
   if course_n is null then raise exception 'QUEUE_NOT_FOUND';end if;
   if p_action='queue_join' then
    course_n:=p_payload->>'course';level_n:=coalesce(p_payload->>'level','');
    if not exists(select 1 from lessogro_private.duel_options_v93(uid,null,course_n,level_n,coalesce(p_payload->>'topic','*'),'*','','*')) then raise exception 'NO_SHARED_QUESTIONS';end if;
    select coalesce(round(avg(b.best_points)),0)::integer into skill_n from public.lessogro_test_best b
      join lessogro_private.account_lessons l on l.test_id=b.test_id join lessogro_private.duel_lessons_v85 d using(lesson_id)
      where b.owner_id=uid and(course_n='*' or d.course=course_n)
      and(level_n='*' or(course_n='*' and level_n='') or d.level=level_n);
    insert into lessogro_private.duel_queue_v85(owner_id,course,level,skill,random_topics_v87,topic_v93) values(uid,course_n,level_n,skill_n,false,coalesce(p_payload->>'topic','*'))
      on conflict(owner_id) do update set seen_at=clock_timestamp()
      where lessogro_private.duel_queue_v85.course=excluded.course and lessogro_private.duel_queue_v85.level=excluded.level and lessogro_private.duel_queue_v85.topic_v93=excluded.topic_v93;
    if not found then raise exception 'QUEUE_SELECTION_CONFLICT';end if;
   else update lessogro_private.duel_queue_v85 set seen_at=clock_timestamp() where owner_id=uid;end if;
   mid:=lessogro_private.duel_pair_v85(uid);outcome:=jsonb_build_object('matchId',mid);
  end if;
 elsif p_action in('match_accept','match_decline','match_leave','answer') then
  select * into m from lessogro_private.duel_matches_v85 where id=mid and uid in(player_a,player_b);
  if not found then raise exception 'MATCH_NOT_FOUND';end if;
  perform lessogro_private.duel_tick_v85(mid);select * into m from lessogro_private.duel_matches_v85 where id=mid;
  if p_action in('match_decline','match_leave') then
   if m.status in('confirming','countdown') then perform lessogro_private.duel_finish_v85(mid,'declined');
   elsif m.status='active' then perform lessogro_private.duel_finish_v85(mid,'forfeit',case when uid=m.player_a then m.player_b else m.player_a end);end if;
  elsif p_action='match_accept' then
   if m.status<>'confirming' then raise exception 'MATCH_NOT_CONFIRMING';end if;
   if lessogro_private.duel_blocked_v85(m.player_a,m.player_b) then raise exception 'UNAVAILABLE_USER';end if;
   update lessogro_private.duel_matches_v85 set accepted_a=accepted_a or uid=player_a,accepted_b=accepted_b or uid=player_b,
    last_seen_a=case when player_a=uid then clock_timestamp() else last_seen_a end,last_seen_b=case when player_b=uid then clock_timestamp() else last_seen_b end
    where id=mid returning * into m;
   if m.accepted_a and m.accepted_b then
    if m.kind='ranked' and(select count(*) from lessogro_private.account_state where owner_id in(m.player_a,m.player_b) and wallet_balance>=10)<>2 then
     perform lessogro_private.duel_finish_v85(mid,'balance_unavailable');
    else
     if m.kind='ranked' then
      for u in select v from unnest(array[m.player_a,m.player_b])v order by v loop
       insert into lessogro_private.duel_wallet_v85(match_id,owner_id,kind,delta) values(mid,u,'entry',-10) on conflict do nothing;
       get diagnostics inserted=row_count;
       if inserted=1 then update lessogro_private.account_state set wallet_balance=wallet_balance-10 where owner_id=u;
        perform lessogro_private.account_touch(u);end if;
      end loop;
     end if;
     update lessogro_private.duel_matches_v85 set status='countdown',starts_at=clock_timestamp()+interval '3 seconds' where id=mid;
    end if;
   end if;
  else
   if m.status<>'active' or m.phase<>'question' or clock_timestamp()<m.question_at or clock_timestamp()>=m.question_until
    or (p_payload->>'number')::integer<>m.question_no+1 then raise exception 'QUESTION_CLOSED';end if;
   value_n:=p_payload->>'answer';if value_n is null or length(value_n)>220 then raise exception 'INVALID_ANSWER';end if;
   if not exists(select 1 from lessogro_private.duel_questions_v85 where question_key=m.question_keys[m.question_no+1] and choices @> jsonb_build_array(value_n)) then raise exception 'INVALID_ANSWER';end if;
   if exists(select 1 from lessogro_private.duel_answers_v85 where match_id=mid and owner_id=uid and question_no=m.question_no) then raise exception 'ANSWER_ALREADY_SUBMITTED';end if;
   select lessogro_private.account_answer_accepts_v45(value_n,q.accepted_answers,q.answer_language,q.answer_policy)
    into right_n from lessogro_private.account_questions q where question_key=m.question_keys[m.question_no+1];
   elapsed:=greatest(0,least(m.seconds*1000,floor(extract(epoch from(clock_timestamp()-m.question_at))*1000)::integer));
   score_n:=case when right_n then 100+greatest(0,20-floor(20.0*elapsed/15000)::integer) else 0 end;
   insert into lessogro_private.duel_answers_v85(match_id,owner_id,question_no,answer,correct,points,elapsed_ms,received_at)
    values(mid,uid,m.question_no,value_n,right_n,score_n,elapsed,clock_timestamp());
   perform lessogro_private.duel_tick_v85(mid);
  end if;
  outcome:=jsonb_build_object('matchId',mid);
 else raise exception 'INVALID_ACTION';end if;
 if p_action not in('status','search','profile','queue_ping') then insert into lessogro_private.duel_requests_v85(owner_id,request_id,action,payload,outcome)
  values(uid,p_request,p_action,p_payload,outcome);end if;
 return lessogro_private.duel_state_v85(uid,mid,p_payload->>'brief'='true')||jsonb_build_object('outcome',outcome);
end $function$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_match_json_v85(mid uuid, uid uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
declare m lessogro_private.duel_matches_v85%rowtype;players jsonb;question jsonb;review jsonb;revealed boolean;
begin
 select * into m from lessogro_private.duel_matches_v85 where id=mid and uid in(player_a,player_b);
 if not found then return null;end if;
 revealed:=m.phase='reveal' or m.status='completed';
 select jsonb_agg(lessogro_private.duel_name_v85(u)||jsonb_build_object('accepted',case when u=m.player_a then m.accepted_a else m.accepted_b end,
  'submitted',exists(select 1 from lessogro_private.duel_answers_v85 where match_id=mid and owner_id=u and question_no=m.question_no),
  'score',coalesce((select sum(points) from lessogro_private.duel_answers_v85 where match_id=mid and owner_id=u and(question_no<m.question_no or revealed)),0),
  'correct',coalesce((select count(*) from lessogro_private.duel_answers_v85 where match_id=mid and owner_id=u and correct and(question_no<m.question_no or revealed)),0)) order by u=m.player_a desc)
 into players from unnest(array[m.player_a,m.player_b])u;
 if m.status='active' then
  select jsonb_build_object('number',m.question_no+1,'key',p.question_key,
    'selectedChoice',(select a.answer from lessogro_private.duel_answers_v85 a
     where a.match_id=mid and a.owner_id=uid and a.question_no=m.question_no),
    'prompt',p.prompt,'language',p.language,'startsAt',m.question_at,
    'choices',(select jsonb_agg(value order by md5(mid::text||p.question_key||value::text)) from jsonb_array_elements(p.choices)),
    'endsAt',m.question_until,'revealUntil',m.reveal_until,'answer',case when revealed then q.accepted_answers->>0 else null end,
    'sourceTitle',case when revealed then p.source_title else null end,'sourceUrl',case when revealed then p.source_url else null end,
    'responses',case when revealed then coalesce((select jsonb_agg(jsonb_build_object('userId',a.owner_id,'correct',a.correct,'points',a.points,
       'timedOut',a.timed_out,'elapsedMs',a.elapsed_ms)) from lessogro_private.duel_answers_v85 a where a.match_id=mid and a.question_no=m.question_no),'[]') else '[]'::jsonb end)
   into question from lessogro_private.duel_questions_v85 p join lessogro_private.account_questions q using(question_key)
   where p.question_key=m.question_keys[m.question_no+1];
 end if;
 if m.status='completed' then
  select jsonb_agg(jsonb_build_object('number',i,'prompt',p.prompt,'answer',q.accepted_answers->>0,'sourceTitle',p.source_title,'sourceUrl',p.source_url) order by i)
   into review from unnest(m.question_keys) with ordinality k(key,i)
   join lessogro_private.duel_questions_v85 p on p.question_key=k.key join lessogro_private.account_questions q on q.question_key=k.key
   where m.reason='finished' or i<=m.question_no+1;
 end if;
 return jsonb_build_object('id',mid,'kind',m.kind,'course',m.course,'level',m.level,'fee',case when m.kind='ranked' then 10 else 0 end,
  'seconds',m.seconds,'status',m.status,'phase',m.phase,'expiresAt',m.expires_at,'startsAt',m.starts_at,'players',players,'question',question,
  'winner',m.winner,'reason',m.reason,'review',review,'endedAt',m.ended_at,
  'myXP',coalesce((select xp from lessogro_private.duel_xp_v85 where match_id=mid and owner_id=uid),0),
  'xpReason',(select reason from lessogro_private.duel_xp_v85 where match_id=mid and owner_id=uid),
  'refunded',exists(select 1 from lessogro_private.duel_wallet_v85 where match_id=mid and owner_id=uid and kind='refund'));
end $function$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_decorate_v87(uid uuid, data jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
declare value_n jsonb;flag boolean;
begin
 if data->>'ownerId' is distinct from uid::text then raise exception 'AUTH_REQUIRED';end if;
 data:=data||jsonb_build_object('duelMatchmakingVersion',104,'duelTopicsVersion',87,'duelSelectionVersion',93,'duelWildcardLevelVersion',94,'match',lessogro_private.duel_meta_v93(uid,lessogro_private.duel_match_meta_v87(uid,data->'match')));
 if jsonb_typeof(data->'recent')='array' then
  select coalesce(jsonb_agg(lessogro_private.duel_meta_v93(uid,lessogro_private.duel_match_meta_v87(uid,v)) order by n),'[]') into value_n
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
 if jsonb_typeof(data->'queue')='object' then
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
end $function$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_sweep_v85()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare mid uuid;begin
 -- Same pool-before-account order as queue RPCs; cleanup rules stay unchanged.
 perform pg_advisory_xact_lock(hashtextextended('duel:pool:v93',0));
 for mid in select id from lessogro_private.duel_matches_v85 where status in('confirming','countdown','active') order by created_at limit 100 loop
  begin perform lessogro_private.duel_tick_v85(mid);exception when lock_not_available or deadlock_detected then null;
   when others then raise warning 'duel_sweep_v85 match % failed: %',mid,sqlstate;end;
 end loop;
 delete from lessogro_private.duel_queue_v85 where seen_at<clock_timestamp()-interval '2 minutes';
 delete from lessogro_private.duel_requests_v85 where created_at<clock_timestamp()-interval '30 days';
 delete from lessogro_private.duel_limits_v85 where bucket<clock_timestamp()-interval '1 day';
 delete from lessogro_private.duel_invites_v85 where created_at<clock_timestamp()-interval '30 days';
 delete from lessogro_private.duel_matches_v85 where ended_at<clock_timestamp()-interval '90 days' and status in('completed','cancelled');
end $function$;
notify pgrst,'reload schema';
commit;
