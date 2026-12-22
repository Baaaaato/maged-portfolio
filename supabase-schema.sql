-- MAGED portfolio database setup and safe migration.
-- Run this entire file in Supabase Dashboard > SQL Editor > New query.
-- Existing projects and uploaded files are not deleted by this script.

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
  created_at timestamptz not null default now(),
  pdf_urls jsonb not null default '[]'::jsonb
);

-- Bring an existing projects table up to the columns used by admin.js/app.js.
-- IF NOT EXISTS keeps this safe for projects tables created by earlier versions.
alter table public.projects add column if not exists title text not null default '';
alter table public.projects add column if not exists title_ar text default '';
alter table public.projects add column if not exists category text not null default 'video';
alter table public.projects add column if not exists media_type text not null default 'youtube';
alter table public.projects add column if not exists media_url text default '';
alter table public.projects add column if not exists cover_url text default '';
alter table public.projects add column if not exists description text default '';
alter table public.projects add column if not exists description_ar text default '';
alter table public.projects add column if not exists sort_order integer not null default 0;
alter table public.projects add column if not exists published boolean not null default false;
alter table public.projects add column if not exists created_at timestamptz not null default now();
alter table public.projects add column if not exists pdf_urls jsonb not null default '[]'::jsonb;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Website text and logo settings used by app.js and admin.js.
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  hero_title_en text default '',
  hero_title_ar text default '',
  hero_description_en text default '',
  hero_description_ar text default '',
  about_title_en text default '',
  about_title_ar text default '',
  about_text_en text default '',
  about_text_ar text default '',
  work_title_en text default '',
  work_title_ar text default '',
  work_note_en text default '',
  work_note_ar text default '',
  contact_title_en text default '',
  contact_title_ar text default '',
  contact_note_en text default '',
  contact_note_ar text default '',
  logo_url text default '',
  site_content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- If site_settings already existed, add any fields this version expects.
alter table public.site_settings add column if not exists hero_title_en text default '';
alter table public.site_settings add column if not exists hero_title_ar text default '';
alter table public.site_settings add column if not exists hero_description_en text default '';
alter table public.site_settings add column if not exists hero_description_ar text default '';
alter table public.site_settings add column if not exists about_title_en text default '';
alter table public.site_settings add column if not exists about_title_ar text default '';
alter table public.site_settings add column if not exists about_text_en text default '';
alter table public.site_settings add column if not exists about_text_ar text default '';
alter table public.site_settings add column if not exists work_title_en text default '';
alter table public.site_settings add column if not exists work_title_ar text default '';
alter table public.site_settings add column if not exists work_note_en text default '';
alter table public.site_settings add column if not exists work_note_ar text default '';
alter table public.site_settings add column if not exists contact_title_en text default '';
alter table public.site_settings add column if not exists contact_title_ar text default '';
alter table public.site_settings add column if not exists contact_note_en text default '';
alter table public.site_settings add column if not exists contact_note_ar text default '';
alter table public.site_settings add column if not exists logo_url text default '';
alter table public.site_settings add column if not exists site_content jsonb not null default '{}'::jsonb;
alter table public.site_settings add column if not exists updated_at timestamptz not null default now();

insert into public.site_settings (id) values (1) on conflict (id) do nothing;

alter table public.projects enable row level security;
alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;

-- Keep public visibility independent from admin lookup permissions.
-- Visitors (including signed-in non-admin users) can read published projects only.
-- Admins can read all projects, including drafts.
drop policy if exists "Public can view published projects" on public.projects;
drop policy if exists "Admins can view all projects" on public.projects;

create policy "Public can view published projects"
on public.projects for select to anon, authenticated
using (published = true);

create policy "Admins can view all projects"
on public.projects for select to authenticated
using (exists (
  select 1 from public.admin_users a where a.user_id = auth.uid()
));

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

drop policy if exists "Admins can read own admin record" on public.admin_users;
create policy "Admins can read own admin record"
on public.admin_users for select to authenticated
using (user_id = auth.uid());

-- Site settings are public-readable (they contain only public website copy/logo).
drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
on public.site_settings for select to anon, authenticated
using (true);

drop policy if exists "Admins can insert site settings" on public.site_settings;
create policy "Admins can insert site settings"
on public.site_settings for insert to authenticated
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can update site settings" on public.site_settings;
create policy "Admins can update site settings"
on public.site_settings for update to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;
grant select on public.admin_users to authenticated;
grant select on public.site_settings to anon, authenticated;
grant insert, update on public.site_settings to authenticated;

-- The front-end uploader uses this exact bucket id.
-- Keep any old portfolio-media bucket untouched; existing media is not deleted.
insert into storage.buckets (id, name, public)
values ('maged-media', 'maged-media', true)
on conflict (id) do update set public = excluded.public;

-- Recreate only this migration's policies. Do not remove policies that may
-- belong to another bucket or an older portfolio-media setup.
drop policy if exists "MAGED public can read media" on storage.objects;
drop policy if exists "MAGED admins can upload media" on storage.objects;
drop policy if exists "MAGED admins can update media" on storage.objects;
drop policy if exists "MAGED admins can delete media" on storage.objects;

create policy "MAGED public can read media"
on storage.objects for select to anon, authenticated
using (bucket_id = 'maged-media');

create policy "MAGED admins can upload media"
on storage.objects for insert to authenticated
with check (bucket_id = 'maged-media' and exists (
  select 1 from public.admin_users a where a.user_id = auth.uid()
));

create policy "MAGED admins can update media"
on storage.objects for update to authenticated
using (bucket_id = 'maged-media' and exists (
  select 1 from public.admin_users a where a.user_id = auth.uid()
))
with check (bucket_id = 'maged-media' and exists (
  select 1 from public.admin_users a where a.user_id = auth.uid()
));

create policy "MAGED admins can delete media"
on storage.objects for delete to authenticated
using (bucket_id = 'maged-media' and exists (
  select 1 from public.admin_users a where a.user_id = auth.uid()
));

-- Admin setup:
-- 1) Create your user in Supabase Authentication > Users.
-- 2) Copy the user's UUID.
-- 3) Run separately, replacing the placeholder:
-- insert into public.admin_users (user_id) values ('YOUR-AUTH-USER-UUID');


-- Client portal: private customer profiles and project requests.
create table if not exists public.client_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text not null default '',
  company text not null default '',
  created_at timestamptz not null default now(),
  email text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.client_profiles add column if not exists email text not null default '';

-- Keep the verified Auth email available to the admin notification workflow.
create or replace function public.sync_roya_client_profile_from_auth()
returns trigger
language plpgsql
security definer
set search_path = public
as $roya$
begin
  insert into public.client_profiles (user_id, email, full_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', '')
  )
  on conflict (user_id) do update
    set email = excluded.email,
        full_name = case
          when public.client_profiles.full_name = '' then excluded.full_name
          else public.client_profiles.full_name
        end;
  return new;
end;
$roya$;

drop trigger if exists roya_sync_client_profile_from_auth on auth.users;
create trigger roya_sync_client_profile_from_auth
  after insert or update of email on auth.users
  for each row execute function public.sync_roya_client_profile_from_auth();

insert into public.client_profiles (user_id, email, full_name)
select id, coalesce(email, ''), coalesce(raw_user_meta_data->>'full_name', '')
from auth.users
on conflict (user_id) do update set email = excluded.email;

alter table public.client_profiles enable row level security;
drop policy if exists "Clients can read own profile" on public.client_profiles;
create policy "Clients can read own profile" on public.client_profiles for select to authenticated using (user_id = auth.uid());
drop policy if exists "Clients can create own profile" on public.client_profiles;
create policy "Clients can create own profile" on public.client_profiles for insert to authenticated with check (user_id = auth.uid() and email = coalesce(auth.jwt()->>'email', ''));
drop policy if exists "Clients can update own profile" on public.client_profiles;
create policy "Clients can update own profile" on public.client_profiles for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid() and email = coalesce(auth.jwt()->>'email', ''));
drop policy if exists "Admins can read client profiles" on public.client_profiles;
create policy "Admins can read client profiles" on public.client_profiles for select to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
grant select, insert, update on public.client_profiles to authenticated;

create table if not exists public.client_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  service text not null default 'other',
  details text not null default '',
  budget text not null default 'flexible',
  status text not null default 'new' check (status in ('new','reviewing','in_progress','completed','cancelled')),
  admin_note text not null default '',
  delivery_message text not null default '',
  delivery_files jsonb not null default '[]'::jsonb,
  delivery_links jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.client_requests add column if not exists delivery_message text not null default '';
alter table public.client_requests add column if not exists delivery_files jsonb not null default '[]'::jsonb;
alter table public.client_requests add column if not exists delivery_links jsonb not null default '[]'::jsonb;
alter table public.client_requests enable row level security;
drop policy if exists "Clients can submit own requests" on public.client_requests;
create policy "Clients can submit own requests" on public.client_requests for insert to authenticated with check (user_id = auth.uid() and status = 'new' and admin_note = '' and delivery_message = '' and delivery_files = '[]'::jsonb and delivery_links = '[]'::jsonb);
drop policy if exists "Clients can view own requests" on public.client_requests;
create policy "Clients can view own requests" on public.client_requests for select to authenticated using (user_id = auth.uid());
drop policy if exists "Admins can view all client requests" on public.client_requests;
create policy "Admins can view all client requests" on public.client_requests for select to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
drop policy if exists "Admins can update client requests" on public.client_requests;
create policy "Admins can update client requests" on public.client_requests for update to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
grant select, insert, update on public.client_requests to authenticated;

-- Private client project deliveries.
insert into storage.buckets(id,name,public,file_size_limit) values('client-deliveries','client-deliveries',false,52428800) on conflict(id) do update set public=false,file_size_limit=52428800;
drop policy if exists "MAGED admins can read client deliveries" on storage.objects;
create policy "MAGED admins can read client deliveries" on storage.objects for select to authenticated using(bucket_id='client-deliveries' and exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
drop policy if exists "MAGED clients can read their completed deliveries" on storage.objects;
create policy "MAGED clients can read their completed deliveries" on storage.objects for select to authenticated using(bucket_id='client-deliveries' and exists(select 1 from public.client_requests r where r.id::text=split_part(storage.objects.name,'/',1) and r.user_id=auth.uid() and r.status='completed'));
drop policy if exists "MAGED admins can upload client deliveries" on storage.objects;
create policy "MAGED admins can upload client deliveries" on storage.objects for insert to authenticated with check(bucket_id='client-deliveries' and exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
drop policy if exists "MAGED admins can update client deliveries" on storage.objects;
create policy "MAGED admins can update client deliveries" on storage.objects for update to authenticated using(bucket_id='client-deliveries' and exists(select 1 from public.admin_users a where a.user_id=auth.uid())) with check(bucket_id='client-deliveries' and exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
drop policy if exists "MAGED admins can delete client deliveries" on storage.objects;
create policy "MAGED admins can delete client deliveries" on storage.objects for delete to authenticated using(bucket_id='client-deliveries' and exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
