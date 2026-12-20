-- MAGED project ratings
-- Run once in Supabase SQL Editor. Ratings are anonymous and contain no personal details.
create extension if not exists pgcrypto;

create table if not exists public.project_ratings (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  voter_hash text not null,
  created_at timestamptz not null default now(),
  constraint project_ratings_one_vote_per_visitor unique (project_id, voter_hash)
);

create index if not exists project_ratings_project_id_idx
  on public.project_ratings(project_id);

alter table public.project_ratings enable row level security;
revoke all on public.project_ratings from anon, authenticated;
grant usage on schema public to anon, authenticated;

create or replace function public.get_project_rating_summary(p_project_id uuid)
returns table (average_rating numeric, rating_count bigint)
language sql stable security definer
set search_path = public, pg_temp
as $$
  select coalesce(round(avg(r.rating)::numeric, 1), 0), count(r.id)
  from public.project_ratings r
  join public.projects p on p.id = r.project_id
  where r.project_id = p_project_id and p.published = true;
$$;

create or replace function public.submit_project_rating(
  p_project_id uuid, p_rating integer, p_voter_token uuid
)
returns table (accepted boolean, average_rating numeric, rating_count bigint)
language plpgsql security definer
set search_path = public, pg_temp
as $$
declare
  v_inserted integer := 0;
  v_hash text;
begin
  if p_rating < 1 or p_rating > 5 or p_voter_token is null then
    raise exception 'Invalid rating submission';
  end if;
  if not exists (select 1 from public.projects where id = p_project_id and published = true) then
    raise exception 'Project is not available for rating';
  end if;
  v_hash := encode(digest(p_voter_token::text, 'sha256'), 'hex');
  insert into public.project_ratings(project_id, rating, voter_hash)
  values (p_project_id, p_rating, v_hash)
  on conflict (project_id, voter_hash) do nothing;
  get diagnostics v_inserted = row_count;
  return query
  select (v_inserted = 1),
         coalesce(round(avg(r.rating)::numeric, 1), 0),
         count(r.id)
  from public.project_ratings r where r.project_id = p_project_id;
end;
$$;

revoke all on function public.get_project_rating_summary(uuid) from public;
revoke all on function public.submit_project_rating(uuid, integer, uuid) from public;
grant execute on function public.get_project_rating_summary(uuid) to anon, authenticated;
grant execute on function public.submit_project_rating(uuid, integer, uuid) to anon, authenticated;
