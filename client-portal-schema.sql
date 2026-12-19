-- MAGED client accounts and privacy-first campaign consent.
-- Run once in Supabase SQL Editor. Existing tables and data are untouched.
create table if not exists public.client_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  phone text not null default '',
  location_lat double precision,
  location_lng double precision,
  marketing_consent boolean not null default false,
  consent_updated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.client_profiles enable row level security;
drop policy if exists "Clients can read own profile" on public.client_profiles;
create policy "Clients can read own profile" on public.client_profiles for select to authenticated using (user_id = auth.uid());
drop policy if exists "Clients can update own profile" on public.client_profiles;
create policy "Clients can update own profile" on public.client_profiles for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "Admins can read client profiles" on public.client_profiles;
create policy "Admins can read client profiles" on public.client_profiles for select to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
grant select, update on public.client_profiles to authenticated;

create or replace function public.maged_create_client_profile()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.client_profiles(user_id,full_name,email,phone,location_lat,location_lng,marketing_consent,consent_updated_at)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name',''),
    coalesce(new.email,''),
    coalesce(new.raw_user_meta_data->>'phone',''),
    nullif(new.raw_user_meta_data->'location'->>'latitude','')::double precision,
    nullif(new.raw_user_meta_data->'location'->>'longitude','')::double precision,
    coalesce((new.raw_user_meta_data->>'marketing_consent')::boolean,false),
    case when coalesce((new.raw_user_meta_data->>'marketing_consent')::boolean,false) then now() else null end
  )
  on conflict(user_id) do update set
    full_name=excluded.full_name,email=excluded.email,phone=excluded.phone,
    location_lat=excluded.location_lat,location_lng=excluded.location_lng,
    marketing_consent=excluded.marketing_consent,consent_updated_at=excluded.consent_updated_at,
    updated_at=now();
  return new;
end;
$$;
drop trigger if exists maged_auth_user_client_profile on auth.users;
create trigger maged_auth_user_client_profile after insert on auth.users
for each row execute procedure public.maged_create_client_profile();
