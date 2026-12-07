-- Mawasem El Khairat — grants fix (7 Dec 2026)
-- RLS policies alone are not enough: PostgREST also needs table-level GRANTs
-- for the anon/authenticated roles. Without these, even allowed reads return 401.
-- This file is also merged into the init migration for fresh installs.

-- Visitor (anon) + authenticated read published tables
grant select on public.categories to anon, authenticated;
grant select on public.products to anon, authenticated;
grant select on public.product_variants to anon, authenticated;
grant select on public.product_images to anon, authenticated;
grant select on public.certificates to anon, authenticated;
grant select on public.faqs to anon, authenticated;
grant select on public.site_settings to anon, authenticated;

-- Visitor writes ONLY to contact_messages
grant insert on public.contact_messages to anon, authenticated;

-- Admin (authenticated) full access, including reading contact messages
grant select, insert, update, delete on public.categories to authenticated;
grant select, insert, update, delete on public.products to authenticated;
grant select, insert, update, delete on public.product_variants to authenticated;
grant select, insert, update, delete on public.product_images to authenticated;
grant select, insert, update, delete on public.certificates to authenticated;
grant select, insert, update, delete on public.faqs to authenticated;
grant select, insert, update, delete on public.contact_messages to authenticated;
grant select, insert, update, delete on public.site_settings to authenticated;
