-- RO'YA additive compatibility and client RLS hardening migration.
-- Review and back up the production database before applying this script.
-- This migration does not delete projects, client records, or stored files.

-- The admin project editor persists optional PDF attachment URLs.
alter table public.projects
  add column if not exists pdf_urls jsonb not null default '[]'::jsonb;

-- Ensure delivery columns exist before the client insert policy references them.
alter table public.client_requests
  add column if not exists delivery_message text not null default '';
alter table public.client_requests
  add column if not exists delivery_files jsonb not null default '[]'::jsonb;
alter table public.client_requests
  add column if not exists delivery_links jsonb not null default '[]'::jsonb;

-- Refresh profile emails from Supabase Auth before enforcing the claim match.
update public.client_profiles as profile
set email = coalesce(auth_user.email, '')
from auth.users as auth_user
where auth_user.id = profile.user_id
  and profile.email is distinct from coalesce(auth_user.email, '');

-- A client may only maintain their own profile and may not replace the
-- email synchronized from their authenticated Supabase identity.
drop policy if exists "Clients can create own profile" on public.client_profiles;
create policy "Clients can create own profile"
  on public.client_profiles for insert to authenticated
  with check (
    user_id = auth.uid()
    and email = coalesce(auth.jwt()->>'email', '')
  );

drop policy if exists "Clients can update own profile" on public.client_profiles;
create policy "Clients can update own profile"
  on public.client_profiles for update to authenticated
  using (user_id = auth.uid())
  with check (
    user_id = auth.uid()
    and email = coalesce(auth.jwt()->>'email', '')
  );

-- Client-submitted requests must remain new and contain no admin-only notes
-- or delivery metadata. Only the admin policy may advance a request.
drop policy if exists "Clients can submit own requests" on public.client_requests;
create policy "Clients can submit own requests"
  on public.client_requests for insert to authenticated
  with check (
    user_id = auth.uid()
    and status = 'new'
    and admin_note = ''
    and delivery_message = ''
    and delivery_files = '[]'::jsonb
    and delivery_links = '[]'::jsonb
  );
