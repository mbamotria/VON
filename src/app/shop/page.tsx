import type { Metadata } from "next";
import { getProducts } from "@/lib/store";
import { ProductGrid } from "@/components/product-grid";

export const metadata: Metadata = { title: "Shop" };
export const dynamic = "force-dynamic";
export default async function ShopPage() {
  const { products, configured } = await getProducts();
  return <div className="page-shell"><span className="page-kicker">Explore VON</span><h1 className="page-title">The collection.</h1><p className="page-lede">Thoughtful essentials for the everyday. Browse what’s available now.</p>
    <div className="shop-grid-wrap">{!configured && <div className="setup-note">The catalog is temporarily unavailable. Please check back soon.</div>}<ProductGrid products={products}/></div>
  </div>;
}
