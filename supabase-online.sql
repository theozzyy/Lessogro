-- Lessogro: dosyanın tamamını Supabase SQL Editor'da çalıştırın.
-- Mevcut owner_id şeması ve satırlar korunur; user_id/hafta şemasına geçilir.
begin;
create or replace function public.lessogro_current_week()
returns date language sql stable set search_path='' as $$
  select date_trunc('week',now() at time zone 'Europe/Istanbul')::date;
$$;
create table if not exists public.leaderboard (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  username text not null,score bigint not null default 0,league text not null default 'Tahta',
  week date not null default public.lessogro_current_week(),updated_at timestamptz not null default now()
);
alter table public.leaderboard add column if not exists user_id uuid references auth.users(id) on delete set null;
-- Önceden week alanı metin/sayı olarak açılmışsa değerini week_legacy'de koru.
do $$ declare typ text; begin
  select data_type into typ from information_schema.columns where table_schema='public' and table_name='leaderboard' and column_name='week';
  if typ is not null and typ<>'date' then
    if exists(select 1 from information_schema.columns where table_schema='public' and table_name='leaderboard' and column_name='week_legacy') then
      raise exception 'week ve week_legacy alanlarını önce inceleyin; veri otomatik üzerine yazılmaz';
    end if;
    alter table public.leaderboard rename column week to week_legacy;
  end if;
end $$;
alter table public.leaderboard add column if not exists week date;
do $$ begin
  if exists(select 1 from information_schema.columns where table_schema='public' and table_name='leaderboard' and column_name='owner_id') then
    execute 'update public.leaderboard set user_id=owner_id where user_id is null and owner_id is not null';
  end if;
end $$;
update public.leaderboard set week=date_trunc('week',coalesce(updated_at,now()) at time zone 'Europe/Istanbul')::date where week is null;
alter table public.leaderboard alter column week set default public.lessogro_current_week();
alter table public.leaderboard alter column week set not null;
alter table public.leaderboard alter column score set default 0;
alter table public.leaderboard alter column league set default 'Tahta';
alter table public.leaderboard alter column updated_at set default now();
do $$ declare typ text; def text; ident text; seq text; top_id bigint; begin
  select data_type,column_default,is_identity into typ,def,ident from information_schema.columns
    where table_schema='public' and table_name='leaderboard' and column_name='id';
  if def is null and ident='NO' then
    if typ='uuid' then alter table public.leaderboard alter column id set default gen_random_uuid();
    elsif typ in ('text','character varying') then alter table public.leaderboard alter column id set default gen_random_uuid()::text;
    elsif typ in ('smallint','integer','bigint') then
      create sequence if not exists public.lessogro_leaderboard_id_seq;
      select coalesce(max(id::bigint),0) into top_id from public.leaderboard;
      perform setval('public.lessogro_leaderboard_id_seq',greatest(top_id+1,1),false);
      alter sequence public.lessogro_leaderboard_id_seq owned by public.leaderboard.id;
      alter table public.leaderboard alter column id set default nextval('public.lessogro_leaderboard_id_seq');
    else raise exception 'leaderboard.id UUID, metin veya tamsayı olmalı'; end if;
  end if;
  seq:=pg_get_serial_sequence('public.leaderboard','id');
  if seq is not null then execute format('grant usage,select on sequence %s to authenticated',seq); end if;
end $$;
-- Eski tek sütunlu benzersizlik yerine oyuncu/hafta ve ad/hafta benzersizliği.
do $$ declare r record; begin
  for r in select c.conname from pg_constraint c where c.conrelid='public.leaderboard'::regclass and c.contype='u'
    and array_length(c.conkey,1)=1 and exists(select 1 from pg_attribute a
      where a.attrelid=c.conrelid and a.attnum=c.conkey[1] and a.attname in ('username','owner_id','user_id'))
  loop execute format('alter table public.leaderboard drop constraint %I',r.conname); end loop;
  for r in select i.indexrelid::regclass as name from pg_index i
    where i.indrelid='public.leaderboard'::regclass and i.indisunique and not i.indisprimary and i.indnatts=1
      and exists(select 1 from pg_attribute a where a.attrelid=i.indrelid and a.attnum=i.indkey[0]
        and a.attname in ('username','owner_id','user_id'))
  loop execute format('drop index %s',r.name); end loop;
end $$;
create unique index if not exists lessogro_user_week_unique on public.leaderboard(user_id,week);
-- Tekrar eklenmiş kimliksiz başlangıç satırları korunur; gerçek hesap adları tekildir.
create unique index if not exists lessogro_name_week_unique on public.leaderboard(username,week) where user_id is not null;
create index if not exists lessogro_week_league_score on public.leaderboard(week,league,score desc,username);
create index if not exists lessogro_week_score on public.leaderboard(week,score desc,username);
create table if not exists public.leaderboard_rounds (
  owner_id uuid not null references auth.users(id) on delete cascade,client_id text not null,
  points integer not null check(points between 0 and 100),week date not null default public.lessogro_current_week(),
  created_at timestamptz not null default now(),primary key(owner_id,client_id)
);
alter table public.leaderboard_rounds add column if not exists week date;
update public.leaderboard_rounds set week=date_trunc('week',created_at at time zone 'Europe/Istanbul')::date where week is null;
alter table public.leaderboard_rounds alter column week set default public.lessogro_current_week();
alter table public.leaderboard_rounds alter column week set not null;
-- RLS içinden aynı tabloya tekrar RLS uygulanarak döngü oluşmasını önler.
create or replace function public.lessogro_name_available(p_name text)
returns boolean language sql stable security definer set search_path='' as $$
  select auth.uid() is not null and not exists(select 1 from public.leaderboard
    where username=p_name and (user_id is null or user_id<>auth.uid()));
$$;
alter table public.leaderboard enable row level security;
alter table public.leaderboard_rounds enable row level security;
revoke all on public.leaderboard from anon,authenticated;
revoke all on public.leaderboard_rounds from anon,authenticated;
grant select on public.leaderboard to anon,authenticated;
grant insert on public.leaderboard to authenticated;
grant update(username,score,league,week,updated_at,user_id) on public.leaderboard to authenticated;
do $$ declare p record; begin
  for p in select policyname from pg_policies where schemaname='public' and tablename='leaderboard'
  loop execute format('drop policy %I on public.leaderboard',p.policyname); end loop;
end $$;
create policy lessogro_public_read on public.leaderboard for select to anon,authenticated using(true);
create policy lessogro_own_insert on public.leaderboard for insert to authenticated with check(
  (select auth.uid())=user_id and week=public.lessogro_current_week()
  and username ~ '^[a-z0-9_]{3,20}$' and public.lessogro_name_available(username)
  and score between 0 and 2147483647 and length(league) between 1 and 64
);
create policy lessogro_own_update on public.leaderboard for update to authenticated
  using((select auth.uid())=user_id and week=public.lessogro_current_week()) with check(
    (select auth.uid())=user_id and week=public.lessogro_current_week()
    and username ~ '^[a-z0-9_]{3,20}$' and public.lessogro_name_available(username)
    and score between 0 and 2147483647 and length(league) between 1 and 64
  );
-- Anonim Auth oyuncuları authenticated rolünü kullanır. Kimliksiz publishable
-- isteğine INSERT/UPDATE açılmaz; auth.uid() olmadan kendi satırı belirlenemez.
create or replace function public.lessogro_claim_profile(p_username text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); name text:=lower(trim(p_username)); w date:=public.lessogro_current_week();
  r public.leaderboard%rowtype; previous public.leaderboard%rowtype;
begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501'; end if;
  if name is null or name !~ '^[a-z0-9_]{3,20}$' then raise exception 'INVALID_USERNAME'; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  select * into previous from public.leaderboard where user_id=uid order by week desc,updated_at desc limit 1;
  if found and previous.username<>name then raise exception 'USERNAME_LOCKED'; end if;
  if not public.lessogro_name_available(name) then raise exception 'USERNAME_TAKEN' using errcode='23505'; end if;
  select * into r from public.leaderboard where user_id=uid and week=w;
  if found then
    return jsonb_build_object('id',r.id,'user_id',r.user_id,'username',r.username,'score',r.score,'league',r.league,'week',r.week,'updated_at',r.updated_at);
  end if;
  insert into public.leaderboard as lb(user_id,username,score,league,week,updated_at)
    values(uid,name,0,coalesce(previous.league,'Tahta'),w,now())
    on conflict(user_id,week) do update set updated_at=lb.updated_at returning * into r;
  return jsonb_build_object('id',r.id,'user_id',r.user_id,'username',r.username,'score',r.score,'league',r.league,'week',r.week,'updated_at',r.updated_at);
end $$;
create or replace function public.lessogro_my_profile()
returns jsonb language plpgsql security definer set search_path='' as $$
declare name text; begin
  select username into name from public.leaderboard where user_id=auth.uid() order by week desc,updated_at desc limit 1;
  if name is null then return null; end if;
  return public.lessogro_claim_profile(name);
end $$;
create or replace function public.lessogro_my_rank(p_league text default null)
returns jsonb language sql stable security definer set search_path='' as $$
  with unique_players as(select distinct on (username) * from public.leaderboard
    where week=public.lessogro_current_week() order by username,score desc nulls last,updated_at desc,id asc),
  ranked as(select *,row_number() over(order by score desc nulls last,username asc) as rank
    from unique_players where p_league is null or league=p_league)
  select jsonb_build_object('id',id,'username',username,'score',score,'league',league,'week',week,'rank',rank)
    from ranked where user_id=auth.uid();
$$;
create or replace function public.lessogro_global_board(p_week date)
returns jsonb language sql stable security invoker set search_path='' as $$
  with unique_players as(select distinct on (username) * from public.leaderboard
    where week=coalesce(p_week,public.lessogro_current_week()) order by username,score desc nulls last,updated_at desc,id asc),
  ranked as(select id,username,score,league,week,updated_at,
    row_number() over(order by score desc nulls last,username asc) as rank
    from unique_players)
  select jsonb_build_object('players',count(*),'week',coalesce(p_week,public.lessogro_current_week()),'rows',coalesce(jsonb_agg(
    jsonb_build_object('id',id,'username',username,'score',score,'league',league,'week',week,'updated_at',updated_at,'rank',rank)
    order by rank),'[]'::jsonb)) from ranked;
$$;
create or replace function public.lessogro_global_board()
returns jsonb language sql stable security invoker set search_path='' as $$
  select public.lessogro_global_board(public.lessogro_current_week());
$$;
create or replace function public.lessogro_submit_round(p_username text,p_first integer,p_retry integer,p_total integer,p_client_id text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); r public.leaderboard%rowtype; receipt public.leaderboard_rounds%rowtype;
  w date:=public.lessogro_current_week(); pts integer; position bigint; duplicate boolean:=false;
begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501'; end if;
  if p_username is null or p_client_id is null or length(p_client_id) not between 6 and 128 then raise exception 'INVALID_ROUND'; end if;
  if p_total is null or p_first is null or p_retry is null or p_total not between 1 and 50
    or p_first<0 or p_retry<0 or p_first+p_retry>p_total then raise exception 'INVALID_ROUND'; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  select * into receipt from public.leaderboard_rounds where owner_id=uid and client_id=p_client_id;
  if found then w:=receipt.week; pts:=receipt.points; duplicate:=true;
  else
    perform public.lessogro_claim_profile(p_username);
    pts:=least(100,round((100.0/p_total)*(p_first+p_retry*0.48))::integer);
  end if;
  select * into r from public.leaderboard where user_id=uid and week=w for update;
  if not found or r.username<>lower(trim(p_username)) then raise exception 'PROFILE_REQUIRED'; end if;
  if not duplicate then
    insert into public.leaderboard_rounds(owner_id,client_id,points,week) values(uid,p_client_id,pts,w);
    update public.leaderboard as lb set score=coalesce(lb.score,0)+pts,updated_at=now()
      where lb.user_id=uid and lb.week=w returning * into r;
  end if;
  select count(*)+1 into position from (select distinct on (username) * from public.leaderboard
    where week=w order by username,score desc nulls last,updated_at desc,id asc) lb where lb.league=r.league
    and (coalesce(lb.score,0)>r.score or (coalesce(lb.score,0)=r.score and lb.username<r.username));
  return jsonb_build_object('rank',position,'points',pts,'score',r.score,'totalPoints',r.score,'league',r.league,'week',w,'duplicate',duplicate);
end $$;
revoke all on function public.lessogro_name_available(text),public.lessogro_claim_profile(text),
  public.lessogro_my_profile(),public.lessogro_my_rank(text),public.lessogro_submit_round(text,integer,integer,integer,text) from public,anon;
grant execute on function public.lessogro_name_available(text),public.lessogro_claim_profile(text),
  public.lessogro_my_profile(),public.lessogro_my_rank(text),public.lessogro_submit_round(text,integer,integer,integer,text) to authenticated;
revoke all on function public.lessogro_global_board(),public.lessogro_global_board(date),public.lessogro_current_week() from public;
grant execute on function public.lessogro_global_board(),public.lessogro_global_board(date),public.lessogro_current_week() to anon,authenticated;
do $$ begin
  if not exists(select 1 from pg_publication where pubname='supabase_realtime') then create publication supabase_realtime; end if;
  if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='leaderboard') then
    alter publication supabase_realtime add table public.leaderboard;
  end if;
end $$;
-- v22: kazanılan puan sunucuda atomik UPSERT ile eklenir.
-- İki cihaz aynı anda yazsa da toplam kaybolmaz; client_id yeniden gönderimi tekilleştirir.
create or replace function public.lessogro_save_score(
  p_username text,p_points integer,p_client_id text,p_week date default null,
  p_first integer default null,p_retry integer default null,p_total integer default null
)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); name text:=lower(trim(p_username));
  w date:=public.lessogro_current_week(); pts integer:=p_points; position bigint;
  r public.leaderboard%rowtype; receipt public.leaderboard_rounds%rowtype;
  duplicate boolean:=false;
begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501'; end if;
  if name is null or name !~ '^[a-z0-9_]{3,20}$' or p_client_id is null
    or length(p_client_id) not between 6 and 128 then raise exception 'INVALID_SCORE'; end if;
  if pts is null or pts not between 0 and 100 then raise exception 'INVALID_SCORE'; end if;
  if p_total is not null then
    if p_first is null or p_retry is null or p_total not between 1 and 50
      or p_first<0 or p_retry<0 or p_first+p_retry>p_total then raise exception 'INVALID_ROUND'; end if;
    -- Quiz puanı mevcut 100 / tam doğru / tekrar ağırlığı formülüyle hesaplanır.
    pts:=least(100,round((100.0/p_total)*(p_first+p_retry*0.48))::integer);
  elsif p_first is not null or p_retry is not null then raise exception 'INVALID_ROUND'; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  select * into receipt from public.leaderboard_rounds where owner_id=uid and client_id=p_client_id;
  if found then
    w:=receipt.week;pts:=receipt.points;duplicate:=true;
  else
    if p_week is not null and p_week<>w then raise exception 'EXPIRED_SCORE'; end if;
    perform public.lessogro_claim_profile(name);
    select * into r from public.leaderboard where user_id=uid and week=w;
    insert into public.leaderboard_rounds(owner_id,client_id,points,week) values(uid,p_client_id,pts,w);
    insert into public.leaderboard as lb(id,user_id,username,score,league,week,updated_at)
      values(r.id,uid,name,pts,coalesce(r.league,'Tahta'),w,now())
      on conflict(id) do update set
        score=least(2147483647,coalesce(lb.score,0)::bigint+pts),updated_at=now()
        where lb.user_id=uid and lb.week=w;
  end if;
  select * into r from public.leaderboard where user_id=uid and week=w;
  if not found or r.username<>name then raise exception 'PROFILE_REQUIRED'; end if;
  select count(*)+1 into position from (select distinct on (username) * from public.leaderboard
    where week=w order by username,score desc nulls last,updated_at desc,id asc) lb
    where lb.league=r.league and (coalesce(lb.score,0)>r.score or (coalesce(lb.score,0)=r.score and lb.username<r.username));
  return jsonb_build_object('username',r.username,'rank',position,'points',pts,'score',r.score,
    'totalPoints',r.score,'league',r.league,'week',w,'duplicate',duplicate);
end $$;
revoke all on function public.lessogro_save_score(text,integer,text,date,integer,integer,integer) from public,anon;
grant execute on function public.lessogro_save_score(text,integer,text,date,integer,integer,integer) to authenticated;
notify pgrst,'reload schema';
commit;
