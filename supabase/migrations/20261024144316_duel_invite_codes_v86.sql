-- V86 LOCAL DRAFT ONLY. Requires V85. Never apply without separate live approval.
-- Reuse existing invite IDs as waiting-room IDs; do not replace matches/scoring.
begin;
alter table lessogro_private.duel_invites_v85 add column short_code_v86 text;
create unique index duel_short_code_v86 on lessogro_private.duel_invites_v85(short_code_v86) where short_code_v86 is not null;
alter table lessogro_private.duel_invites_v85 add constraint duel_short_code_shape_v86
 check(short_code_v86 is null or short_code_v86 ~ '^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{12}$');
create table lessogro_private.duel_code_attempts_v86(
 owner_id uuid not null references auth.users(id) on delete cascade,
 bucket timestamptz not null,period text not null check(period in('minute','hour')),
 hits integer not null default 0,primary key(owner_id,bucket,period)
);
create index duel_code_attempts_age_v86 on lessogro_private.duel_code_attempts_v86(bucket);
alter table lessogro_private.duel_code_attempts_v86 enable row level security;
revoke all on lessogro_private.duel_code_attempts_v86 from public,anon,authenticated;

create function lessogro_private.duel_code_normalize_v86(value text) returns text
language sql immutable set search_path='' as $$
 select regexp_replace(upper(coalesce(value,'')),'[[:space:]‐‑‒–—−-]+','','g')
$$;
create function lessogro_private.duel_code_make_v86() returns text
language plpgsql volatile set search_path='' as $$
declare bytes bytea:=decode(replace(gen_random_uuid()::text,'-',''),'hex');n integer;code text:='';
begin
 -- 12 independent random bytes from UUID v4, excluding version/variant bytes 6/8.
 -- Each byte mod 32 is unbiased: 256 is divisible by 32. 12 symbols = 60 bits.
 foreach n in array array[0,1,2,3,4,5,7,9,10,11,12,13] loop
  code:=code||substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789',1+(get_byte(bytes,n)%32),1);
 end loop;return code;
end $$;
create function lessogro_private.duel_decorate_v86(uid uuid,data jsonb) returns jsonb
language plpgsql stable set search_path='' as $$
declare room jsonb;invites jsonb;mid uuid:=nullif(data#>>'{match,id}','')::uuid;
begin
 select jsonb_build_object('id',i.id,'host',lessogro_private.duel_name_v85(i.sender),
  'guest',case when i.match_id is not null then lessogro_private.duel_name_v85(i.target) else null end,
  'code',case when i.sender=uid then i.short_code_v86 else null end,'targetId',case when i.sender=uid then i.target else null end,'expiresAt',i.expires_at,
  'course',i.course,'level',i.level,'matchId',i.match_id,
  'status',case when i.match_id is not null then 'joined' when i.revoked then 'replaced'
    when i.expires_at<=clock_timestamp() then 'expired' else 'waiting' end)
 into room from lessogro_private.duel_invites_v85 i
 where i.short_code_v86 is not null and (i.sender=uid or(i.target=uid and i.match_id=mid))
 order by coalesce(i.match_id=mid and data#>>'{match,status}' in('confirming','countdown','active'),false) desc,i.created_at desc,i.id limit 1;
 if data ? 'invites' then
  select coalesce(jsonb_agg(jsonb_build_object('id',i.id,'sender',lessogro_private.duel_name_v85(i.sender),
    'course',i.course,'level',i.level,'expiresAt',i.expires_at,
    'code',case when i.sender=uid then i.short_code_v86 else null end) order by i.created_at desc),'[]')
  into invites from lessogro_private.duel_invites_v85 i where i.short_code_v86 is not null
   and(uid=i.sender or uid=i.target) and not i.revoked and i.match_id is null
   and i.expires_at>clock_timestamp() and(i.target is null or lessogro_private.duel_friend_v85(i.sender,i.target));
  data:=jsonb_set(data,'{invites}',invites);
 end if;
 if mid is not null then
  data:=jsonb_set(data,'{match}',(data->'match')||(select jsonb_build_object('hostId',player_a,'guestId',player_b)
   from lessogro_private.duel_matches_v85 where id=mid and uid in(player_a,player_b)));
 end if;
 return data||jsonb_build_object('room',room,'inviteCodeVersion',86);
end $$;

create function lessogro_private.duels_v86(p_action text,p_request uuid default null,p_payload jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=lessogro_private.safety_uid_v64();data jsonb;result_n jsonb;prior lessogro_private.duel_requests_v85%rowtype;
 inv lessogro_private.duel_invites_v85%rowtype;normalized text;short_n text;host uuid;mid uuid;error_code text;
 count_min integer;count_hour integer;retry integer:=0;was_new boolean;
begin
 if p_payload is null or jsonb_typeof(p_payload)<>'object' or octet_length(p_payload::text)>8192 then raise exception 'INVALID_PAYLOAD';end if;
 if p_action not in('invite_create','invite_redeem','invite_cancel') then
  data:=lessogro_private.duels_v85(p_action,p_request,p_payload);
  return lessogro_private.duel_decorate_v86(uid,data);
 end if;
 if not exists(select 1 from lessogro_private.account_state where owner_id=uid)
 or not exists(select 1 from auth.users where id=uid and not coalesce(is_anonymous,false) and(banned_until is null or banned_until<clock_timestamp()))
 or not exists(select 1 from public.leaderboard where user_id=uid) then raise exception 'ACCOUNT_REQUIRED';end if;
 if p_request is null then raise exception 'REQUEST_ID_REQUIRED';end if;
 perform pg_advisory_xact_lock(hashtextextended('duel:request:v85:'||uid::text,0));
 select * into prior from lessogro_private.duel_requests_v85 where owner_id=uid and request_id=p_request;
 if found then
  if prior.action<>p_action or coalesce(prior.outcome->'v86Payload',prior.payload)<>p_payload then raise exception 'REQUEST_CONFLICT';end if;
  if p_action='invite_create' and coalesce(prior.outcome->>'code','') !~ '^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{12}$' then
   return lessogro_private.duel_decorate_v86(uid,lessogro_private.duel_state_v85(uid))||jsonb_build_object('errorCode','INVITE_REPLACED');
  end if;
  data:=lessogro_private.duel_state_v85(uid,nullif(prior.outcome->>'matchId','')::uuid);
  return lessogro_private.duel_decorate_v86(uid,data)||jsonb_build_object('outcome',prior.outcome-'v86Payload',
   'errorCode',prior.outcome->>'errorCode');
 end if;
 if p_action='invite_create' then
  perform pg_advisory_xact_lock(hashtextextended('duel:room:v86:'||uid::text,0));
  if exists(select 1 from lessogro_private.duel_members_v85 where owner_id=uid)
    or exists(select 1 from lessogro_private.duel_queue_v85 where owner_id=uid) then raise exception 'PLAYER_BUSY';end if;
  data:=lessogro_private.duels_v85(p_action,p_request,p_payload);
  select * into strict inv from lessogro_private.duel_invites_v85 where id=(data#>>'{outcome,inviteId}')::uuid;
  loop
   short_n:=lessogro_private.duel_code_make_v86();
   begin update lessogro_private.duel_invites_v85 set short_code_v86=short_n where id=inv.id;exit;
   exception when unique_violation then retry:=retry+1;if retry>8 then raise exception 'CODE_GENERATION_FAILED';end if;end;
  end loop;
  update lessogro_private.duel_invites_v85 set revoked=true where sender=uid and id<>inv.id and match_id is null and not revoked;
  result_n:=jsonb_build_object('inviteId',inv.id,'code',short_n,'expiresAt',inv.expires_at);
  update lessogro_private.duel_requests_v85 set outcome=result_n||jsonb_build_object('v86Payload',p_payload) where owner_id=uid and request_id=p_request;
  data:=lessogro_private.duel_state_v85(uid);
  return lessogro_private.duel_decorate_v86(uid,data)||jsonb_build_object('outcome',result_n);
 elsif p_action='invite_cancel' then
  data:=lessogro_private.duels_v85(p_action,p_request,p_payload);
  return lessogro_private.duel_decorate_v86(uid,data);
 end if;
 -- Failures return structured codes instead of raising, so attempt counters commit.
 -- 5 guesses/minute and 30/hour per authenticated account, including invalid codes.
 delete from lessogro_private.duel_code_attempts_v86 where bucket<clock_timestamp()-interval '1 day';
 insert into lessogro_private.duel_code_attempts_v86 values(uid,date_trunc('minute',clock_timestamp()),'minute',1)
  on conflict(owner_id,bucket,period) do update set hits=lessogro_private.duel_code_attempts_v86.hits+1 returning hits into count_min;
 insert into lessogro_private.duel_code_attempts_v86 values(uid,date_trunc('hour',clock_timestamp()),'hour',1)
  on conflict(owner_id,bucket,period) do update set hits=lessogro_private.duel_code_attempts_v86.hits+1 returning hits into count_hour;
 if count_min>5 or count_hour>30 then
  -- Do not create an unbounded receipt or run the expensive snapshot for rejected guesses.
  return jsonb_build_object('version',85,'ownerId',uid,'serverTime',floor(extract(epoch from clock_timestamp())*1000)::bigint,
   'inviteCodeVersion',86,'errorCode','INVITE_RATE_LIMIT','outcome',jsonb_build_object('errorCode','INVITE_RATE_LIMIT'));
 else
  normalized:=lessogro_private.duel_code_normalize_v86(p_payload->>'code');
  if p_payload ? 'inviteId' and coalesce(p_payload->>'inviteId','') !~ '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then error_code:='INVITE_INVALID';
  elsif p_payload ? 'inviteId' then
   select sender into host from lessogro_private.duel_invites_v85 where id=(p_payload->>'inviteId')::uuid and target=uid and short_code_v86 is not null;
  elsif normalized ~ '^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{12}$' then
   select sender into host from lessogro_private.duel_invites_v85 where short_code_v86=normalized;
  end if;
  if host is null then error_code:='INVITE_INVALID';
  else
   perform pg_advisory_xact_lock(hashtextextended('duel:room:v86:'||host::text,0));
   select * into inv from lessogro_private.duel_invites_v85 where sender=host and
    ((p_payload ? 'inviteId' and id=(p_payload->>'inviteId')::uuid and target=uid)
     or(not(p_payload ? 'inviteId') and short_code_v86=normalized)) for update;
   if not found then error_code:='INVITE_INVALID';
   elsif inv.sender=uid then error_code:='SELF_ROOM';
   elsif inv.expires_at<=clock_timestamp() then error_code:='INVITE_EXPIRED';
   elsif inv.revoked then error_code:='INVITE_REPLACED';
   elsif inv.match_id is not null then
    select case when status in('countdown','active') then 'ROOM_STARTED' when status='confirming' then 'ROOM_FULL' else 'INVITE_USED' end
     into error_code from lessogro_private.duel_matches_v85 where id=inv.match_id;
   elsif inv.target is not null and inv.target<>uid then error_code:='INVITE_NOT_YOURS';
   elsif not lessogro_private.duel_friend_v85(uid,inv.sender) then error_code:='FRIEND_REQUIRED';
   else
    begin
     data:=lessogro_private.duels_v85(p_action,p_request,jsonb_build_object('code',inv.code));
     result_n:=data->'outcome';
     update lessogro_private.duel_requests_v85 set outcome=result_n||jsonb_build_object('v86Payload',p_payload) where owner_id=uid and request_id=p_request;
     return lessogro_private.duel_decorate_v86(uid,data);
    exception when others then
     if sqlerrm in('PLAYER_BUSY','NO_SHARED_QUESTIONS','FRIEND_REQUIRED','UNAVAILABLE_USER') then error_code:=sqlerrm;else raise;end if;
    end;
   end if;
  end if;
 end if;
 result_n:=jsonb_build_object('v86Payload',p_payload,'errorCode',coalesce(error_code,'INVITE_USED'));
 insert into lessogro_private.duel_requests_v85(owner_id,request_id,action,payload,outcome) values(uid,p_request,p_action,p_payload,result_n);
 return lessogro_private.duel_decorate_v86(uid,lessogro_private.duel_state_v85(uid))||
  jsonb_build_object('outcome',result_n-'v86Payload','errorCode',result_n->>'errorCode');
end $$;

create or replace function public.lessogro_duels_v85(p_action text,p_request uuid default null,p_payload jsonb default '{}') returns jsonb
language sql security invoker set search_path='' as $$select lessogro_private.duels_v86(p_action,p_request,p_payload)$$;
revoke all on function lessogro_private.duel_code_normalize_v86(text),lessogro_private.duel_code_make_v86(),
 lessogro_private.duel_decorate_v86(uuid,jsonb),lessogro_private.duels_v86(text,uuid,jsonb) from public,anon,authenticated;
revoke execute on function lessogro_private.duels_v85(text,uuid,jsonb) from authenticated;
grant execute on function lessogro_private.duels_v86(text,uuid,jsonb),public.lessogro_duels_v85(text,uuid,jsonb) to authenticated;
revoke execute on function public.lessogro_duels_v85(text,uuid,jsonb) from public,anon;
notify pgrst,'reload schema';
commit;
