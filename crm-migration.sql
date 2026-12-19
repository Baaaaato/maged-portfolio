-- MAGED CRM: private sales pipeline for administrator-managed enquiries.
-- Run once in Supabase Dashboard > SQL Editor > New query.
-- This creates a separate CRM table and does not modify existing client accounts.

create table if not exists public.crm_leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text,
  phone text,
  company text,
  service text,
  source text not null default 'Website',
  stage text not null default 'new'
    check (stage in ('new','contacted','qualified','proposal','won','lost')),
  deal_value numeric(12,2) not null default 0 check (deal_value >= 0),
  next_follow_up date,
  notes text,
  marketing_consent boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.crm_leads enable row level security;

drop policy if exists "MAGED admins can view CRM leads" on public.crm_leads;
create policy "MAGED admins can view CRM leads"
on public.crm_leads for select to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "MAGED admins can create CRM leads" on public.crm_leads;
create policy "MAGED admins can create CRM leads"
on public.crm_leads for insert to authenticated
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "MAGED admins can update CRM leads" on public.crm_leads;
create policy "MAGED admins can update CRM leads"
on public.crm_leads for update to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "MAGED admins can delete CRM leads" on public.crm_leads;
create policy "MAGED admins can delete CRM leads"
on public.crm_leads for delete to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

grant select, insert, update, delete on public.crm_leads to authenticated;

create index if not exists crm_leads_created_at_idx on public.crm_leads (created_at desc);
create index if not exists crm_leads_stage_idx on public.crm_leads (stage);
create index if not exists crm_leads_follow_up_idx on public.crm_leads (next_follow_up);
