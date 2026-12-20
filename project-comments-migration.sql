-- MAGED anonymous and authenticated project comments.
-- Run once in Supabase SQL Editor after project-ratings-migration.sql.
-- New comments are pending moderation; only approved comments are public.

create table if not exists public.project_comments (
  id uuid primary key default gen_random_uuid(),
  project_id bigint not null references public.projects(id) on delete cascade,
  author_user_id uuid references auth.users(id) on delete set null,
  author_name text not null default 'زائر',
  body text not null check (char_length(body) between 2 and 1000),
  visitor_hash text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

create index if not exists project_comments_project_status_created_idx
  on public.project_comments(project_id,status,created_at desc);
create index if not exists project_comments_visitor_created_idx
  on public.project_comments(visitor_hash,created_at desc);

alter table public.project_comments enable row level security;
revoke all on public.project_comments from anon, authenticated;
grant usage on schema public to anon, authenticated;

drop policy if exists "MAGED admins can read project comments" on public.project_comments;
create policy "MAGED admins can read project comments"
on public.project_comments for select to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "MAGED admins can update project comments" on public.project_comments;
create policy "MAGED admins can update project comments"
on public.project_comments for update to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "MAGED admins can delete project comments" on public.project_comments;
create policy "MAGED admins can delete project comments"
on public.project_comments for delete to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

grant select, update, delete on public.project_comments to authenticated;

create or replace function public.get_project_comments(p_project_id bigint)
returns table (id uuid, author_name text, body text, created_at timestamptz)
language sql stable security definer
set search_path = public, pg_temp
as $$
  select c.id, c.author_name, c.body, c.created_at
  from public.project_comments c
  join public.projects p on p.id = c.project_id
  where c.project_id = p_project_id
    and p.published = true
    and c.status = 'approved'
  order by c.created_at desc
  limit 100;
$$;

create or replace function public.submit_project_comment(
  p_project_id bigint, p_body text, p_visitor_token uuid
)
returns table (accepted boolean, comment_id uuid)
language plpgsql security definer
set search_path = public, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
  v_hash text;
  v_author text := 'زائر';
  v_comment_id uuid;
  v_recent_count integer;
begin
  if p_visitor_token is null
     or p_body is null
     or char_length(trim(p_body)) < 2
     or char_length(trim(p_body)) > 1000 then
    raise exception 'Invalid comment submission';
  end if;

  if not exists (
    select 1 from public.projects
    where id = p_project_id and published = true
  ) then
    raise exception 'Project is not available for comments';
  end if;

  v_hash := md5(p_visitor_token::text);
  select count(*) into v_recent_count
  from public.project_comments
  where visitor_hash = v_hash
    and created_at > now() - interval '1 hour';

  if v_recent_count >= 3 then
    raise exception 'Comment rate limit reached. Please try again later.';
  end if;

  if v_user_id is not null then
    select nullif(trim(cp.full_name),'') into v_author
    from public.client_profiles cp
    where cp.user_id = v_user_id;
    if v_author is null or trim(v_author) = '' or v_author = 'زائر' then
      v_author := coalesce(
        nullif(trim(auth.jwt()->'user_metadata'->>'full_name'),''),
        nullif(split_part(coalesce(auth.jwt()->>'email',''),'@',1),''),
        'عضو'
      );
    end if;
  end if;

  insert into public.project_comments(project_id,author_user_id,author_name,body,visitor_hash,status)
  values (p_project_id,v_user_id,v_author,trim(p_body),v_hash,'pending')
  returning id into v_comment_id;

  return query select true,v_comment_id;
end;
$$;

revoke all on function public.get_project_comments(bigint) from public;
revoke all on function public.submit_project_comment(bigint,text,uuid) from public;
grant execute on function public.get_project_comments(bigint) to anon,authenticated;
grant execute on function public.submit_project_comment(bigint,text,uuid) to anon,authenticated;
