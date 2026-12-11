import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { getProducts, publicImageUrl } from "@/lib/store";
import { ProductGrid } from "@/components/product-grid";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { products } = await getProducts();
  const heroImage=products[0]?.product_images?.[0];
  return <>
    <section className="hero hero-editorial"><div className="hero-copy"><span className="eyebrow">Objects for an everyday, well lived</span><h1>Carry a little<br/><em>more intention.</em></h1><p>Thoughtful bags and pouches, designed in Bangladesh for the little rituals that make a day yours.</p><div className="hero-actions"><Link href="/shop" className="button-dark">Explore the collection <ArrowRight size={15}/></Link><span>DESIGNED WITH CARE · MADE TO GO</span></div></div><Link href="/shop" className="hero-visual" aria-label="Explore VON collection">{heroImage?<Image src={publicImageUrl(heroImage.storage_path)} alt={heroImage.alt_text||"VON collection"} fill priority sizes="(max-width: 720px) 100vw, 50vw"/>:<div className="editorial-mark"><Image src="/brand/von-logo.svg" alt="VON" width={180} height={180}/></div>}<span className="image-note">A slower kind of everyday <ArrowDownRight size={15}/></span></Link><div className="hero-side-note">VON / 001<br/>DHAKA, BANGLADESH</div></section>
    <section className="intro"><span className="intro-label eyebrow">A considered collection · 01</span><h2>Less, but <em>better.</em> Daily carry designed around the way you actually move.</h2></section>
    <section className="featured-section"><div className="section-head"><div><span className="eyebrow">The first edit · 01</span><h2>Meet your everyday.</h2></div><Link className="text-link" href="/shop">Shop all pieces ↗</Link></div><div className="product-area"><ProductGrid products={products.slice(0,3)}/></div></section>
    <section className="values"><div className="values-inner"><article className="value"><span>01 / The details</span><h3>Considered, always.</h3><p>Materials, form, and finish all have a reason to be here. The little things add up.</p></article><article className="value"><span>02 / The feeling</span><h3>Easy to live with.</h3><p>Pieces that make sense in your everyday rhythm, and feel like they belong there.</p></article><article className="value"><span>03 / The promise</span><h3>Made to stay.</h3><p>Thoughtful choices at every step, with a point of view that goes beyond the moment.</p></article></div></section>
    <section className="editorial"><div className="editorial-mark"><Image src="/brand/von-logo.svg" alt="VON monogram" width={230} height={230}/><span className="editorial-caption">A little less, a little better.</span></div><div className="editorial-copy"><span className="eyebrow">A note from VON</span><h2>Good things begin with paying attention.</h2><p>VON is an independent Bangladesh-first label, built around the belief that the everyday deserves a little more thought. We’re starting small, and building with care.</p><Link className="button-dark" href="/about">Get to know us <ArrowRight size={14}/></Link></div></section>
    <section className="newsletter"><div className="newsletter-inner"><div><span className="eyebrow">Keep in the loop</span><h2>A note when we have news.</h2><p>Collection updates and things worth sharing. No noise.</p></div><Link href="/contact" className="newsletter-cta">Say hello <ArrowRight size={15}/></Link></div></section>
  </>;
}
