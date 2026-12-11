"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";

export type CartLine = { variantId:string; productId:string; name:string; variantName:string; price:number; quantity:number; sampleOnly?:boolean };
const CART_KEY="von-cart-v1";
export function readCart():CartLine[]{try{return JSON.parse(localStorage.getItem(CART_KEY)||"[]")}catch{return[]}}
export function writeCart(lines:CartLine[]){localStorage.setItem(CART_KEY,JSON.stringify(lines));window.dispatchEvent(new Event("von-cart-change"));}
function subscribeCart(callback:()=>void){window.addEventListener("von-cart-change",callback);return()=>window.removeEventListener("von-cart-change",callback)}
function cartSnapshot(){return localStorage.getItem(CART_KEY)??"[]"}
export function useCartLines(){const raw=useSyncExternalStore(subscribeCart,cartSnapshot,()=>"[]");try{return JSON.parse(raw) as CartLine[]}catch{return[]}}

export function AddToCart({productId,variantId,name,variantName,price,sampleOnly=false}:{productId:string;variantId:string;name:string;variantName:string;price:number;sampleOnly?:boolean}){
 const [added,setAdded]=useState(false);
 function add(){const lines=readCart();const found=lines.find(x=>x.variantId===variantId);if(found)found.quantity=Math.min(20,found.quantity+1);else lines.push({productId,variantId,name,variantName,price,quantity:1,sampleOnly});writeCart(lines);setAdded(true);setTimeout(()=>setAdded(false),1600)}
 return <button className="button-dark add-cart" onClick={add}>{added?<Check size={15}/>:<ShoppingBag size={15}/>} {added?"Added to bag":"Add to bag"}</button>;
}

export function CartPage(){
 const lines=useCartLines();const router=useRouter();
 function update(next:CartLine[]){writeCart(next)}
 if(!lines.length)return <div className="page-shell"><span className="page-kicker">Your VON bag</span><h1 className="page-title">Your bag.</h1><div className="page-empty"><h2>Nothing here just yet.</h2><p>Find something thoughtful for your everyday.</p><Link className="button-dark" href="/shop">Explore the shop</Link></div></div>;
 const subtotal=lines.reduce((sum,l)=>sum+l.price*l.quantity,0);
 return <div className="page-shell"><span className="page-kicker">Your VON bag</span><h1 className="page-title">Your bag.</h1><div className="cart-layout"><div className="cart-lines">{lines.map((l)=><div className="cart-line" key={l.variantId}><div className="cart-thumb"><span>VON</span></div><div className="cart-product"><strong>{l.name}</strong><span>{l.variantName}</span>{l.sampleOnly&&<span className="sample-caption">Preview only · not for sale</span>}<span>{formatPrice(l.price)}</span></div><div className="quantity-control"><button aria-label="Decrease quantity" onClick={()=>update(lines.map(x=>x.variantId===l.variantId?{...x,quantity:x.quantity-1}:x).filter(x=>x.quantity>0))}>−</button><span>{l.quantity}</span><button aria-label="Increase quantity" onClick={()=>update(lines.map(x=>x.variantId===l.variantId?{...x,quantity:Math.min(20,x.quantity+1)}:x))}>+</button></div><button className="remove-item" onClick={()=>update(lines.filter(x=>x.variantId!==l.variantId))}>Remove</button></div>)}</div><aside className="cart-summary"><span className="eyebrow">Order summary</span><div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div className="summary-row"><span>Delivery</span><span>Confirmed at checkout</span></div><button className="button-dark checkout-button" onClick={()=>router.push("/checkout")}>Continue to checkout</button><p>Cash on delivery</p></aside></div></div>;
}
function formatPrice(n:number){return new Intl.NumberFormat("en-BD",{style:"currency",currency:"BDT",maximumFractionDigits:0}).format(n)}
