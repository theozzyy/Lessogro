-- V83: fix confirmed V82 task-loading errors 57014 and 42501.
-- Requires the installed V81/V82 catalog. Do not rerun old installation SQL.
-- No rows, scoring functions, reward rules, table grants or RLS policies change.
begin;

do $$ begin
  if to_regprocedure('lessogro_private.quests_v82(text,bigint)') is null
    or to_regprocedure('lessogro_private.quest_open_lessons_v82(uuid)') is null then
    raise exception 'V82_INSTALLATION_REQUIRED';
  end if;
end $$;

-- Evaluate each lesson's course/level track once, rather than once for every
-- preceding/current lesson pair. The first unmet prerequisite is the boundary:
-- it is open itself; later lessons require all earlier lessons to be completed
-- or to have a verified full attempt. A failed full attempt still grants access.
create or replace function lessogro_private.quest_open_lessons_v82(p_uid uuid)
returns setof lessogro_private.account_lessons
language sql stable security invoker set search_path='' as $$
  with verified as materialized (
    select distinct lesson_id from lessogro_private.xp_lessons_v82(p_uid)
  ), catalog as materialized (
    select l as lesson,l.course,l.ordinal,
      lessogro_private.curriculum_track_v73(l.course,l.unit_id) as track,
      coalesce((s.progress->'lessons'->l.lesson_id->>'completed')::boolean,false) as completed,
      exists(select 1 from verified h where h.lesson_id=l.lesson_id) as attempted
    from lessogro_private.account_lessons l
    join lessogro_private.account_state s on s.owner_id=p_uid
  ), available as (
    select c.*,min(ordinal) filter(where not completed and not attempted)
      over(partition by course,track) as first_blocked
    from catalog c
  )
  select (a.lesson).* from available a
  where a.completed or a.first_blocked is null or a.ordinal<=a.first_blocked;
$$;

-- Restore the V82 wrapper's required namespace permission. USAGE does not grant
-- table access or function execution. Existing explicit function ACLs remain.
grant usage on schema lessogro_private to authenticated;

notify pgrst,'reload schema';
commit;
