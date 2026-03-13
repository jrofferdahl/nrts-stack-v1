create extension if not exists pgcrypto;

create table if not exists public.support_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company text,
  email text not null,
  phone text,
  station text,
  market text,
  subject text not null,
  message text not null,
  priority text not null default 'NORMAL' check (priority in ('LOW', 'NORMAL', 'HIGH', 'URGENT')),
  status text not null default 'NEW',
  source text not null default 'website'
);

create index if not exists support_requests_created_at_idx on public.support_requests (created_at desc);
create index if not exists support_requests_status_idx on public.support_requests (status);
create index if not exists support_requests_priority_idx on public.support_requests (priority);

alter table public.support_requests enable row level security;

create policy "service_role_can_manage_support_requests"
  on public.support_requests
  for all
  to service_role
  using (true)
  with check (true);
