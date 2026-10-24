# V87 SQL incelemesi — canlıya uygulandı

24 Ekim 2026, dosya özelindeki açık onayla Lessogro
(`dodrflkwjekldjipgbqd`) projesine uygulandı. Canlı migration: `20261024194100`.
Kaydedilen SQL metni aşağıdaki onaylı kaynakla aynıdır. Güncel makbuz
`verification-v87/deployment.json` içindedir; bu dosya yeniden çalıştırılmaz.

Tam dosya: `supabase/migrations/20261024173902_duel_topics_start_v87.sql`  
SHA-256: `fbef2b66b6621aaf106f265cda9ffffc2d22dce81bb8bcd6ecc4f84129cea89c`  
Boyut: 26296 bayt.

## Neden gerekli?

Rastgele konu seçimi istemcide yapılamaz: iki oyuncu aynı, önceden belirlenmiş
soru setini almalı ve yalnız ortak açık derslere erişebilmelidir. Mevcut public
RPC adı `lessogro_duels_v85` korunur. Yeni yetenek sunucudan doğrulanmadan
istemcideki Rastgele konular seçimi kapalı kalır; eski düello çalışmaya devam eder.

## Kapsam

| Mevcut özel tablo | Ek alan |
| --- | --- |
| `duel_invites_v85` | `random_topics_v87 boolean`, varsayılan false |
| `duel_queue_v85` | `random_topics_v87 boolean`, varsayılan false |
| `duel_matches_v85` | `random_topics_v87 boolean`, varsayılan false; `topics_v87 text[]`, varsayılan boş |

Yeni tablo, eğitim kaydı, indeks veya Cron işi yoktur. Altı özel yardımcı/giriş
fonksiyonu eklenir. Mevcut iki özel gövde (`duels_v85`, `duel_pair_v85`) yalnız
konu tercihinin davet/kuyrukta saklanması, ortak konu sayısının doğrulanması ve
seçim modlarının eşleşmesi için değiştirilir. Public invoker yeni özel girişe
yönlendirilir. V86 kod doğrulayıcısı, 10 dakika/tek kullanım/arkadaşlık kuralları
aynı katmandan devam eder.

RLS ve doğrudan tablo izinleri değişmez. Yeni yardımcılar doğrudan istemciye
açılmaz. Eski özel V86 girişindeki authenticated EXECUTE yeni V87 girişine
taşınır; public RPC'nin authenticated izni korunur, anonim erişim kapalıdır.
Yeni definer giriş gerçek auth UID/oturum doğrulayıcısını ve mevcut V86/V85
güvenlik yolunu kullanır. Yardımcılar boş search_path ile invoker'dır.

Soru/cevaplar `account_questions`, açık dersler `account_lessons` ve mevcut
erişim yardımcısından salt okunur alınır. Konu adları ünite başlığıdır; eski
cevap sözcüğü olabilen `topic` alanı başlangıç ekranına açılmaz.

Mevcut puan, Sikke, Mürekkep, XP, lig, görev, rozet, deneme geçmişi ve hesap
silme fonksiyonları değiştirilmez. Yeni eşleşmeler, zaten var olan ve iki
onay gerektiren ücret/ödül işlemlerini kullanır. Yeni bir ödül türü yoktur.

## Kurulum güvenliği ve kontrol sınırı

Dosya tek `begin/commit` işlemidir. İlk gövde özeti kontrolü, beklenmeyen V85/V86
girişi, eşleştirici veya public yönlendirme değişikliği varsa DDL'den önce durur.
Koruma hatası alınırsa denetimi kaldırmayın; güncel gövde incelenmelidir.
Yalnız bu dosya için ayrı canlı onay alındı ve normal migration aracıyla
uygulandı. Eski migration'ları veya bu kurulumu tekrar çalıştırmayın.

Yalıtılmış PGlite'de dosya iki kez uygulandı; veri/ACL/5 soru/ücret/iade/cevap
tekilleştirmesi ve eski test/XP/görev regresyonları geçti. Sonradan değiştirilmiş
bir gövde örneğinde korumanın DDL'yi durdurması da denendi. Bu kontroller canlı
Supabase SQL, HTTP, iki gerçek cihaz veya gerçek eşzamanlı yoğunluk testi değildir.
Canlı metadata/yetki ve advisor öncesi/sonrası incelemesi tamamlandı.
Yeni advisor grubu yok; mevcut uyarılar aktarım durum belgesindedir.
Kurulum, mevcut hesap/ilerleme/bakiye kayıtlarına DML çalıştırmaz.

Üretici: `node tools/build-duel-topics-v87.cjs`; yalnız bu mevcut yerel migration
dosyasını yeniden üretir, ağa/DB'ye bağlanmaz. CLI ile yeni dosya oluşturuldu;
elle tarih/sürüm uydurulmadı. Kapsam ve test kanıtları `verification-v87/` içindedir.

Resmî işlev/yetki başvurusu: [Supabase Database Functions](https://supabase.com/docs/guides/database/functions).

## Tam SQL

```sql
-- V87 LOCAL DRAFT: only common topic selection and match presentation metadata.
-- No new questions, wallet/XP/score formulas, Cron, account or progression writes.
begin;
do $$begin
 if(select md5(prosrc) from pg_proc where oid='lessogro_private.duel_pair_v85(uuid)'::regprocedure) not in('97873e2be5a316c118223461a252f8d7','9e9ec01e8c653d2cb67be338892ec23e') then raise exception 'V87_BASELINE_CHANGED: lessogro_private.duel_pair_v85(uuid)';end if;
 if(select md5(prosrc) from pg_proc where oid='lessogro_private.duels_v85(text,uuid,jsonb)'::regprocedure) not in('9179fb3b9b18812adddcb0f94233faa7','7ccf55859fb46ebb5c67951fed90ddee') then raise exception 'V87_BASELINE_CHANGED: lessogro_private.duels_v85(text,uuid,jsonb)';end if;
 if(select md5(prosrc) from pg_proc where oid='lessogro_private.duels_v86(text,uuid,jsonb)'::regprocedure) not in('86c629ef9da6050bc3b7d3a351dccceb','86c629ef9da6050bc3b7d3a351dccceb') then raise exception 'V87_BASELINE_CHANGED: lessogro_private.duels_v86(text,uuid,jsonb)';end if;
 if(select md5(prosrc) from pg_proc where oid='public.lessogro_duels_v85(text,uuid,jsonb)'::regprocedure) not in('6cf64daaecff1a1e240bbe66e80962de','81cbf9a9f4113c8980663a5ab14b8c4b') then raise exception 'V87_BASELINE_CHANGED: public router';end if;
end $$;
alter table lessogro_private.duel_invites_v85 add column if not exists random_topics_v87 boolean not null default false;
alter table lessogro_private.duel_queue_v85 add column if not exists random_topics_v87 boolean not null default false;
alter table lessogro_private.duel_matches_v85 add column if not exists random_topics_v87 boolean not null default false,
 add column if not exists topics_v87 text[] not null default '{}';

-- Use authored unit titles, NEVER account_questions.topic (legacy values may be the answer).
create or replace function lessogro_private.duel_pool_topics_v87(a uuid,b uuid,c text,lev text)
returns table(question_key text,topic text) language sql stable set search_path='' as $$
 with aa as materialized(select lesson_id from lessogro_private.quest_open_lessons_v82(a)),
 bb as materialized(select lesson_id from lessogro_private.quest_open_lessons_v82(coalesce(b,a)))
 select distinct k.key,nullif(btrim(l.unit_title),'')
 from lessogro_private.duel_lessons_v85 d join lessogro_private.account_lessons l using(lesson_id)
 join aa using(lesson_id) join bb using(lesson_id)
 cross join lateral jsonb_array_elements_text(l.fact_keys) k(key)
 join lessogro_private.duel_questions_v85 q on q.question_key=k.key
 where d.course=c and d.level=lev;
$$;

create or replace function lessogro_private.duel_pick_v87(a uuid,b uuid,c text,lev text,mixed boolean)
returns table(question_keys text[],topics text[]) language plpgsql set search_path='' as $$
declare keys_n text[];topics_n text[];
begin
 if mixed then
  with pool as materialized(select p.question_key,min(p.topic) topic
   from lessogro_private.duel_pool_topics_v87(a,b,c,lev) p where p.topic is not null group by p.question_key),
  ranked as(select *,row_number() over(partition by topic order by random()) tier,random() draw from pool),
  picked as(select question_key,topic from ranked order by tier,draw limit 5)
  select array_agg(question_key order by random()),array_agg(distinct topic order by topic) into keys_n,topics_n from picked;
  if cardinality(topics_n)<2 then raise exception 'NO_TOPIC_DIVERSITY';end if;
 else
  select array_agg(k) into keys_n from(select v k from lessogro_private.duel_pool_v85(a,b,c,lev) v order by random() limit 5)x;
  select array_agg(distinct p.topic order by p.topic) into topics_n from lessogro_private.duel_pool_topics_v87(a,b,c,lev) p
   where p.question_key=any(keys_n) and p.topic is not null;
 end if;
 if cardinality(keys_n) is distinct from 5 then raise exception 'NO_SHARED_QUESTIONS';end if;
 return query select keys_n,coalesce(topics_n,'{}'::text[]);
end $$;

create or replace function lessogro_private.duel_create_v87(a uuid,b uuid,c text,lev text,mode text,mixed boolean) returns uuid
language plpgsql set search_path='' as $$
declare keys_n text[];topics_n text[];mid uuid;
begin
 perform lessogro_private.duel_lock_v85(a,b);
 if a=b or lessogro_private.duel_blocked_v85(a,b) then raise exception 'UNAVAILABLE_USER';end if;
 if exists(select 1 from lessogro_private.duel_members_v85 where owner_id in(a,b)) then raise exception 'PLAYER_BUSY';end if;
 begin
  select p.question_keys,p.topics into keys_n,topics_n from lessogro_private.duel_pick_v87(a,b,c,lev,mixed) p;
 exception when raise_exception then
  -- Preserve V86's structured eligibility error/receipt, so a known code with
  -- insufficient shared topics cannot roll back its code-attempt quota.
  if sqlerrm='NO_TOPIC_DIVERSITY' then raise exception 'NO_SHARED_QUESTIONS';else raise;end if;
 end;
 insert into lessogro_private.duel_matches_v85(kind,course,level,player_a,player_b,question_keys,random_topics_v87,topics_v87)
  values(mode,c,lev,a,b,keys_n,mixed,topics_n) returning id into mid;
 insert into lessogro_private.duel_members_v85 values(a,mid),(b,mid);
 delete from lessogro_private.duel_queue_v85 where owner_id in(a,b);
 return mid;
end $$;

create or replace function lessogro_private.duel_pair_v85(uid uuid) returns uuid language plpgsql set search_path='' as $$
declare q lessogro_private.duel_queue_v85%rowtype;r lessogro_private.duel_queue_v85%rowtype;mid uuid;radius integer;
begin
 select * into q from lessogro_private.duel_queue_v85 where owner_id=uid;
 if not found then return null;end if;
 perform pg_advisory_xact_lock(hashtextextended('duel:pool:v85:'||q.course||':'||q.level,0));
 radius:=least(100,15+15*floor(extract(epoch from(clock_timestamp()-q.joined_at))/30)::integer);
 for r in select * from lessogro_private.duel_queue_v85 v where v.owner_id<>uid and v.course=q.course and v.level=q.level and v.random_topics_v87=q.random_topics_v87
  and v.seen_at>clock_timestamp()-interval '15 seconds' and abs(v.skill-q.skill)<=greatest(radius,
   least(100,15+15*floor(extract(epoch from(clock_timestamp()-v.joined_at))/30)::integer))
  and not lessogro_private.duel_blocked_v85(uid,v.owner_id) order by v.joined_at limit 12 loop
  perform lessogro_private.duel_lock_v85(uid,r.owner_id);
  if not exists(select 1 from lessogro_private.duel_queue_v85 where owner_id=uid) then return null;end if;
  if not exists(select 1 from lessogro_private.duel_queue_v85 where owner_id=r.owner_id and seen_at>clock_timestamp()-interval '15 seconds')
   or exists(select 1 from lessogro_private.duel_members_v85 where owner_id in(uid,r.owner_id)) then continue;end if;
  if(select count(*) from lessogro_private.duel_pool_v85(uid,r.owner_id,q.course,q.level))<5 then continue;end if;
  if q.random_topics_v87 and(select count(distinct p.topic) from lessogro_private.duel_pool_topics_v87(uid,r.owner_id,q.course,q.level) p)<2 then continue;end if;
  mid:=lessogro_private.duel_create_v87(uid,r.owner_id,q.course,q.level,'ranked',q.random_topics_v87);return mid;
 end loop;return null;
end $$;
create or replace function lessogro_private.duels_v85(p_action text,p_request uuid default null,p_payload jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=lessogro_private.safety_uid_v64();other uuid;mid uuid;code_n uuid;
 m lessogro_private.duel_matches_v85%rowtype;inv lessogro_private.duel_invites_v85%rowtype;f lessogro_private.friendships_v85%rowtype;
 prior lessogro_private.duel_requests_v85%rowtype;outcome jsonb:='{}';course_n text;level_n text;value_n text;
 keys text[];inserted integer;elapsed integer;right_n boolean;score_n integer;u uuid;active boolean:=false;skill_n integer;
 quota text;hits_n integer;
begin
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
   if p_payload->'randomTopics'='true'::jsonb then perform lessogro_private.duel_pick_v87(uid,other,course_n,level_n,true);end if;
   insert into lessogro_private.duel_invites_v85(sender,target,course,level,random_topics_v87) values(uid,other,course_n,level_n,coalesce(p_payload->'randomTopics'='true'::jsonb,false)) returning * into inv;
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
     mid:=lessogro_private.duel_create_v87(inv.sender,uid,inv.course,inv.level,'friend',inv.random_topics_v87);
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
    if p_payload->'randomTopics'='true'::jsonb then perform lessogro_private.duel_pick_v87(uid,null,course_n,level_n,true);end if;
    insert into lessogro_private.duel_queue_v85(owner_id,course,level,skill,random_topics_v87) values(uid,course_n,level_n,skill_n,coalesce(p_payload->'randomTopics'='true'::jsonb,false))
      on conflict(owner_id) do update set seen_at=clock_timestamp()
      where lessogro_private.duel_queue_v85.course=excluded.course and lessogro_private.duel_queue_v85.level=excluded.level and lessogro_private.duel_queue_v85.random_topics_v87=excluded.random_topics_v87;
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

create or replace function lessogro_private.duel_match_meta_v87(uid uuid,data jsonb) returns jsonb
language plpgsql stable set search_path='' as $$
declare m lessogro_private.duel_matches_v85%rowtype;
begin
 if data is null or data='null'::jsonb then return data;end if;
 select * into m from lessogro_private.duel_matches_v85 where id=(data->>'id')::uuid and uid in(player_a,player_b);
 if not found then return data;end if;
 return data||jsonb_build_object('randomTopics',m.random_topics_v87,'topics',to_jsonb(m.topics_v87));
end $$;

create or replace function lessogro_private.duel_decorate_v87(uid uuid,data jsonb) returns jsonb
language plpgsql stable set search_path='' as $$
declare value_n jsonb;flag boolean;
begin
 if data->>'ownerId' is distinct from uid::text then raise exception 'AUTH_REQUIRED';end if;
 data:=data||jsonb_build_object('duelTopicsVersion',87,'match',lessogro_private.duel_match_meta_v87(uid,data->'match'));
 if jsonb_typeof(data->'recent')='array' then
  select coalesce(jsonb_agg(lessogro_private.duel_match_meta_v87(uid,v) order by n),'[]') into value_n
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
 return data;
end $$;

create or replace function lessogro_private.duels_v87(p_action text,p_request uuid default null,p_payload jsonb default '{}') returns jsonb
language plpgsql security definer set search_path='' as $$
declare uid uuid:=lessogro_private.safety_uid_v64();data jsonb;
begin
 -- V86 still owns code normalization, expiry, friendship, rate limits and receipt handling.
 -- Separate SPI statements: stable metadata reads must see the preceding mutation.
 data:=lessogro_private.duels_v86(p_action,p_request,p_payload);
 return lessogro_private.duel_decorate_v87(uid,data);
end $$;
create or replace function public.lessogro_duels_v85(p_action text,p_request uuid default null,p_payload jsonb default '{}') returns jsonb
language sql security invoker set search_path='' as $$select lessogro_private.duels_v87(p_action,p_request,p_payload)$$;
revoke all on function lessogro_private.duel_pool_topics_v87(uuid,uuid,text,text),
 lessogro_private.duel_pick_v87(uuid,uuid,text,text,boolean),lessogro_private.duel_create_v87(uuid,uuid,text,text,text,boolean),
 lessogro_private.duel_match_meta_v87(uuid,jsonb),lessogro_private.duel_decorate_v87(uuid,jsonb),
 lessogro_private.duels_v87(text,uuid,jsonb) from public,anon,authenticated;
revoke execute on function lessogro_private.duels_v86(text,uuid,jsonb) from authenticated;
grant execute on function lessogro_private.duels_v87(text,uuid,jsonb),public.lessogro_duels_v85(text,uuid,jsonb) to authenticated;
revoke execute on function public.lessogro_duels_v85(text,uuid,jsonb) from public,anon;
notify pgrst,'reload schema';
commit;
```
