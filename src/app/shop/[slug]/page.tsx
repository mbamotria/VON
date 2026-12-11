import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { publicImageUrl } from "@/lib/store";
import { formatBDT } from "@/lib/utils";
import { AddToCart } from "@/components/store-actions";
import { getSampleProduct } from "@/lib/sample-products";

type Product = { id: string; name: string; slug: string; description: string | null; details: Record<string,string>; product_images: {storage_path:string;alt_text:string}[]; product_variants:{id:string;name:string;price_bdt:number;inventory:{quantity:number}[]}[] };
async function getProduct(slug: string): Promise<Product | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("products").select("id,name,slug,description,details,product_images(storage_path,alt_text),product_variants(id,name,price_bdt,inventory(quantity))").eq("slug",slug).eq("published",true).maybeSingle();
    return data as unknown as Product | null;
  } catch { return null; }
}
async function getVariantStock(variantId: string): Promise<number> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from("inventory").select("quantity").eq("variant_id", variantId).maybeSingle();
    if (error) throw error;
    return data?.quantity ?? 0;
  } catch (error) {
    console.error("Product stock could not be loaded", error instanceof Error ? error.message : "unknown error");
    return 0;
  }
}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const sample=getSampleProduct(slug);if(sample)return {title:sample.name,description:sample.description??undefined};const p=await getProduct(slug);return {title:p?.name??"Product not found",description:p?.description??undefined};}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const demo=getSampleProduct(slug);
  if(demo){const variant=demo.product_variants[0];return <div className="product-detail page-shell sample-detail"><div className="detail-photo"><Image src={demo.product_images[0].storage_path} alt={demo.product_images[0].alt_text} fill sizes="(max-width: 720px) 100vw, 55vw"/></div><section className="detail-copy"><span className="page-kicker">VON · Preview sample</span><h1 className="page-title">{demo.name}</h1><p className="detail-price">{formatBDT(variant.price_bdt)}</p><p className="page-lede">{demo.description}</p><div className="detail-row"><span>Colour</span><span>{variant.name}</span></div><div className="sample-callout"><strong>Preview only</strong><p>This example product helps you explore the design. It is not real VON inventory and cannot be ordered.</p></div><AddToCart productId={demo.id} variantId={variant.id} name={demo.name} variantName={variant.name} price={variant.price_bdt} sampleOnly/><p className="detail-footnote">Sample item · no order will be submitted.</p></section></div>}
  const product=await getProduct(slug); if(!product) notFound();
  const variant=product.product_variants?.[0]; const stock=variant ? await getVariantStock(variant.id) : 0;
  return <div className="product-detail page-shell"><div className="detail-photo">{product.product_images?.[0] ? <Image src={publicImageUrl(product.product_images[0].storage_path)} alt={product.product_images[0].alt_text||product.name} fill sizes="(max-width: 720px) 100vw, 55vw"/> : <div className="product-photo-empty"><span>VON</span></div>}</div><section className="detail-copy"><span className="page-kicker">VON · The collection</span><h1 className="page-title">{product.name}</h1><p className="detail-price">{variant?formatBDT(variant.price_bdt):"Price coming soon"}</p>{product.description&&<p className="page-lede">{product.description}</p>}{product.details&&Object.entries(product.details).map(([k,v])=><div className="detail-row" key={k}><span>{k}</span><span>{v}</span></div>)}{variant&&stock>0?<AddToCart productId={product.id} variantId={variant.id} name={product.name} variantName={variant.name} price={variant.price_bdt}/>:<p className="stock-note">{variant?"Currently out of stock":"Availability coming soon"}</p>}<p className="detail-footnote">Cash on delivery available. Delivery fee confirmed at checkout.</p></section></div>;
}
