-- Lessogro Supabase kurulumu: SQL Editor'de bir kez çalıştırın.
-- Mevcut leaderboard satırları silinmez. Bu tablonun eski RLS politikaları
-- aşağıda sahiplik kurallarıyla değiştirilir. Eski owner_id=NULL satırları
-- otomatik sahiplenilmez; doğrulanmış kullanıcıya yönetici tarafından bağlanır.
begin;

create table if not exists public.leaderboard (
    id uuid primary key default gen_random_uuid(),
    username text not null,
    score bigint not null default 0,
    league text not null default 'Tahta',
    updated_at timestamptz not null default now()
);
alter table public.leaderboard add column if not exists owner_id uuid references auth.users(id) on delete set null;
alter table public.leaderboard alter column score set default 0;
alter table public.leaderboard alter column league set default 'Tahta';
alter table public.leaderboard alter column updated_at set default now();

-- Önceden oluşturulan tablonun id tipini değiştirmeden eksik varsayılanı tamamla.
do $$
declare typ text; def text; identity_kind text; seq_name text; top_id bigint;
begin
    select c.data_type,c.column_default,c.is_identity into typ,def,identity_kind
      from information_schema.columns c where c.table_schema='public' and c.table_name='leaderboard' and c.column_name='id';
    if def is null and identity_kind='NO' then
        if typ='uuid' then
            alter table public.leaderboard alter column id set default gen_random_uuid();
        elsif typ in ('text','character varying') then
            alter table public.leaderboard alter column id set default gen_random_uuid()::text;
        elsif typ in ('smallint','integer','bigint') then
            create sequence if not exists public.lessogro_leaderboard_id_seq;
            select coalesce(max(id::bigint),0) into top_id from public.leaderboard;
            perform setval('public.lessogro_leaderboard_id_seq',greatest(top_id+1,1),false);
            alter sequence public.lessogro_leaderboard_id_seq owned by public.leaderboard.id;
            alter table public.leaderboard alter column id set default nextval('public.lessogro_leaderboard_id_seq');
        else raise exception 'leaderboard.id için uuid, text veya tamsayı tipi gerekir';
        end if;
    end if;
    seq_name := pg_get_serial_sequence('public.leaderboard','id');
    if seq_name is not null then execute format('grant usage, select on sequence %s to authenticated',seq_name); end if;
end $$;

-- Kullanıcı adlarında tekrar varsa indeks kurulumu durur; veri otomatik silinmez.
create unique index if not exists lessogro_username_unique on public.leaderboard(username);
create unique index if not exists lessogro_owner_unique on public.leaderboard(owner_id);
create index if not exists lessogro_league_score on public.leaderboard(league,score desc,username);
create index if not exists lessogro_global_score on public.leaderboard(score desc,username);

create table if not exists public.leaderboard_rounds (
    owner_id uuid not null references auth.users(id) on delete cascade,
    client_id text not null,
    points integer not null check (points between 0 and 100),
    created_at timestamptz not null default now(),
    primary key(owner_id,client_id)
);
alter table public.leaderboard enable row level security;
alter table public.leaderboard_rounds enable row level security;
revoke all on public.leaderboard from anon,authenticated;
revoke all on public.leaderboard_rounds from anon,authenticated;
grant select on public.leaderboard to anon,authenticated;
grant insert on public.leaderboard to authenticated;
grant update(username,score,league,updated_at,owner_id) on public.leaderboard to authenticated;

do $$ declare p record; begin
    for p in select policyname from pg_policies where schemaname='public' and tablename='leaderboard'
    loop execute format('drop policy %I on public.leaderboard',p.policyname); end loop;
end $$;
create policy lessogro_public_read on public.leaderboard for select to anon,authenticated using (true);
create policy lessogro_owner_insert on public.leaderboard for insert to authenticated
    with check ((select auth.uid())=owner_id and score>=0 and score<=2147483647);
create policy lessogro_owner_update on public.leaderboard for update to authenticated
    using ((select auth.uid())=owner_id)
    with check ((select auth.uid())=owner_id and score>=0 and score<=2147483647);

-- Yeni hesap için Tahta liginde 0 puanlık satır; mevcut kendi satırını korur.
create or replace function public.lessogro_claim_profile(p_username text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid := auth.uid(); name text := lower(trim(p_username)); r public.leaderboard%rowtype;
begin
    if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501'; end if;
    if name is null or name !~ '^[a-z0-9_]{3,20}$' then raise exception 'INVALID_USERNAME'; end if;
    select * into r from public.leaderboard where owner_id=uid;
    if found then
        if r.username<>name then raise exception 'USERNAME_LOCKED'; end if;
    else
        insert into public.leaderboard as lb(username,score,league,updated_at,owner_id)
          values(name,0,'Tahta',now(),uid)
          on conflict(username) do update set updated_at=lb.updated_at
          where lb.owner_id=uid returning * into r;
        if not found then raise exception 'USERNAME_TAKEN' using errcode='23505'; end if;
    end if;
    return jsonb_build_object('id',r.id,'username',r.username,'score',r.score,'league',r.league,'updated_at',r.updated_at);
end $$;

create or replace function public.lessogro_my_profile()
returns jsonb language sql stable security definer set search_path='' as $$
    select jsonb_build_object('id',id,'username',username,'score',score,'league',league,'updated_at',updated_at)
      from public.leaderboard where owner_id=auth.uid();
$$;

create or replace function public.lessogro_my_rank(p_league text default null)
returns jsonb language sql stable security definer set search_path='' as $$
    with ranked as (
        select id,username,score,league,updated_at,owner_id,
          row_number() over(order by score desc nulls last,username asc) as rank
          from public.leaderboard where p_league is null or league=p_league
    )
    select jsonb_build_object('id',id,'username',username,'score',score,'league',league,'updated_at',updated_at,'rank',rank)
      from ranked where owner_id=auth.uid();
$$;

-- Genel sıralama tek veritabanı görünümünden okunur. Yoğun Realtime değişimleri
-- sayfalama sırasında oyuncuları iki kez göstermesin/atlamasın.
create or replace function public.lessogro_global_board()
returns jsonb language sql stable security invoker set search_path='' as $$
    with ranked as (
        select id,username,score,league,updated_at,
          row_number() over(order by score desc nulls last,username asc) as rank
          from public.leaderboard
    )
    select jsonb_build_object('players',count(*),'rows',coalesce(jsonb_agg(
        jsonb_build_object('id',id,'username',username,'score',score,'league',league,'updated_at',updated_at,'rank',rank)
        order by rank),'[]'::jsonb)) from ranked;
$$;

-- Tur tekrar gönderilse bile bir kere eklenir; eşzamanlı cihazlar satır kilidiyle sıraya girer.
-- İstemci mevcut toplamı okuyup üzerine yazmaz. Formül cloze.js ile aynıdır.
create or replace function public.lessogro_submit_round(
    p_username text,p_first integer,p_retry integer,p_total integer,p_client_id text
)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid := auth.uid(); r public.leaderboard%rowtype; pts integer; inserted integer; ranked jsonb;
begin
    if uid is null then raise exception 'AUTH_REQUIRED' using errcode='42501'; end if;
    if p_username is null or p_client_id is null or length(p_client_id)<6 or length(p_client_id)>128 then raise exception 'INVALID_ROUND'; end if;
    if p_total is null or p_first is null or p_retry is null or p_total<1 or p_total>50
       or p_first<0 or p_retry<0 or p_first+p_retry>p_total then raise exception 'INVALID_ROUND'; end if;
    select * into r from public.leaderboard where owner_id=uid for update;
    if not found or r.username<>lower(trim(p_username)) then raise exception 'PROFILE_REQUIRED' using errcode='42501'; end if;
    pts := least(100,round((100.0/p_total)*(p_first+p_retry*0.48))::integer);
    insert into public.leaderboard_rounds(owner_id,client_id,points)
      values(uid,p_client_id,pts) on conflict(owner_id,client_id) do nothing;
    get diagnostics inserted=row_count;
    if inserted=1 then
        update public.leaderboard as lb set score=coalesce(lb.score,0)+pts,updated_at=now()
          where lb.owner_id=uid returning * into r;
    end if;
    ranked := public.lessogro_my_rank(r.league);
    return jsonb_build_object('rank',ranked->'rank','points',pts,'score',r.score,
        'totalPoints',r.score,'league',r.league,'duplicate',inserted=0);
end $$;

revoke all on function public.lessogro_claim_profile(text) from public,anon;
revoke all on function public.lessogro_my_profile() from public,anon;
revoke all on function public.lessogro_my_rank(text) from public,anon;
revoke all on function public.lessogro_submit_round(text,integer,integer,integer,text) from public,anon;
grant execute on function public.lessogro_claim_profile(text) to authenticated;
grant execute on function public.lessogro_my_profile() to authenticated;
grant execute on function public.lessogro_my_rank(text) to authenticated;
grant execute on function public.lessogro_submit_round(text,integer,integer,integer,text) to authenticated;
revoke all on function public.lessogro_global_board() from public;
grant execute on function public.lessogro_global_board() to anon,authenticated;

-- Publication'a ikinci kez eklemeye çalışmadan Realtime'ı aç.
do $$ begin
    if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='leaderboard') then
        alter publication supabase_realtime add table public.leaderboard;
    end if;
end $$;
notify pgrst,'reload schema';
commit;
