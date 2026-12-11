import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, PackageOpen } from "lucide-react";
import { formatBDT } from "@/lib/utils";
import { publicImageUrl, type StoreProduct } from "@/lib/store";

export function ProductGrid({ products }: { products: StoreProduct[] }) {
  if (!products.length) return <div className="empty-products"><span className="empty-star"><PackageOpen size={24}/></span><h3>The first collection is on its way.</h3><p>We’re preparing the VON collection with care. Check back soon, or reach out if you’d like to know when it arrives.</p><Link className="button-light" href="/contact">Get in touch <ArrowUpRight size={14}/></Link></div>;
  return <div className="product-grid">{products.map((product) => {
    const variant = product.product_variants?.[0];
    const image = product.product_images?.[0];
    const available = product.product_variants?.some((item) => (item.inventory?.[0]?.quantity ?? 0) > 0);
    return <Link href={`/shop/${product.slug}`} className="product-card" key={product.id}>
      <div className="product-photo">{image ? <Image src={publicImageUrl(image.storage_path)} alt={image.alt_text || product.name} fill sizes="(max-width: 720px) 85vw, 30vw"/> : <div className="product-photo-empty"><PackageOpen size={27}/></div>}
        {!available && <span className="product-badge">Coming soon</span>}
        <span className="product-arrow"><ArrowUpRight size={16}/></span>
      </div>
      <div className="product-meta"><div><h3>{product.name}</h3><p>{variant?.name ?? "Collection"}{variant&&<span> · {(variant.inventory?.[0]?.quantity??0)>0?`${variant.inventory[0].quantity} left`:"Out of stock"}</span>}</p></div><strong>{variant ? formatBDT(variant.price_bdt) : "Price coming soon"}</strong></div>
    </Link>;
  })}</div>;
}
