import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { publicImageUrl } from "@/lib/store";
import { formatBDT } from "@/lib/utils";
import { AddToCart } from "@/components/store-actions";

type Product = { id:string; name:string; slug:string; description:string|null; details:Record<string,string>; product_images:{storage_path:string;alt_text:string}[]; product_variants:{id:string;name:string;price_bdt:number}[] };

async function getProduct(slug:string):Promise<Product|null>{
  const supabase=await createClient();
  const {data,error}=await supabase.from("products").select("id,name,slug,description,details,product_images(storage_path,alt_text),product_variants(id,name,price_bdt)").eq("slug",slug).eq("published",true).maybeSingle();
  if(error)throw error;
  return data as unknown as Product|null;
}

async function getVariantStock(variantId:string):Promise<number>{
  const supabase=await createClient();
  const {data,error}=await supabase.from("inventory").select("quantity").eq("variant_id",variantId).maybeSingle();
  if(error)throw error;
  return data?.quantity??0;
}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=await getProduct(slug);return {title:p?.name??"Product not found",description:p?.description??undefined};}

export default async function ProductPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const product=await getProduct(slug);if(!product)notFound();
  const variant=product.product_variants?.[0];const stock=variant?await getVariantStock(variant.id):0;
  const imageUrl=product.product_images?.[0]?publicImageUrl(product.product_images[0].storage_path):undefined;
  return <div className="product-detail page-shell"><div className="detail-photo">{imageUrl?<Image src={imageUrl} alt={product.product_images[0].alt_text||product.name} fill sizes="(max-width: 720px) 100vw, 55vw"/>:<div className="product-photo-empty"><span>VON</span></div>}</div><section className="detail-copy"><span className="page-kicker">VON · The collection</span><h1 className="page-title">{product.name}</h1><p className="detail-price">{variant?formatBDT(variant.price_bdt):"Price coming soon"}</p>{product.description&&<p className="page-lede">{product.description}</p>}{product.details&&Object.entries(product.details).map(([k,v])=><div className="detail-row" key={k}><span>{k}</span><span>{v}</span></div>)}{variant&&<p className="stock-note" aria-live="polite">{stock>0?`${stock} ${stock===1?"item":"items"} left in stock`:"Currently out of stock"}</p>}{variant&&stock>0?<AddToCart productId={product.id} variantId={variant.id} name={product.name} variantName={variant.name} price={variant.price_bdt} stock={stock} imageUrl={imageUrl}/>:!variant&&<p className="stock-note">Availability coming soon</p>}<p className="detail-footnote">Cash on delivery available. Delivery fee confirmed at checkout.</p></section></div>;
}
