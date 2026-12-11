import { createClient } from "@/lib/supabase/server";

export type StoreProduct = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  featured: boolean;
  product_images: { storage_path: string; alt_text: string }[];
  product_variants: { id: string; name: string; price_bdt: number; inventory: { quantity: number }[] }[];
};

export async function getProducts(featuredOnly = false) {
  try {
    const supabase = await createClient();
    let query = supabase.from("products").select("id,name,slug,description,featured,product_images(storage_path,alt_text),product_variants(id,name,price_bdt,inventory(quantity))").eq("published", true).order("created_at", { ascending: false }).abortSignal(AbortSignal.timeout(4500));
    if (featuredOnly) query = query.eq("featured", true);
    const { data, error } = await query;
    if (error) throw error;
    const products = (data ?? []) as unknown as StoreProduct[];
    const variantIds = products.flatMap((product) => product.product_variants?.map((variant) => variant.id) ?? []);
    if (variantIds.length) {
      const { data: stockRows, error: stockError } = await supabase.from("inventory").select("variant_id,quantity").in("variant_id", variantIds);
      if (stockError) throw stockError;
      const stockByVariant = new Map((stockRows ?? []).map((row) => [row.variant_id, row.quantity]));
      for (const product of products) {
        for (const variant of product.product_variants ?? []) {
          variant.inventory = [{ quantity: stockByVariant.get(variant.id) ?? 0 }];
        }
      }
    }
    return { products, configured: true };
  } catch (error) {
    console.error("Catalog could not be loaded", error instanceof Error ? error.message : typeof error === "object" && error !== null && "message" in error ? String(error.message) : "unknown error");
    return { products: [] as StoreProduct[], configured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) };
  }
}

export function publicImageUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!base) return "";
  return `${base}/storage/v1/object/public/von-products/${path.split("/").map(encodeURIComponent).join("/")}`;
}
