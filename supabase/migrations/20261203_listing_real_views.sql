-- Hybrid Ad Views: preserve the existing deterministic hourly views
-- (launchBase + hoursElapsed) and add real-time visitor increments on top
-- in a dedicated `real_views` column so legacy `views` values never cause jumps.

alter table public.solar_listings
  add column if not exists real_views integer not null default 0;

create or replace function public.increment_listing_view(listing_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count integer;
begin
  update public.solar_listings
     set real_views = coalesce(real_views, 0) + 1
   where id = listing_id
     and coalesce(is_deleted, false) = false
  returning real_views into new_count;

  return coalesce(new_count, 0);
end;
$$;

revoke all on function public.increment_listing_view(uuid) from public;
grant execute on function public.increment_listing_view(uuid) to anon, authenticated;
