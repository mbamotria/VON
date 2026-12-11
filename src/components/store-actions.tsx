"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";

export type CartLine = { variantId:string; productId:string; name:string; variantName:string; price:number; quantity:number };
const CART_KEY="von-cart-v1";
function cleanCart(raw:string|null):CartLine[]{try{return (JSON.parse(raw||"[]") as CartLine[]).filter(line=>!line.variantId.startsWith("sample-"))}catch{return[]}}
export function readCart():CartLine[]{return cleanCart(localStorage.getItem(CART_KEY))}
export function writeCart(lines:CartLine[]){localStorage.setItem(CART_KEY,JSON.stringify(lines));window.dispatchEvent(new Event("von-cart-change"));}
function subscribeCart(callback:()=>void){window.addEventListener("von-cart-change",callback);return()=>window.removeEventListener("von-cart-change",callback)}
function cartSnapshot(){return JSON.stringify(cleanCart(localStorage.getItem(CART_KEY)))}
export function useCartLines(){const raw=useSyncExternalStore(subscribeCart,cartSnapshot,()=>"[]");try{return JSON.parse(raw) as CartLine[]}catch{return[]}}

export function AddToCart({productId,variantId,name,variantName,price,stock}:{productId:string;variantId:string;name:string;variantName:string;price:number;stock:number}){
 const [added,setAdded]=useState(false);const [limitMessage,setLimitMessage]=useState("");
 function add(){const lines=readCart();const found=lines.find(x=>x.variantId===variantId);if(found&&found.quantity>=stock){setLimitMessage("Your bag already has all available stock.");return}if(!found&&stock<1){setLimitMessage("Currently out of stock.");return}if(found)found.quantity+=1;else lines.push({productId,variantId,name,variantName,price,quantity:1});writeCart(lines);setLimitMessage("");setAdded(true);setTimeout(()=>setAdded(false),1600)}
 return <><button className="button-dark add-cart" onClick={add} disabled={stock<1}>{added?<Check size={15}/>:<ShoppingBag size={15}/>} {stock<1?"Out of stock":added?"Added to bag":"Add to bag"}</button>{limitMessage&&<p className="form-error" role="status">{limitMessage}</p>}</>;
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
 const supabase=useMemo(()=>createClient(),[]);
 useEffect(()=>{let active=true;void supabase.from("inventory").select("quantity").eq("variant_id",line.variantId).maybeSingle().then(({data})=>{if(active)setStock(data?.quantity??0)});return()=>{active=false}},[line.variantId,supabase]);
 return <div className="cart-line"><div className="cart-thumb"><span>VON</span></div><div className="cart-product"><strong>{line.name}</strong><span>{line.variantName}</span><span>{formatPrice(line.price)}</span>{stock!==null&&<span className="stock-note">{stock} {stock===1?"item":"items"} in stock</span>}{stock!==null&&line.quantity>stock&&<span className="form-error" role="status">Only {stock} available. Reduce your quantity to continue.</span>}</div><div className="quantity-control"><button aria-label="Decrease quantity" onClick={()=>update(readCart().map(x=>x.variantId===line.variantId?{...x,quantity:x.quantity-1}:x).filter(x=>x.quantity>0))}>−</button><span>{line.quantity}</span><button aria-label="Increase quantity" disabled={stock===null||line.quantity>=stock} onClick={()=>{if(line.quantity>=stock!)return;update(readCart().map(x=>x.variantId===line.variantId?{...x,quantity:x.quantity+1}:x))}}>+</button></div><button className="remove-item" onClick={()=>update(readCart().filter(x=>x.variantId!==line.variantId))}>Remove</button></div>;
}
function formatPrice(n:number){return new Intl.NumberFormat("en-BD",{style:"currency",currency:"BDT",maximumFractionDigits:0}).format(n)}
