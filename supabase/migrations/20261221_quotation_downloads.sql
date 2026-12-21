-- Track quotation PDF downloads from the Solar Load Calculator
-- Visitors can insert their name/phone + quote summary; admins can view all downloads.

create table if not exists public.quotation_downloads (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null default '',
  customer_phone text not null default '',
  city text not null default '',
  system_kw numeric not null default 0,
  system_type text not null default '',
  total_amount numeric not null default 0,
  quotation_ref text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists quotation_downloads_created_idx
  on public.quotation_downloads (created_at desc);

alter table public.quotation_downloads enable row level security;

drop policy if exists "quotation downloads insert all" on public.quotation_downloads;
create policy "quotation downloads insert all" on public.quotation_downloads
  for insert to anon, authenticated
  with check (true);

drop policy if exists "quotation downloads admin select" on public.quotation_downloads;
create policy "quotation downloads admin select" on public.quotation_downloads
  for select to authenticated
  using (public.is_admin());

grant insert on public.quotation_downloads to anon, authenticated;
grant select on public.quotation_downloads to authenticated;
