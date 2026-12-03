-- Fix: grant SELECT on ad_package_orders to authenticated users.
-- Without this, UPDATE / DELETE via the Supabase client fail with
-- "permission denied for table ad_package_orders" because the client
-- needs table-level SELECT to match the .eq('id', …) filter.
-- The existing RLS policy "ad orders admin all" already restricts
-- row-level access to admins only, so non-admin users still see nothing.

grant select on public.ad_package_orders to authenticated;
