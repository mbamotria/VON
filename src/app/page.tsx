import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { getProducts } from "@/lib/store";
import { ProductGrid } from "@/components/product-grid";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { products } = await getProducts(true);
  return <>
    <section className="hero"><div className="hero-panel">
      <Image className="hero-image" src="/brand/von-banner.png" alt="VON — considered essentials" fill priority sizes="100vw"/>
      <div className="hero-shade"/><div className="hero-copy"><span className="eyebrow">A new point of view</span><h1>Made for<br/>the everyday.</h1><p>Considered essentials, made with intention. Meet VON, and find your own way into the everyday.</p><Link href="/shop" className="button-dark">Explore VON <ArrowRight size={15}/></Link></div>
      <span className="hero-scroll"><ArrowDownRight size={16}/> Discover</span>
    </div></section>
    <section className="intro"><span className="intro-label eyebrow">The VON approach · 01</span><h2>Everyday pieces. <em>Elevated</em> through thoughtful design and an eye for the details.</h2></section>
    <section className="featured-section"><div className="section-head"><div><span className="eyebrow">The edit · 01</span><h2>Find your VON.</h2></div><Link className="text-link" href="/shop">Discover the collection ↗</Link></div><div className="product-area"><ProductGrid products={products}/></div></section>
    <section className="values"><div className="values-inner"><article className="value"><span>01 / The details</span><h3>Considered, always.</h3><p>Materials, form, and finish all have a reason to be here. The little things add up.</p></article><article className="value"><span>02 / The feeling</span><h3>Easy to live with.</h3><p>Pieces that make sense in your everyday rhythm, and feel like they belong there.</p></article><article className="value"><span>03 / The promise</span><h3>Made to stay.</h3><p>Thoughtful choices at every step, with a point of view that goes beyond the moment.</p></article></div></section>
    <section className="editorial"><div className="editorial-mark"><Image src="/brand/von-logo.svg" alt="VON monogram" width={230} height={230}/><span className="editorial-caption">A little less, a little better.</span></div><div className="editorial-copy"><span className="eyebrow">A note from VON</span><h2>Good things begin with paying attention.</h2><p>VON is an independent Bangladesh-first label, built around the belief that the everyday deserves a little more thought. We’re starting small, and building with care.</p><Link className="button-dark" href="/about">Get to know us <ArrowRight size={14}/></Link></div></section>
    <section className="newsletter"><div className="newsletter-inner"><div><span className="eyebrow">Keep in the loop</span><h2>A note when we have news.</h2><p>Collection updates and things worth sharing. No noise.</p></div><Link href="/contact" className="newsletter-cta">Say hello <ArrowRight size={15}/></Link></div></section>
  </>;
}
