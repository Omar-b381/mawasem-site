-- Mawasem El Khairat — Phase 1 schema
-- Next.js App Router + Supabase. No posts/blog table (removed by Omar's decision, 7 Dec 2026).
-- RLS: visitor (anon) reads published/active rows only, and inserts into contact_messages only.
-- All other writes are for authenticated (admin) only. service_role is never used in the frontend.

-- ============ tables ============

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_ar text not null,
  name_en text, -- TBD-review: proposed English, not approved yet
  description_ar text,
  description_en text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  slug text not null unique,
  name_ar text not null,
  name_en text, -- TBD-review
  description_ar text, -- null until Omar provides approved descriptions
  description_en text,
  benefits_ar text,
  benefits_en text,
  is_active boolean not null default true,
  is_featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  label_ar text not null, -- e.g. '920 جم'
  label_en text, -- e.g. '920g' (TBD-review)
  sku text, -- blank in the source sheet; filled from the inventory file later
  price_egp numeric(10,2), -- NULL = no documented price (ask-on-WhatsApp, no price in JSON-LD)
  stock_quantity int not null default 0, -- 0 everywhere in the source sheet: not maintained
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null, -- path inside the product-images bucket
  alt_ar text,
  alt_en text,
  sort_order int not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title_ar text not null,
  title_en text,
  issuer_ar text,
  issuer_en text,
  issued_at date,
  file_url text, -- Storage path or public URL; NULL until the file is uploaded
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question_ar text not null,
  question_en text, -- TBD-review
  answer_ar text not null,
  answer_en text, -- TBD-review
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value text,
  value_ar text,
  value_en text
);

-- ============ indexes ============

create index if not exists products_category_id_idx on public.products (category_id);
create index if not exists product_variants_product_id_idx on public.product_variants (product_id);
create index if not exists product_images_product_id_idx on public.product_images (product_id);

-- ============ Row Level Security ============

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.certificates enable row level security;
alter table public.faqs enable row level security;
alter table public.contact_messages enable row level security;
alter table public.site_settings enable row level security;

-- Visitor reads active/published rows only
create policy "public read active categories"
  on public.categories for select to anon, authenticated
  using (is_active = true);

create policy "public read active products"
  on public.products for select to anon, authenticated
  using (is_active = true);

create policy "public read active variants"
  on public.product_variants for select to anon, authenticated
  using (is_active = true);

create policy "public read product images"
  on public.product_images for select to anon, authenticated
  using (true);

create policy "public read certificates"
  on public.certificates for select to anon, authenticated
  using (true);

create policy "public read active faqs"
  on public.faqs for select to anon, authenticated
  using (is_active = true);

create policy "public read site settings"
  on public.site_settings for select to anon, authenticated
  using (true);

-- Visitor writes ONLY to contact_messages
create policy "visitor inserts contact messages"
  on public.contact_messages for insert to anon, authenticated
  with check (true);

-- Admin (authenticated) writes everything; admin reads contact_messages
create policy "admin writes categories"
  on public.categories for all to authenticated using (true) with check (true);
create policy "admin writes products"
  on public.products for all to authenticated using (true) with check (true);
create policy "admin writes variants"
  on public.product_variants for all to authenticated using (true) with check (true);
create policy "admin writes product images"
  on public.product_images for all to authenticated using (true) with check (true);
create policy "admin writes certificates"
  on public.certificates for all to authenticated using (true) with check (true);
create policy "admin writes faqs"
  on public.faqs for all to authenticated using (true) with check (true);
create policy "admin reads contact messages"
  on public.contact_messages for select to authenticated using (true);
create policy "admin writes site settings"
  on public.site_settings for all to authenticated using (true) with check (true);

-- ============ Grants (RLS policies alone are not enough for PostgREST) ============

grant select on public.categories to anon, authenticated;
grant select on public.products to anon, authenticated;
grant select on public.product_variants to anon, authenticated;
grant select on public.product_images to anon, authenticated;
grant select on public.certificates to anon, authenticated;
grant select on public.faqs to anon, authenticated;
grant select on public.site_settings to anon, authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select, insert, update, delete on public.categories to authenticated;
grant select, insert, update, delete on public.products to authenticated;
grant select, insert, update, delete on public.product_variants to authenticated;
grant select, insert, update, delete on public.product_images to authenticated;
grant select, insert, update, delete on public.certificates to authenticated;
grant select, insert, update, delete on public.faqs to authenticated;
grant select, insert, update, delete on public.contact_messages to authenticated;
grant select, insert, update, delete on public.site_settings to authenticated;

-- ============ Storage: public-read bucket for product images ============

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Anyone can read files in the bucket; only authenticated users can upload/manage
create policy "public read product images bucket"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'product-images');

create policy "admin manages product images bucket"
  on storage.objects for all to authenticated
  using (bucket_id = 'product-images') with check (bucket_id = 'product-images');
