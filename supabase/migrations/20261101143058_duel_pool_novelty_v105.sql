-- V105 LOCAL DRAFT. No live application authorized.
-- Read Learn catalogs only; new history and source metadata belong exclusively to Duel.
BEGIN;
SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '90s';
LOCK TABLE lessogro_private.duel_matches_v85 IN SHARE ROW EXCLUSIVE MODE;

CREATE TABLE IF NOT EXISTS lessogro_private.duel_seen_questions_v105 (
 owner_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 question_key text NOT NULL,
 fingerprint text NOT NULL,
 course text NOT NULL,
 level text NOT NULL,
 seen_count bigint NOT NULL CHECK(seen_count>0),
 last_seen timestamptz NOT NULL,
 last_match_id uuid NOT NULL,
 PRIMARY KEY(owner_id,question_key)
);
ALTER TABLE lessogro_private.duel_seen_questions_v105 ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON lessogro_private.duel_seen_questions_v105 FROM PUBLIC,anon,authenticated;
CREATE INDEX IF NOT EXISTS duel_seen_questions_scope_v105
 ON lessogro_private.duel_seen_questions_v105(owner_id,course,level,fingerprint);
CREATE INDEX IF NOT EXISTS duel_seen_questions_latest_v105
 ON lessogro_private.duel_seen_questions_v105(owner_id,last_seen DESC,last_match_id);
ALTER TABLE lessogro_private.duel_seen_receipts_v95
 ADD COLUMN IF NOT EXISTS user_history_v105 boolean NOT NULL DEFAULT false;
ALTER TABLE lessogro_private.duel_questions_v85
 ADD COLUMN IF NOT EXISTS checked_payload_v105 text;

-- Validate the existing Duel cache once, rather than parsing every answer key on
-- every heartbeat. Any later content/source/key edit invalidates its checksum.
-- Future content publication may call this private helper explicitly.
CREATE OR REPLACE FUNCTION lessogro_private.duel_validate_catalog_v105()
RETURNS void LANGUAGE sql SET search_path='' AS $function$
 UPDATE lessogro_private.duel_questions_v85 q SET checked_payload_v105=
  CASE WHEN nullif(btrim(q.prompt),'') IS NOT NULL AND q.source_url ~ '^https?://[^[:space:]]+$'
   AND coalesce(s.provenance->>'reviewStatus','') NOT IN ('rejected','withheld','unverified')
   AND jsonb_typeof(q.choices)='array' AND jsonb_array_length(q.choices)=4
   AND (SELECT count(DISTINCT lower(btrim(v))) FROM jsonb_array_elements_text(q.choices) v WHERE nullif(btrim(v),'') IS NOT NULL)=4
   AND (SELECT count(*) FROM jsonb_array_elements_text(q.choices) v
    WHERE lessogro_private.account_answer_accepts_v45(v,a.accepted_answers,a.answer_language,a.answer_policy))=1
  THEN md5(jsonb_build_array(q.prompt,q.choices,a.accepted_answers,a.answer_language,a.answer_policy,q.source_url,
   coalesce(s.provenance->>'reviewStatus',''))::text) ELSE NULL END
 FROM lessogro_private.account_questions a LEFT JOIN lessogro_private.duel_question_scopes_v93 s USING(question_key)
 WHERE a.question_key=q.question_key;
$function$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_topic_id_v105(c text,l text,u text)
RETURNS text LANGUAGE sql IMMUTABLE SET search_path='' AS $function$
 SELECT 'unit:'||md5(jsonb_build_array(c,l,u)::text);
$function$;

-- Labels/legacy preference resolution need no question scan or answer-key access.
CREATE OR REPLACE FUNCTION lessogro_private.duel_topic_labels_v105()
RETURNS TABLE(course text,level text,topic text,topic_title text)
LANGUAGE sql STABLE SET search_path='' AS $function$
 SELECT DISTINCT d.course,d.level,lessogro_private.duel_topic_id_v105(d.course,d.level,l.unit_id),l.unit_title
 FROM lessogro_private.duel_lessons_v85 d JOIN lessogro_private.account_lessons l USING(lesson_id)
 WHERE d.course=l.course AND nullif(btrim(l.unit_id),'') IS NOT NULL AND nullif(btrim(l.unit_title),'') IS NOT NULL;
$function$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_catalog_v105()
RETURNS TABLE(course text,level text,topic text,topic_title text,question_key text,fingerprint text)
LANGUAGE sql STABLE SET search_path='' AS $function$
 WITH lessons AS MATERIALIZED (
  SELECT d.course,d.level,l.unit_id,l.unit_title,l.lesson_id,l.fact_keys
  FROM lessogro_private.duel_lessons_v85 d
  JOIN lessogro_private.account_lessons l USING(lesson_id)
  WHERE d.course=l.course AND nullif(btrim(l.unit_id),'') IS NOT NULL
   AND nullif(btrim(l.unit_title),'') IS NOT NULL
 ), candidates AS (
  SELECT l.course,l.level,l.unit_id,l.unit_title,k.key FROM lessons l
   CROSS JOIN LATERAL jsonb_array_elements_text(l.fact_keys) k(key)
  UNION
  SELECT l.course,l.level,l.unit_id,l.unit_title,s.question_key FROM lessons l
   JOIN lessogro_private.duel_question_scopes_v93 s USING(lesson_id)
 )
 SELECT DISTINCT c.course,c.level,lessogro_private.duel_topic_id_v105(c.course,c.level,c.unit_id),
  c.unit_title,c.key,coalesce(nullif(s.provenance->>'repeatFamilyV95',''),'stem:'||md5(lower(regexp_replace(q.prompt,'\s+',' ','g'))))
 FROM candidates c JOIN lessogro_private.duel_questions_v85 q ON q.question_key=c.key
 JOIN lessogro_private.account_questions a ON a.question_key=c.key AND a.course=c.course
 LEFT JOIN lessogro_private.duel_question_scopes_v93 s ON s.question_key=c.key
 WHERE q.checked_payload_v105=md5(jsonb_build_array(q.prompt,q.choices,a.accepted_answers,a.answer_language,a.answer_policy,q.source_url,
  coalesce(s.provenance->>'reviewStatus',''))::text);
$function$;

-- Old clients may submit a visible title only when it resolves unambiguously.
CREATE OR REPLACE FUNCTION lessogro_private.duel_topic_ids_v105(c text,l text,t text)
RETURNS text[] LANGUAGE sql STABLE SET search_path='' AS $function$
 WITH candidates AS (
  SELECT DISTINCT p.topic FROM lessogro_private.duel_topic_labels_v105() p
 WHERE t<>'*' AND(c='*' OR p.course=c) AND(l='*' OR(c='*' AND l='') OR p.level=l)
   AND(p.topic=t OR p.topic_title=t)
 ) SELECT CASE WHEN count(*)=1 THEN array_agg(topic) ELSE ARRAY[]::text[] END FROM candidates;
$function$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_pool_v93(a uuid,b uuid)
RETURNS TABLE(course text,level text,topic text,question_key text)
LANGUAGE sql STABLE SET search_path='' AS $function$
 SELECT p.course,p.level,p.topic,p.question_key FROM lessogro_private.duel_catalog_v105() p
 WHERE EXISTS(SELECT 1 FROM lessogro_private.account_state WHERE owner_id=a)
 AND EXISTS(SELECT 1 FROM lessogro_private.account_state WHERE owner_id=coalesce(b,a));
$function$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_recent_questions_v105(uid uuid,n integer)
RETURNS TABLE(question_key text,fingerprint text) LANGUAGE sql STABLE SET search_path='' AS $function$
 WITH matches AS MATERIALIZED (
  SELECT m.question_keys,m.question_no FROM lessogro_private.duel_matches_v85 m
  WHERE uid IN(m.player_a,m.player_b) AND m.question_at IS NOT NULL
  ORDER BY m.created_at DESC,m.id DESC LIMIT greatest(0,least(n,3))
 ), keys AS (
  SELECT k FROM matches m CROSS JOIN LATERAL unnest(m.question_keys) WITH ORDINALITY v(k,ord)
   WHERE ord<=m.question_no+1
  UNION
  -- Durable last-match keys survive the existing 90-day match cleanup.
  SELECT h.question_key FROM lessogro_private.duel_seen_questions_v105 h
   WHERE n>0 AND h.owner_id=uid AND h.last_match_id=(
    SELECT u.last_match_id FROM lessogro_private.duel_seen_questions_v105 u
    WHERE u.owner_id=uid ORDER BY u.last_seen DESC,u.last_match_id DESC LIMIT 1)
 ) SELECT k,lessogro_private.duel_fingerprint_v95(k) FROM keys;
$function$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_fresh_pool_v105(a uuid,b uuid)
RETURNS TABLE(course text,level text,topic text,question_key text,fingerprint text)
LANGUAGE sql STABLE SET search_path='' AS $function$
 WITH catalog AS MATERIALIZED(SELECT * FROM lessogro_private.duel_catalog_v105()),
 last_match AS MATERIALIZED (
  SELECT * FROM lessogro_private.duel_recent_questions_v105(a,1)
  UNION SELECT * FROM lessogro_private.duel_recent_questions_v105(coalesce(b,a),1)
 ), last_scope AS MATERIALIZED (
  SELECT DISTINCT ON(h.owner_id,c.course,c.level,c.topic)
   h.owner_id,c.course,c.level,c.topic,h.last_match_id
  FROM lessogro_private.duel_seen_questions_v105 h JOIN catalog c USING(question_key)
  WHERE h.owner_id IN(a,coalesce(b,a))
  ORDER BY h.owner_id,c.course,c.level,c.topic,h.last_seen DESC,h.last_match_id DESC
 ), scope_seen AS MATERIALIZED (
  SELECT s.course,s.level,s.topic,h.question_key,h.fingerprint
  FROM last_scope s JOIN lessogro_private.duel_seen_questions_v105 h
   ON h.owner_id=s.owner_id AND h.last_match_id=s.last_match_id
 ) SELECT p.course,p.level,p.topic,p.question_key,p.fingerprint
 FROM catalog p
 WHERE EXISTS(SELECT 1 FROM lessogro_private.account_state WHERE owner_id=a)
  AND EXISTS(SELECT 1 FROM lessogro_private.account_state WHERE owner_id=coalesce(b,a))
 AND NOT EXISTS(SELECT 1 FROM last_match h WHERE h.question_key=p.question_key OR h.fingerprint=p.fingerprint)
 AND NOT EXISTS(SELECT 1 FROM scope_seen h WHERE h.course=p.course AND h.level=p.level AND h.topic=p.topic
  AND(h.question_key=p.question_key OR h.fingerprint=p.fingerprint));
$function$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_options_v93(a uuid,b uuid,ac text,al text,atopic text,bc text,bl text,btopic text)
RETURNS TABLE(course text,level text,topic text,question_count bigint)
LANGUAGE sql STABLE SET search_path='' AS $function$
 WITH prefs AS MATERIALIZED (
  SELECT lessogro_private.duel_topic_ids_v105(ac,al,atopic) atids,
   lessogro_private.duel_topic_ids_v105(bc,bl,btopic) btids
 ) SELECT p.course,p.level,p.topic,count(DISTINCT p.fingerprint)
 FROM lessogro_private.duel_fresh_pool_v105(a,b) p CROSS JOIN prefs
 WHERE(ac='*' OR p.course=ac) AND(al='*' OR(ac='*' AND al='') OR p.level=al)
 AND(bc='*' OR p.course=bc) AND(bl='*' OR(bc='*' AND bl='') OR p.level=bl)
 AND(atopic='*' OR p.topic=ANY(atids)) AND(btopic='*' OR p.topic=ANY(btids))
 GROUP BY p.course,p.level,p.topic HAVING count(DISTINCT p.fingerprint)>=5;
$function$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_choose_v93(a uuid,b uuid,ac text,al text,atopic text,bc text,bl text,btopic text)
RETURNS TABLE(course text,level text,topic text,keys text[],repeated integer)
LANGUAGE plpgsql SET search_path='' AS $function$
BEGIN
 RETURN QUERY WITH prefs AS MATERIALIZED (
  SELECT lessogro_private.duel_topic_ids_v105(ac,al,atopic) atids,
   lessogro_private.duel_topic_ids_v105(bc,bl,btopic) btids
 ), base AS MATERIALIZED (
  SELECT p.* FROM lessogro_private.duel_fresh_pool_v105(a,b) p CROSS JOIN prefs
  WHERE(ac='*' OR p.course=ac) AND(al='*' OR(ac='*' AND al='') OR p.level=al)
  AND(bc='*' OR p.course=bc) AND(bl='*' OR(bc='*' AND bl='') OR p.level=bl)
  AND(atopic='*' OR p.topic=ANY(atids)) AND(btopic='*' OR p.topic=ANY(btids))
 ), recent AS MATERIALIZED (
  SELECT * FROM lessogro_private.duel_recent_questions_v105(a,3)
  UNION SELECT * FROM lessogro_private.duel_recent_questions_v105(coalesce(b,a),3)
 ), personal AS MATERIALIZED (
  SELECT u.course,u.level,u.fingerprint,sum(u.seen_count) uses,max(u.last_seen) last_seen
  FROM lessogro_private.duel_seen_questions_v105 u WHERE u.owner_id IN(a,b)
  GROUP BY u.course,u.level,u.fingerprint
 ), legacy AS MATERIALIZED (
  -- Keep older durable V95 history, including already-cleaned match IDs.
  SELECT u.course,u.level,u.fingerprint,sum(u.seen_count) uses,max(u.last_seen) last_seen
  FROM lessogro_private.duel_question_usage_v95 u WHERE u.user_low IN(a,b) OR u.user_high IN(a,b)
  GROUP BY u.course,u.level,u.fingerprint
 ), pool AS MATERIALIZED (
  SELECT DISTINCT ON(p.course,p.level,p.topic,p.fingerprint) p.*,
   greatest(coalesce(h.uses,0),coalesce(g.uses,0)) uses,
   greatest(h.last_seen,g.last_seen) last_seen,
   EXISTS(SELECT 1 FROM recent r WHERE r.question_key=p.question_key OR r.fingerprint=p.fingerprint) recently_seen
  FROM base p LEFT JOIN personal h USING(course,level,fingerprint)
  LEFT JOIN legacy g USING(course,level,fingerprint)
  WHERE p.fingerprint IS NOT NULL
  ORDER BY p.course,p.level,p.topic,p.fingerprint,random()
 ), scope AS (
  SELECT p.course,p.level,p.topic FROM pool p GROUP BY p.course,p.level,p.topic HAVING count(*)>=5
  ORDER BY(count(*) FILTER(WHERE uses=0)>=5) DESC,
   (count(*) FILTER(WHERE NOT recently_seen)>=5) DESC,random() LIMIT 1
 ), picked AS (
  SELECT p.* FROM pool p JOIN scope s USING(course,level,topic)
  -- Never-seen questions first; then avoid the last three matches when possible.
  -- The previous exposed match is excluded unconditionally by fresh_pool.
  ORDER BY(p.uses>0),p.recently_seen,p.uses,p.last_seen ASC NULLS FIRST,random() LIMIT 5
 ) SELECT p.course,p.level,p.topic,array_agg(p.question_key ORDER BY random()),
  count(*) FILTER(WHERE p.uses>0)::integer FROM picked p GROUP BY p.course,p.level,p.topic;
 IF NOT FOUND THEN RAISE EXCEPTION 'NO_SHARED_QUESTIONS';END IF;
END $function$;

CREATE OR REPLACE FUNCTION lessogro_private.duel_record_user_seen_v105(mid uuid)
RETURNS void LANGUAGE plpgsql SET search_path='' AS $function$
DECLARE m lessogro_private.duel_matches_v85%rowtype;r record;k text;fp text;stamp timestamptz;
BEGIN
 SELECT * INTO m FROM lessogro_private.duel_matches_v85 WHERE id=mid;
 IF NOT FOUND OR m.question_at IS NULL OR m.player_a IS NULL OR m.player_b IS NULL THEN RETURN;END IF;
 FOR r IN UPDATE lessogro_private.duel_seen_receipts_v95 SET user_history_v105=true
  WHERE match_id=mid AND NOT user_history_v105 RETURNING question_no LOOP
  k:=m.question_keys[r.question_no+1];fp:=lessogro_private.duel_fingerprint_v95(k);
  IF fp IS NULL THEN RAISE EXCEPTION 'V105_MISSING_QUESTION_FINGERPRINT';END IF;
  SELECT coalesce(min(received_at-elapsed_ms*interval '1 millisecond'),m.question_at)
   INTO stamp FROM lessogro_private.duel_answers_v85 WHERE match_id=mid AND question_no=r.question_no;
  INSERT INTO lessogro_private.duel_seen_questions_v105(owner_id,question_key,fingerprint,course,level,seen_count,last_seen,last_match_id)
  SELECT u,k,fp,m.course,m.level,1,stamp,mid FROM unnest(ARRAY[m.player_a,m.player_b]) u ORDER BY u
  ON CONFLICT(owner_id,question_key) DO UPDATE SET
   seen_count=lessogro_private.duel_seen_questions_v105.seen_count+1,
   last_match_id=CASE WHEN excluded.last_seen>=lessogro_private.duel_seen_questions_v105.last_seen THEN excluded.last_match_id ELSE lessogro_private.duel_seen_questions_v105.last_match_id END,
   last_seen=greatest(lessogro_private.duel_seen_questions_v105.last_seen,excluded.last_seen);
 END LOOP;
END $function$;


-- Verified source metadata for 18 existing Duel cache records only. Learn catalogs stay read-only.
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Jupiter Facts', source_url='https://science.nasa.gov/jupiter/jupiter-facts/' WHERE q.question_key='legacy-10048' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='bce0650c88059b9d4f6929d372149cc3' AND q.choices='["Jüpiter", "Mars", "Neptün", "Satürn"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["Jüpiter"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='ESA · Olympus Mons: the caldera in close-up', source_url='https://www.esa.int/Science_Exploration/Space_Science/Mars_Express/Olympus_Mons_-_the_caldera_in_close-up' WHERE q.question_key='legacy-10055' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='3887c6d9c341331c32937416e70ceca6' AND q.choices='["Etna", "Everest", "Fuji", "Olympus"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["Olympus"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Venus Facts', source_url='https://science.nasa.gov/venus/venus-facts/' WHERE q.question_key='legacy-10104' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='5b04d069f9b2f545038a0a74267dc285' AND q.choices='["Jüpiter", "Mars", "Neptün", "Venüs"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["Venüs"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA/ESA SOHO · FAQ', source_url='https://soho.nascom.nasa.gov/explore/faq.html' WHERE q.question_key='legacy-10106' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='c6171f700cae2715be4ab8ada284acbf' AND q.choices='["15", "24", "3", "8"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["8"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Saturn Facts', source_url='https://science.nasa.gov/saturn/facts/' WHERE q.question_key='legacy-10108' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='1f9163c635e1c62add3d30f103bc1b3e' AND q.choices='["buz", "kum", "kömür", "metal"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["buz"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Moon Phases', source_url='https://science.nasa.gov/moon/moon-phases/' WHERE q.question_key='science-astronomi-ay-evreleri' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='ec276e7feb22279cb3082bb8e5c9a44a' AND q.choices='["Güneş", "Jüpiter", "Mars", "Venüs"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["Güneş"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Eclipses and the Moon', source_url='https://science.nasa.gov/moon/eclipses/' WHERE q.question_key='science-astronomi-ay-tutulmasi' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='eb94d13ced436d10f69cb1b464397f1a' AND q.choices='["Dünya", "Neptün", "Satürn", "Venüs"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["Dünya"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Tides', source_url='https://science.nasa.gov/moon/tides/' WHERE q.question_key='science-astronomi-gelgit' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='f99a0a328262d972c1d01d0e9c640ca8' AND q.choices='["buharlaşma", "kütleçekim", "manyetizma", "radyoaktivite"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["kütleçekim"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Eclipses and the Moon', source_url='https://science.nasa.gov/moon/eclipses/' WHERE q.question_key='science-astronomi-gunes-tutulmasi' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='1986de1e5fd5315974e5b6bfeeaba620' AND q.choices='["Ay", "Mars", "Merkür", "Venüs"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["Ay"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Tidal Locking', source_url='https://science.nasa.gov/moon/tidal-locking/' WHERE q.question_key='science-astronomi-kutlecekim-kilidi' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='762a592fbb7a9d7f97687b21a533bb68' AND q.choices='["Eksen devinimi", "Güneş tutulması", "Kütleçekim kilidi", "Yörünge rezonansı"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["Kütleçekim kilidi"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Basics of Space Flight: Solar System', source_url='https://science.nasa.gov/learn/basics-of-space-flight/chapter1-3/' WHERE q.question_key='science-astronomi-kuyrukluyildiz' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='22ab3df30209c0915fe76c06b829a35d' AND q.choices='["Ay gölgesi", "Dünya rüzgârı", "Güneş rüzgârı", "Yıldız paralaksı"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["Güneş rüzgârı"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Galaxies', source_url='https://science.nasa.gov/universe/galaxies/' WHERE q.question_key='legacy-10105' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='4a2b3f83d336b70ae4bb96e699806ed0' AND q.choices='["düzensiz", "eliptik", "küresel", "sarmal"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["sarmal"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Mars Facts', source_url='https://science.nasa.gov/mars/facts/' WHERE q.question_key='legacy-10107' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='2d2c226b02fc5e94680dce25ac239144' AND q.choices='["bakır", "demir", "karbon", "kükürt"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["demir"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA Space Place · What Is a Nebula?', source_url='https://spaceplace.nasa.gov/nebula/en/' WHERE q.question_key='science-astronomi-bulutsu' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='4e87c8430625c11f7c5ae0b07ce9e7b3' AND q.choices='["bulutsu", "meteor", "takımyıldız", "uydu"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["bulutsu"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Basics of Space Flight: Gravity & Mechanics', source_url='https://science.nasa.gov/learn/basics-of-space-flight/chapter3-3/' WHERE q.question_key='science-astronomi-cift-yildiz' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='6eed40fc0313351e9ba28e59c8b239c8' AND q.choices='["Dünya''nın merkezi", "galaktik kutup", "ortak kütle merkezi", "ışık kaynağı"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["ortak kütle merkezi"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Universe Glossary', source_url='https://science.nasa.gov/universe/glossary/' WHERE q.question_key='science-astronomi-kozmik-mikrodalga' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='8e7a70efd5de1dc8e16e9391b6b7dd50' AND q.choices='["Güneş rüzgârı", "Kozmik mikrodalga arka plan", "Van Allen Kuşağı", "Zodyak ışığı"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["Kozmik mikrodalga arka plan"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Universe Glossary', source_url='https://science.nasa.gov/universe/glossary/' WHERE q.question_key='science-astronomi-kozmolojik-kirmizi' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='bd5e87d3c04eb48d9f9bd9d76f7a3052' AND q.choices='["atom numarası", "dalga boyu", "elektrik yükü", "kütle merkezi"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["dalga boyu"]'::jsonb);
UPDATE lessogro_private.duel_questions_v85 q SET source_title='NASA · Visible Light: Spectra and Spectral Signatures', source_url='https://science.nasa.gov/ems/09_visiblelight/' WHERE q.question_key='science-astronomi-yildiz-spektrum' AND q.source_url='' AND q.source_title='' AND md5(q.prompt)='e90b1299682f4659e0295950e56ae80e' AND q.choices='["gelgit kabarmaları", "güneş lekeleri", "tayf çizgileri", "yörünge halkaları"]'::jsonb AND EXISTS(SELECT 1 FROM lessogro_private.account_questions a WHERE a.question_key=q.question_key AND a.accepted_answers='["tayf çizgileri"]'::jsonb);
SELECT lessogro_private.duel_validate_catalog_v105();

CREATE OR REPLACE FUNCTION lessogro_private.duel_record_seen_v95(mid uuid)
 RETURNS void
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare m lessogro_private.duel_matches_v85%rowtype;k text;n integer;stamp timestamptz;topic_n text;fp text;claimed integer;
begin
 select * into m from lessogro_private.duel_matches_v85 where id=mid;
 if not found or m.question_at is null or m.player_a is null or m.player_b is null then return;end if;
 for n in 0..m.question_no loop
  k:=m.question_keys[n+1];fp:=lessogro_private.duel_fingerprint_v95(k);
  if fp is null then raise exception 'V95_MISSING_QUESTION_FINGERPRINT';end if;
  topic_n:=case when cardinality(m.topics_v87)=1 then m.topics_v87[1] else null end;
  if topic_n is null then
   select l.unit_title into topic_n from lessogro_private.account_lessons l
   join lessogro_private.duel_lessons_v85 d using(lesson_id)
   where d.course=m.course and d.level=m.level and
    (l.fact_keys @> jsonb_build_array(k) or exists(select 1 from lessogro_private.duel_question_scopes_v93 s where s.lesson_id=l.lesson_id and s.question_key=k))
   order by l.lesson_id limit 1;
  end if;
  if topic_n is null then continue;end if;
  select coalesce(min(received_at-elapsed_ms*interval '1 millisecond'),m.question_at)
   into stamp from lessogro_private.duel_answers_v85 where match_id=mid and question_no=n;
  insert into lessogro_private.duel_seen_receipts_v95(match_id,question_no) values(mid,n) on conflict do nothing;
  get diagnostics claimed=row_count;
  if claimed=1 then
   insert into lessogro_private.duel_question_usage_v95(user_low,user_high,course,level,topic,fingerprint,seen_count,last_seen)
   values(least(m.player_a,m.player_b),greatest(m.player_a,m.player_b),m.course,m.level,topic_n,fp,1,stamp)
   on conflict(user_low,user_high,course,level,topic,fingerprint) do update
   set seen_count=lessogro_private.duel_question_usage_v95.seen_count+1,
       last_seen=greatest(lessogro_private.duel_question_usage_v95.last_seen,excluded.last_seen);
  end if;
 end loop;
 perform lessogro_private.duel_record_user_seen_v105(mid);
end $function$
;

DO $backfill$
DECLARE r record;
BEGIN
 FOR r IN SELECT DISTINCT match_id FROM lessogro_private.duel_seen_receipts_v95 WHERE NOT user_history_v105 LOOP
  PERFORM lessogro_private.duel_record_user_seen_v105(r.match_id);
 END LOOP;
END $backfill$;


CREATE OR REPLACE FUNCTION lessogro_private.duel_pair_v85(uid uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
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
 and v.seen_at>clock_timestamp()-interval '15 seconds'
 and not exists(select 1 from lessogro_private.duel_members_v85 where owner_id=v.owner_id)
 and not lessogro_private.duel_blocked_v85(uid,v.owner_id)
 -- Cheap prefilter against this player's already-resolved scopes. The common
 -- resolver below still checks BOTH players' real access and five-question pool.
 and exists(select 1 from jsonb_to_recordset(own_scopes) s(course text,level text,topic text)
  where(v.course='*' or s.course=v.course)
   and(v.level='*' or(v.course='*' and v.level='') or s.level=v.level)
   and(v.topic_v93='*' or s.topic=ANY(lessogro_private.duel_topic_ids_v105(v.course,v.level,v.topic_v93))))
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
end $function$
;

CREATE OR REPLACE FUNCTION lessogro_private.duel_meta_v93(uid uuid,data jsonb)
RETURNS jsonb LANGUAGE plpgsql STABLE SET search_path='' AS $function$
DECLARE m lessogro_private.duel_matches_v85%rowtype;labels jsonb;fresh boolean;
BEGIN
 IF data IS NULL OR data='null'::jsonb THEN RETURN data;END IF;
 SELECT * INTO m FROM lessogro_private.duel_matches_v85 WHERE id=(data->>'id')::uuid AND uid IN(player_a,player_b);
 IF NOT FOUND THEN RETURN data;END IF;
 fresh:=cardinality(m.topics_v87)=1 AND m.topics_v87[1] LIKE 'unit:%';
 SELECT coalesce(jsonb_agg(coalesce((SELECT min(c.topic_title) FROM lessogro_private.duel_topic_labels_v105() c
  WHERE c.topic=t),t) ORDER BY ord),'[]') INTO labels FROM unnest(m.topics_v87) WITH ORDINALITY v(t,ord);
 RETURN data||jsonb_build_object('topics',labels,'topicIds',to_jsonb(m.topics_v87),
  'duelPoolVersion',CASE WHEN fresh THEN 105 ELSE NULL END,'selectionVersion',m.selection_version_v93,
  'repeatCycleVersion',CASE WHEN fresh THEN 105 ELSE 95 END,'repeatedQuestions',m.repeated_questions_v93,
  'repeatWarning',CASE WHEN m.repeated_questions_v93>0 THEN
   CASE WHEN fresh THEN 'Bu maçta daha önce Düello’da görülen '||m.repeated_questions_v93||' soru var. Aynı kapsamdaki son maç soruları çıkarıldı; kalan havuzda az kullanılan ve eski sorular önceliklendirildi.'
   ELSE 'Ortak konu havuzunda daha önce görülen '||m.repeated_questions_v93||' soru var. Havuzun en az kullanılan ve en uzun süredir görülmeyen soruları önceliklendirildi.' END ELSE NULL END);
END $function$
;

CREATE OR REPLACE FUNCTION lessogro_private.duel_decorate_v87(uid uuid, data jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
declare value_n jsonb;flag boolean;
begin
 if data->>'ownerId' is distinct from uid::text then raise exception 'AUTH_REQUIRED';end if;
 data:=data||jsonb_build_object('duelMatchmakingVersion',104,'duelPoolVersion',105,'duelTopicsVersion',87,'duelSelectionVersion',93,'duelWildcardLevelVersion',94,'match',lessogro_private.duel_meta_v93(uid,lessogro_private.duel_match_meta_v87(uid,data->'match')));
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
  with labels as materialized(select c.course,c.level,c.topic,min(c.topic_title) topic_title,
   count(distinct c.fingerprint) total from lessogro_private.duel_catalog_v105() c
   group by c.course,c.level,c.topic having count(distinct c.fingerprint)>=5)
  select coalesce(jsonb_agg(jsonb_build_object('course',l.course,'level',l.level,'topic',l.topic_title,'topicId',l.topic,
   'question_count',coalesce(x.question_count,0),'totalQuestionCount',l.total,'available',x.question_count is not null)
   order by l.course,l.level,l.topic_title),'[]') into value_n
  from labels l left join lessogro_private.duel_options_v93(uid,null,'*','','*','*','','*') x using(course,level,topic);
  data:=data||jsonb_build_object('topicOptions',value_n);
  select coalesce(jsonb_agg(to_jsonb(x) order by x.course,x.level),'[]') into value_n from(
   select c.course,c.level,count(distinct c.fingerprint) as "questionCount"
   from lessogro_private.duel_catalog_v105() c group by c.course,c.level
   having count(distinct c.fingerprint)>=5)x;
  data:=data||jsonb_build_object('scopes',value_n);
 end if;
 if jsonb_typeof(data->'queue')='object' then
  data:=jsonb_set(data,'{queue}',(data->'queue')||jsonb_build_object('topicId',data->'queue'->>'topic',
   'topic',coalesce((select min(c.topic_title) from lessogro_private.duel_topic_labels_v105() c where c.topic=data->'queue'->>'topic'),data->'queue'->>'topic')));
 end if;
 if jsonb_typeof(data->'room')='object' then
  data:=jsonb_set(data,'{room}',(data->'room')||jsonb_build_object('topicId',data->'room'->>'topic',
   'topic',coalesce((select min(c.topic_title) from lessogro_private.duel_topic_labels_v105() c where c.topic=data->'room'->>'topic'),data->'room'->>'topic')));
 end if;
 return data;
end $function$
;

-- Helpers remain private/invoker; no new client/table execution route.
REVOKE ALL ON FUNCTION lessogro_private.duel_topic_id_v105(text,text,text) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION lessogro_private.duel_topic_labels_v105() FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION lessogro_private.duel_catalog_v105() FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION lessogro_private.duel_topic_ids_v105(text,text,text) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION lessogro_private.duel_recent_questions_v105(uuid,integer) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION lessogro_private.duel_fresh_pool_v105(uuid,uuid) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION lessogro_private.duel_record_user_seen_v105(uuid) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION lessogro_private.duel_validate_catalog_v105() FROM PUBLIC,anon,authenticated;
COMMIT;
