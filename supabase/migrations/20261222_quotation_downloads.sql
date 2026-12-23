-- Migration: 20261222_quotation_downloads.sql
-- Persists solar quotations generated on Load Calculator with full customer details and admin alert read state

create table if not exists public.quotation_downloads (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_phone text,
  customer_address text,
  city text,
  system_kw numeric,
  system_type text default 'hybrid',
  panel_summary text,
  inverter_title text,
  battery_summary text,
  total_amount bigint default 0,
  quotation_ref text,
  channel text default 'PDF Download',
  bom_items jsonb default '[]'::jsonb,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.quotation_downloads
  add column if not exists customer_address text,
  add column if not exists panel_summary text,
  add column if not exists inverter_title text,
  add column if not exists battery_summary text,
  add column if not exists channel text default 'PDF Download',
  add column if not exists bom_items jsonb default '[]'::jsonb,
  add column if not exists is_read boolean not null default false;

create index if not exists quotation_downloads_created_at_idx
  on public.quotation_downloads (created_at desc);

alter table public.quotation_downloads enable row level security;

drop policy if exists "quotation_downloads insert public" on public.quotation_downloads;
create policy "quotation_downloads insert public"
  on public.quotation_downloads
  for insert
  with check (true);

drop policy if exists "quotation_downloads select admin" on public.quotation_downloads;
create policy "quotation_downloads select admin"
  on public.quotation_downloads
  for select
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid()
        and (p.is_admin = true or p.is_super_admin = true or p.role in ('admin', 'super_admin'))
    )
  );

drop policy if exists "quotation_downloads update admin" on public.quotation_downloads;
create policy "quotation_downloads update admin"
  on public.quotation_downloads
  for update
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid()
        and (p.is_admin = true or p.is_super_admin = true or p.role in ('admin', 'super_admin'))
    )
  );

drop policy if exists "quotation_downloads delete admin" on public.quotation_downloads;
create policy "quotation_downloads delete admin"
  on public.quotation_downloads
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid()
        and (p.is_admin = true or p.is_super_admin = true or p.role in ('admin', 'super_admin'))
    )
  );

revoke all on public.quotation_downloads from anon, authenticated;
grant insert on public.quotation_downloads to anon, authenticated;
grant select, update, delete on public.quotation_downloads to authenticated;
