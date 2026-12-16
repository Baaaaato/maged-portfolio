-- MAGED portfolio database setup
-- Run this entire file in Supabase Dashboard > SQL Editor > New query.

create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  title_ar text default '',
  category text not null check (category in ('video','motion','design','photo')),
  media_type text not null default 'youtube' check (media_type in ('youtube','drive','video','image','embed')),
  media_url text default '',
  cover_url text default '',
  description text default '',
  description_ar text default '',
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;
alter table public.admin_users enable row level security;

-- Public visitors can only read published portfolio projects.
drop policy if exists "Public can view published projects" on public.projects;
create policy "Public can view published projects"
on public.projects for select
to anon, authenticated
using (published = true or exists (
  select 1 from public.admin_users a where a.user_id = auth.uid()
));

-- Only listed administrators can create, update or delete projects.
drop policy if exists "Admins can insert projects" on public.projects;
create policy "Admins can insert projects"
on public.projects for insert to authenticated
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can update projects" on public.projects;
create policy "Admins can update projects"
on public.projects for update to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can delete projects" on public.projects;
create policy "Admins can delete projects"
on public.projects for delete to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

-- A user can read only their own admin allow-list record.
drop policy if exists "Admins can read own admin record" on public.admin_users;
create policy "Admins can read own admin record"
on public.admin_users for select to authenticated
using (user_id = auth.uid());

-- IMPORTANT:
-- 1) In Supabase Authentication > Users, create your own admin user.
-- 2) Copy that user's UUID.
-- 3) Run this separately in SQL Editor, replacing the UUID:
-- insert into public.admin_users (user_id) values ('YOUR-AUTH-USER-UUID');

-- Optional: create a public storage bucket for portfolio images/videos.
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

-- Public visitors can view files in the portfolio-media bucket.
drop policy if exists "Public can view portfolio media" on storage.objects;
create policy "Public can view portfolio media"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'portfolio-media');

-- Only listed admins can upload, update or delete media.
drop policy if exists "Admins can upload portfolio media" on storage.objects;
create policy "Admins can upload portfolio media"
on storage.objects for insert to authenticated
with check (bucket_id = 'portfolio-media' and exists (
  select 1 from public.admin_users a where a.user_id = auth.uid()
));

drop policy if exists "Admins can update portfolio media" on storage.objects;
create policy "Admins can update portfolio media"
on storage.objects for update to authenticated
using (bucket_id = 'portfolio-media' and exists (
  select 1 from public.admin_users a where a.user_id = auth.uid()
))
with check (bucket_id = 'portfolio-media' and exists (
  select 1 from public.admin_users a where a.user_id = auth.uid()
));

drop policy if exists "Admins can delete portfolio media" on storage.objects;
create policy "Admins can delete portfolio media"
on storage.objects for delete to authenticated
using (bucket_id = 'portfolio-media' and exists (
  select 1 from public.admin_users a where a.user_id = auth.uid()
));
