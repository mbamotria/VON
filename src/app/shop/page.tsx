import type { Metadata } from "next";
import { getProducts } from "@/lib/store";
import { ProductGrid } from "@/components/product-grid";
import { sampleProducts } from "@/lib/sample-products";

export const metadata: Metadata = { title: "Shop" };
export const dynamic = "force-dynamic";
export default async function ShopPage() {
  const { products, configured } = await getProducts();
  const displayProducts = products.length ? products : sampleProducts;
  return <div className="page-shell"><span className="page-kicker">Explore VON</span><h1 className="page-title">The collection.</h1><p className="page-lede">Thoughtful essentials for the everyday. Browse what’s available now.</p>
    {!products.length&&<div className="catalog-note eyebrow">Preview collection · Prices and stock are examples only</div>}<div className="shop-grid-wrap">{!configured && <div className="setup-note">The catalog is temporarily unavailable. Please check back soon.</div>}<ProductGrid products={displayProducts}/></div>
  </div>;
}
