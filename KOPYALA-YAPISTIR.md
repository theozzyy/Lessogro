# Kopyala–yapıştır: Lessogro v22

Önce aşağıdaki SQL bloğunun tamamını Supabase SQL Editor’da çalıştırın. Sonra JS dosyalarını bütünüyle değiştirin; eski kuyruğun yanında ikinci bir köprü eklemeyin. Tam uygulama dosyaları ZIP’te hazırdır. `storage.js`, `supabase.js`, `leaderboard-reader.js` ve önceki modüller gereklidir.

## supabase-online.sql — dosyanın tamamı

```sql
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
```

## backend-league.js — dosyanın tamamı

```javascript
/* Skor köprüsü: tek kuyruk, aynı tur için tek makbuz ve atomik bulut UPSERT.
 * lessogro_save_score RPC'si supabase-online.sql ile kurulur. */
(() => {
    'use strict';
    const QUEUE='Lessogro_ScorePending_v1',ALIAS='Lessogro_ScoreAlias_v1';
    const results=new Map();
    let flushJob=null,authJob=null,again=false;
    const read=(key,fallback)=>{try{return JSON.parse(StudyStorage.getItem(key)) ?? fallback;}catch{return fallback;}};
    const write=(key,value)=>StudyStorage.setItem(key,JSON.stringify(value));
    const canonical=value=>String(value || '').trim().toLocaleLowerCase('tr').replace(/ı/g,'i')
        .normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const validName=value=>/^[a-z0-9_]{3,20}$/.test(canonical(value));
    const newId=()=>crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2);
    function newAlias() {
        const word=new Uint32Array(1);crypto.getRandomValues(word);
        const name='Kullanıcı_'+(1000+word[0]%9000);
        StudyStorage.setItem(ALIAS,name);return canonical(name);
    }
    function getUsername() {
        const device=typeof currentUser==='string'?currentUser:null;
        for(const value of [device,StudyStorage.getItem('lessogroSession'),SupabaseLeague.identity()?.username])
            if(validName(value))return canonical(value);
        const alias=StudyStorage.getItem(ALIAS);
        return validName(alias)?canonical(alias):newAlias();
    }
    function weekHint() {
        const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
        const p=Object.fromEntries(parts.map(part=>[part.type,part.value]));
        const d=new Date(Date.UTC(+p.year,+p.month-1,+p.day));
        d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);
    }
    function pending() {
        const raw=read(QUEUE,[]),list=Array.isArray(raw)?raw:[];
        let changed=false;
        for(const item of list)if(item && !item.clientId){item.clientId=newId();changed=true;}
        if(changed)write(QUEUE,list);
        return list;
    }
    function pointsFor(entry) {
        if(Number.isInteger(entry.total) && entry.total>0)
            return Math.min(100,Math.round(100/entry.total*(Number(entry.first)+Number(entry.retry)*0.48)));
        return Number(entry.points);
    }
    function classify(error) {
        const text=String(error?.message || ''),code=String(error?.code || '');
        if(['PGRST202','PGRST204','42703','42883','42P01'].includes(code) || /schema cache|does not exist/.test(text))return 'SETUP_REQUIRED';
        if(/anonymous.*disabled/i.test(text) || code==='anonymous_provider_disabled')return 'ANONYMOUS_DISABLED';
        if(/USERNAME_TAKEN|USERNAME_LOCKED|AUTH_REQUIRED|PROFILE_REQUIRED/.test(text))return 'ACCOUNT_REQUIRED';
        if(/EXPIRED_SCORE/.test(text))return 'EXPIRED_SCORE';
        return code || 'CONNECTION_UNAVAILABLE';
    }
    async function sessionFor(c,entry) {
        if(authJob)await authJob;
        const session=await c.auth.getSession();if(session.error)throw session.error;
        if(session.data.session)return session.data.session.user;
        // Önceki gerçek hesaba ait kayıt başka bir anonim oturuma taşınmaz.
        if(entry.ownerId)throw new Error('AUTH_REQUIRED');
        authJob=c.auth.signInAnonymously({options:{data:{username:canonical(entry.username)}}});
        try{const result=await authJob;if(result.error)throw result.error;return result.data.user;}
        finally{authJob=null;}
    }
    async function send(entry) {
        const c=await SupabaseLeague.getClient(),user=await sessionFor(c,entry);
        if(entry.ownerId && entry.ownerId!==user.id)throw new Error('AUTH_REQUIRED');
        entry.ownerId=user.id;write(QUEUE,pending().map(item=>item.clientId===entry.clientId?entry:item));
        let response;
        for(let attempt=0;attempt<5;attempt++) {
            response=await c.rpc('lessogro_save_score',{
                p_username:canonical(entry.username),p_points:pointsFor(entry),p_client_id:String(entry.clientId),
                p_week:entry.week || null,p_first:entry.total?entry.first:null,
                p_retry:entry.total?entry.retry:null,p_total:entry.total || null
            });
            if(!response.error)break;
            // Dört haneli rastgele rumuz başka hesapta varsa o hesabın satırına dokunma.
            if(!entry.generated || !/USERNAME_TAKEN/.test(response.error.message || '') || attempt===4)throw response.error;
            entry.username=newAlias();
            const update=await c.auth.updateUser({data:{username:entry.username}});if(update.error)throw update.error;
            write(QUEUE,pending().map(item=>item.clientId===entry.clientId?entry:item));
        }
        const data=response.data;
        if(!data || !Number.isFinite(Number(data.score)) || Number(data.rank)<1)throw new Error('INVALID_SCORE_RESPONSE');
        write('Lessogro_CloudUser_v1',{username:data.username,ownerId:user.id,league:data.league,week:data.week});
        return {...data,username:data.username,clientId:entry.clientId,saved:true,pending:false};
    }
    function changed(result) {
        // Yazımdan önce başlamış okuma tamamlandıktan sonra yeni snapshot alınır.
        const refresh=window.StudyLeaderboard?.refresh?.();
        window.dispatchEvent(new CustomEvent('lessogro:score-saved',{detail:result}));
        Promise.resolve(refresh).then(()=>window.dispatchEvent(new Event('lessogro:leaderboard-refreshed'))).catch(()=>{});
    }
    function flush() {
        if(flushJob){again=true;return flushJob;}
        flushJob=(async()=>{
            if(!navigator.onLine)return;
            const username=getUsername();
            const attempted=new Set();
            for(let count=0;count<20;count++) {
                if(username!==getUsername())break;
                const identity=SupabaseLeague.identity();
                const entry=pending().find(item=>item && item.errorCode!=='EXPIRED_SCORE' && !attempted.has(item.clientId) && canonical(item.username)===username &&
                    (!item.ownerId || !identity?.ownerId || item.ownerId===identity.ownerId));
                if(!entry)break;
                try {
                    const result=await send(entry);
                    if(results.size>100)results.delete(results.keys().next().value);
                    results.set(entry.clientId,result);
                    write(QUEUE,pending().filter(item=>item.clientId!==entry.clientId));
                    changed(result);
                    if(count===19)again=true;
                } catch(error) {
                    const code=classify(error);
                    results.set(entry.clientId,{saved:false,pending:true,offline:true,code});
                    if(code==='EXPIRED_SCORE'){
                        entry.errorCode=code;write(QUEUE,pending().map(item=>item.clientId===entry.clientId?entry:item));
                        attempted.add(entry.clientId);continue;
                    }
                    again=false;break; // Aynı kayda tekrar puan ekleyen kör yeniden deneme yok.
                }
            }
        })().finally(()=>{
            flushJob=null;
            if(again){again=false;setTimeout(flush,300);}
        });return flushJob;
    }
    async function saveScore(points,options={}) {
        const value=Number(points),username=canonical(options.username || getUsername());
        if(!Number.isInteger(value) || value<0 || value>100 || !validName(username))
            return {saved:false,pending:false,code:'INVALID_SCORE'};
        const clientId=options.clientId || newId(),list=pending();
        if(!list.some(item=>item?.clientId===clientId))list.push({
            username,points:value,clientId,week:weekHint(),
            ownerId:SupabaseLeague.identity()?.ownerId || null,
            generated:username===canonical(StudyStorage.getItem(ALIAS)),
            ...(options.round?{first:options.round.first,retry:options.round.retry,total:options.round.total}:{})
        });
        const stored=write(QUEUE,list);
        await flush();
        const result=results.get(clientId);results.delete(clientId);
        return result?{...result,stored,storageFull:!stored}:
            {saved:false,pending:true,offline:true,stored,storageFull:!stored,clientId};
    }
    const api=Object.freeze({getUsername,saveScore,flush,
        submitRound:entry=>saveScore(pointsFor(entry),{username:entry.username,clientId:entry.clientId,
            round:{first:entry.first,retry:entry.retry,total:entry.total}}),
        submitScore:(username,score,league)=>SupabaseLeague.submitScore(username,score,league),
        getLeague:league=>SupabaseLeague.getLeague(league),getLeaderboard:()=>SupabaseLeague.getLeaderboard(),
        getView:(username,scope)=>SupabaseLeague.getView(username || getUsername(),scope),
        subscribe:(onChange,onStatus)=>SupabaseLeague.subscribeLeaderboard(onChange,onStatus)
    });
    window.backendLeague=api;window.LeagueBackend=api;
    window.addEventListener('online',flush);
    window.addEventListener('lessogro:account-ready',flush);
})();
```

## cloze.js — dosyanın tamamı

```javascript
/* Lessogro — Boşluk Doldurma + 4 Şıklı Test + Puan Sistemi + Lig.
   StudyBank'teki konu havuzunu kullanır; app.js ve league.js'ten sonra yüklenir. */
(() => {
const TOTAL = 6, TR = 'abcçdefgğhıijklmnoöprsştuüvyz', DIG = '0123456789', KEY = 'Lessogro_ClozeProg_v1';
const PRAISE = ['Harika gidiyorsun!', 'Tam isabet!', 'Süpersin!', 'Muhteşem!'];
const POINTS_FULL = 100;                       // tur = 100 puan
const g = id => document.getElementById(id);
const lc = s => s.toLocaleLowerCase('tr'), uc = s => s.toLocaleUpperCase('tr');
const isCh = c => /^[\p{L}\p{N}]$/u.test(c);
const prog = () => {
    try {
        const u = me() || '_guest', scoped = KEY + '::' + u;
        const saved = StudyStorage.getItem(scoped);
        if (saved) return JSON.parse(saved) || {};
        if (u !== '_guest' && !StudyStorage.getItem(KEY + '::migrated')) {
            const old = JSON.parse(StudyStorage.getItem(KEY)) || {};
            StudyStorage.setItem(scoped, JSON.stringify(old));
            StudyStorage.setItem(KEY + '::migrated', u);
            return old;
        }
    } catch (e) { }
    return {};
};
const saveProg = p => { try { StudyStorage.setItem(KEY + '::' + (me() || '_guest'), JSON.stringify(p)); } catch (e) { } };
let S = null;

const SVG = (p) => `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICON_OFF = SVG('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>');
const ICON_ON = SVG('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>');

const MASCOT = `<svg id="cz-mascot" class="cz-mascot" viewBox="0 0 120 120" role="img" aria-label="Lessogro maskotu">
<ellipse cx="60" cy="112" rx="28" ry="5" fill="rgba(0,0,0,.4)"/>
<g class="m-body"><path d="M60 14c-26 0-42 20-42 46 0 26 16 46 42 46s42-20 42-46c0-26-16-46-42-46z" fill="#58cc02"/>
<path d="M60 14c0-9 6-13 15-13-1 9-6 13-15 13z" fill="#43a302"/><ellipse cx="60" cy="76" rx="24" ry="22" fill="#89e219"/>
<g class="m-eyes"><ellipse class="m-eye" cx="45" cy="52" rx="8" ry="10" fill="#fff"/><ellipse class="m-eye" cx="75" cy="52" rx="8" ry="10" fill="#fff"/>
<circle cx="46" cy="54" r="4" fill="#1b1b1b"/><circle cx="74" cy="54" r="4" fill="#1b1b1b"/></g>
<circle cx="33" cy="68" r="5" fill="#ff8aa0" opacity=".6"/><circle cx="87" cy="68" r="5" fill="#ff8aa0" opacity=".6"/>
<path class="mo-i" d="M52 70q8 6 16 0" stroke="#1b1b1b" stroke-width="3" fill="none" stroke-linecap="round"/>
<path class="mo-h" d="M47 68q13 18 26 0z" fill="#7a1f2b"/><path class="mo-s" d="M50 77q10-10 20 0" stroke="#1b1b1b" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`;

const MARKUP = `<div class="cz-wrap">
<div class="cz-tabs" role="tablist" aria-label="Test ve lig"><button type="button" id="cz-tab-quiz" class="cz-tabbtn on" role="tab" aria-controls="cz-quizview" aria-selected="true" tabindex="0"><span data-ico="pencil" data-size="16"></span>Test</button><button type="button" id="cz-tab-board" class="cz-tabbtn" role="tab" aria-controls="cz-boardview" aria-selected="false" tabindex="-1"><span data-ico="trophy" data-size="16"></span>Lig</button></div>
<div id="cz-quizview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-quiz">
<div class="cz-top"><button id="cz-close" class="cz-close" aria-label="Turdan çık"><span data-ico="close" data-size="22"></span></button><div class="cz-bar"><div id="cz-fill" class="cz-fill"></div></div><button id="cz-snd" class="cz-snd" aria-label="Sesi aç/kapat"></button></div>
<div class="cz-stage">${MASCOT}
<div id="cz-play"><div id="cz-course" class="cz-course"></div><div id="cz-poolmeta" class="cz-poolmeta"></div><figure class="cz-visual"><img id="cz-art" alt="" decoding="async" hidden><figcaption><span id="cz-artcap">Konu görseli</span><span id="cz-artcredit" class="photo-credit"></span></figcaption></figure><div id="cz-prompt" class="cz-prompt"></div><p id="cz-sentence" class="cz-sentence"></p>
<div id="cz-cloze"><input id="cz-input" class="cz-hid" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cevabı yaz">
<div id="cz-bank" class="cz-bank"></div>
<div class="cz-actions"><button id="cz-del" class="cz-del" aria-label="Sil"><span data-ico="backsp" data-size="22"></span></button><button id="cz-check" class="cz-check" disabled>Kontrol Et</button></div></div>
<div id="cz-mc" role="group" aria-label="Seçenekler"></div></div>
<div id="cz-end" class="cz-end" hidden></div></div>
<div id="cz-drawer" class="cz-drawer" aria-live="polite"></div></div>
<div id="cz-boardview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-board" hidden><div id="cz-board" class="cz-board"></div></div></div>`;

// ---------- Ses: Web Audio (harici dosya yok). Sessiz modda hiçbiri çalmaz ----------
let ac = null;
function sfx(kind) {
    if (typeof isMuted !== 'undefined' && isMuted) return;
    try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        if (ac.state === 'suspended') ac.resume();
        const t0 = ac.currentTime;
        const tone = (f, at, d, type = 'sine', v = .2, f2) => {
            const o = ac.createOscillator(), gn = ac.createGain();
            o.type = type; o.frequency.setValueAtTime(f, t0 + at);
            if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + at + d);
            gn.gain.setValueAtTime(.0001, t0 + at);
            gn.gain.exponentialRampToValueAtTime(v, t0 + at + .02);
            gn.gain.exponentialRampToValueAtTime(.0001, t0 + at + d);
            o.connect(gn); gn.connect(ac.destination); o.start(t0 + at); o.stop(t0 + at + d + .05);
        };
        if (kind === 'ok') { tone(784, 0, .16, 'triangle'); tone(1175, .13, .32, 'triangle'); }        // ding-ding
        else if (kind === 'bad') tone(190, 0, .3, 'triangle', .25, 130);                                // düt
        else if (kind === 'key') tone(660, 0, .05, 'sine', .06);
        else if (kind === 'win') {
            [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, .26, 'triangle', .2));
            [523, 659, 784, 1047].forEach(f => tone(f, .55, .8, 'sine', .1));
        }
    } catch (e) { }
}

// ---------- Soru verisi ----------
// Anahtar terimi cümlede tam kelime olarak bulur (harf/rakam komşusu olmamalı).
function locate(text, word) {
    const t = lc(text), w = lc(word); let i = -1;
    while ((i = t.indexOf(w, i + 1)) >= 0) {
        const a = t[i - 1], b = t[i + w.length];
        if (!(a && isCh(a)) && !(b && isCh(b))) return i;
    }
    return -1;
}
function makeQ(x, kind) {
    const f = x.f, i = locate(f.text, f.blank), word = f.text.slice(i, i + f.blank.length);
    if (!/^[\p{L}\p{N}]{1,12}$/u.test(word)) kind = 'mc';
    return { f, id: x.i, kind, i, word, retried: false, opts: kind === 'mc' ? shuffle([word, ...f.wrong.slice(0, 3)]) : null };
}
function start() {
    const cat = (typeof currentCategory === 'string' && currentCategory !== 'all') ? currentCategory : null;
    const list = StudyBank.facts.filter(f => StudyBank.valid(f) && (!cat || f.course === cat));
    const pick = StudyBank.take('test', list, TOTAL, me());
    const flip = Math.random() < .5;
    const qs = pick.map((f,k) => makeQ({f,i:f.key}, ((k % 2 === 0) === flip) ? 'cloze' : 'mc'));
    S = { clientId:crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2), user:me(), category:cat, queue:qs, total:qs.length, done:0, first:0, retryOk:0, combo:0, ended:false, ids:pick.map(f=>f.key) };
    g('cz-poolmeta').textContent = (cat || 'Tüm dersler') + ' · ' + list.length + ' farklı konu';
    g('cz-end').hidden = true; g('cz-play').hidden = false; g('cz-mascot').style.display = '';
    next();
}

// ---------- Soru çizimi ----------
function next() {
    closeDrawer(); mood(null);
    g('cz-fill').style.width = (S.total ? S.done / S.total * 100 : 0) + '%';
    g('cz-fill').classList.remove('full');
    if (!S.queue.length) return finish();
    const q = S.q = S.queue.shift(), n = q.word.length, cloze = q.kind === 'cloze';
    S.locked = false;
    g('cz-course').textContent = q.f.course;
    StudyPhotos.mount(g('cz-art'),q.f,{lazy:false,quiz:true,credit:g('cz-artcredit')});
    g('cz-artcap').textContent = 'Konu görseli';
    g('cz-prompt').textContent = cloze ? 'Boşluğu doldur' : 'Doğru seçeneği işaretle';
    g('cz-cloze').hidden = !cloze; g('cz-mc').hidden = cloze;
    const el = g('cz-sentence'); el.textContent = '';
    const w = document.createElement('span');
    if (cloze) {
        w.className = 'cz-word' + (n > 7 ? ' sm' : '');
        w.onclick = () => g('cz-input').focus({ preventScroll: true });
        S.start = (n >= 8 && !/\d/.test(q.word)) ? 1 : 0;                      // uzun kelimede ilk harf ipucu
        S.chars = Array(n).fill(''); if (S.start) S.chars[0] = lc(q.word[0]);
        S.boxes = [...q.word].map(() => { const b = document.createElement('span'); b.className = 'cz-box'; w.append(b); return b; });
        const set = new Set([...lc(q.word)]), pool = /\d/.test(q.word) ? DIG : TR;
        const keys = shuffle([...set, ...shuffle([...pool].filter(c => !set.has(c))).slice(0, 3)]);
        g('cz-bank').textContent = '';
        keys.forEach(ch => { const b = document.createElement('button'); b.type = 'button'; b.className = 'cz-key'; b.textContent = uc(ch); b.onclick = () => put(ch); g('cz-bank').append(b); });
    } else {
        w.className = 'cz-blank'; w.textContent = '_____'; S.blank = w;
        const box = g('cz-mc'); box.textContent = '';
        S.optBtns = q.opts.map((o, k) => {
            const b = document.createElement('button'), l = document.createElement('span'), t = document.createElement('span');
            b.type = 'button'; b.className = 'cz-opt'; l.className = 'cz-ltr'; l.textContent = 'ABCD'[k]; t.textContent = o;
            b.append(l, t); b.onclick = () => answerMC(b, o); box.append(b); return b;
        });
    }
    el.append(q.f.text.slice(0, q.i), w, q.f.text.slice(q.i + n));
    if (cloze) paint();
}

// ---------- Boşluk doldurma girişi ----------
function paint() {
    const cur = S.chars.findIndex((c, k) => k >= S.start && !c);
    S.boxes.forEach((b, k) => {
        b.textContent = uc(S.chars[k] || '');
        b.classList.toggle('cur', !S.locked && k === cur);
        b.classList.toggle('hint', k < S.start);
    });
    g('cz-check').disabled = S.locked || S.chars.some(c => !c);
}
function put(ch) {
    if (!S || S.locked || S.q.kind !== 'cloze') return;
    const k = S.chars.findIndex((c, i) => i >= S.start && !c);
    if (k < 0) return;
    S.chars[k] = lc(ch); sfx('key'); paint();                                  // sonraki kutuya otomatik geçer
}
function del() {
    if (!S || S.locked || S.q.kind !== 'cloze') return;
    for (let k = S.chars.length - 1; k >= S.start; k--) if (S.chars[k]) { S.chars[k] = ''; break; }
    paint();
}
function check() {
    if (!S || S.locked || S.q.kind !== 'cloze' || S.chars.some(c => !c)) return;
    S.locked = true; g('cz-input').blur();
    const ok = S.chars.join('') === lc(S.q.word);
    S.boxes.forEach(b => { b.classList.remove('cur'); b.classList.add(ok ? 'ok' : 'bad'); });
    g('cz-check').disabled = true;
    result(ok);
}

// ---------- 4 şıklı giriş ----------
function answerMC(btn, val) {
    if (!S || S.locked || S.q.kind !== 'mc') return;
    S.locked = true;
    const q = S.q, ok = lc(val) === lc(q.word);
    S.optBtns.forEach(b => { b.disabled = true; if (lc(b.lastChild.textContent) === lc(q.word)) b.classList.add('ok'); });
    btn.classList.add(ok ? 'glow' : 'bad', ...(ok ? [] : ['shake']));
    S.blank.textContent = q.word; S.blank.classList.add(ok ? 'ok' : 'bad');
    result(ok);
}

// ---------- Ortak: maskot + ses + alt çekmece ----------
function mood(c) {
    const m = g('cz-mascot'); m.classList.remove('happy', 'sad'); void m.getBoundingClientRect();
    if (c) m.classList.add(c);
}
function result(ok) {
    const q = S.q; S.ok = ok;
    StudyPhotos.reveal(g('cz-art'));
    g('cz-art').alt = q.f.topic + ' ile ilgili görsel';
    g('cz-artcap').textContent = q.f.topic;
    if (ok) { if (!q.retried) S.first++; else S.retryOk++; S.combo++; } else S.combo = 0;
    mood(ok ? 'happy' : 'sad'); sfx(ok ? 'ok' : 'bad');
    const t = q.f.text, d = g('cz-drawer');
    const sent = `${esc(t.slice(0, q.i))}<mark>${esc(q.word)}</mark>${esc(t.slice(q.i + q.word.length))}`;
    const head = ok ? (S.combo >= 3 ? `${Ico.html('flame', 20)} ${S.combo} üst üste doğru!` : `${Ico.html('checkc', 20)} ${PRAISE[S.done % PRAISE.length]}`) : `${Ico.html('xc', 20)} Doğru cevap: ${esc(uc(q.word))}`;
    d.className = 'cz-drawer ' + (ok ? 'ok' : 'bad');
    d.innerHTML = `<h3>${head}</h3><p>${sent}</p>${q.f.source ? `<a class="cz-source" href="${esc(q.f.source)}" target="_blank" rel="noopener noreferrer">Bilginin kaynağı</a>` : ''}<button id="cz-next">${ok ? 'Devam Et' : 'Anladım'}</button>`;
    g('cz-next').onclick = onNext;
    requestAnimationFrame(() => d.classList.add('show'));
}
function closeDrawer() { g('cz-drawer').classList.remove('show'); }
function onNext() {
    if (!S || !g('cz-drawer').classList.contains('show')) return;
    if (S.ok) S.done++;
    else if (!S.q.retried) { S.q.retried = true; S.queue.push(S.q); }         // yanlış soru turun sonunda bir kez daha sorulur
    else S.done++;
    next();
}
// ---------- Puan sistemi ----------
// Tur = 100 puan (şu an 6 soru ≈ 16,7 puan/soru). İlk denemede doğru = tam puan, tekrar sorusunda doğru = yaklaşık yarısı, yanlış = 0.
// Sunucudaki formülle birebir aynıdır; kesin değeri sunucu döndürür.
function calcPoints(first, retry, total) {
    const per = POINTS_FULL / total;
    return Math.min(POINTS_FULL, Math.round(first * per + retry * per * 0.48));
}
const gradeOf = p => p >= 95 ? ['Kusursuz', 'crown'] : p >= 80 ? ['Harika', 'trophy'] : p >= 60 ? ['Çok iyi', 'medal'] : p >= 35 ? ['İyi gidiyor', 'target'] : ['Devam et', 'refresh'];
const me = () => backendLeague.getUsername();
const flushPending = () => backendLeague.flush();
async function api(fn,body) {
    if(fn==='getLeague')return backendLeague.getView(body.username,'league');
    if(fn==='getLeaderboard')return backendLeague.getView(body.username,'global');
    if(fn==='submitScore')return backendLeague.submitRound(body);
    throw new Error('Bilinmeyen bulut işlemi');
}

function renderScoreResult(result,line=g('cz-rank')) {
    if(!line?.isConnected || !result)return;
    if(result.saved)line.innerHTML=`${Ico.html('medal',16)} Lig sıran: <b>#${Number(result.rank)}</b> <span class="mut">· ${Number(result.totalPoints ?? result.score)} haftalık puan</span>`;
    else if(result.code==='SETUP_REQUIRED')line.textContent='Turun cihazda bekliyor. Bulut skor kurulumu tamamlanınca otomatik gönderilecek.';
    else if(result.code==='ANONYMOUS_DISABLED')line.textContent='Turun cihazda bekliyor. Buluta göndermek için hesabına giriş yap.';
    else if(result.code==='ACCOUNT_REQUIRED')line.textContent='Turun korunuyor. Bu rumuzun kendi hesabına giriş yaparak puanı gönderebilirsin.';
    else if(result.code==='EXPIRED_SCORE')line.textContent='Tur önceki haftaya ait; yeni haftanın puanına eklenmedi.';
    else if(result.storageFull)line.textContent='Turun bu oturumda bekliyor; tarayıcı kalıcı kayda izin vermedi.';
    else if(result.pending)line.textContent='Turun cihazda kaydedildi; bağlantı gelince puanın gönderilecek.';
    else line.textContent='Skor verisi gönderilemedi; yeni bir tur başlatabilirsin.';
}

function ring(p) {
    const R = 54, C = 2 * Math.PI * R, off = C * (1 - p / 100);
    return `<div class="cz-ring" role="img" aria-label="${p} puan"><svg viewBox="0 0 128 128" width="150" height="150"><circle cx="64" cy="64" r="${R}" class="rg-bg"/><circle cx="64" cy="64" r="${R}" class="rg-fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${off.toFixed(1)}"/></svg><div class="rg-num"><b id="cz-pts">0</b><span>/ ${POINTS_FULL}</span></div></div>`;
}
function animateRing(e, p) {
    const fg = e.querySelector('.rg-fg'), num = e.querySelector('#cz-pts'); if (!fg || !num) return;
    requestAnimationFrame(() => { fg.style.strokeDashoffset = fg.dataset.off; });
    if (REDUCED_MOTION) { num.textContent = p; return; }
    const t0 = performance.now(), D = 900;
    (function tick(t) { const k = Math.min(1, (t - t0) / D); num.textContent = Math.round(p * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })(t0);
}
const REDUCED_MOTION = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

function finish() {
    if(!S || S.ended)return;
    S.ended = true;
    g('cz-fill').style.width = '100%'; g('cz-fill').classList.add('full');
    g('cz-play').hidden = true;
    g('cz-mascot').style.display = 'none';
    const e = g('cz-end'); e.hidden = false;
    if (!S.total) {
        e.innerHTML = `<h2>Henüz soru yok</h2><p>Bu ders için soru verisi bulunamadı.</p><button class="cz-ghost" id="cz-home">Ana Sayfa</button>`;
        g('cz-home').onclick = () => switchTab('reels');
        return;
    }
    const pts = calcPoints(S.first, S.retryOk, S.total), [label, icon] = gradeOf(pts);
    const P = prog();
    P.best = Math.max(P.best || 0, S.first); P.bestPts = Math.max(P.bestPts || 0, pts); P.played = (P.played || 0) + 1;
    saveProg(P);

    const stars = pts >= 85 ? 3 : pts >= 55 ? 2 : 1;
    e.innerHTML = `<h2 class="cz-endh">${Ico.html(icon, 24)} ${label}</h2>
${ring(pts)}
<div class="cz-stars" aria-label="${stars} yıldız">${[1, 2, 3].map(n => `<span class="${n <= stars ? 'on' : ''}">${Ico.html('star', 30)}</span>`).join('')}</div>
<p class="cz-sum">${S.first}/${S.total} soruyu ilk denemede bildin.<br>En iyi turun: <b>${P.bestPts} puan</b></p>
<div id="cz-rank" class="cz-rankline"><span class="cz-dots"><i></i><i></i><i></i></span> Sıralaman hesaplanıyor</div>
<button class="cz-again" id="cz-again">Yeniden Oyna</button>
<button class="cz-ghost2" id="cz-showboard"><span data-ico="trophy" data-size="18"></span> Ligi Gör</button>
<button class="cz-ghost" id="cz-home">Ana Sayfa</button>`;
    Ico.fill(e);
    animateRing(e, pts);
    g('cz-again').onclick = start;
    g('cz-showboard').onclick = () => showTab('board');
    g('cz-home').onclick = () => switchTab('reels');
    mood('happy'); sfx('win');

    const line=g('cz-rank'),roundId=S.clientId;
    backendLeague.saveScore(pts,{
        username:S.user || me(),clientId:roundId,
        round:{first:S.first,retry:S.retryOk,total:S.total}
    }).then(result=>{
        if(S?.clientId!==roundId || !line.isConnected)return;
        renderScoreResult(result,line);
    }).catch(()=>{
        if(S?.clientId===roundId && line.isConnected)line.textContent='Puan gönderimi bekliyor; derslere devam edebilirsin.';
    });
}

// ---------- Supabase lig ve genel sıralama ----------
let boardBusy=false,boardAgain=false,boardScope='league',liveStop=null,liveState='CLOSED',refreshTimer=0,pollTimer=0;
window.addEventListener('lessogro:score-saved',event=>{
    if(S?.ended && S.clientId===event.detail.clientId)renderScoreResult(event.detail);
});
window.addEventListener('lessogro:leaderboard-refreshed',()=>{if(boardVisible())loadBoard(true);});
const boardVisible=()=>g('cloze-page')?.classList.contains('active') && !g('cz-boardview').hidden && !document.hidden;
function scheduleBoard() {
    if(!boardVisible())return;
    clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>loadBoard(true),300);
}
function stopLiveBoard() {
    liveStop?.();liveStop=null;clearTimeout(refreshTimer);clearInterval(pollTimer);
    refreshTimer=0;pollTimer=0;
}
function startLiveBoard() {
    if(liveStop || !boardVisible())return;
    liveStop=SupabaseLeague.subscribeLeaderboard(scheduleBoard,state=>{
        liveState=state;League.status(g('cz-board'),state);
    });
    // Yayına tablo eklenmemiş olsa bile WebSocket SUBSCRIBED dönebilir.
    // Açık tablo 20 saniyede bir doğrulanır; Realtime olayları ayrıca hemen yeniler.
    pollTimer=setInterval(scheduleBoard,20000);
}
async function loadBoard(force) {
    if(!boardVisible())return;
    startLiveBoard();
    if(boardBusy){boardAgain=true;return;}
    boardBusy=true;
    const u=me(),scope=boardScope;
    try {
        // Puan kuyruğu arka planda gönderilir; listeyi açmak yazma/RPC yanıtını beklemez.
        flushPending().catch(()=>{});
        if(!boardVisible() || u!==me() || scope!==boardScope)return;
        await League.render(g('cz-board'),u,api,{scope,liveState,
            onRefresh:()=>loadBoard(true),
            onScopeChange:next=>{if(next===boardScope)return;boardScope=next;League.invalidate(g('cz-board'));loadBoard(true);}
        });
    } catch { /* Ağ/Realtime kopması quiz arayüzünü kilitlemez. */ }
    finally {boardBusy=false;if(boardAgain){boardAgain=false;scheduleBoard();}}
}
function showTab(which) {
    const board=which==='board';
    g('cz-quizview').hidden=board;g('cz-boardview').hidden=!board;
    g('cz-tab-quiz').classList.toggle('on',!board);g('cz-tab-board').classList.toggle('on',board);
    g('cz-tab-quiz').setAttribute('aria-selected',String(!board));g('cz-tab-board').setAttribute('aria-selected',String(board));
    g('cz-tab-quiz').tabIndex=board?-1:0;g('cz-tab-board').tabIndex=board?0:-1;
    if(board){g('cz-input').blur();loadBoard(true);}else {stopLiveBoard();League.invalidate(g('cz-board'));}
}
window.addEventListener('online',()=>{flushPending();if(boardVisible()){startLiveBoard();loadBoard(true);}});
window.addEventListener('lessogro:account-ready',()=>{
    SupabaseLeague.flushScores();
    stopLiveBoard();League.invalidate(g('cz-board'));
    if(S && S.user!==me() && g('cloze-page')?.classList.contains('active')){start();showTab('quiz');}
    flushPending();if(boardVisible())loadBoard(true);
});
document.addEventListener('visibilitychange',()=>{
    if(document.hidden)stopLiveBoard();else if(boardVisible())loadBoard(true);
});

// ---------- Kurulum ----------
const syncSnd = () => { g('cz-snd').innerHTML = (typeof isMuted !== 'undefined' && isMuted) ? ICON_OFF : ICON_ON; };
const active = () => S && g('cloze-page').classList.contains('active') && !g('cz-quizview').hidden;

function init() {
    const nav = document.querySelector('.bottom-nav');
    if (!nav || g('cloze-page')) return;
    const btn = document.createElement('button');
    btn.className = 'nav-btn'; btn.id = 'nav-cloze'; btn.setAttribute('aria-label', 'Test çöz');
    btn.onclick = () => switchTab('cloze');
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>';
    nav.insertBefore(btn, g('nav-profile'));
    const page = document.createElement('div');
    page.id = 'cloze-page'; page.className = 'page'; page.innerHTML = MARKUP;
    nav.parentNode.insertBefore(page, nav);

    Ico.fill(page);
    g('cz-tab-quiz').onclick = () => showTab('quiz');
    g('cz-tab-board').onclick = () => showTab('board');
    page.querySelector('.cz-tabs').addEventListener('keydown', e => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
        e.preventDefault();
        const board = e.key === 'End' || (e.key !== 'Home' && e.target.id === 'cz-tab-quiz');
        showTab(board ? 'board' : 'quiz');
        g(board ? 'cz-tab-board' : 'cz-tab-quiz').focus();
    });
    g('cz-del').onclick = del;
    g('cz-check').onclick = check;
    g('cz-snd').onclick = () => { toggleMute(); pauseAudio(); syncSnd(); };    // bu sekmede müzik çalmaz, sadece efektler
    g('cz-close').onclick = () => {
        const leave = () => { S = null; switchTab('reels'); };
        if (S && !S.ended && S.done > 0 && typeof askConfirm === 'function') askConfirm('Turdan çıkılsın mı?', 'Bu turdaki ilerleme kaybolacak.', leave);
        else leave();
    };
    const inp = g('cz-input'); inp.value = ' ';
    inp.addEventListener('input', () => {                                      // mobil klavye; ' ' nöbetçi karakteri Backspace'i yakalar
        const v = inp.value; inp.value = ' ';
        if (v === '') del(); else [...v.replace(' ', '')].forEach(c => isCh(c) && put(c));
    });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    document.addEventListener('keydown', e => {                                // fiziksel klavye
        if (!active() || e.target === inp || e.ctrlKey || e.metaKey || e.altKey) return;
        // Odaktaki düğmenin Enter/Space davranışını test kısayolları engellemesin.
        if (e.target.closest('button,a,input,textarea,select,[contenteditable]')) return;
        const open = g('cz-drawer').classList.contains('show');
        if (e.key === 'Enter') { e.preventDefault(); if (open) onNext(); else if (S.ended) start(); else check(); return; }
        if (open || S.ended) return;
        if (S.q.kind === 'mc') {                                               // A-D veya 1-4 ile seç
            const k = 'abcd'.indexOf(lc(e.key)) >= 0 ? 'abcd'.indexOf(lc(e.key)) : (+e.key - 1);
            if (k >= 0 && k < 4 && S.optBtns[k]) S.optBtns[k].click();
        } else if (e.key === 'Backspace') { e.preventDefault(); del(); }
        else if (e.key.length === 1 && isCh(e.key)) put(e.key);
    });

    const orig = window.switchTab;                                              // app.js'i değiştirmeden sekmeye bağlan
    window.switchTab = function (t) {
        orig(t);
        if (t === 'cloze') {
            syncSnd();
            const cat = currentCategory === 'all' ? null : currentCategory;
            if (!S || S.user !== me() || S.category !== cat) { start(); showTab('quiz'); }
            flushPending();
            if (!g('cz-boardview').hidden) loadBoard(true);
        } else {inp.blur();stopLiveBoard();League.invalidate(g('cz-board'));}
    };
}
init();
flushPending();
})();
```

## app.js — mevcut preloadNextImage fonksiyonunu değiştirin

```javascript
function preloadNextImage(el) {
    if(!el || document.hidden || navigator.connection?.saveData)return;
    // Gelecek beş kartın hem kaynak adresi hem gerçek resmi önceden hazırlanır.
    let next=el.nextElementSibling;
    for(let count=0;next && count<5;count++,next=next.nextElementSibling)StudyPhotos.warm(next);
}
```

## app.js — mevcut answerQuiz fonksiyonunu değiştirin

```javascript
function answerQuiz(btn, uid, userChoice) {
    const note = renderedNotes[uid];
    if (!note || note.answered) return;
    note.answered = true;

    const card = btn.closest('.quiz-card');
    const reel = btn.closest('.reel-item');
    StudyPhotos.reveal(reel.querySelector('.bg-media'));
    const buttons = card.querySelectorAll('.quiz-opt-btn');
    const feedback = card.querySelector('#feedback_' + uid);
    buttons.forEach(b => { b.style.pointerEvents = 'none'; b.disabled = true; });

    const isCorrect = (userChoice === note.correct);
    if (isCorrect) {
        quizCombo++;
        btn.classList.add('correct');
        feedback.className = 'quiz-feedback success';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('checkc', 18)} Tebrikler, doğru!${quizCombo >= 3 ? ' <span class="fb-combo">' + Ico.html('flame', 15) + quizCombo + ' seri</span>' : ''}</b><br>${esc(note.explanation)}`;
        quizStats.correct++;
    } else {
        quizCombo = 0;
        btn.classList.add('wrong');
        // Doğru şıkkı da göster
        buttons.forEach(b => { if (b !== btn) b.classList.add('correct-hint'); });
        feedback.className = 'quiz-feedback error';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('xc', 18)} Maalesef yanlış!</b><br>${esc(note.explanation)}`;
        quizStats.wrong++;
    }
    quizFx(reel, isCorrect);
    if (typeof note.quizIndex === 'number' && !quizStats.answered.includes(note.quizIndex)) {
        quizStats.answered.push(note.quizIndex);
    }
    saveUser(QUIZ_KEY, quizStats);    // quiz sonucu hesaba özel saklanır
    feedback.style.display = 'block';
    updateQuizStatUI();
    // Hızlı testte doğru cevap +10 puan; aynı kart ikinci kez yanıtlanamaz.
    if(isCorrect)backendLeague.saveScore(10,{
        username:backendLeague.getUsername(),
        clientId:note.scoreClientId || (note.scoreClientId=crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2))
    }).catch(()=>{});
}
```

## media-engine.js

Üstteki süre satırı:

```javascript
const TIMEOUT=5000, PHOTO_LIMIT=12000, SOURCE_LIMIT=20000, motion=matchMedia('(prefers-reduced-motion: reduce)');
```

Mevcut warm fonksiyonunu değiştirin:

```javascript
    function warm(container){
        if(navigator.connection?.saveData || document.hidden)return;
        const s=container && targets.get(container);
        if(s)prefetch(s); // Gelecek kartın kaynağı + bitmap; DOM gösterimi görünür olunca başlar.
    }
```

`media-sources.js`, `leaderboard-reader.js` ve `sw.js` dosyalarının tam güncellenmiş sürümleri de ZIP’te bulunur. Sonraki beş kartın arama önceliği ve yazımdan sonra anlık sıralama yenilemesi için bunları birlikte güncelleyin.
