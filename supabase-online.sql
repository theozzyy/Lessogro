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

-- v41: aynı transaction içinde güvenli puan kuralları.
-- Lessogro v41: aynı gerçek kullanıcı ve kalıcı test için yalnız en iyi puan farkı.
-- Supabase SQL Editor'da mevcut bulut lig şemasından SONRA tamamını çalıştırın.
-- Eski puanları/makbuzları silmez, haftalık sıralamayı ve profil claim akışını korur.
do $$ begin
  if to_regclass('public.leaderboard') is null or to_regclass('public.leaderboard_rounds') is null then
    raise exception 'LEAGUE_SCHEMA_REQUIRED';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('lessogro:test-score:v41',0));
  if to_regclass('public.lessogro_test_catalog') is not null
    and obj_description('public.lessogro_test_catalog'::regclass,'pg_class')
      is distinct from 'Lessogro v41 trusted test catalog' then
    raise exception 'TEST_CATALOG_REVIEW_REQUIRED';
  end if;
  if to_regclass('public.lessogro_test_best') is not null
    and obj_description('public.lessogro_test_best'::regclass,'pg_class')
      is distinct from 'Lessogro v41 global test score ceiling' then
    raise exception 'TEST_BEST_TABLE_REVIEW_REQUIRED';
  end if;
  if to_regclass('lessogro_private.score_migrations') is not null
    and obj_description('lessogro_private.score_migrations'::regclass,'pg_class')
      is distinct from 'Lessogro immutable score migration cutoffs' then
    raise exception 'SCORE_MIGRATION_CONFIG_REVIEW_REQUIRED';
  end if;
end $$;

create schema if not exists lessogro_private;
alter schema lessogro_private owner to postgres;
revoke all on schema lessogro_private from public,anon,authenticated;
create table if not exists lessogro_private.score_migrations (
  version text primary key,cutoff timestamptz not null default now()
);
comment on table lessogro_private.score_migrations is 'Lessogro immutable score migration cutoffs';
alter table lessogro_private.score_migrations owner to postgres;
revoke all on lessogro_private.score_migrations from public,anon,authenticated;
-- İlk kurulum zamanı değişmez; tekrar çalıştırma eski makbuz kapsamını genişletmez.
insert into lessogro_private.score_migrations(version) values('v41') on conflict(version) do nothing;

create table if not exists public.lessogro_test_catalog (
  test_id text primary key,kind text not null,max_points integer not null,total integer not null,
  constraint lessogro_test_catalog_shape check(
    (kind='lesson' and max_points=100 and total=5 and test_id like 'lesson:%')
    or (kind='quick' and max_points=10 and total=1 and test_id like 'quick:%')
  )
);
comment on table public.lessogro_test_catalog is 'Lessogro v41 trusted test catalog';
alter table public.lessogro_test_catalog owner to postgres;
alter table public.lessogro_test_catalog enable row level security;
revoke all on public.lessogro_test_catalog from public,anon,authenticated;
grant select on public.lessogro_test_catalog to anon,authenticated;
drop policy if exists lessogro_test_catalog_read on public.lessogro_test_catalog;
create policy lessogro_test_catalog_read on public.lessogro_test_catalog for select to anon,authenticated using(true);

-- V41_GENERATED_CATALOG_BEGIN
-- Mevcut StudyLessons / StudyBank kataloğu; istemci serbest testId oluşturamaz.
INSERT INTO public.lessogro_test_catalog (test_id,kind,max_points,total) VALUES
('lesson:tarih-sources-legacy-10010','lesson',100,5),
('lesson:tarih-sources-social-kronoloji','lesson',100,5),
('lesson:tarih-sources-social-tarih-kaynak-elestirisi','lesson',100,5),
('lesson:tarih-sources-social-fenike-alfabesi','lesson',100,5),
('lesson:tarih-ottoman-legacy-10000','lesson',100,5),
('lesson:tarih-ottoman-social-tahrir-defteri','lesson',100,5),
('lesson:tarih-ottoman-social-vakif','lesson',100,5),
('lesson:tarih-modern-legacy-10030','lesson',100,5),
('lesson:tarih-modern-social-tbmm-acilisi','lesson',100,5),
('lesson:tarih-modern-social-harf-devrimi','lesson',100,5),
('lesson:cografya-maps-legacy-10001','lesson',100,5),
('lesson:cografya-maps-social-harita-lejanti','lesson',100,5),
('lesson:cografya-maps-social-levha-tektonigi','lesson',100,5),
('lesson:cografya-maps-social-dolin','lesson',100,5),
('lesson:cografya-water-legacy-10011','lesson',100,5),
('lesson:cografya-water-legacy-10078','lesson',100,5),
('lesson:cografya-water-social-akifer','lesson',100,5),
('lesson:cografya-climate-legacy-10045','lesson',100,5),
('lesson:cografya-climate-social-fon','lesson',100,5),
('lesson:cografya-climate-social-mangrov','lesson',100,5),
('lesson:vatandaslik-state-legacy-10002','lesson',100,5),
('lesson:vatandaslik-state-social-yasama','lesson',100,5),
('lesson:vatandaslik-state-social-masumiyet','lesson',100,5),
('lesson:vatandaslik-participation-legacy-10062','lesson',100,5),
('lesson:vatandaslik-participation-social-dogrudan-demokrasi','lesson',100,5),
('lesson:vatandaslik-rights-social-insan-haklari-evrensel','lesson',100,5),
('lesson:vatandaslik-rights-social-hosgoru','lesson',100,5),
('lesson:vatandaslik-rights-social-kamu-yarari','lesson',100,5),
('lesson:muzecilik-collections-legacy-10039','lesson',100,5),
('lesson:muzecilik-collections-humanities-koleksiyon-deposu','lesson',100,5),
('lesson:muzecilik-collections-humanities-metadata','lesson',100,5),
('lesson:muzecilik-display-humanities-kurator','lesson',100,5),
('lesson:muzecilik-heritage-legacy-10003','lesson',100,5),
('lesson:muzecilik-heritage-humanities-arkeolojik-baglam','lesson',100,5),
('lesson:edebiyat-poetry-legacy-10092','lesson',100,5),
('lesson:edebiyat-poetry-humanities-didaktik-siir','lesson',100,5),
('lesson:edebiyat-narrative-humanities-alegori','lesson',100,5),
('lesson:edebiyat-narrative-humanities-bilinc-akisi','lesson',100,5),
('lesson:edebiyat-genres-legacy-10004','lesson',100,5),
('lesson:edebiyat-genres-legacy-10057','lesson',100,5),
('lesson:edebiyat-genres-humanities-fabl','lesson',100,5),
('lesson:psikoloji-memory-legacy-10018','lesson',100,5),
('lesson:psikoloji-memory-legacy-10102','lesson',100,5),
('lesson:psikoloji-memory-humanities-geri-getirme','lesson',100,5),
('lesson:psikoloji-memory-humanities-degisim-korlugu','lesson',100,5),
('lesson:psikoloji-learning-legacy-10005','lesson',100,5),
('lesson:psikoloji-learning-legacy-10101','lesson',100,5),
('lesson:psikoloji-research-legacy-10103','lesson',100,5),
('lesson:astronomi-solar-legacy-10015','lesson',100,5),
('lesson:astronomi-solar-legacy-10108','lesson',100,5),
('lesson:astronomi-solar-science-astronomi-gelgit','lesson',100,5),
('lesson:astronomi-solar-science-astronomi-ceres','lesson',100,5),
('lesson:astronomi-stars-legacy-10006','lesson',100,5),
('lesson:astronomi-stars-science-astronomi-yildiz-spektrum','lesson',100,5),
('lesson:astronomi-stars-science-astronomi-pulsar','lesson',100,5),
('lesson:astronomi-observations-legacy-10031','lesson',100,5),
('lesson:biyoloji-cells-legacy-10014','lesson',100,5),
('lesson:biyoloji-cells-science-biyoloji-ribozom','lesson',100,5),
('lesson:biyoloji-cells-science-biyoloji-fosfolipit-zar','lesson',100,5),
('lesson:biyoloji-genetics-legacy-10007','lesson',100,5),
('lesson:biyoloji-genetics-legacy-10114','lesson',100,5),
('lesson:biyoloji-living-legacy-10109','lesson',100,5),
('lesson:biyoloji-living-science-biyoloji-enerji-akisi','lesson',100,5),
('lesson:biyoloji-living-science-biyoloji-liken','lesson',100,5),
('lesson:sanat-materials-humanities-fresk','lesson',100,5),
('lesson:sanat-materials-humanities-lazur','lesson',100,5),
('lesson:sanat-materials-humanities-kuru-kazima','lesson',100,5),
('lesson:sanat-visual-humanities-negatif-alan','lesson',100,5),
('lesson:sanat-visual-humanities-pointilizm','lesson',100,5),
('lesson:sanat-history-legacy-10008','lesson',100,5),
('lesson:sanat-history-legacy-10116','lesson',100,5),
('lesson:felsefe-argument-humanities-mantik','lesson',100,5),
('lesson:felsefe-argument-humanities-ad-hominem','lesson',100,5),
('lesson:felsefe-knowledge-legacy-10009','lesson',100,5),
('lesson:felsefe-knowledge-legacy-10122','lesson',100,5),
('lesson:felsefe-knowledge-humanities-empirizm','lesson',100,5),
('lesson:felsefe-knowledge-humanities-ozgur-irade','lesson',100,5),
('lesson:felsefe-ethics-humanities-etik','lesson',100,5),
('lesson:fizik-mechanics-legacy-10125','lesson',100,5),
('lesson:fizik-mechanics-science-fizik-kinetik-enerji','lesson',100,5),
('lesson:fizik-mechanics-science-fizik-acisal-momentum','lesson',100,5),
('lesson:fizik-mechanics-science-fizik-bernoulli','lesson',100,5),
('lesson:fizik-waves-legacy-10012','lesson',100,5),
('lesson:fizik-waves-science-fizik-dalga-hizi','lesson',100,5),
('lesson:fizik-electric-legacy-10041','lesson',100,5),
('lesson:fizik-electric-science-fizik-paralel-devre','lesson',100,5),
('lesson:kimya-atoms-legacy-10033','lesson',100,5),
('lesson:kimya-atoms-legacy-10135','lesson',100,5),
('lesson:kimya-atoms-science-kimya-orbital','lesson',100,5),
('lesson:kimya-reactions-science-kimya-kutle-numarasi','lesson',100,5),
('lesson:kimya-reactions-science-kimya-ekzotermik','lesson',100,5),
('lesson:kimya-materials-legacy-10013','lesson',100,5),
('lesson:kimya-materials-science-kimya-kromatografi','lesson',100,5),
('lesson:matematik-numbers-legacy-10016','lesson',100,5),
('lesson:matematik-numbers-science-matematik-rasyonel','lesson',100,5),
('lesson:matematik-numbers-science-matematik-yuzde','lesson',100,5),
('lesson:matematik-numbers-science-matematik-kume-kesisim','lesson',100,5),
('lesson:matematik-geometry-legacy-10137','lesson',100,5),
('lesson:matematik-geometry-science-matematik-ucgen-alani','lesson',100,5),
('lesson:matematik-probability-science-matematik-tumleyen-olasilik','lesson',100,5),
('lesson:tip-circulation-legacy-10144','lesson',100,5),
('lesson:tip-circulation-science-tip-alyuvar-cekirdek','lesson',100,5),
('lesson:tip-organs-legacy-10040','lesson',100,5),
('lesson:tip-organs-science-tip-glomerulus','lesson',100,5),
('lesson:tip-nerves-legacy-10019','lesson',100,5),
('lesson:tip-nerves-science-tip-miyelin','lesson',100,5),
('lesson:tip-nerves-science-tip-vestibuler','lesson',100,5),
('lesson:muzik-sound-humanities-tempo','lesson',100,5),
('lesson:muzik-sound-humanities-tini','lesson',100,5),
('lesson:muzik-sound-humanities-kromatik-dizi','lesson',100,5),
('lesson:muzik-expression-legacy-10152','lesson',100,5),
('lesson:muzik-expression-humanities-diminuendo','lesson',100,5),
('lesson:muzik-instruments-legacy-10020','lesson',100,5),
('lesson:mimari-structure-legacy-10022','lesson',100,5),
('lesson:mimari-structure-humanities-konsol','lesson',100,5),
('lesson:mimari-spaces-legacy-10065','lesson',100,5),
('lesson:mimari-spaces-legacy-10158','lesson',100,5),
('lesson:mimari-spaces-humanities-revak','lesson',100,5),
('lesson:mimari-sustainability-humanities-rampa','lesson',100,5),
('lesson:teknoloji-software-legacy-10038','lesson',100,5),
('lesson:teknoloji-software-social-akis-semasi','lesson',100,5),
('lesson:teknoloji-software-social-mantik-ve','lesson',100,5),
('lesson:teknoloji-software-social-derleyici','lesson',100,5),
('lesson:teknoloji-networks-legacy-10064','lesson',100,5),
('lesson:teknoloji-networks-social-router','lesson',100,5),
('lesson:teknoloji-data-legacy-10162','lesson',100,5),
('lesson:teknoloji-data-social-kayipsiz-sikistirma','lesson',100,5),
('lesson:english-u1-l1','lesson',100,5),
('lesson:english-u1-l2','lesson',100,5),
('lesson:english-u2-l1','lesson',100,5),
('lesson:english-u2-l2','lesson',100,5),
('lesson:english-u3-l1','lesson',100,5),
('lesson:english-u3-l2','lesson',100,5),
('lesson:english-u4-l1','lesson',100,5),
('lesson:english-u4-l2','lesson',100,5),
('lesson:english-u5-l1','lesson',100,5),
('lesson:english-u5-l2','lesson',100,5),
('lesson:english-u6-l1','lesson',100,5),
('lesson:english-u6-l2','lesson',100,5),
('lesson:english-u7-l1','lesson',100,5),
('lesson:english-u7-l2','lesson',100,5),
('lesson:english-u8-l1','lesson',100,5),
('lesson:english-u8-l2','lesson',100,5),
('lesson:english-u9-l1','lesson',100,5),
('lesson:english-u9-l2','lesson',100,5),
('lesson:english-u10-l1','lesson',100,5),
('lesson:english-u10-l2','lesson',100,5),
('lesson:english-u11-l1','lesson',100,5),
('lesson:english-u11-l2','lesson',100,5),
('lesson:english-u12-l1','lesson',100,5),
('lesson:english-u12-l2','lesson',100,5),
('quick:legacy-10000','quick',10,1),
('quick:legacy-10001','quick',10,1),
('quick:legacy-10002','quick',10,1),
('quick:legacy-10003','quick',10,1),
('quick:legacy-10004','quick',10,1),
('quick:legacy-10005','quick',10,1),
('quick:legacy-10006','quick',10,1),
('quick:legacy-10007','quick',10,1),
('quick:legacy-10008','quick',10,1),
('quick:legacy-10009','quick',10,1),
('quick:legacy-10010','quick',10,1),
('quick:legacy-10011','quick',10,1),
('quick:legacy-10012','quick',10,1),
('quick:legacy-10013','quick',10,1),
('quick:legacy-10014','quick',10,1),
('quick:legacy-10015','quick',10,1),
('quick:legacy-10016','quick',10,1),
('quick:legacy-10017','quick',10,1),
('quick:legacy-10018','quick',10,1),
('quick:legacy-10019','quick',10,1),
('quick:legacy-10020','quick',10,1),
('quick:legacy-10021','quick',10,1),
('quick:legacy-10022','quick',10,1),
('quick:legacy-10023','quick',10,1),
('quick:legacy-10024','quick',10,1),
('quick:legacy-10025','quick',10,1),
('quick:legacy-10026','quick',10,1),
('quick:legacy-10027','quick',10,1),
('quick:legacy-10028','quick',10,1),
('quick:legacy-10029','quick',10,1),
('quick:legacy-10030','quick',10,1),
('quick:legacy-10031','quick',10,1),
('quick:legacy-10032','quick',10,1),
('quick:legacy-10033','quick',10,1),
('quick:legacy-10034','quick',10,1),
('quick:legacy-10035','quick',10,1),
('quick:legacy-10036','quick',10,1),
('quick:legacy-10037','quick',10,1),
('quick:legacy-10038','quick',10,1),
('quick:legacy-10039','quick',10,1),
('quick:legacy-10040','quick',10,1),
('quick:legacy-10041','quick',10,1),
('quick:legacy-10042','quick',10,1),
('quick:legacy-10043','quick',10,1),
('quick:legacy-10044','quick',10,1),
('quick:legacy-10045','quick',10,1),
('quick:legacy-10046','quick',10,1),
('quick:legacy-10047','quick',10,1),
('quick:legacy-10048','quick',10,1),
('quick:legacy-10049','quick',10,1),
('quick:legacy-10050','quick',10,1),
('quick:legacy-10051','quick',10,1),
('quick:legacy-10052','quick',10,1),
('quick:legacy-10053','quick',10,1),
('quick:legacy-10054','quick',10,1),
('quick:legacy-10055','quick',10,1),
('quick:legacy-10056','quick',10,1),
('quick:legacy-10057','quick',10,1),
('quick:legacy-10058','quick',10,1),
('quick:legacy-10059','quick',10,1),
('quick:legacy-10060','quick',10,1),
('quick:legacy-10061','quick',10,1),
('quick:legacy-10062','quick',10,1),
('quick:legacy-10063','quick',10,1),
('quick:legacy-10064','quick',10,1),
('quick:legacy-10065','quick',10,1),
('quick:legacy-10066','quick',10,1),
('quick:legacy-10067','quick',10,1),
('quick:legacy-10068','quick',10,1),
('quick:legacy-10069','quick',10,1),
('quick:legacy-10070','quick',10,1),
('quick:legacy-10071','quick',10,1),
('quick:legacy-10072','quick',10,1),
('quick:legacy-10073','quick',10,1),
('quick:legacy-10074','quick',10,1),
('quick:legacy-10075','quick',10,1),
('quick:legacy-10076','quick',10,1),
('quick:legacy-10077','quick',10,1),
('quick:legacy-10078','quick',10,1),
('quick:legacy-10079','quick',10,1),
('quick:legacy-10080','quick',10,1),
('quick:legacy-10081','quick',10,1),
('quick:legacy-10082','quick',10,1),
('quick:legacy-10083','quick',10,1),
('quick:legacy-10084','quick',10,1),
('quick:legacy-10085','quick',10,1),
('quick:legacy-10086','quick',10,1),
('quick:legacy-10087','quick',10,1),
('quick:legacy-10088','quick',10,1),
('quick:legacy-10089','quick',10,1),
('quick:legacy-10090','quick',10,1),
('quick:legacy-10091','quick',10,1),
('quick:legacy-10092','quick',10,1),
('quick:legacy-10093','quick',10,1),
('quick:legacy-10094','quick',10,1),
('quick:legacy-10095','quick',10,1),
('quick:legacy-10096','quick',10,1),
('quick:legacy-10097','quick',10,1),
('quick:legacy-10098','quick',10,1),
('quick:legacy-10099','quick',10,1),
('quick:legacy-10100','quick',10,1),
('quick:legacy-10101','quick',10,1),
('quick:legacy-10102','quick',10,1),
('quick:legacy-10103','quick',10,1),
('quick:legacy-10104','quick',10,1),
('quick:legacy-10105','quick',10,1),
('quick:legacy-10106','quick',10,1),
('quick:legacy-10107','quick',10,1),
('quick:legacy-10108','quick',10,1),
('quick:legacy-10109','quick',10,1),
('quick:legacy-10110','quick',10,1),
('quick:legacy-10111','quick',10,1),
('quick:legacy-10112','quick',10,1),
('quick:legacy-10113','quick',10,1),
('quick:legacy-10114','quick',10,1),
('quick:legacy-10115','quick',10,1),
('quick:legacy-10116','quick',10,1),
('quick:legacy-10117','quick',10,1),
('quick:legacy-10118','quick',10,1),
('quick:legacy-10119','quick',10,1),
('quick:legacy-10120','quick',10,1),
('quick:legacy-10121','quick',10,1),
('quick:legacy-10122','quick',10,1),
('quick:legacy-10123','quick',10,1),
('quick:legacy-10124','quick',10,1),
('quick:legacy-10125','quick',10,1),
('quick:legacy-10126','quick',10,1),
('quick:legacy-10127','quick',10,1),
('quick:legacy-10128','quick',10,1),
('quick:legacy-10129','quick',10,1),
('quick:legacy-10130','quick',10,1),
('quick:legacy-10131','quick',10,1),
('quick:legacy-10132','quick',10,1),
('quick:legacy-10133','quick',10,1),
('quick:legacy-10134','quick',10,1),
('quick:legacy-10135','quick',10,1),
('quick:legacy-10136','quick',10,1),
('quick:legacy-10137','quick',10,1),
('quick:legacy-10138','quick',10,1),
('quick:legacy-10139','quick',10,1),
('quick:legacy-10140','quick',10,1),
('quick:legacy-10141','quick',10,1),
('quick:legacy-10142','quick',10,1),
('quick:legacy-10143','quick',10,1),
('quick:legacy-10144','quick',10,1),
('quick:legacy-10145','quick',10,1),
('quick:legacy-10146','quick',10,1),
('quick:legacy-10147','quick',10,1),
('quick:legacy-10148','quick',10,1),
('quick:legacy-10149','quick',10,1),
('quick:legacy-10150','quick',10,1),
('quick:legacy-10151','quick',10,1),
('quick:legacy-10152','quick',10,1),
('quick:legacy-10153','quick',10,1),
('quick:legacy-10154','quick',10,1),
('quick:legacy-10155','quick',10,1),
('quick:legacy-10156','quick',10,1),
('quick:legacy-10157','quick',10,1),
('quick:legacy-10158','quick',10,1),
('quick:legacy-10159','quick',10,1),
('quick:legacy-10160','quick',10,1),
('quick:legacy-10161','quick',10,1),
('quick:legacy-10162','quick',10,1),
('quick:legacy-10163','quick',10,1),
('quick:legacy-10164','quick',10,1),
('quick:science-astronomi-astronomik-birim','quick',10,1),
('quick:science-astronomi-isik-yili','quick',10,1),
('quick:science-astronomi-yildiz-paralaksi','quick',10,1),
('quick:science-astronomi-ay-evreleri','quick',10,1),
('quick:science-astronomi-gunes-tutulmasi','quick',10,1),
('quick:science-astronomi-ay-tutulmasi','quick',10,1),
('quick:science-astronomi-kutlecekim-kilidi','quick',10,1),
('quick:science-astronomi-gelgit','quick',10,1),
('quick:science-astronomi-kuyrukluyildiz','quick',10,1),
('quick:science-astronomi-asteroit-kusagi','quick',10,1),
('quick:science-astronomi-kuiper-kusagi','quick',10,1),
('quick:science-astronomi-oort-bulutu','quick',10,1),
('quick:science-astronomi-ceres','quick',10,1),
('quick:science-astronomi-ganymede','quick',10,1),
('quick:science-astronomi-titan-atmosfer','quick',10,1),
('quick:science-astronomi-europa-okyanusu','quick',10,1),
('quick:science-astronomi-io-volkanlari','quick',10,1),
('quick:science-astronomi-efemeris-ekliptik','quick',10,1),
('quick:science-astronomi-kepler-ellips','quick',10,1),
('quick:science-astronomi-kepler-alan','quick',10,1),
('quick:science-astronomi-kozmolojik-kirmizi','quick',10,1),
('quick:science-astronomi-yildiz-spektrum','quick',10,1),
('quick:science-astronomi-yildiz-renkleri','quick',10,1),
('quick:science-astronomi-gunes-fuzyon','quick',10,1),
('quick:science-astronomi-beyaz-cuce','quick',10,1),
('quick:science-astronomi-notron-yildizi','quick',10,1),
('quick:science-astronomi-pulsar','quick',10,1),
('quick:science-astronomi-supernova','quick',10,1),
('quick:science-astronomi-bulutsu','quick',10,1),
('quick:science-astronomi-cift-yildiz','quick',10,1),
('quick:science-astronomi-otegezegen-gecis','quick',10,1),
('quick:science-astronomi-radyo-teleskop','quick',10,1),
('quick:science-astronomi-uyarlamali-optik','quick',10,1),
('quick:science-astronomi-kozmik-mikrodalga','quick',10,1),
('quick:science-astronomi-yorungede-serbest-dusus','quick',10,1),
('quick:science-biyoloji-ribozom','quick',10,1),
('quick:science-biyoloji-lizozom','quick',10,1),
('quick:science-biyoloji-golgi','quick',10,1),
('quick:science-biyoloji-granullu-er','quick',10,1),
('quick:science-biyoloji-bitki-duvari','quick',10,1),
('quick:science-biyoloji-fosfolipit-zar','quick',10,1),
('quick:science-biyoloji-prokaryot','quick',10,1),
('quick:science-biyoloji-osmoz','quick',10,1),
('quick:science-biyoloji-aktif-tasima','quick',10,1),
('quick:science-biyoloji-mitoz','quick',10,1),
('quick:science-biyoloji-mayoz','quick',10,1),
('quick:science-biyoloji-krossing-over','quick',10,1),
('quick:science-biyoloji-alel','quick',10,1),
('quick:science-biyoloji-kodon','quick',10,1),
('quick:science-biyoloji-transkripsiyon','quick',10,1),
('quick:science-biyoloji-enzim','quick',10,1),
('quick:science-biyoloji-denaturasyon','quick',10,1),
('quick:science-biyoloji-homeostazi','quick',10,1),
('quick:science-biyoloji-mutualizm','quick',10,1),
('quick:science-biyoloji-ayristiricilar','quick',10,1),
('quick:science-biyoloji-ureticiler','quick',10,1),
('quick:science-biyoloji-enerji-akisi','quick',10,1),
('quick:science-biyoloji-biyocesitlilik','quick',10,1),
('quick:science-biyoloji-virus-konak','quick',10,1),
('quick:science-biyoloji-bakteri-bolunme','quick',10,1),
('quick:science-biyoloji-mantar-kitin','quick',10,1),
('quick:science-biyoloji-liken','quick',10,1),
('quick:science-biyoloji-ksilem','quick',10,1),
('quick:science-biyoloji-floem','quick',10,1),
('quick:science-biyoloji-stoma','quick',10,1),
('quick:science-biyoloji-oksin-isik','quick',10,1),
('quick:science-biyoloji-tozlasma','quick',10,1),
('quick:science-biyoloji-kurbaga-baskalasim','quick',10,1),
('quick:science-biyoloji-eklembacakli','quick',10,1),
('quick:science-biyoloji-knidosit','quick',10,1),
('quick:science-fizik-ikinci-yasa','quick',10,1),
('quick:science-fizik-vektor','quick',10,1),
('quick:science-fizik-is','quick',10,1),
('quick:science-fizik-kinetik-enerji','quick',10,1),
('quick:science-fizik-potansiyel-enerji','quick',10,1),
('quick:science-fizik-hooke','quick',10,1),
('quick:science-fizik-enerji-korunumu','quick',10,1),
('quick:science-fizik-momentum','quick',10,1),
('quick:science-fizik-acisal-momentum','quick',10,1),
('quick:science-fizik-tork','quick',10,1),
('quick:science-fizik-basinc','quick',10,1),
('quick:science-fizik-pascal','quick',10,1),
('quick:science-fizik-kaldirma-kuvveti','quick',10,1),
('quick:science-fizik-bernoulli','quick',10,1),
('quick:science-fizik-isi-iletimi','quick',10,1),
('quick:science-fizik-isi-tasinimi','quick',10,1),
('quick:science-fizik-isil-isinim','quick',10,1),
('quick:science-fizik-oz-isi','quick',10,1),
('quick:science-fizik-gizli-isi','quick',10,1),
('quick:science-fizik-doppler','quick',10,1),
('quick:science-fizik-dalga-hizi','quick',10,1),
('quick:science-fizik-girisim','quick',10,1),
('quick:science-fizik-kirinim','quick',10,1),
('quick:science-fizik-polarizasyon','quick',10,1),
('quick:science-fizik-yansima','quick',10,1),
('quick:science-fizik-ince-kenarli-mercek','quick',10,1),
('quick:science-fizik-ohm','quick',10,1),
('quick:science-fizik-seri-devre','quick',10,1),
('quick:science-fizik-paralel-devre','quick',10,1),
('quick:science-fizik-manyetik-kuvvet','quick',10,1),
('quick:science-fizik-induksiyon','quick',10,1),
('quick:science-fizik-kondansator','quick',10,1),
('quick:science-fizik-transformator','quick',10,1),
('quick:science-fizik-fotoelektrik','quick',10,1),
('quick:science-fizik-yari-omur','quick',10,1),
('quick:science-kimya-atom-numarasi','quick',10,1),
('quick:science-kimya-kutle-numarasi','quick',10,1),
('quick:science-kimya-izotop','quick',10,1),
('quick:science-kimya-iyon','quick',10,1),
('quick:science-kimya-notr-atom','quick',10,1),
('quick:science-kimya-orbital','quick',10,1),
('quick:science-kimya-periyot','quick',10,1),
('quick:science-kimya-grup','quick',10,1),
('quick:science-kimya-iyonik-bag','quick',10,1),
('quick:science-kimya-kovalent-bag','quick',10,1),
('quick:science-kimya-metalik-bag','quick',10,1),
('quick:science-kimya-hidrojen-bagi','quick',10,1),
('quick:science-kimya-mol','quick',10,1),
('quick:science-kimya-molar-kutle','quick',10,1),
('quick:science-kimya-kutle-korunumu','quick',10,1),
('quick:science-kimya-denklestirme','quick',10,1),
('quick:science-kimya-ekzotermik','quick',10,1),
('quick:science-kimya-endotermik','quick',10,1),
('quick:science-kimya-dinamik-denge','quick',10,1),
('quick:science-kimya-le-chatelier','quick',10,1),
('quick:science-kimya-redoks','quick',10,1),
('quick:science-kimya-elektroliz','quick',10,1),
('quick:science-kimya-galvanik-hucre','quick',10,1),
('quick:science-kimya-elektrolit','quick',10,1),
('quick:science-kimya-doygun-cozelti','quick',10,1),
('quick:science-kimya-damitma','quick',10,1),
('quick:science-kimya-kromatografi','quick',10,1),
('quick:science-kimya-suzme','quick',10,1),
('quick:science-kimya-alasim','quick',10,1),
('quick:science-kimya-polimer','quick',10,1),
('quick:science-kimya-hidrokarbon','quick',10,1),
('quick:science-kimya-alkol-hidroksil','quick',10,1),
('quick:science-kimya-izomer','quick',10,1),
('quick:science-kimya-tampon','quick',10,1),
('quick:science-kimya-ideal-gaz','quick',10,1),
('quick:science-matematik-rasyonel','quick',10,1),
('quick:science-matematik-moduler-aritmetik','quick',10,1),
('quick:science-matematik-mutlak-deger','quick',10,1),
('quick:science-matematik-carpma-tersi','quick',10,1),
('quick:science-matematik-kesir-toplama','quick',10,1),
('quick:science-matematik-yuzde','quick',10,1),
('quick:science-matematik-dogru-oranti','quick',10,1),
('quick:science-matematik-ters-oranti','quick',10,1),
('quick:science-matematik-us-carpimi','quick',10,1),
('quick:science-matematik-logaritma','quick',10,1),
('quick:science-matematik-kume-kesisim','quick',10,1),
('quick:science-matematik-fonksiyon','quick',10,1),
('quick:science-matematik-birebir','quick',10,1),
('quick:science-matematik-diskriminant','quick',10,1),
('quick:science-matematik-egim','quick',10,1),
('quick:science-matematik-iki-nokta-uzaklik','quick',10,1),
('quick:science-matematik-ucgen-alani','quick',10,1),
('quick:science-matematik-benzerlik','quick',10,1),
('quick:science-matematik-daire-alani','quick',10,1),
('quick:science-matematik-yay-radyan','quick',10,1),
('quick:science-matematik-tumleyen-olasilik','quick',10,1),
('quick:science-matematik-bagimsiz-olay','quick',10,1),
('quick:science-matematik-aritmetik-ortalama','quick',10,1),
('quick:science-matematik-medyan','quick',10,1),
('quick:science-matematik-mod','quick',10,1),
('quick:science-matematik-varyans','quick',10,1),
('quick:science-matematik-permutasyon','quick',10,1),
('quick:science-matematik-kombinasyon','quick',10,1),
('quick:science-matematik-faktoriyel','quick',10,1),
('quick:science-matematik-asal-carpan','quick',10,1),
('quick:science-matematik-sanal-birim','quick',10,1),
('quick:science-matematik-turev','quick',10,1),
('quick:science-matematik-integral','quick',10,1),
('quick:science-matematik-limit','quick',10,1),
('quick:science-matematik-graf-derece','quick',10,1),
('quick:science-tip-alveol','quick',10,1),
('quick:science-tip-diyafram','quick',10,1),
('quick:science-tip-hemoglobin','quick',10,1),
('quick:science-tip-alyuvar-cekirdek','quick',10,1),
('quick:science-tip-akyuvar','quick',10,1),
('quick:science-tip-sinoatriyal-dugum','quick',10,1),
('quick:science-tip-kalp-kapaklari','quick',10,1),
('quick:science-tip-atardamar','quick',10,1),
('quick:science-tip-kucuk-dolasim','quick',10,1),
('quick:science-tip-kilcal-damar','quick',10,1),
('quick:science-tip-nefron','quick',10,1),
('quick:science-tip-glomerulus','quick',10,1),
('quick:science-tip-safra','quick',10,1),
('quick:science-tip-safra-kesesi','quick',10,1),
('quick:science-tip-villus','quick',10,1),
('quick:science-tip-peristaltizm','quick',10,1),
('quick:science-tip-pepsin','quick',10,1),
('quick:science-tip-tiroid-iyot','quick',10,1),
('quick:science-tip-adh','quick',10,1),
('quick:science-tip-hipotalamus','quick',10,1),
('quick:science-tip-beyincik','quick',10,1),
('quick:science-tip-refleks-yayi','quick',10,1),
('quick:science-tip-miyelin','quick',10,1),
('quick:science-tip-sinaps','quick',10,1),
('quick:science-tip-retina','quick',10,1),
('quick:science-tip-cubuk-koni','quick',10,1),
('quick:science-tip-koklea','quick',10,1),
('quick:science-tip-vestibuler','quick',10,1),
('quick:science-tip-kemik-iligi','quick',10,1),
('quick:science-tip-eklem-kikirdagi','quick',10,1),
('quick:science-tip-tendon','quick',10,1),
('quick:science-tip-ligament','quick',10,1),
('quick:science-tip-lenf-sistemi','quick',10,1),
('quick:science-tip-dalak','quick',10,1),
('quick:science-tip-kayan-filament','quick',10,1),
('quick:social-kronoloji','quick',10,1),
('quick:social-arkeoloji','quick',10,1),
('quick:social-birincil-kaynak','quick',10,1),
('quick:social-sozlu-tarih','quick',10,1),
('quick:social-tahrir-defteri','quick',10,1),
('quick:social-paleografi','quick',10,1),
('quick:social-tarih-kaynak-elestirisi','quick',10,1),
('quick:social-arkeolojik-katman','quick',10,1),
('quick:social-neolitik-tarim','quick',10,1),
('quick:social-vakanuvis','quick',10,1),
('quick:social-hattusa','quick',10,1),
('quick:social-rosetta','quick',10,1),
('quick:social-fenike-alfabesi','quick',10,1),
('quick:social-polis','quick',10,1),
('quick:social-roma-yollari','quick',10,1),
('quick:social-roma-su-kemeri','quick',10,1),
('quick:social-roma-senatosu','quick',10,1),
('quick:social-olimpia','quick',10,1),
('quick:social-iskenderiye-kutuphanesi','quick',10,1),
('quick:social-ipek-yolu','quick',10,1),
('quick:social-kervansaray','quick',10,1),
('quick:social-medrese','quick',10,1),
('quick:social-timar','quick',10,1),
('quick:social-vakif','quick',10,1),
('quick:social-lonca','quick',10,1),
('quick:social-narh','quick',10,1),
('quick:social-tanzimat','quick',10,1),
('quick:social-kanuniesasi','quick',10,1),
('quick:social-tbmm-acilisi','quick',10,1),
('quick:social-amasya-genelgesi','quick',10,1),
('quick:social-sivas-kongresi','quick',10,1),
('quick:social-mudanya','quick',10,1),
('quick:social-tevhid','quick',10,1),
('quick:social-harf-devrimi','quick',10,1),
('quick:social-sanayi-devrimi','quick',10,1),
('quick:social-feodalite','quick',10,1),
('quick:social-reform','quick',10,1),
('quick:social-gutenberg','quick',10,1),
('quick:social-diplomasi','quick',10,1),
('quick:social-takvim-kaynak','quick',10,1),
('quick:social-izohips','quick',10,1),
('quick:social-harita-lejanti','quick',10,1),
('quick:social-meridyen','quick',10,1),
('quick:social-yerel-saat','quick',10,1),
('quick:social-enlem','quick',10,1),
('quick:social-projeksiyon','quick',10,1),
('quick:social-levha-tektonigi','quick',10,1),
('quick:social-deprem-episantiri','quick',10,1),
('quick:social-fiziksel-ayrisma','quick',10,1),
('quick:social-erozyon','quick',10,1),
('quick:social-delta','quick',10,1),
('quick:social-menderes','quick',10,1),
('quick:social-su-bolumu','quick',10,1),
('quick:social-akifer','quick',10,1),
('quick:social-karst','quick',10,1),
('quick:social-dolin','quick',10,1),
('quick:social-sarkit','quick',10,1),
('quick:social-buzul-vadisi','quick',10,1),
('quick:social-moren','quick',10,1),
('quick:social-kumul','quick',10,1),
('quick:social-orografik-yagis','quick',10,1),
('quick:social-yagis-golgesi','quick',10,1),
('quick:social-muson','quick',10,1),
('quick:social-deniz-meltemi','quick',10,1),
('quick:social-fon','quick',10,1),
('quick:social-troposfer','quick',10,1),
('quick:social-hava-iklim','quick',10,1),
('quick:social-bagil-nem','quick',10,1),
('quick:social-ciy-noktasi','quick',10,1),
('quick:social-okyanus-akintisi','quick',10,1),
('quick:social-kita-sahanligi','quick',10,1),
('quick:social-deniz-tuzlulugu','quick',10,1),
('quick:social-mangrov','quick',10,1),
('quick:social-tundra','quick',10,1),
('quick:social-savan','quick',10,1),
('quick:social-akdeniz-iklimi','quick',10,1),
('quick:social-nufus-yogunlugu','quick',10,1),
('quick:social-goc-etkenleri','quick',10,1),
('quick:social-kentlesme','quick',10,1),
('quick:social-kapali-havza','quick',10,1),
('quick:social-egemenlik','quick',10,1),
('quick:social-yasama','quick',10,1),
('quick:social-bagimsiz-yargi','quick',10,1),
('quick:social-anayasa-ustunlugu','quick',10,1),
('quick:social-kanun-onunde-esitlik','quick',10,1),
('quick:social-adil-yargilanma','quick',10,1),
('quick:social-masumiyet','quick',10,1),
('quick:social-ceza-kanunilik','quick',10,1),
('quick:social-ceza-sahsilik','quick',10,1),
('quick:social-kanuni-hakim','quick',10,1),
('quick:social-demokrasi','quick',10,1),
('quick:social-temsili-demokrasi','quick',10,1),
('quick:social-dogrudan-demokrasi','quick',10,1),
('quick:social-referandum','quick',10,1),
('quick:social-gizli-oy','quick',10,1),
('quick:social-esit-oy','quick',10,1),
('quick:social-cogulculuk','quick',10,1),
('quick:social-azinlik-haklari','quick',10,1),
('quick:social-sivil-katilim','quick',10,1),
('quick:social-sivil-toplum','quick',10,1),
('quick:social-insan-haklari-evrensel','quick',10,1),
('quick:social-insan-onuru','quick',10,1),
('quick:social-haklar-bolunmez','quick',10,1),
('quick:social-ayrimcilik','quick',10,1),
('quick:social-ozgurluk-sorumluluk','quick',10,1),
('quick:social-hosgoru','quick',10,1),
('quick:social-ifade-ozgurlugu','quick',10,1),
('quick:social-bariscil-toplanma','quick',10,1),
('quick:social-kuvvetler-ayriligi','quick',10,1),
('quick:social-hukuk-devleti','quick',10,1),
('quick:social-hesap-verebilirlik','quick',10,1),
('quick:social-seffaflik','quick',10,1),
('quick:social-kamu-yarari','quick',10,1),
('quick:social-yerel-yonetim','quick',10,1),
('quick:social-kamu-butcesi','quick',10,1),
('quick:social-vergi-kamu','quick',10,1),
('quick:social-dilekce','quick',10,1),
('quick:social-arabuluculuk','quick',10,1),
('quick:social-erisilebilirlik','quick',10,1),
('quick:social-kamusal-muzakere','quick',10,1),
('quick:social-algoritma','quick',10,1),
('quick:social-akis-semasi','quick',10,1),
('quick:social-degisken','quick',10,1),
('quick:social-dongu','quick',10,1),
('quick:social-kosullu-ifade','quick',10,1),
('quick:social-ikili-sistem','quick',10,1),
('quick:social-mantik-ve','quick',10,1),
('quick:social-ram','quick',10,1),
('quick:social-rom','quick',10,1),
('quick:social-ssd','quick',10,1),
('quick:social-isletim-sistemi','quick',10,1),
('quick:social-derleyici','quick',10,1),
('quick:social-hata-ayiklama','quick',10,1),
('quick:social-api','quick',10,1),
('quick:social-dns','quick',10,1),
('quick:social-ip-adresi','quick',10,1),
('quick:social-router','quick',10,1),
('quick:social-lan','quick',10,1),
('quick:social-gecikme','quick',10,1),
('quick:social-bant-genisligi','quick',10,1),
('quick:social-wifi','quick',10,1),
('quick:social-fiber','quick',10,1),
('quick:social-usb','quick',10,1),
('quick:social-bluetooth','quick',10,1),
('quick:social-qr','quick',10,1),
('quick:social-piksel','quick',10,1),
('quick:social-vektor','quick',10,1),
('quick:social-rgb','quick',10,1),
('quick:social-kayipsiz-sikistirma','quick',10,1),
('quick:social-kayipli-sikistirma','quick',10,1),
('quick:social-yedekleme','quick',10,1),
('quick:social-oltalama','quick',10,1),
('quick:social-mfa','quick',10,1),
('quick:social-hash','quick',10,1),
('quick:social-sifreleme','quick',10,1),
('quick:social-acik-kaynak','quick',10,1),
('quick:social-surum-kontrolu','quick',10,1),
('quick:social-veritabani-anahtar','quick',10,1),
('quick:social-gps','quick',10,1),
('quick:social-uc-boyutlu-baski','quick',10,1),
('quick:humanities-epik-siir','quick',10,1),
('quick:humanities-lirik-siir','quick',10,1),
('quick:humanities-pastoral-siir','quick',10,1),
('quick:humanities-didaktik-siir','quick',10,1),
('quick:humanities-satirik-siir','quick',10,1),
('quick:humanities-sone-bicimi','quick',10,1),
('quick:humanities-haiku-gelenegi','quick',10,1),
('quick:humanities-akrostis','quick',10,1),
('quick:humanities-aliterasyon','quick',10,1),
('quick:humanities-asonans','quick',10,1),
('quick:humanities-alegori','quick',10,1),
('quick:humanities-ironi','quick',10,1),
('quick:humanities-tesbih','quick',10,1),
('quick:humanities-teshis','quick',10,1),
('quick:humanities-mubalaga','quick',10,1),
('quick:humanities-bilinc-akisi','quick',10,1),
('quick:humanities-ic-monolog','quick',10,1),
('quick:humanities-hakim-anlatici','quick',10,1),
('quick:humanities-kahraman-anlatici','quick',10,1),
('quick:humanities-cerceve-hikaye','quick',10,1),
('quick:humanities-geriye-donus','quick',10,1),
('quick:humanities-onceden-sezdirme','quick',10,1),
('quick:humanities-fabl','quick',10,1),
('quick:humanities-ani-turu','quick',10,1),
('quick:humanities-biyografi','quick',10,1),
('quick:humanities-gezi-yazisi','quick',10,1),
('quick:humanities-gunluk-turu','quick',10,1),
('quick:humanities-deneme-turu','quick',10,1),
('quick:humanities-tragedya','quick',10,1),
('quick:humanities-serbest-nazim','quick',10,1),
('quick:humanities-fresk','quick',10,1),
('quick:humanities-mozaik','quick',10,1),
('quick:humanities-vitray','quick',10,1),
('quick:humanities-suluboya','quick',10,1),
('quick:humanities-tempera','quick',10,1),
('quick:humanities-lazur','quick',10,1),
('quick:humanities-impasto','quick',10,1),
('quick:humanities-kolaj','quick',10,1),
('quick:humanities-asamblaj','quick',10,1),
('quick:humanities-rolyef','quick',10,1),
('quick:humanities-negatif-alan','quick',10,1),
('quick:humanities-lineer-perspektif','quick',10,1),
('quick:humanities-atmosferik-perspektif','quick',10,1),
('quick:humanities-chiaroscuro','quick',10,1),
('quick:humanities-sfumato','quick',10,1),
('quick:humanities-pointilizm','quick',10,1),
('quick:humanities-tamamlayici-renk','quick',10,1),
('quick:humanities-doygunluk','quick',10,1),
('quick:humanities-natürmort','quick',10,1),
('quick:humanities-peyzaj','quick',10,1),
('quick:humanities-otoportre','quick',10,1),
('quick:humanities-kuru-kazima','quick',10,1),
('quick:humanities-asitli-oyma','quick',10,1),
('quick:humanities-ahsap-baski','quick',10,1),
('quick:humanities-litografi','quick',10,1),
('quick:humanities-serigrafi','quick',10,1),
('quick:humanities-kaligrafi','quick',10,1),
('quick:humanities-ebru','quick',10,1),
('quick:humanities-enstalasyon','quick',10,1),
('quick:humanities-kontrapposto','quick',10,1),
('quick:humanities-epistemoloji','quick',10,1),
('quick:humanities-ontoloji','quick',10,1),
('quick:humanities-etik','quick',10,1),
('quick:humanities-estetik','quick',10,1),
('quick:humanities-mantik','quick',10,1),
('quick:humanities-tumdengelim','quick',10,1),
('quick:humanities-tumevarim','quick',10,1),
('quick:humanities-gecerli-arguman','quick',10,1),
('quick:humanities-saglam-arguman','quick',10,1),
('quick:humanities-ad-hominem','quick',10,1),
('quick:humanities-saman-adam','quick',10,1),
('quick:humanities-yanlis-ikilem','quick',10,1),
('quick:humanities-dairesel-akil-yurutme','quick',10,1),
('quick:humanities-kanit-yuku','quick',10,1),
('quick:humanities-ockham','quick',10,1),
('quick:humanities-empirizm','quick',10,1),
('quick:humanities-rasyonalizm','quick',10,1),
('quick:humanities-suphecilik','quick',10,1),
('quick:humanities-pragmatizm','quick',10,1),
('quick:humanities-faydacilik','quick',10,1),
('quick:humanities-odev-etigi','quick',10,1),
('quick:humanities-erdem-etigi','quick',10,1),
('quick:humanities-kategorik-buyruk','quick',10,1),
('quick:humanities-determinizm','quick',10,1),
('quick:humanities-ozgur-irade','quick',10,1),
('quick:humanities-dualizm','quick',10,1),
('quick:humanities-monizm','quick',10,1),
('quick:humanities-fenomenoloji','quick',10,1),
('quick:humanities-varolusculuk','quick',10,1),
('quick:humanities-dusunce-deneyi','quick',10,1),
('quick:humanities-calisma-bellegi','quick',10,1),
('quick:humanities-episodik-bellek','quick',10,1),
('quick:humanities-anlamsal-bellek','quick',10,1),
('quick:humanities-islemsel-bellek','quick',10,1),
('quick:humanities-geri-getirme','quick',10,1),
('quick:humanities-gruplama','quick',10,1),
('quick:humanities-proaktif-girisim','quick',10,1),
('quick:humanities-secici-dikkat','quick',10,1),
('quick:humanities-bolunmus-dikkat','quick',10,1),
('quick:humanities-degisim-korlugu','quick',10,1),
('quick:humanities-habituasyon','quick',10,1),
('quick:humanities-olumlu-pekistirme','quick',10,1),
('quick:humanities-olumsuz-pekistirme','quick',10,1),
('quick:humanities-sonme','quick',10,1),
('quick:humanities-gozlemsel-ogrenme','quick',10,1),
('quick:humanities-oz-yeterlik','quick',10,1),
('quick:humanities-icsel-gudulenme','quick',10,1),
('quick:humanities-ustbilis','quick',10,1),
('quick:humanities-bilissel-yuk','quick',10,1),
('quick:humanities-dogrulama-yanliligi','quick',10,1),
('quick:humanities-erisilebilirlik','quick',10,1),
('quick:humanities-capalama','quick',10,1),
('quick:humanities-korelasyon','quick',10,1),
('quick:humanities-rastgele-atama','quick',10,1),
('quick:humanities-kontrol-grubu','quick',10,1),
('quick:humanities-guvenirlik','quick',10,1),
('quick:humanities-gecerlik','quick',10,1),
('quick:humanities-operasyonel-tanim','quick',10,1),
('quick:humanities-bilgilendirilmis-onam','quick',10,1),
('quick:humanities-bagimsiz-degisken','quick',10,1),
('quick:humanities-provenans','quick',10,1),
('quick:humanities-kurator','quick',10,1),
('quick:humanities-muzeoloji','quick',10,1),
('quick:humanities-muzeografi','quick',10,1),
('quick:humanities-koleksiyon-deposu','quick',10,1),
('quick:humanities-gecici-sergi','quick',10,1),
('quick:humanities-eser-odunc','quick',10,1),
('quick:humanities-durum-raporu','quick',10,1),
('quick:humanities-dijitallestirme','quick',10,1),
('quick:humanities-arkeolojik-baglam','quick',10,1),
('quick:humanities-in-situ','quick',10,1),
('quick:humanities-replika','quick',10,1),
('quick:humanities-diorama','quick',10,1),
('quick:humanities-dokunsal-kopya','quick',10,1),
('quick:humanities-sesli-betimleme','quick',10,1),
('quick:humanities-metadata','quick',10,1),
('quick:humanities-eser-etiketi','quick',10,1),
('quick:humanities-uv-filtre','quick',10,1),
('quick:humanities-isik-dozu','quick',10,1),
('quick:humanities-zararli-izleme','quick',10,1),
('quick:humanities-eser-destegi','quick',10,1),
('quick:humanities-ekomuze','quick',10,1),
('quick:humanities-acik-hava-muzesi','quick',10,1),
('quick:humanities-doga-tarihi','quick',10,1),
('quick:humanities-etnografya','quick',10,1),
('quick:humanities-etkilesimli-sergi','quick',10,1),
('quick:humanities-numizmatik','quick',10,1),
('quick:humanities-epigrafi','quick',10,1),
('quick:humanities-paleontoloji','quick',10,1),
('quick:humanities-somut-olmayan-miras','quick',10,1),
('quick:humanities-tempo','quick',10,1),
('quick:humanities-ritim','quick',10,1),
('quick:humanities-olcu','quick',10,1),
('quick:humanities-melodi','quick',10,1),
('quick:humanities-armoni','quick',10,1),
('quick:humanities-tini','quick',10,1),
('quick:humanities-oktav','quick',10,1),
('quick:humanities-yarim-ses','quick',10,1),
('quick:humanities-major-dizi','quick',10,1),
('quick:humanities-pentatonik','quick',10,1),
('quick:humanities-kromatik-dizi','quick',10,1),
('quick:humanities-monofoni','quick',10,1),
('quick:humanities-polifoni','quick',10,1),
('quick:humanities-homofoni','quick',10,1),
('quick:humanities-kanon','quick',10,1),
('quick:humanities-fug','quick',10,1),
('quick:humanities-senkop','quick',10,1),
('quick:humanities-staccato','quick',10,1),
('quick:humanities-legato','quick',10,1),
('quick:humanities-crescendo','quick',10,1),
('quick:humanities-diminuendo','quick',10,1),
('quick:humanities-fermata','quick',10,1),
('quick:humanities-sus-isareti','quick',10,1),
('quick:humanities-anahtar','quick',10,1),
('quick:humanities-transpozisyon','quick',10,1),
('quick:humanities-tremolo','quick',10,1),
('quick:humanities-klavsen','quick',10,1),
('quick:humanities-klarnet-kamis','quick',10,1),
('quick:humanities-makam','quick',10,1),
('quick:humanities-usul','quick',10,1),
('quick:humanities-kat-plani','quick',10,1),
('quick:humanities-cephe-cizimi','quick',10,1),
('quick:humanities-mimari-kesit','quick',10,1),
('quick:humanities-olcek','quick',10,1),
('quick:humanities-konsol','quick',10,1),
('quick:humanities-tasiyici-duvar','quick',10,1),
('quick:humanities-giydirme-cephe','quick',10,1),
('quick:humanities-kubbe','quick',10,1),
('quick:humanities-besik-tonoz','quick',10,1),
('quick:humanities-capraz-tonoz','quick',10,1),
('quick:humanities-pandantif','quick',10,1),
('quick:humanities-oculus','quick',10,1),
('quick:humanities-atrium','quick',10,1),
('quick:humanities-avlu','quick',10,1),
('quick:humanities-eyvan','quick',10,1),
('quick:humanities-revak','quick',10,1),
('quick:humanities-pilaster','quick',10,1),
('quick:humanities-sutun-basligi','quick',10,1),
('quick:humanities-kilit-tasi','quick',10,1),
('quick:humanities-lento','quick',10,1),
('quick:humanities-rampa','quick',10,1),
('quick:humanities-capraz-havalandirma','quick',10,1),
('quick:humanities-gunes-kirici','quick',10,1),
('quick:humanities-yesil-cati','quick',10,1),
('quick:humanities-pasif-gunes','quick',10,1),
('quick:humanities-yeniden-islevlendirme','quick',10,1),
('quick:humanities-bauhaus','quick',10,1),
('quick:humanities-brutalizm','quick',10,1),
('quick:humanities-moduler-tasarim','quick',10,1),
('quick:humanities-yerel-mimari','quick',10,1),
('quick:english-hello','quick',10,1),
('quick:english-good-morning','quick',10,1),
('quick:english-good-night','quick',10,1),
('quick:english-thank-you','quick',10,1),
('quick:english-please','quick',10,1),
('quick:english-subject-i','quick',10,1),
('quick:english-subject-she','quick',10,1),
('quick:english-subject-they','quick',10,1),
('quick:english-subject-we','quick',10,1),
('quick:english-subject-you','quick',10,1),
('quick:english-be-am','quick',10,1),
('quick:english-be-is','quick',10,1),
('quick:english-be-are','quick',10,1),
('quick:english-be-negative','quick',10,1),
('quick:english-be-question','quick',10,1),
('quick:english-possessive-my','quick',10,1),
('quick:english-possessive-your','quick',10,1),
('quick:english-possessive-his','quick',10,1),
('quick:english-possessive-our','quick',10,1),
('quick:english-possessive-its','quick',10,1),
('quick:english-article-a','quick',10,1),
('quick:english-article-an','quick',10,1),
('quick:english-article-hour','quick',10,1),
('quick:english-article-the','quick',10,1),
('quick:english-plural-books','quick',10,1),
('quick:english-plural-boxes','quick',10,1),
('quick:english-plural-children','quick',10,1),
('quick:english-plural-women','quick',10,1),
('quick:english-quantity-many','quick',10,1),
('quick:english-quantity-much','quick',10,1),
('quick:english-simple-drinks','quick',10,1),
('quick:english-simple-goes','quick',10,1),
('quick:english-simple-studies','quick',10,1),
('quick:english-simple-do-question','quick',10,1),
('quick:english-simple-does-question','quick',10,1),
('quick:english-simple-dont','quick',10,1),
('quick:english-simple-doesnt','quick',10,1),
('quick:english-simple-usually','quick',10,1),
('quick:english-simple-never','quick',10,1),
('quick:english-simple-has','quick',10,1),
('quick:english-continuous-am','quick',10,1),
('quick:english-continuous-is','quick',10,1),
('quick:english-continuous-are','quick',10,1),
('quick:english-continuous-running','quick',10,1),
('quick:english-continuous-making','quick',10,1),
('quick:english-continuous-lying','quick',10,1),
('quick:english-continuous-question','quick',10,1),
('quick:english-continuous-negative','quick',10,1),
('quick:english-continuous-now','quick',10,1),
('quick:english-continuous-habit-contrast','quick',10,1),
('quick:english-past-walked','quick',10,1),
('quick:english-past-watched','quick',10,1),
('quick:english-past-went','quick',10,1),
('quick:english-past-bought','quick',10,1),
('quick:english-past-had','quick',10,1),
('quick:english-past-was','quick',10,1),
('quick:english-past-were','quick',10,1),
('quick:english-past-did-question','quick',10,1),
('quick:english-past-didnt','quick',10,1),
('quick:english-past-yesterday','quick',10,1),
('quick:english-future-going-to','quick',10,1),
('quick:english-future-will-offer','quick',10,1),
('quick:english-future-will-promise','quick',10,1),
('quick:english-future-wont','quick',10,1),
('quick:english-future-will-question','quick',10,1),
('quick:english-future-arrangement','quick',10,1),
('quick:english-future-schedule','quick',10,1),
('quick:english-future-evidence','quick',10,1),
('quick:english-future-tomorrow','quick',10,1),
('quick:english-future-time-clause','quick',10,1),
('quick:english-modal-can','quick',10,1),
('quick:english-modal-cant','quick',10,1),
('quick:english-modal-could-past','quick',10,1),
('quick:english-modal-should','quick',10,1),
('quick:english-modal-shouldnt','quick',10,1),
('quick:english-modal-must','quick',10,1),
('quick:english-modal-mustnt','quick',10,1),
('quick:english-modal-no-obligation','quick',10,1),
('quick:english-modal-may','quick',10,1),
('quick:english-modal-might','quick',10,1),
('quick:english-preposition-in','quick',10,1),
('quick:english-preposition-on','quick',10,1),
('quick:english-preposition-at-place','quick',10,1),
('quick:english-preposition-under','quick',10,1),
('quick:english-preposition-between','quick',10,1),
('quick:english-preposition-next-to','quick',10,1),
('quick:english-preposition-front','quick',10,1),
('quick:english-preposition-at-time','quick',10,1),
('quick:english-preposition-on-day','quick',10,1),
('quick:english-preposition-in-month','quick',10,1),
('quick:english-comparative-taller','quick',10,1),
('quick:english-comparative-bigger','quick',10,1),
('quick:english-comparative-cheaper','quick',10,1),
('quick:english-comparative-more-interesting','quick',10,1),
('quick:english-comparative-better','quick',10,1),
('quick:english-comparative-worse','quick',10,1),
('quick:english-comparative-than','quick',10,1),
('quick:english-superlative-tallest','quick',10,1),
('quick:english-superlative-most','quick',10,1),
('quick:english-equal-as','quick',10,1),
('quick:english-vocab-receipt','quick',10,1),
('quick:english-vocab-recipe','quick',10,1),
('quick:english-vocab-borrow','quick',10,1),
('quick:english-vocab-lend','quick',10,1),
('quick:english-vocab-appointment','quick',10,1),
('quick:english-vocab-ingredients','quick',10,1),
('quick:english-vocab-platform','quick',10,1),
('quick:english-vocab-luggage','quick',10,1),
('quick:english-vocab-turn-left','quick',10,1),
('quick:english-vocab-excuse-me','quick',10,1),
('quick:english-perfect-have','quick',10,1),
('quick:english-perfect-has','quick',10,1),
('quick:english-perfect-since','quick',10,1),
('quick:english-perfect-for','quick',10,1),
('quick:english-conditional-first','quick',10,1),
('quick:english-conditional-zero','quick',10,1),
('quick:english-link-because','quick',10,1),
('quick:english-link-although','quick',10,1),
('quick:english-link-unless','quick',10,1),
('quick:english-link-who','quick',10,1)
ON CONFLICT (test_id) DO NOTHING;
-- V41_GENERATED_CATALOG_END

create table if not exists public.lessogro_test_best (
  owner_id uuid not null references auth.users(id) on delete cascade,
  test_id text not null references public.lessogro_test_catalog(test_id),
  best_points integer not null default 0 check(best_points between 0 and 100),
  best_attempt integer not null default 0 check(best_attempt between 0 and 100),
  legacy_floor integer not null default 0 check(legacy_floor between 0 and 100),
  updated_at timestamptz not null default now(),
  primary key(owner_id,test_id)
);
comment on table public.lessogro_test_best is 'Lessogro v41 global test score ceiling';
alter table public.lessogro_test_best owner to postgres;
alter table public.lessogro_test_best enable row level security;
revoke all on public.lessogro_test_best from public,anon,authenticated;
grant select on public.lessogro_test_best to authenticated;
drop policy if exists lessogro_test_best_own_read on public.lessogro_test_best;
create policy lessogro_test_best_own_read on public.lessogro_test_best for select to authenticated
  using(owner_id=(select auth.uid()));

-- Eski makbuzlar NULL test_id olarak korunur; toplamları testlere tahminle dağıtılmaz.
alter table public.leaderboard_rounds add column if not exists test_id text;
alter table public.leaderboard_rounds add column if not exists attempt_points integer;
alter table public.leaderboard_rounds add column if not exists previous_best integer;
alter table public.leaderboard_rounds add column if not exists best_points integer;
alter table public.leaderboard_rounds add column if not exists "first" integer;
alter table public.leaderboard_rounds add column if not exists "retry" integer;
alter table public.leaderboard_rounds add column if not exists "total" integer;
alter table public.leaderboard_rounds add column if not exists score_mode text;
revoke all on public.leaderboard_rounds from public,anon,authenticated;
create index if not exists lessogro_rounds_test_history on public.leaderboard_rounds(owner_id,test_id);

-- Yalnız zaten sunucuda test kimliği taşıyan ve katalogda bulunan kayıtları kullan.
-- V41 makbuzunda points delta'dır: tam deneme puanı için attempt_points kullanılır.
-- Makbuzdaki doğrulanmış best_points de korunur: best tablosu yeniden kurulsa bile
-- önceki bir yüksek puan tabanı kaybolup aynı test tekrar ödül üretemez.
with known_receipts as (
  select r.owner_id,r.test_id,
    case when r.attempt_points between 0 and c.max_points then r.attempt_points
      when r.attempt_points is null and r.points between 0 and c.max_points then r.points
      else 0 end as attempt,
    case when r.best_points between 0 and c.max_points then r.best_points else 0 end as recorded_best
  from public.leaderboard_rounds r join public.lessogro_test_catalog c on c.test_id=r.test_id
  join auth.users u on u.id=r.owner_id
  where r.attempt_points between 0 and c.max_points
    or (r.attempt_points is null and r.points between 0 and c.max_points)
    or r.best_points between 0 and c.max_points
), known_highwater as (
  select owner_id,test_id,max(greatest(attempt,recorded_best)) as best_points,
    max(attempt) as best_attempt from known_receipts group by owner_id,test_id
)
insert into public.lessogro_test_best(owner_id,test_id,best_points,best_attempt,legacy_floor)
select owner_id,test_id,best_points,best_attempt,
  case when best_points>best_attempt then best_points else 0 end from known_highwater
on conflict(owner_id,test_id) do update set
  best_points=greatest(public.lessogro_test_best.best_points,excluded.best_points),
  best_attempt=greatest(public.lessogro_test_best.best_attempt,excluded.best_attempt),
  legacy_floor=greatest(public.lessogro_test_best.legacy_floor,excluded.legacy_floor);

-- Tablo yetkileri yanında daha önce verilmiş kolon UPDATE/INSERT yetkilerini de kapat.
revoke all on public.leaderboard from public,anon,authenticated;
grant select on public.leaderboard to anon,authenticated;
do $$ declare columns text; relation_name text; begin
  foreach relation_name in array array['leaderboard','leaderboard_rounds','lessogro_test_best','lessogro_test_catalog'] loop
    select string_agg(quote_ident(attname),',') into columns from pg_attribute
      where attrelid=('public.'||relation_name)::regclass and attnum>0 and not attisdropped;
    execute format('revoke insert(%s),update(%s),references(%s) on table public.%I from public,anon,authenticated',
      columns,columns,columns,relation_name);
  end loop;
end $$;
-- Gelecekte yanlışlıkla tablo DML grant verilse bile istemci ham skor yazamaz.
-- Profil/puan RPC'leri security definer olarak kendi doğrulanmış yazma yolunu kullanır.
drop policy if exists lessogro_score_insert_rpc_only on public.leaderboard;
create policy lessogro_score_insert_rpc_only on public.leaderboard as restrictive
  for insert to authenticated with check(false);
drop policy if exists lessogro_score_update_rpc_only on public.leaderboard;
create policy lessogro_score_update_rpc_only on public.leaderboard as restrictive
  for update to authenticated using(false) with check(false);
drop policy if exists lessogro_score_delete_rpc_only on public.leaderboard;
create policy lessogro_score_delete_rpc_only on public.leaderboard as restrictive
  for delete to authenticated using(false);

-- Aynı makbuzun tekrar cevabında yeni yazma yapılmaz. Gecikmiş cevap güncel best'i düşürmez.
create or replace function lessogro_private.test_score_response(p_uid uuid,p_client_id text,p_duplicate boolean)
returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare receipt public.leaderboard_rounds%rowtype; r public.leaderboard%rowtype;
  position bigint; current_best integer; floor_points integer; real_best integer;
begin
  select * into receipt from public.leaderboard_rounds where owner_id=p_uid and client_id=p_client_id;
  if not found then raise exception 'TEST_ID_REQUIRED'; end if;
  select * into r from public.leaderboard where user_id=p_uid and week=receipt.week;
  if not found then raise exception 'PROFILE_REQUIRED'; end if;
  if receipt.test_id is not null then
    select b.best_points,b.legacy_floor,b.best_attempt into current_best,floor_points,real_best
      from public.lessogro_test_best b where b.owner_id=p_uid and b.test_id=receipt.test_id;
    current_best:=greatest(coalesce(current_best,0),coalesce(receipt.best_points,receipt.attempt_points,0));
  end if;
  select count(*)+1 into position from (select distinct on (username) * from public.leaderboard
    where week=receipt.week order by username,score desc nulls last,updated_at desc,id asc) lb
    where lb.league=r.league and (coalesce(lb.score,0)>r.score or (coalesce(lb.score,0)=r.score and lb.username<r.username));
  return jsonb_build_object('username',r.username,'ownerId',p_uid,'clientId',receipt.client_id,
    'testId',receipt.test_id,'attemptPoints',receipt.attempt_points,'previousBest',receipt.previous_best,
    'bestPoints',current_best,'bestAttemptPoints',real_best,'legacyFloor',floor_points,
    'points',receipt.points,'delta',receipt.points,'appliedPoints',case when p_duplicate then 0 else receipt.points end,
    'score',r.score,'totalPoints',r.score,'league',r.league,'week',receipt.week,
    'rank',position,'duplicate',p_duplicate,'legacy',receipt.test_id is null);
end $$;
alter function lessogro_private.test_score_response(uuid,text,boolean) owner to postgres;
revoke all on function lessogro_private.test_score_response(uuid,text,boolean) from public,anon,authenticated;

create or replace function public.lessogro_get_test_best(p_test_id text)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare uid uuid:=auth.uid(); b public.lessogro_test_best%rowtype;
begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501'; end if;
  if not exists(select 1 from public.lessogro_test_catalog where test_id=p_test_id) then raise exception 'INVALID_TEST_ID'; end if;
  select * into b from public.lessogro_test_best where owner_id=uid and test_id=p_test_id;
  return jsonb_build_object('ownerId',uid,'testId',p_test_id,'bestPoints',coalesce(b.best_points,0),
    'bestAttemptPoints',coalesce(b.best_attempt,0),'legacyFloor',coalesce(b.legacy_floor,0));
end $$;
alter function public.lessogro_get_test_best(text) owner to postgres;
revoke all on function public.lessogro_get_test_best(text) from public,anon,authenticated;
grant execute on function public.lessogro_get_test_best(text) to authenticated;

create or replace function public.lessogro_submit_test(
  p_username text,p_test_id text,p_client_id text,p_points integer,p_week date default null,
  p_first integer default null,p_retry integer default null,p_total integer default null,
  p_legacy_client_ids text[] default '{}'
)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  uid uuid:=auth.uid(); name text:=lower(trim(p_username)); w date:=public.lessogro_current_week();
  catalog public.lessogro_test_catalog%rowtype; receipt public.leaderboard_rounds%rowtype;
  best public.lessogro_test_best%rowtype; profile public.leaderboard%rowtype;
  attempt integer; prior integer; next_best integer; delta integer; floor_points integer:=0; cutoff timestamptz;
begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501'; end if;
  if name is null or name !~ '^[a-z0-9_]{3,20}$' or p_client_id is null
    or length(p_client_id) not between 6 and 128 then raise exception 'INVALID_SCORE'; end if;
  if p_test_id is null then raise exception 'TEST_ID_REQUIRED'; end if;
  select * into catalog from public.lessogro_test_catalog where test_id=p_test_id;
  if not found then raise exception 'INVALID_TEST_ID'; end if;
  if p_points is null or p_points not between 0 and catalog.max_points then raise exception 'INVALID_SCORE'; end if;
  if catalog.kind='lesson' then
    if p_total is distinct from catalog.total or p_first is null or p_retry is null
      or p_first<0 or p_retry<0 or p_first+p_retry>p_total then raise exception 'INVALID_ROUND'; end if;
    attempt:=least(100,round((100.0/p_total)*(p_first+p_retry*0.48))::integer);
    if p_points<>attempt then raise exception 'SCORE_MISMATCH'; end if;
  else
    if p_first is not null or p_retry is not null or p_total is not null or p_points not in (0,10) then
      raise exception 'INVALID_ROUND';
    end if;
    attempt:=p_points;
  end if;
  if cardinality(coalesce(p_legacy_client_ids,'{}'::text[]))>256
    or coalesce(array_ndims(p_legacy_client_ids),0)>1
    or exists(select 1 from unnest(coalesce(p_legacy_client_ids,'{}'::text[])) as old_ids(old_id)
      where old_id is null or length(old_id) not between 6 and 128 or old_id=p_client_id) then
    raise exception 'INVALID_LEGACY_IDS';
  end if;
  -- Profil claim ve eski server RPC'leriyle aynı UID kilidi: iki cihaz yarışamaz.
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  select * into receipt from public.leaderboard_rounds where owner_id=uid and client_id=p_client_id;
  if found then
    if receipt.test_id is not null then
      if receipt.test_id<>p_test_id then raise exception 'REQUEST_CONFLICT'; end if;
      if receipt.attempt_points is not null and (receipt.attempt_points is distinct from attempt
        or receipt.score_mode is distinct from catalog.kind
        or receipt."first" is distinct from p_first or receipt."retry" is distinct from p_retry
        or receipt."total" is distinct from p_total) then raise exception 'REQUEST_CONFLICT'; end if;
      -- Daha önce sunucuda etiketlenmiş eski tam-puan makbuzunda ayrıntılar olmayabilir.
      if receipt.attempt_points is null and receipt.points is distinct from attempt then
        raise exception 'REQUEST_CONFLICT';
      end if;
    end if;
    -- NULL test_id eski makbuzdur: yeni testle yeniden etiketlenmez ve tekrar puan vermez.
    return lessogro_private.test_score_response(uid,p_client_id,true);
  end if;
  if p_week is not null and p_week<>w then raise exception 'EXPIRED_SCORE'; end if;
  perform public.lessogro_claim_profile(name);
  select * into profile from public.leaderboard where user_id=uid and week=w for update;
  if not found or profile.username<>name then raise exception 'PROFILE_REQUIRED'; end if;
  select m.cutoff into cutoff from lessogro_private.score_migrations m where m.version='v41';
  if cutoff is null then raise exception 'SCORE_MIGRATION_REQUIRED'; end if;
  -- Yerel ders makbuz listesi ancak aynı UID'nin gerçekten kayıtlı eski makbuzlarıyla
  -- muhafazakâr bir taban kurabilir. Toplam/sum veya yerel puan değeri kabul edilmez.
  -- Bu taban yalnız gelecekteki ödülü azaltır; cevap/öğrenme ilerlemesi üretmez.
  select coalesce(max(r.points),0) into floor_points from public.leaderboard_rounds r
    where r.owner_id=uid and r.test_id is null and r.created_at<cutoff
      and r.client_id=any(coalesce(p_legacy_client_ids,'{}'::text[]))
      and r.points between 0 and catalog.max_points;
  insert into public.lessogro_test_best(owner_id,test_id) values(uid,p_test_id)
    on conflict(owner_id,test_id) do nothing;
  select * into best from public.lessogro_test_best where owner_id=uid and test_id=p_test_id for update;
  prior:=greatest(best.best_points,floor_points); next_best:=greatest(prior,attempt);
  delta:=greatest(0,attempt-prior);
  update public.lessogro_test_best b set best_points=next_best,
    best_attempt=greatest(b.best_attempt,attempt),legacy_floor=greatest(b.legacy_floor,floor_points),updated_at=now()
    where b.owner_id=uid and b.test_id=p_test_id;
  insert into public.leaderboard_rounds(owner_id,client_id,points,week,test_id,attempt_points,
    previous_best,best_points,"first","retry","total",score_mode)
    values(uid,p_client_id,delta,w,p_test_id,attempt,prior,next_best,p_first,p_retry,p_total,catalog.kind);
  if delta>0 then
    update public.leaderboard lb set score=least(2147483647,coalesce(lb.score,0)::bigint+delta),updated_at=now()
      where lb.user_id=uid and lb.week=w;
  end if;
  return lessogro_private.test_score_response(uid,p_client_id,false);
end $$;
alter function public.lessogro_submit_test(text,text,text,integer,date,integer,integer,integer,text[]) owner to postgres;
revoke all on function public.lessogro_submit_test(text,text,text,integer,date,integer,integer,integer,text[])
  from public,anon,authenticated;
grant execute on function public.lessogro_submit_test(text,text,text,integer,date,integer,integer,integer,text[]) to authenticated;

-- Eski RPC'ler hiçbir yeni puan yazamaz; yalnız kendi mevcut makbuzunu tekrar okur.
create or replace function public.lessogro_save_score(
  p_username text,p_points integer,p_client_id text,p_week date default null,
  p_first integer default null,p_retry integer default null,p_total integer default null
)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare uid uuid:=auth.uid(); name text;
begin
  if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501'; end if;
  select lb.username into name from public.leaderboard_rounds r join public.leaderboard lb
    on lb.user_id=r.owner_id and lb.week=r.week where r.owner_id=uid and r.client_id=p_client_id;
  if not found then raise exception 'TEST_ID_REQUIRED'; end if;
  if name is distinct from lower(trim(p_username)) then raise exception 'PROFILE_REQUIRED'; end if;
  return lessogro_private.test_score_response(uid,p_client_id,true);
end $$;
alter function public.lessogro_save_score(text,integer,text,date,integer,integer,integer) owner to postgres;
create or replace function public.lessogro_submit_round(p_username text,p_first integer,p_retry integer,p_total integer,p_client_id text)
returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
  return public.lessogro_save_score(p_username,0,p_client_id,null,p_first,p_retry,p_total);
end $$;
alter function public.lessogro_submit_round(text,integer,integer,integer,text) owner to postgres;
-- Daha eski kurulumlarda kalmış aynı isimli farklı imzalar varsa yazma iznini de kapat.
do $$ declare f record; begin
  for f in select p.oid::regprocedure signature from pg_proc p join pg_namespace n on n.oid=p.pronamespace
    where n.nspname='public' and p.proname in ('lessogro_save_score','lessogro_submit_round') loop
    execute format('revoke all on function %s from public,anon,authenticated',f.signature);
  end loop;
end $$;
grant execute on function public.lessogro_save_score(text,integer,text,date,integer,integer,integer),
  public.lessogro_submit_round(text,integer,integer,integer,text) to authenticated;

notify pgrst,'reload schema';
commit;
