import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Read-only Supabase client (anon key only). No service_role anywhere.
// Used by Server Components only — data is fetched at request time
// (home page is force-dynamic), never baked in at build time.

export type Category = {
  id: string;
  slug: string;
  name_ar: string;
  name_en: string | null;
  description_ar: string | null;
  description_en: string | null;
  sort_order: number;
  is_active: boolean;
};

export type ProductVariant = {
  id: string;
  product_id: string;
  label_ar: string;
  label_en: string | null;
  sku: string | null;
  price_egp: number | null; // null = no documented price (ask-on-WhatsApp)
  stock_quantity: number;
  is_active: boolean;
};

export type ProductImage = {
  id: string;
  product_id: string;
  storage_path: string;
  alt_ar: string | null;
  alt_en: string | null;
  sort_order: number;
  is_primary: boolean;
};

export type Product = {
  id: string;
  category_id: string;
  slug: string;
  name_ar: string;
  name_en: string | null;
  description_ar: string | null;
  description_en: string | null;
  benefits_ar: string | null;
  benefits_en: string | null;
  is_active: boolean;
  is_featured: boolean;
  sort_order: number;
  variants: ProductVariant[];
  images: ProductImage[];
};

export type Certificate = {
  id: string;
  title_ar: string;
  title_en: string | null;
  issuer_ar: string | null;
  issuer_en: string | null;
  issued_at: string | null;
  file_url: string | null;
  sort_order: number;
};

export type Faq = {
  id: string;
  question_ar: string;
  question_en: string | null;
  answer_ar: string;
  answer_en: string | null;
  sort_order: number;
  is_active: boolean;
};

export type SiteSetting = {
  key: string;
  value: string | null;
  value_ar: string | null;
  value_en: string | null;
};

function getClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error(
      "Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local",
    );
  }
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function getCategories(): Promise<Category[]> {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Category[];
}

export async function getProducts(): Promise<Product[]> {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "*, variants:product_variants(*), images:product_images(*)",
    )
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (error) throw error;
  const products = (data ?? []) as Product[];
  // Keep only active variants/images, cheapest first (price nulls last).
  for (const p of products) {
    p.variants = (p.variants ?? [])
      .filter((v) => v.is_active)
      .sort((a, b) => (a.price_egp ?? Infinity) - (b.price_egp ?? Infinity));
    p.images = (p.images ?? []).sort((a, b) => a.sort_order - b.sort_order);
  }
  return products;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((p) => p.is_featured);
}

export async function getFaqs(): Promise<Faq[]> {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("faqs")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Faq[];
}

export async function getCertificates(): Promise<Certificate[]> {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("certificates")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Certificate[];
}

export async function getSiteSettings(): Promise<Record<string, SiteSetting>> {
  const supabase = getClient();
  const { data, error } = await supabase.from("site_settings").select("*");
  if (error) throw error;
  const map: Record<string, SiteSetting> = {};
  for (const row of (data ?? []) as SiteSetting[]) {
    map[row.key] = row;
  }
  return map;
}

export function getWhatsAppNumber(
  settings: Record<string, SiteSetting>,
): string | null {
  return settings.whatsapp_number?.value ?? null;
}

export function getPublicImageUrl(storagePath: string): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return `${url}/storage/v1/object/public/product-images/${storagePath}`;
}
