"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";

export type CartLine = { variantId:string; productId:string; name:string; variantName:string; price:number; quantity:number; imageUrl?:string };
const CART_KEY="von-cart-v1";
function cleanCart(raw:string|null):CartLine[]{try{return (JSON.parse(raw||"[]") as CartLine[]).filter(line=>!line.variantId.startsWith("sample-"))}catch{return[]}}
export function readCart():CartLine[]{return cleanCart(localStorage.getItem(CART_KEY))}
export function writeCart(lines:CartLine[]){localStorage.setItem(CART_KEY,JSON.stringify(lines));window.dispatchEvent(new Event("von-cart-change"));}
function subscribeCart(callback:()=>void){window.addEventListener("von-cart-change",callback);return()=>window.removeEventListener("von-cart-change",callback)}
function cartSnapshot(){return JSON.stringify(cleanCart(localStorage.getItem(CART_KEY)))}
export function useCartLines(){const raw=useSyncExternalStore(subscribeCart,cartSnapshot,()=>"[]");try{return JSON.parse(raw) as CartLine[]}catch{return[]}}

export function AddToCart({productId,variantId,name,variantName,price,stock,imageUrl}:{productId:string;variantId:string;name:string;variantName:string;price:number;stock:number;imageUrl?:string}){
 const [added,setAdded]=useState(false);const [limitMessage,setLimitMessage]=useState("");const [quantity,setQuantity]=useState(1);const currentQuantity=useCartLines().find(line=>line.variantId===variantId)?.quantity??0;
 function add(){const lines=readCart();const found=lines.find(x=>x.variantId===variantId);if(quantity+currentQuantity>stock){setLimitMessage(`Only ${Math.max(stock-currentQuantity,0)} more available for your bag.`);return}if(found){found.quantity+=quantity;found.imageUrl=imageUrl}else lines.push({productId,variantId,name,variantName,price,quantity,imageUrl});writeCart(lines);setLimitMessage("");setAdded(true);setTimeout(()=>setAdded(false),1600)}
 return <><div className="product-quantity"><span>Quantity</span><div className="quantity-control"><button type="button" aria-label="Decrease quantity" disabled={quantity<=1} onClick={()=>setQuantity(value=>Math.max(1,value-1))}>−</button><output aria-live="polite">{quantity}</output><button type="button" aria-label="Increase quantity" disabled={quantity+currentQuantity>=stock} onClick={()=>setQuantity(value=>Math.min(Math.max(1,stock-currentQuantity),value+1))}>+</button></div></div><button className="button-dark add-cart" onClick={add} disabled={stock<1||currentQuantity>=stock}>{added?<Check size={15}/>:<ShoppingBag size={15}/>} {stock<1?"Out of stock":added?"Added to bag":"Add to bag"}</button>{limitMessage&&<p className="form-error" role="status">{limitMessage}</p>}</>;
}

export function CartPage(){
 const lines=useCartLines();const router=useRouter();
 function update(next:CartLine[]){writeCart(next)}
 if(!lines.length)return <div className="page-shell"><span className="page-kicker">Your VON bag</span><h1 className="page-title">Your bag.</h1><div className="page-empty"><h2>Nothing here just yet.</h2><p>Find something thoughtful for your everyday.</p><Link className="button-dark" href="/shop">Explore the shop</Link></div></div>;
 const subtotal=lines.reduce((sum,l)=>sum+l.price*l.quantity,0);
 return <div className="page-shell"><span className="page-kicker">Your VON bag</span><h1 className="page-title">Your bag.</h1><div className="cart-layout"><div className="cart-lines">{lines.map((l)=><CartLineItem key={l.variantId} line={l} update={update} />)}</div><aside className="cart-summary"><span className="eyebrow">Order summary</span><div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div className="summary-row"><span>Delivery</span><span>Confirmed at checkout</span></div><button className="button-dark checkout-button" onClick={()=>router.push("/checkout")}>Continue to checkout</button><p>Cash on delivery</p></aside></div></div>;
}
function CartLineItem({line,update}:{line:CartLine;update:(next:CartLine[])=>void}){
 const [stock,setStock]=useState<number|null>(null);
 const [imageUrl,setImageUrl]=useState(line.imageUrl);
 const supabase=useMemo(()=>createClient(),[]);
 useEffect(()=>{let active=true;void Promise.all([supabase.from("inventory").select("quantity").eq("variant_id",line.variantId).maybeSingle(),line.imageUrl?Promise.resolve(null):supabase.from("products").select("product_images(storage_path)").eq("id",line.productId).maybeSingle()]).then(([inventoryResult,productResult])=>{if(!active)return;setStock(inventoryResult.data?.quantity??0);const image=(productResult?.data?.product_images as {storage_path:string}[]|undefined)?.[0];const base=process.env.NEXT_PUBLIC_SUPABASE_URL;if(image&&base)setImageUrl(`${base}/storage/v1/object/public/von-products/${image.storage_path.split("/").map(encodeURIComponent).join("/")}`)});return()=>{active=false}},[line.imageUrl,line.productId,line.variantId,supabase]);
 return <div className="cart-line"><div className="cart-thumb">{imageUrl?<Image src={imageUrl} alt={line.name} fill sizes="88px"/>:<span>VON</span>}</div><div className="cart-product"><strong>{line.name}</strong><span>{line.variantName}</span><span>{formatPrice(line.price)}</span>{stock!==null&&<span className="stock-note">{stock} {stock===1?"item":"items"} in stock</span>}{stock!==null&&line.quantity>stock&&<span className="form-error" role="status">Only {stock} available. Reduce your quantity to continue.</span>}</div><div className="quantity-control"><button aria-label="Decrease quantity" onClick={()=>update(readCart().map(x=>x.variantId===line.variantId?{...x,quantity:x.quantity-1}:x).filter(x=>x.quantity>0))}>−</button><span>{line.quantity}</span><button aria-label="Increase quantity" disabled={stock===null||line.quantity>=stock} onClick={()=>{if(line.quantity>=stock!)return;update(readCart().map(x=>x.variantId===line.variantId?{...x,quantity:x.quantity+1}:x))}}>+</button></div><button className="remove-item" onClick={()=>update(readCart().filter(x=>x.variantId!==line.variantId))}>Remove</button></div>;
}
function formatPrice(n:number){return new Intl.NumberFormat("en-BD",{style:"currency",currency:"BDT",maximumFractionDigits:0}).format(n)}
