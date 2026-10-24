-- V85 LOCAL ONLY. Never applies itself. Requires V67/V81/V82/V83/V84.
-- Friends, separate duel state, authoritative timing/answers and independent duel XP.
begin;
do $$ begin
 if to_regprocedure('lessogro_private.safety_uid_v64()') is null
 or to_regprocedure('lessogro_private.quest_open_lessons_v82(uuid)') is null
 or to_regclass('lessogro_private.xp_events_v82') is null then raise exception 'V85_DEPENDENCIES_REQUIRED';end if;
end $$;

create table lessogro_private.friendships_v85(
 user_low uuid not null references auth.users(id) on delete cascade,
 user_high uuid not null references auth.users(id) on delete cascade,
 requester uuid not null references auth.users(id) on delete cascade,
 state text not null check(state in('pending','accepted','declined','removed')),
 created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 primary key(user_low,user_high),check(user_low<user_high),check(requester in(user_low,user_high))
);
create index friends_high_v85 on lessogro_private.friendships_v85(user_high,state);
create table lessogro_private.duel_questions_v85(
 question_key text primary key references lessogro_private.account_questions(question_key),
 prompt text not null check(length(prompt) between 12 and 520),choices jsonb not null check(jsonb_typeof(choices)='array' and jsonb_array_length(choices)=4),language text not null,
 source_title text not null default '',source_url text not null default ''
);
create table lessogro_private.duel_lessons_v85(
 lesson_id text primary key references lessogro_private.account_lessons(lesson_id),course text not null,level text not null
);
-- QUESTIONS_INSERT
-- LESSONS_INSERT
-- Abort instead of publishing an ambiguous option set against the real current server matcher.
do $$ begin
 if exists(select 1 from lessogro_private.duel_questions_v85 d join lessogro_private.account_questions q using(question_key)
   where(select count(*) from jsonb_array_elements_text(d.choices)c
    where lessogro_private.account_answer_accepts_v45(c,q.accepted_answers,q.answer_language,q.answer_policy))<>1)
 then raise exception 'V85_AMBIGUOUS_OPTION_SET';end if;
end $$;
create table lessogro_private.duel_matches_v85(
 id uuid primary key default gen_random_uuid(),kind text not null check(kind in('friend','ranked')),
 course text not null,level text not null,
 player_a uuid references auth.users(id) on delete set null,
 player_b uuid references auth.users(id) on delete set null,check(player_a<>player_b),
 status text not null default 'confirming' check(status in('confirming','countdown','active','completed','cancelled')),
 accepted_a boolean not null default false,accepted_b boolean not null default false,
 created_at timestamptz not null default clock_timestamp(),expires_at timestamptz not null default(clock_timestamp()+interval '45 seconds'),
 starts_at timestamptz,question_no integer not null default 0 check(question_no between 0 and 4),
 phase text not null default 'question' check(phase in('question','reveal')),
 question_at timestamptz,question_until timestamptz,reveal_until timestamptz,
 seconds integer not null default 15 check(seconds=15),question_keys text[] not null check(cardinality(question_keys)=5),
 last_seen_a timestamptz not null default clock_timestamp(),last_seen_b timestamptz not null default clock_timestamp(),
 ended_at timestamptz,reason text,winner uuid references auth.users(id) on delete set null
);
create index duel_matches_a_v85 on lessogro_private.duel_matches_v85(player_a,created_at desc);
create index duel_matches_b_v85 on lessogro_private.duel_matches_v85(player_b,created_at desc);
create index duel_active_sweep_v85 on lessogro_private.duel_matches_v85(status,created_at) where status in('confirming','countdown','active');
create table lessogro_private.duel_members_v85(
 owner_id uuid primary key references auth.users(id) on delete cascade,
 match_id uuid not null references lessogro_private.duel_matches_v85(id) on delete cascade
);
create index duel_members_match_v85 on lessogro_private.duel_members_v85(match_id);
create table lessogro_private.duel_queue_v85(
 owner_id uuid primary key references auth.users(id) on delete cascade,course text not null,level text not null,
 skill integer not null check(skill between 0 and 100),joined_at timestamptz not null default clock_timestamp(),
 seen_at timestamptz not null default clock_timestamp()
);
create index duel_queue_scope_v85 on lessogro_private.duel_queue_v85(course,level,seen_at);
create table lessogro_private.duel_invites_v85(
 id uuid primary key default gen_random_uuid(),code uuid not null unique default gen_random_uuid(),
 sender uuid not null references auth.users(id) on delete cascade,
 target uuid references auth.users(id) on delete cascade,course text not null,level text not null,
 created_at timestamptz not null default clock_timestamp(),expires_at timestamptz not null default(clock_timestamp()+interval '10 minutes'),
 revoked boolean not null default false,match_id uuid references lessogro_private.duel_matches_v85(id) on delete set null,
 check(sender is distinct from target)
);
create index duel_invite_sender_v85 on lessogro_private.duel_invites_v85(sender,created_at desc);
create index duel_invite_target_v85 on lessogro_private.duel_invites_v85(target,expires_at);
create table lessogro_private.duel_answers_v85(
 match_id uuid not null references lessogro_private.duel_matches_v85(id) on delete cascade,
 owner_id uuid not null references auth.users(id) on delete cascade,question_no integer not null check(question_no between 0 and 4),
 answer text,correct boolean not null,points integer not null check(points between 0 and 120),
 elapsed_ms integer not null check(elapsed_ms between 0 and 15000),received_at timestamptz not null,
 timed_out boolean not null default false,primary key(match_id,owner_id,question_no)
);
create index duel_answers_owner_v85 on lessogro_private.duel_answers_v85(owner_id,match_id);
create table lessogro_private.duel_wallet_v85(
 match_id uuid not null references lessogro_private.duel_matches_v85(id) on delete cascade,
 owner_id uuid not null references auth.users(id) on delete cascade,
 kind text not null check(kind in('entry','refund')),delta integer not null,
 created_at timestamptz not null default clock_timestamp(),primary key(match_id,owner_id,kind),
 check((kind='entry' and delta=-10) or(kind='refund' and delta=10))
);
create index duel_wallet_owner_v85 on lessogro_private.duel_wallet_v85(owner_id);
create table lessogro_private.duel_xp_v85(
 match_id uuid not null references lessogro_private.duel_matches_v85(id) on delete cascade,
 owner_id uuid not null references auth.users(id) on delete cascade,day date not null,xp integer not null check(xp in(0,3,5,10)),
 reason text not null,created_at timestamptz not null default clock_timestamp(),primary key(match_id,owner_id)
);
create index duel_xp_daily_v85 on lessogro_private.duel_xp_v85(owner_id,day) where xp>0;
create table lessogro_private.duel_requests_v85(
 owner_id uuid not null references auth.users(id) on delete cascade,request_id uuid not null,action text not null,payload jsonb not null,
 outcome jsonb not null,created_at timestamptz not null default clock_timestamp(),primary key(owner_id,request_id)
);
create index duel_requests_rate_v85 on lessogro_private.duel_requests_v85(owner_id,action,created_at);
create table lessogro_private.duel_limits_v85(
 owner_id uuid not null references auth.users(id) on delete cascade,bucket timestamptz not null,kind text not null,
 hits integer not null,primary key(owner_id,bucket,kind)
);

do $$ declare t text;begin
 foreach t in array array['friendships_v85','duel_questions_v85','duel_lessons_v85','duel_matches_v85','duel_members_v85',
 'duel_queue_v85','duel_invites_v85','duel_answers_v85','duel_wallet_v85','duel_xp_v85','duel_requests_v85','duel_limits_v85'] loop
 execute format('alter table lessogro_private.%I enable row level security',t);
 execute format('revoke all on lessogro_private.%I from public,anon,authenticated',t);
 end loop;
end $$;

create function lessogro_private.duel_blocked_v85(a uuid,b uuid) returns boolean language sql stable set search_path='' as $$
 select a is null or b is null or exists(select 1 from lessogro_private.user_blocks where(owner_id=a and blocked_id=b) or(owner_id=b and blocked_id=a));
$$;
create function lessogro_private.duel_friend_v85(a uuid,b uuid) returns boolean language sql stable set search_path='' as $$
 select not lessogro_private.duel_blocked_v85(a,b) and exists(select 1 from lessogro_private.friendships_v85
 where user_low=least(a,b) and user_high=greatest(a,b) and state='accepted');
$$;
create function lessogro_private.duel_name_v85(uid uuid) returns jsonb language sql stable set search_path='' as $$
 select jsonb_build_object('userId',uid,'username',(select username from public.leaderboard where user_id=uid
 order by week desc,updated_at desc,id desc limit 1),'avatarUrl',null);
$$;
-- Same order/key as existing account operations. No duel lock is ever taken by old account RPCs.
create function lessogro_private.duel_lock_v85(a uuid,b uuid default null) returns void language plpgsql set search_path='' as $$
declare u uuid;begin
 for u in select distinct v from unnest(array[a,b]) v where v is not null order by v loop
  perform pg_advisory_xact_lock(hashtextextended(u::text,0));
 end loop;
 perform 1 from lessogro_private.account_state where owner_id in(a,b) order by owner_id for update;
end $$;

create function lessogro_private.duel_pool_v85(a uuid,b uuid,c text,lev text) returns setof text
language sql stable set search_path='' as $$
 with aa as materialized(select lesson_id from lessogro_private.quest_open_lessons_v82(a)),
 bb as materialized(select lesson_id from lessogro_private.quest_open_lessons_v82(coalesce(b,a)))
 select distinct k.key from lessogro_private.duel_lessons_v85 d
 join lessogro_private.account_lessons l using(lesson_id) join aa using(lesson_id) join bb using(lesson_id)
 cross join lateral jsonb_array_elements_text(l.fact_keys) k(key)
 join lessogro_private.duel_questions_v85 q on q.question_key=k.key
 where d.course=c and d.level=lev;
$$;

create function lessogro_private.duel_finish_v85(mid uuid,why text,win uuid default null) returns void
language plpgsql set search_path='' as $$
declare m lessogro_private.duel_matches_v85%rowtype;u uuid;day_n date;xp_n integer;reason_n text;inserted integer;
begin
 select * into strict m from lessogro_private.duel_matches_v85 where id=mid;
 if m.status in('completed','cancelled') then return;end if;
 update lessogro_private.duel_matches_v85 set status=case when why in('finished','forfeit') then 'completed' else 'cancelled' end,
 reason=why,winner=win,ended_at=clock_timestamp() where id=mid;
 delete from lessogro_private.duel_members_v85 where match_id=mid;
 for u in select v from unnest(array[m.player_a,m.player_b]) v where v is not null order by v loop
  if why not in('finished','forfeit') then
   insert into lessogro_private.duel_wallet_v85(match_id,owner_id,kind,delta)
    select mid,u,'refund',10 where exists(select 1 from lessogro_private.duel_wallet_v85 where match_id=mid and owner_id=u and kind='entry')
    on conflict do nothing;
   get diagnostics inserted=row_count;
   if inserted=1 then update lessogro_private.account_state set wallet_balance=wallet_balance+10 where owner_id=u;
    perform lessogro_private.account_touch(u);end if;
  end if;
  xp_n:=0;reason_n:='incomplete';
  if why='finished' then
   select(clock_timestamp() at time zone timezone)::date into day_n from lessogro_private.account_state where owner_id=u;
   if(select count(*) from lessogro_private.duel_xp_v85 where owner_id=u and day=day_n and xp>0)<3 then
    xp_n:=case when win is null then 5 when u=win then 10 else 3 end;reason_n:='awarded';
   else reason_n:='daily_cap';end if;
   insert into lessogro_private.duel_xp_v85(match_id,owner_id,day,xp,reason) values(mid,u,day_n,xp_n,reason_n) on conflict do nothing;
   get diagnostics inserted=row_count;
   if inserted=1 then insert into lessogro_private.xp_events_v82(owner_id,event_key,xp,coins)
    values(u,'duel:'||mid::text,xp_n,0) on conflict do nothing;end if;
  end if;
 end loop;
end $$;

create function lessogro_private.duel_tick_v85(mid uuid) returns void language plpgsql set search_path='' as $$
declare m lessogro_private.duel_matches_v85%rowtype;stamp timestamptz:=clock_timestamp();n integer;win uuid;
begin
 select * into m from lessogro_private.duel_matches_v85 where id=mid;
 if not found then raise exception 'MATCH_NOT_FOUND';end if;
 perform lessogro_private.duel_lock_v85(m.player_a,m.player_b);
 select * into strict m from lessogro_private.duel_matches_v85 where id=mid for update;
 if m.status in('completed','cancelled') then return;end if;
 if m.player_a is null or m.player_b is null then perform lessogro_private.duel_finish_v85(mid,'account_deleted');return;end if;
 if m.status='confirming' then
  if stamp>=m.expires_at then perform lessogro_private.duel_finish_v85(mid,'offer_expired');
  elsif lessogro_private.duel_blocked_v85(m.player_a,m.player_b) then perform lessogro_private.duel_finish_v85(mid,'blocked');end if;
  return;
 end if;
 if m.status='countdown' then
  if lessogro_private.duel_blocked_v85(m.player_a,m.player_b) then perform lessogro_private.duel_finish_v85(mid,'blocked');return;end if;
  if stamp<m.starts_at then return;end if;
  update lessogro_private.duel_matches_v85 set status='active',question_at=starts_at,question_until=starts_at+interval '15 seconds' where id=mid returning * into m;
 end if;
 -- A missed heartbeat is NEVER an intentional forfeit. Both sides losing contact cancels/refunds.
 if stamp>=m.question_until and greatest(m.last_seen_a,m.last_seen_b)<m.question_until-interval '5 seconds' then
  perform lessogro_private.duel_finish_v85(mid,'connection_unverified');return;
 end if;
 if m.phase='question' then
  select count(*) into n from lessogro_private.duel_answers_v85 where match_id=mid and question_no=m.question_no;
  if stamp>=m.question_until then
   insert into lessogro_private.duel_answers_v85(match_id,owner_id,question_no,answer,correct,points,elapsed_ms,received_at,timed_out)
    select mid,u,m.question_no,null,false,0,15000,m.question_until,true from unnest(array[m.player_a,m.player_b]) u
    on conflict do nothing;n:=2;
  end if;
  if n=2 then update lessogro_private.duel_matches_v85 set phase='reveal',reveal_until=stamp+interval '2 seconds' where id=mid;end if;
 elsif stamp>=m.reveal_until then
  if m.question_no=4 then
   select owner_id into win from(
    select owner_id,sum(points) score,count(*) filter(where correct) right_n,sum(elapsed_ms) time_n,
      dense_rank() over(order by sum(points) desc,count(*) filter(where correct) desc,sum(elapsed_ms)) place
    from lessogro_private.duel_answers_v85 where match_id=mid group by owner_id)x
    where place=1 and(select count(*) from(
     select sum(points) s,count(*) filter(where correct) c,sum(elapsed_ms) t from lessogro_private.duel_answers_v85
      where match_id=mid group by owner_id)y where(s,c,t)=(x.score,x.right_n,x.time_n))=1;
   perform lessogro_private.duel_finish_v85(mid,'finished',win);
  else update lessogro_private.duel_matches_v85 set question_no=question_no+1,phase='question',question_at=stamp+interval '1 second',
    question_until=stamp+interval '16 seconds',reveal_until=null where id=mid;end if;
 end if;
end $$;

create function lessogro_private.duel_create_v85(a uuid,b uuid,c text,lev text,mode text) returns uuid
language plpgsql set search_path='' as $$
declare keys text[];mid uuid;begin
 perform lessogro_private.duel_lock_v85(a,b);
 if a=b or lessogro_private.duel_blocked_v85(a,b) then raise exception 'UNAVAILABLE_USER';end if;
 if exists(select 1 from lessogro_private.duel_members_v85 where owner_id in(a,b)) then raise exception 'PLAYER_BUSY';end if;
 select array_agg(k) into keys from(select v k from lessogro_private.duel_pool_v85(a,b,c,lev) v order by random() limit 5)x;
 if cardinality(keys) is distinct from 5 then raise exception 'NO_SHARED_QUESTIONS';end if;
 insert into lessogro_private.duel_matches_v85(kind,course,level,player_a,player_b,question_keys)
  values(mode,c,lev,a,b,keys) returning id into mid;
 insert into lessogro_private.duel_members_v85 values(a,mid),(b,mid);
 delete from lessogro_private.duel_queue_v85 where owner_id in(a,b);
 return mid;
end $$;

create function lessogro_private.duel_pair_v85(uid uuid) returns uuid language plpgsql set search_path='' as $$
declare q lessogro_private.duel_queue_v85%rowtype;r lessogro_private.duel_queue_v85%rowtype;mid uuid;radius integer;
begin
 select * into q from lessogro_private.duel_queue_v85 where owner_id=uid;
 if not found then return null;end if;
 perform pg_advisory_xact_lock(hashtextextended('duel:pool:v85:'||q.course||':'||q.level,0));
 radius:=least(100,15+15*floor(extract(epoch from(clock_timestamp()-q.joined_at))/30)::integer);
 for r in select * from lessogro_private.duel_queue_v85 v where v.owner_id<>uid and v.course=q.course and v.level=q.level
  and v.seen_at>clock_timestamp()-interval '15 seconds' and abs(v.skill-q.skill)<=greatest(radius,
   least(100,15+15*floor(extract(epoch from(clock_timestamp()-v.joined_at))/30)::integer))
  and not lessogro_private.duel_blocked_v85(uid,v.owner_id) order by v.joined_at limit 12 loop
  perform lessogro_private.duel_lock_v85(uid,r.owner_id);
  if not exists(select 1 from lessogro_private.duel_queue_v85 where owner_id=uid) then return null;end if;
  if not exists(select 1 from lessogro_private.duel_queue_v85 where owner_id=r.owner_id and seen_at>clock_timestamp()-interval '15 seconds')
   or exists(select 1 from lessogro_private.duel_members_v85 where owner_id in(uid,r.owner_id)) then continue;end if;
  if(select count(*) from lessogro_private.duel_pool_v85(uid,r.owner_id,q.course,q.level))<5 then continue;end if;
  mid:=lessogro_private.duel_create_v85(uid,r.owner_id,q.course,q.level,'ranked');return mid;
 end loop;return null;
end $$;

create function lessogro_private.duel_match_json_v85(mid uuid,uid uuid) returns jsonb language plpgsql stable set search_path='' as $$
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
  select jsonb_build_object('number',m.question_no+1,'prompt',p.prompt,'language',p.language,'startsAt',m.question_at,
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
  'status',m.status,'phase',m.phase,'expiresAt',m.expires_at,'startsAt',m.starts_at,'players',players,'question',question,
  'winner',m.winner,'reason',m.reason,'review',review,'endedAt',m.ended_at,
  'myXP',coalesce((select xp from lessogro_private.duel_xp_v85 where match_id=mid and owner_id=uid),0),
  'xpReason',(select reason from lessogro_private.duel_xp_v85 where match_id=mid and owner_id=uid),
  'refunded',exists(select 1 from lessogro_private.duel_wallet_v85 where match_id=mid and owner_id=uid and kind='refund'));
end $$;

create function lessogro_private.duel_state_v85(uid uuid,preferred uuid default null,brief boolean default false) returns jsonb language plpgsql stable set search_path='' as $$
declare mid uuid;friends jsonb;incoming jsonb;outgoing jsonb;invites jsonb;scopes jsonb;queue_n jsonb;recent jsonb;
begin
 select match_id into mid from lessogro_private.duel_members_v85 where owner_id=uid;
 if mid is null and preferred is not null and exists(select 1 from lessogro_private.duel_matches_v85 where id=preferred and uid in(player_a,player_b)) then mid:=preferred;end if;
 if mid is null then select id into mid from lessogro_private.duel_matches_v85 where uid in(player_a,player_b) order by created_at desc limit 1;end if;
 select jsonb_build_object('course',q.course,'level',q.level,'joinedAt',q.joined_at,'alive',q.seen_at>clock_timestamp()-interval '15 seconds')
 into queue_n from lessogro_private.duel_queue_v85 q where owner_id=uid;
 if brief then return jsonb_build_object('version',85,'ownerId',uid,'serverTime',floor(extract(epoch from clock_timestamp())*1000)::bigint,
  'queue',queue_n,'match',lessogro_private.duel_match_json_v85(mid,uid));end if;
 select coalesce(jsonb_agg(lessogro_private.duel_name_v85(case when f.user_low=uid then f.user_high else f.user_low end)||jsonb_build_object('since',f.updated_at)),'[]')
 into friends from lessogro_private.friendships_v85 f where uid in(f.user_low,f.user_high) and f.state='accepted'
 and not lessogro_private.duel_blocked_v85(f.user_low,f.user_high);
 select coalesce(jsonb_agg(lessogro_private.duel_name_v85(f.requester)),'[]') into incoming
 from lessogro_private.friendships_v85 f where uid in(f.user_low,f.user_high) and f.state='pending' and f.requester<>uid
 and not lessogro_private.duel_blocked_v85(f.user_low,f.user_high);
 select coalesce(jsonb_agg(lessogro_private.duel_name_v85(case when f.user_low=uid then f.user_high else f.user_low end)),'[]') into outgoing
 from lessogro_private.friendships_v85 f where f.requester=uid and f.state='pending' and not lessogro_private.duel_blocked_v85(f.user_low,f.user_high);
 select coalesce(jsonb_agg(jsonb_build_object('id',i.id,'sender',lessogro_private.duel_name_v85(i.sender),'target',i.target,'course',i.course,'level',i.level,
  'expiresAt',i.expires_at,'code',case when i.sender=uid then i.code else null end) order by i.created_at desc),'[]') into invites
 from lessogro_private.duel_invites_v85 i where(uid=i.sender or uid=i.target) and i.expires_at>clock_timestamp() and not i.revoked and i.match_id is null
 and(i.target is null or lessogro_private.duel_friend_v85(i.sender,i.target));
 with accessible as materialized(select lesson_id from lessogro_private.quest_open_lessons_v82(uid))
 select coalesce(jsonb_agg(to_jsonb(x) order by x.course,x.level),'[]') into scopes from(
 select d.course,d.level,count(distinct k.key) as "questionCount" from lessogro_private.duel_lessons_v85 d join accessible using(lesson_id)
 join lessogro_private.account_lessons l using(lesson_id) cross join lateral jsonb_array_elements_text(l.fact_keys) k(key)
 group by d.course,d.level having count(distinct k.key)>=5)x;
 select jsonb_build_object('course',q.course,'level',q.level,'joinedAt',q.joined_at,'alive',q.seen_at>clock_timestamp()-interval '15 seconds')
 into queue_n from lessogro_private.duel_queue_v85 q where owner_id=uid;
 select match_id into mid from lessogro_private.duel_members_v85 where owner_id=uid;
 if mid is null and preferred is not null and exists(select 1 from lessogro_private.duel_matches_v85 where id=preferred and uid in(player_a,player_b)) then mid:=preferred;end if;
 if mid is null then select id into mid from lessogro_private.duel_matches_v85 where uid in(player_a,player_b) order by created_at desc limit 1;end if;
 select coalesce(jsonb_agg(lessogro_private.duel_match_json_v85(x.id,uid)),'[]') into recent from(
  select id from lessogro_private.duel_matches_v85 where uid in(player_a,player_b) and status in('completed','cancelled') order by created_at desc limit 8)x;
 return jsonb_build_object('version',85,'ownerId',uid,'serverTime',floor(extract(epoch from clock_timestamp())*1000)::bigint,
 'friends',friends,'friendCount',jsonb_array_length(friends),'incoming',incoming,'outgoing',outgoing,'invites',invites,'scopes',scopes,'queue',queue_n,
 'match',lessogro_private.duel_match_json_v85(mid,uid),'recent',recent,
 'duelXPCount',(select count(*) from lessogro_private.duel_xp_v85 x join lessogro_private.account_state s using(owner_id)
  where x.owner_id=uid and x.day=(clock_timestamp() at time zone s.timezone)::date and x.xp>0));
end $$;

create function lessogro_private.social_block_cleanup_v85() returns trigger language plpgsql security definer set search_path='' as $$
begin
 update lessogro_private.friendships_v85 set state='removed',updated_at=clock_timestamp()
 where user_low=least(new.owner_id,new.blocked_id) and user_high=greatest(new.owner_id,new.blocked_id);
 update lessogro_private.duel_invites_v85 set revoked=true where(sender=new.owner_id and target=new.blocked_id) or(sender=new.blocked_id and target=new.owner_id);
 return new;
end $$;
create trigger social_block_cleanup_v85 after insert on lessogro_private.user_blocks for each row execute function lessogro_private.social_block_cleanup_v85();

-- Cron uses this private job; no anonymous/authenticated access. Recovery also runs during a participant's next request.
create function lessogro_private.duel_sweep_v85() returns void language plpgsql security definer set search_path='' as $$
declare mid uuid;begin
 for mid in select id from lessogro_private.duel_matches_v85 where status in('confirming','countdown','active') order by created_at limit 100 loop
  begin perform lessogro_private.duel_tick_v85(mid);exception when lock_not_available or deadlock_detected then null;
   when others then raise warning 'duel_sweep_v85 match % failed: %',mid,sqlstate;end;
 end loop;
 delete from lessogro_private.duel_queue_v85 where seen_at<clock_timestamp()-interval '2 minutes';
 delete from lessogro_private.duel_requests_v85 where created_at<clock_timestamp()-interval '30 days';
 delete from lessogro_private.duel_limits_v85 where bucket<clock_timestamp()-interval '1 day';
 delete from lessogro_private.duel_invites_v85 where created_at<clock_timestamp()-interval '30 days';
 delete from lessogro_private.duel_matches_v85 where ended_at<clock_timestamp()-interval '90 days' and status in('completed','cancelled');
end $$;

create function lessogro_private.duels_v85(p_action text,p_request uuid default null,p_payload jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=lessogro_private.safety_uid_v64();other uuid;mid uuid;code_n uuid;
 m lessogro_private.duel_matches_v85%rowtype;inv lessogro_private.duel_invites_v85%rowtype;f lessogro_private.friendships_v85%rowtype;
 prior lessogro_private.duel_requests_v85%rowtype;outcome jsonb:='{}';course_n text;level_n text;value_n text;
 keys text[];inserted integer;elapsed integer;right_n boolean;score_n integer;u uuid;active boolean:=false;skill_n integer;
 quota text;hits_n integer;
begin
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
  if p_action='invite_create' then
   other:=nullif(p_payload->>'userId','')::uuid;course_n:=p_payload->>'course';level_n:=coalesce(p_payload->>'level','');
   if other is not null and not lessogro_private.duel_friend_v85(uid,other) then raise exception 'FRIEND_REQUIRED';end if;
   if(select count(*) from lessogro_private.duel_requests_v85 where owner_id=uid and action='invite_create' and created_at>clock_timestamp()-interval '1 hour')>=20 then raise exception 'INVITE_LIMIT';end if;
   if(select count(*) from lessogro_private.duel_pool_v85(uid,other,course_n,level_n))<5 then raise exception 'NO_SHARED_QUESTIONS';end if;
   insert into lessogro_private.duel_invites_v85(sender,target,course,level) values(uid,other,course_n,level_n) returning * into inv;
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
     mid:=lessogro_private.duel_create_v85(inv.sender,uid,inv.course,inv.level,'friend');
     update lessogro_private.duel_invites_v85 set match_id=mid,target=uid where id=inv.id;
    else mid:=inv.match_id;end if;
    outcome:=jsonb_build_object('matchId',mid);
   end if;
  end if;
 elsif p_action in('queue_join','queue_ping','queue_leave') then
  if p_action='queue_leave' then perform lessogro_private.duel_lock_v85(uid);delete from lessogro_private.duel_queue_v85 where owner_id=uid;
  else
   select match_id into mid from lessogro_private.duel_members_v85 where owner_id=uid;
   if mid is not null then
    if p_action='queue_ping' then perform lessogro_private.duel_tick_v85(mid);
     return lessogro_private.duel_state_v85(uid,mid,p_payload->>'brief'='true');end if;
    raise exception 'PLAYER_BUSY';end if;
   if p_action='queue_join' then course_n:=p_payload->>'course';level_n:=coalesce(p_payload->>'level','');
   else select course,level into course_n,level_n from lessogro_private.duel_queue_v85 where owner_id=uid;end if;
   if course_n is null then raise exception 'QUEUE_NOT_FOUND';end if;
   perform pg_advisory_xact_lock(hashtextextended('duel:pool:v85:'||course_n||':'||level_n,0));
   if p_action='queue_join' then
    course_n:=p_payload->>'course';level_n:=coalesce(p_payload->>'level','');
    if(select count(*) from lessogro_private.duel_pool_v85(uid,null,course_n,level_n))<5 then raise exception 'NO_SHARED_QUESTIONS';end if;
    select coalesce(round(avg(b.best_points)),0)::integer into skill_n from public.lessogro_test_best b
      join lessogro_private.account_lessons l on l.test_id=b.test_id join lessogro_private.duel_lessons_v85 d using(lesson_id)
      where b.owner_id=uid and d.course=course_n and d.level=level_n;
    insert into lessogro_private.duel_queue_v85(owner_id,course,level,skill) values(uid,course_n,level_n,skill_n)
      on conflict(owner_id) do update set seen_at=clock_timestamp()
      where lessogro_private.duel_queue_v85.course=excluded.course and lessogro_private.duel_queue_v85.level=excluded.level;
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
   elapsed:=greatest(0,least(15000,floor(extract(epoch from(clock_timestamp()-m.question_at))*1000)::integer));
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
end $$;

create function public.lessogro_duels_v85(p_action text,p_request uuid default null,p_payload jsonb default '{}') returns jsonb
language sql security invoker set search_path='' as $$select lessogro_private.duels_v85(p_action,p_request,p_payload)$$;

do $$ declare p regprocedure;begin
 for p in select x.oid::regprocedure from pg_proc x join pg_namespace n on n.oid=x.pronamespace
  where(n.nspname='lessogro_private' and(x.proname like 'duel%v85' or x.proname='social_block_cleanup_v85'))
   or(n.nspname='public' and x.proname='lessogro_duels_v85') loop
  execute format('revoke all on function %s from public,anon,authenticated',p);
 end loop;
end $$;
grant usage on schema lessogro_private to authenticated;
grant execute on function lessogro_private.duels_v85(text,uuid,jsonb),public.lessogro_duels_v85(text,uuid,jsonb) to authenticated;
-- Supabase already has pg_cron. If absent on another installation, stop rather than silently omit cleanup.
do $$ begin if to_regprocedure('cron.schedule(text,text,text)') is null then raise exception 'PG_CRON_REQUIRED';end if;end $$;
select cron.schedule('derskaydir-duels-v85','* * * * *','select lessogro_private.duel_sweep_v85()');
notify pgrst,'reload schema';
commit;
