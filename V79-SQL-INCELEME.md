# V79 SQL — tam inceleme ve yerel doğrulama

23 Ekim 2026. **CANLIYA UYGULANMADI.** Kullanıcı şimdilik uygulamayı reddetti;
SQL yalnız dosya olarak tutulur. Bu belge bir canlı hesap/cihaz testi değildir.

## Kapsam

Proje: Lessogro (`dodrflkwjekldjipgbqd`). Mevcut tanımlar salt okunur incelendi.
Dört mevcut `lessogro_private` fonksiyonunun gövdesi güncellenmek üzere hazırlandı:

1. `account_guard_progression_v53`: başka bir test, son başarısız testin ortak
   kilidine takılmaz. Aynı son başarısız teste dönüşte mevcut beş soru denetimi kalır.
2. `league_validate_lesson_v46`: aynı kurs/sınıf yolundaki önceki test için
   sunucuda doğrulanmış bitmiş deneme erişim koşulunu sağlar. Henüz bitirilmemiş
   önceki test, mevcut ders sırası ve sınıf/seviye yolu denetimi korunur.
3. `account_apply_test`: doğrulanmış bitişi ayrı `progress.attemptedLessons`
   JSON alanına kaydeder. Başarısız test `completed:true` yapılmaz.
4. `account_snapshot`: başarı politikası `v53` kalır; ayrı erişim uyumluluk
   bilgisi `progressionAccessVersion: v79` döner.

SQL yeni tablo/sütun/RLS/grant oluşturmaz. Mevcut hesapları, puanları, içerik
kimliklerini veya geçmişi topluca değiştirmez/silmez. Fonksiyonlar gelecekteki
normal test işlemlerinde yeni erişim özetini üretir. Yeniden çalıştırılınca
işaretli gövde atlanır; beklenen mevcut tanımın hash'i uyuşmazsa işlem durur.
Bütün değişiklikler tek transaction içindedir. Puanlama RPC'leri değiştirilmez.

## Doğrulama — yalnız yalıtılmış yerel ortam

Canlıdan salt okunur alınan mevcut fonksiyon tanımları, ağsız geçici PostgreSQL
(PGlite) ortamında, sentetik kayıtlarla incelendi. Değiştirilmeyen cevap kontrolü
ve dönem yardımcıları bu küçük ortamda taklit edildi. Bu nedenle gerçek hesap,
canlı oturum, cihaz veya uçtan uca cevap doğrulaması yapılmış sayılmaz.

| Senaryo | Yerel sonuç |
|---|---|
| Eski ortak başarısızlık kilidi | Değişiklik öncesinde yeniden üretildi |
| 2/5 başarısız test → sıradaki test | Açıldı; başarısız ders tamamlanmış sayılmadı |
| Henüz bitirilmemiş bir sonraki ön koşulu atlama | Engellendi |
| Farklı kursun ilk testi | Ortak başarısızlıktan etkilenmedi |
| Bağımsız sınıf yolu | Korundu |
| Aynı son başarısız testte soru kümesi denetimi | Korundu |
| Önceki 30 → yeni deneme 20 | +0; önceki kazanım 30 kaldı |
| Önceki 30 → yeni deneme 100 | +70; test toplamı 100 |
| Aynı testte yeniden 100 | +0; toplam 100 kaldı |
| Aynı makbuzu tekrar gönderme | Uygulanan yeni puan +0 |
| Diğer testin ilk 100 puanı | Bağımsız +100 |
| Migration'ı iki kez çalıştırma | Yerelde güvenli; ikinci çalışmada atlandı |

Mevcut sistem **en iyi puandaki artışı** verir. 30→60 durumunda katkı +30'dur;
60'ı önceki 30'a ekleyen yeni bir birikim sistemi kurulmadı. Formül ve UID/test
kilidi/makbuz tekilleştirmesi aynen korundu. Sonuç ekranı artık sunucunun
`appliedPoints` değerini gösterir; tekrar gönderim eski kazancı yeniden +puan
gibi göstermez. İstemci kalan tavana aykırı bir sunucu cevabını reddeder.

Kanıtlar: `verification-v79/local-database.json`, `verification-v79/behavior-v79.json`.
Yerel Chrome'da gerçek uygulama kartından 2/5 sonuca ve sonraki beş soruluk teste
geçiş de incelendi; puan gösterimi için taşıma yanıtı taklit edildi.

## Tam fonksiyon farkları

Aşağıdaki fark, normalize edilmiş mevcut/yeni dört gövdenin tüm değişiklikleridir.
Satır sonu biçimi farkları gösterilmez. Transaction ve hash kontrolleri, alttaki
**tam çalıştırılabilir SQL** içinde yer alır.

```diff
--- mevcut/account_apply_test.sql
+++ V79/account_apply_test.sql
@@ -51,6 +51,18 @@
     end if;
   end if;
 
+  -- V79_OPTIONAL_RETRY: access record only; failed attempts do not complete lessons.
+  if h.details->>'progressionPolicyVersion'='v53' and h.total=5
+    and extract(epoch from r.created_at)*1000>=(case
+      when jsonb_typeof(p->'attemptedLessons'->l.lesson_id->'at')='number'
+        and p->'attemptedLessons'->l.lesson_id->>'at' ~ '^[0-9]{1,16}$'
+      then (p->'attemptedLessons'->l.lesson_id->>'at')::numeric else 0 end) then
+    p:=p||jsonb_build_object('attemptedLessons',coalesce(p->'attemptedLessons','{}')||
+      jsonb_build_object(l.lesson_id,jsonb_build_object('testId',l.test_id,'course',l.course,
+        'total',5,'done',5,'correct',first_n+retry_n,'clientId',p_client_id,
+        'at',floor(extract(epoch from r.created_at)*1000)::bigint)));
+  end if;
+
   latest:=r.created_at>=coalesce((old->>'lastCompletedAt')::timestamptz,'-infinity'::timestamptz);
   receipts:=coalesce(old->'receipts','[]');
   if jsonb_typeof(receipts)<>'array' then receipts:='[]';end if;
--- mevcut/account_guard_progression_v53.sql
+++ V79/account_guard_progression_v53.sql
@@ -8,7 +8,8 @@
 begin
   select progress->'pendingFailure' into failure from lessogro_private.account_state where owner_id=p_uid;
   if failure is null or failure->>'policyVersion' is distinct from 'v53' then return;end if;
-  if failure->>'testId' is distinct from p_test then raise exception 'FAILED_TEST_REQUIRED';end if;
+  -- V79_OPTIONAL_RETRY: a failed lesson never locks a different lesson.
+  if failure->>'testId' is distinct from p_test then return;end if;
   if jsonb_typeof(p_questions) is distinct from 'array' or jsonb_array_length(p_questions)<>5 then
     raise exception 'FAILED_QUESTION_SET_REQUIRED';end if;
   select jsonb_agg(jsonb_build_object('key',value->>'key','kind',value->>'kind') order by ord)
--- mevcut/account_snapshot.sql
+++ V79/account_snapshot.sql
@@ -22,7 +22,7 @@
     'rewardedTestRounds',rewarded,'ink',ink);
   history_page:=lessogro_private.account_history_page(p_uid,null,100);
   return jsonb_build_object('ownerId',p_uid,'revision',s.revision,'serverTime',round(extract(epoch from now())*1000)::bigint,
-    'timezone',s.timezone,'walletBalance',s.wallet_balance,'ink',ink,'daily',daily,'progress',s.progress||jsonb_build_object('progressionPolicyVersion','v53'),
+    'timezone',s.timezone,'walletBalance',s.wallet_balance,'ink',ink,'daily',daily,'progress',s.progress||jsonb_build_object('progressionPolicyVersion','v53','progressionAccessVersion','v79') /* V79_OPTIONAL_RETRY */,
     'streak',lessogro_private.account_streak(p_uid),'quiz',jsonb_build_object('correct',s.quiz_correct,'wrong',s.quiz_wrong,'answered',s.quiz_answered),
     'history',history_page->'history','historyCursor',history_page->'cursor','historyHasMore',history_page->'hasMore',
     'imported',s.imported_at is not null,
--- mevcut/league_validate_lesson_v46.sql
+++ V79/league_validate_lesson_v46.sql
@@ -24,7 +24,15 @@
       where prev.course=lesson_row.course and prev.ordinal<lesson_row.ordinal
         /* V73_CURRICULUM_TRACK: yalnız aynı sınıf yolunun ön koşulu */
         and lessogro_private.curriculum_track_v73(prev.course,prev.unit_id)=lessogro_private.curriculum_track_v73(lesson_row.course,lesson_row.unit_id)
-        and not coalesce((s.progress->'lessons'->prev.lesson_id->>'completed')::boolean,false)) then raise exception 'LESSON_LOCKED';end if;
+        -- V79_OPTIONAL_RETRY: preserve the existing course/track order;
+        -- a verified completed attempt satisfies access, but is not a pass.
+        and not (coalesce((s.progress->'lessons'->prev.lesson_id->>'completed')::boolean,false)
+          or exists(select 1 from lessogro_private.account_history ah
+            where ah.owner_id=uid and ah.lesson_id=prev.lesson_id and ah.kind='lesson'
+              and ah.total=5 and ah.first_correct between 0 and 5 and ah.retry_correct between 0 and 5
+              and ah.first_correct+ah.retry_correct<=5
+              and ah.details->>'progressionPolicyVersion'='v53')))
+    then raise exception 'LESSON_LOCKED';end if;
   for question_item in select value from jsonb_array_elements(p_validation->'questions') loop
     if jsonb_typeof(question_item) is distinct from 'object'
       or question_item->>'key' is null
```

## Tam çalıştırılabilir SQL — onay gelmeden çalıştırma

Dosya: `supabase/migrations/20261022215720_optional_failed_tests_v79.sql`.
SHA-256: `bbe823bb18a2c0c642f4cc6c4c37157e8f6bb6f27be50b402e007b787ff74a69`.

```sql
-- V79: FAILED retries become optional. REVIEW REQUIRED BEFORE PRODUCTION APPLY.
-- Changes only four existing private function bodies. No table/column/RLS/grant change.
-- Existing accounts, history, scores, lesson IDs and content are not rewritten.
-- 5 questions / >=3 correct remains the pass rule. Coins and score RPCs stay unchanged.
-- Verified completed attempts satisfy sequential access, including failed attempts.
-- Current course and curriculum-track prerequisites are preserved.
-- Original definition hashes are checked; an unexpected server version aborts all changes.
begin;


do $v79_patch$
declare signature regprocedure:='lessogro_private.account_apply_test(uuid,text)'::regprocedure; original text;
begin
  original:=pg_get_functiondef(signature);
  if position('V79_OPTIONAL_RETRY' in original)>0 then return;end if;
  if md5(original)<>'aea7a9b35316a3a8f6677d1b99256a0e' then
    raise exception 'V79_BASE_MISMATCH: account_apply_test';
  end if;
  execute $v79_definition$
CREATE OR REPLACE FUNCTION lessogro_private.account_apply_test(p_uid uuid, p_client_id text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare r public.leaderboard_rounds%rowtype;l lessogro_private.account_lessons%rowtype;h lessogro_private.account_history%rowtype;
  p jsonb;old jsonb;c jsonb;receipts jsonb;fresh boolean;latest boolean;pts integer;first_n integer;retry_n integer;
  baseline_before timestamptz;progression_at timestamptz;
begin
  select * into r from public.leaderboard_rounds where owner_id=p_uid and client_id=p_client_id;
  if not found then
    -- Eski hafta için lig katkısı verilmeyen sonuç kişisel geçmişte korunur.
    select * into h from lessogro_private.account_history where owner_id=p_uid and client_id=p_client_id and kind='lesson';
    if not found then return;end if;
    r.test_id:=h.test_id;r.attempt_points:=h.attempt_points;r."first":=h.first_correct;r."retry":=h.retry_correct;r."total":=h.total;r.created_at:=h.at;
  end if;
  if r.test_id is null then return;end if;
  select * into l from lessogro_private.account_lessons where test_id=r.test_id;
  if not found or r."total" is distinct from 5 or r."first" is null or r."retry" is null or r.attempt_points is null or r."first" not between 0 and 5
    or r."retry" not between 0 and 5 or r."first"+r."retry">5
    or r.attempt_points is distinct from least(100,round(20*(r."first"+r."retry"*0.48))::integer) then return; end if;
  select progress,legacy_progress_before into p,baseline_before from lessogro_private.account_state where owner_id=p_uid;
  insert into lessogro_private.account_applied_tests(owner_id,client_id) values(p_uid,p_client_id)
    on conflict do nothing;
  -- Sınırlı yerel makbuz listesi eski toplamın bütünlüğünü belirleyemez.
  -- Eski uzak/haftası geçmiş kayıt tekilleştirilir; aktarılmış toplam yeniden artırılmaz.
  fresh:=found and (baseline_before is null or r.created_at>=baseline_before);
  if jsonb_typeof(p) is distinct from 'object' then p:='{}';end if;
  old:=coalesce(p->'lessons'->l.lesson_id,'{}');c:=coalesce(p->'courses'->l.course,'{}');
  pts:=r.attempt_points;first_n:=r."first";retry_n:=r."retry";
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

  -- V79_OPTIONAL_RETRY: access record only; failed attempts do not complete lessons.
  if h.details->>'progressionPolicyVersion'='v53' and h.total=5
    and extract(epoch from r.created_at)*1000>=(case
      when jsonb_typeof(p->'attemptedLessons'->l.lesson_id->'at')='number'
        and p->'attemptedLessons'->l.lesson_id->>'at' ~ '^[0-9]{1,16}$'
      then (p->'attemptedLessons'->l.lesson_id->>'at')::numeric else 0 end) then
    p:=p||jsonb_build_object('attemptedLessons',coalesce(p->'attemptedLessons','{}')||
      jsonb_build_object(l.lesson_id,jsonb_build_object('testId',l.test_id,'course',l.course,
        'total',5,'done',5,'correct',first_n+retry_n,'clientId',p_client_id,
        'at',floor(extract(epoch from r.created_at)*1000)::bigint)));
  end if;

  latest:=r.created_at>=coalesce((old->>'lastCompletedAt')::timestamptz,'-infinity'::timestamptz);
  receipts:=coalesce(old->'receipts','[]');
  if jsonb_typeof(receipts)<>'array' then receipts:='[]';end if;
  if not receipts @> jsonb_build_array(p_client_id) then receipts:=receipts||jsonb_build_array(p_client_id);end if;
  select coalesce(jsonb_agg(value),'[]') into receipts from
    (select value from jsonb_array_elements(receipts) with ordinality a(value,ord) order by ord desc limit 256) q;

  if first_n+retry_n>=3 or (h.details->>'progressionPolicyVersion' is distinct from 'v53'
    and r.created_at<(select cutoff from lessogro_private.account_migrations where version='v53-success')) then
  old:=old||jsonb_build_object('completed',true,'total',5,'done',5,'course',l.course,'unitId',l.unit_id,
    'completedAt',coalesce(old->>'completedAt',r.created_at::text),'lastCompletedAt',case when latest then r.created_at::text else old->>'lastCompletedAt' end,
    'clientId',case when latest then p_client_id else old->>'clientId' end,'first',case when latest then first_n else (old->>'first')::integer end,'bestFirst',greatest(coalesce((old->>'bestFirst')::integer,0),first_n),
    'pts',case when latest then pts else (old->>'pts')::integer end,'bestPts',greatest(coalesce((old->>'bestPts')::integer,0),pts),
    'rounds',coalesce((old->>'rounds')::integer,0)+case when fresh then 1 else 0 end,'receipts',receipts);
  p:=jsonb_set(p,'{lessons}',coalesce(p->'lessons','{}')||jsonb_build_object(l.lesson_id,old),true);
  end if;
  p:=p||jsonb_build_object('best',greatest(coalesce((p->>'best')::integer,0),first_n),
    'bestPts',greatest(coalesce((p->>'bestPts')::integer,0),pts));
  if fresh and (first_n+retry_n>=3 or (h.details->>'progressionPolicyVersion' is distinct from 'v53' and r.created_at<(select cutoff from lessogro_private.account_migrations where version='v53-success'))) then
    p:=p||jsonb_build_object('played',coalesce((p->>'played')::bigint,0)+1);
    c:=c||jsonb_build_object('played',coalesce((c->>'played')::bigint,0)+1,
      'bestPts',greatest(coalesce((c->>'bestPts')::integer,0),pts),
      'answered',coalesce((c->>'answered')::bigint,0)+5,'first',coalesce((c->>'first')::bigint,0)+first_n,
      'retry',coalesce((c->>'retry')::bigint,0)+retry_n);
    p:=jsonb_set(p,'{courses}',coalesce(p->'courses','{}')||jsonb_build_object(l.course,c),true);
  end if;
  receipts:=coalesce(p->'roundReceipts','[]');
  if not receipts @> jsonb_build_array(p_client_id) then receipts:=receipts||jsonb_build_array(p_client_id);end if;
  select coalesce(jsonb_agg(value),'[]') into receipts from
    (select value from jsonb_array_elements(receipts) with ordinality a(value,ord) order by ord desc limit 256) q;
  p:=p||jsonb_build_object('roundReceipts',receipts);
  update lessogro_private.account_state set progress=p where owner_id=p_uid;
end $function$

$v79_definition$;
end $v79_patch$;


do $v79_patch$
declare signature regprocedure:='lessogro_private.account_guard_progression_v53(uuid,text,jsonb)'::regprocedure; original text;
begin
  original:=pg_get_functiondef(signature);
  if position('V79_OPTIONAL_RETRY' in original)>0 then return;end if;
  if md5(original)<>'ba0673bcccccf99edd7de56515783aba' then
    raise exception 'V79_BASE_MISMATCH: account_guard_progression_v53';
  end if;
  execute $v79_definition$
CREATE OR REPLACE FUNCTION lessogro_private.account_guard_progression_v53(p_uid uuid, p_test text, p_questions jsonb)
 RETURNS void
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare failure jsonb;canonical jsonb;
begin
  select progress->'pendingFailure' into failure from lessogro_private.account_state where owner_id=p_uid;
  if failure is null or failure->>'policyVersion' is distinct from 'v53' then return;end if;
  -- V79_OPTIONAL_RETRY: a failed lesson never locks a different lesson.
  if failure->>'testId' is distinct from p_test then return;end if;
  if jsonb_typeof(p_questions) is distinct from 'array' or jsonb_array_length(p_questions)<>5 then
    raise exception 'FAILED_QUESTION_SET_REQUIRED';end if;
  select jsonb_agg(jsonb_build_object('key',value->>'key','kind',value->>'kind') order by ord)
    into canonical from jsonb_array_elements(p_questions) with ordinality q(value,ord);
  if canonical is distinct from failure->'questions' then raise exception 'FAILED_QUESTION_SET_REQUIRED';end if;
end $function$

$v79_definition$;
end $v79_patch$;


do $v79_patch$
declare signature regprocedure:='lessogro_private.account_snapshot(uuid)'::regprocedure; original text;
begin
  original:=pg_get_functiondef(signature);
  if position('V79_OPTIONAL_RETRY' in original)>0 then return;end if;
  if md5(original)<>'c4c2311e1827925e6366c6eb3bec1496' then
    raise exception 'V79_BASE_MISMATCH: account_snapshot';
  end if;
  execute $v79_definition$
CREATE OR REPLACE FUNCTION lessogro_private.account_snapshot(p_uid uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s lessogro_private.account_state%rowtype;ink jsonb;daily jsonb;history_page jsonb;consumed jsonb;purchases jsonb;rewarded jsonb;
begin
  select * into s from lessogro_private.account_state where owner_id=p_uid;
  if not found then raise exception 'ACCOUNT_REQUIRED';end if;
  select coalesce(jsonb_agg(natural_key),'[]') into consumed from (select natural_key from lessogro_private.account_operations
    where owner_id=p_uid and kind='ink_consume' order by created_at desc limit 512) q;
  select coalesce(jsonb_agg(natural_key),'[]') into purchases from (select natural_key from lessogro_private.account_operations
    where owner_id=p_uid and kind='ink_purchase' order by created_at desc limit 512) q;
  select coalesce(jsonb_agg(client_id),'[]') into rewarded from (select client_id from lessogro_private.account_test_rewards
    where owner_id=p_uid order by day desc,client_id limit 64) q;
  ink:=jsonb_build_object('version',1,'level',s.ink_level,
    'nextAt',case when s.ink_next_at is null then 0 else round(extract(epoch from s.ink_next_at)*1000)::bigint end,
    'lastObservedAt',round(extract(epoch from now())*1000)::bigint,'consumed',consumed,'purchases',purchases);
  daily:=jsonb_build_object('economyVersion',1,'walletBalance',s.wallet_balance,'rewardDay',s.reward_day,
    'dailyTestCoinsEarned',s.daily_test_coins,'lastLoginDate',coalesce(s.last_login_day::text,''),
    'rewardedTestRounds',rewarded,'ink',ink);
  history_page:=lessogro_private.account_history_page(p_uid,null,100);
  return jsonb_build_object('ownerId',p_uid,'revision',s.revision,'serverTime',round(extract(epoch from now())*1000)::bigint,
    'timezone',s.timezone,'walletBalance',s.wallet_balance,'ink',ink,'daily',daily,'progress',s.progress||jsonb_build_object('progressionPolicyVersion','v53','progressionAccessVersion','v79') /* V79_OPTIONAL_RETRY */,
    'streak',lessogro_private.account_streak(p_uid),'quiz',jsonb_build_object('correct',s.quiz_correct,'wrong',s.quiz_wrong,'answered',s.quiz_answered),
    'history',history_page->'history','historyCursor',history_page->'cursor','historyHasMore',history_page->'hasMore',
    'imported',s.imported_at is not null,
    'preferences',jsonb_build_object('guide',jsonb_build_object('version',1,'completedAt',s.guide_completed_at)));
end $function$

$v79_definition$;
end $v79_patch$;


do $v79_patch$
declare signature regprocedure:='lessogro_private.league_validate_lesson_v46(text,jsonb)'::regprocedure; original text;
begin
  original:=pg_get_functiondef(signature);
  if position('V79_OPTIONAL_RETRY' in original)>0 then return;end if;
  if md5(original)<>'9a9f819d676d87d0bf9c62368d8392a0' then
    raise exception 'V79_BASE_MISMATCH: league_validate_lesson_v46';
  end if;
  execute $v79_definition$
CREATE OR REPLACE FUNCTION lessogro_private.league_validate_lesson_v46(p_test text, p_validation jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare lesson_row lessogro_private.account_lessons%rowtype;question_item jsonb;keys_json jsonb:='[]';
  first_n integer:=0;retry_n integer:=0;status_text text;uid uuid:=auth.uid();
begin
  if jsonb_typeof(p_validation) is distinct from 'object'
    or p_validation->>'answerPolicyVersion' is distinct from 'v45'
    or jsonb_typeof(p_validation->'questions') is distinct from 'array'
    or jsonb_array_length(p_validation->'questions')<>5 then raise exception 'UNVERIFIED_SCORE';end if;
  select * into lesson_row from lessogro_private.account_lessons
    where test_id=p_test and lesson_id=p_validation->>'lessonId';
  if not found then raise exception 'INVALID_TEST_ID';end if;
  perform lessogro_private.account_guard_progression_v53(uid,p_test,p_validation->'questions');
  -- Bulut hesabında mevcut sıralı ders kilidi aynen kullanılır.
  if exists(select 1 from lessogro_private.account_state where owner_id=uid)
    and not exists(select 1 from lessogro_private.account_state s where s.owner_id=uid
      and coalesce((s.progress->'lessons'->lesson_row.lesson_id->>'completed')::boolean,false))
    and exists(select 1 from lessogro_private.account_lessons prev
      join lessogro_private.account_state s on s.owner_id=uid
      where prev.course=lesson_row.course and prev.ordinal<lesson_row.ordinal
        /* V73_CURRICULUM_TRACK: yalnız aynı sınıf yolunun ön koşulu */
        and lessogro_private.curriculum_track_v73(prev.course,prev.unit_id)=lessogro_private.curriculum_track_v73(lesson_row.course,lesson_row.unit_id)
        -- V79_OPTIONAL_RETRY: preserve the existing course/track order;
        -- a verified completed attempt satisfies access, but is not a pass.
        and not (coalesce((s.progress->'lessons'->prev.lesson_id->>'completed')::boolean,false)
          or exists(select 1 from lessogro_private.account_history ah
            where ah.owner_id=uid and ah.lesson_id=prev.lesson_id and ah.kind='lesson'
              and ah.total=5 and ah.first_correct between 0 and 5 and ah.retry_correct between 0 and 5
              and ah.first_correct+ah.retry_correct<=5
              and ah.details->>'progressionPolicyVersion'='v53')))
    then raise exception 'LESSON_LOCKED';end if;
  for question_item in select value from jsonb_array_elements(p_validation->'questions') loop
    if jsonb_typeof(question_item) is distinct from 'object'
      or question_item->>'key' is null
      or not lesson_row.fact_keys @> jsonb_build_array(question_item->>'key')
      or keys_json @> jsonb_build_array(question_item->>'key')
      or question_item->>'kind' is null or question_item->>'kind' not in ('mc','cloze') then raise exception 'INVALID_ANSWERS';end if;
    keys_json:=keys_json||jsonb_build_array(question_item->>'key');
    status_text:=lessogro_private.account_answer_status_v45(question_item);
    first_n:=first_n+case when status_text='first' then 1 else 0 end;
    retry_n:=retry_n+case when status_text='retry' then 1 else 0 end;
  end loop;
  return jsonb_build_object('first',first_n,'retry',retry_n,'total',5,
    'points',least(100,round(20*(first_n+retry_n*0.48))::integer));
end $function$

$v79_definition$;
end $v79_patch$;

notify pgrst,'reload schema';
commit;
```
