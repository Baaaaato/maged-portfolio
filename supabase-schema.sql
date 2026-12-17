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
  created_at timestamptz not null default now()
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
alter table public.site_settings add column if not exists updated_at timestamptz not null default now();

insert into public.site_settings (id) values (1) on conflict (id) do nothing;

alter table public.projects enable row level security;
alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;

-- Public visitors see published projects; an authenticated admin sees all.
drop policy if exists "Public can view published projects" on public.projects;
create policy "Public can view published projects"
on public.projects for select to anon, authenticated
using (published = true or exists (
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


-- Flexible site identity, editable copy, contact details, and skills.
alter table public.site_settings add column if not exists brand_name_en text default 'MAGED';
alter table public.site_settings add column if not exists brand_name_ar text default 'ماجد';
alter table public.site_settings add column if not exists text_content_en jsonb not null default '{}'::jsonb;
alter table public.site_settings add column if not exists text_content_ar jsonb not null default '{}'::jsonb;
alter table public.site_settings add column if not exists skills_en jsonb not null default '["Premiere Pro","After Effects","Photoshop","Illustrator","Photography"]'::jsonb;
alter table public.site_settings add column if not exists skills_ar jsonb not null default '["Premiere Pro","After Effects","Photoshop","Illustrator","التصوير"]'::jsonb;
alter table public.site_settings add column if not exists contact_email text default '';
alter table public.site_settings add column if not exists contact_phone text default '';
alter table public.site_settings add column if not exists whatsapp_phone text default '';

-- Standalone PDF documents shown in a dedicated public portfolio section.
create table if not exists public.portfolio_documents (
  id uuid primary key default gen_random_uuid(),
  title_en text not null default '',
  title_ar text default '',
  description_en text default '',
  description_ar text default '',
  file_url text not null,
  file_name text default '',
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.portfolio_documents enable row level security;

drop policy if exists "Public can view published portfolio documents" on public.portfolio_documents;
create policy "Public can view published portfolio documents"
on public.portfolio_documents for select to anon, authenticated
using (published = true or exists (
  select 1 from public.admin_users a where a.user_id = auth.uid()
));

drop policy if exists "Admins can insert portfolio documents" on public.portfolio_documents;
create policy "Admins can insert portfolio documents"
on public.portfolio_documents for insert to authenticated
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can update portfolio documents" on public.portfolio_documents;
create policy "Admins can update portfolio documents"
on public.portfolio_documents for update to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can delete portfolio documents" on public.portfolio_documents;
create policy "Admins can delete portfolio documents"
on public.portfolio_documents for delete to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

grant select on public.portfolio_documents to anon, authenticated;
grant insert, update, delete on public.portfolio_documents to authenticated;

-- Admin setup:
-- 1) Create your user in Supabase Authentication > Users.
-- 2) Copy the user's UUID.
-- 3) Run separately, replacing the placeholder:
-- insert into public.admin_users (user_id) values ('YOUR-AUTH-USER-UUID');
