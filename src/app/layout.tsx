import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Menu, ShoppingBag } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "VON — Made for the everyday", template: "%s | VON" },
  description: "Discover VON. Shop the collection with cash on delivery across Bangladesh.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body>
    <div className="announcement">A little more care in every detail <span>•</span> Cash on delivery available</div>
    <header className="site-header"><nav className="nav-wrap" aria-label="Main navigation">
      <Link className="brand" href="/" aria-label="VON home"><Image src="/brand/von-logo.svg" alt="VON" width={46} height={46} priority /></Link>
      <div className="desktop-nav"><Link href="/shop">Shop</Link><Link href="/about">Our story</Link><Link href="/faq">Help</Link></div>
      <div className="nav-actions"><Link className="shop-link" href="/shop">Explore the shop <span>↗</span></Link><ThemeToggle/><Link aria-label="Shopping bag" className="bag-link" href="/cart"><ShoppingBag size={19} strokeWidth={1.6}/></Link><details className="mobile-menu"><summary aria-label="Open menu"><Menu/></summary><div className="mobile-menu-panel"><Link href="/shop">Shop</Link><Link href="/about">Our story</Link><Link href="/faq">Help</Link><Link href="/track-order">Track an order</Link></div></details></div>
    </nav></header>
    <main>{children}</main>
  <footer className="site-footer"><div className="footer-main"><div><Link href="/" className="footer-logo"><Image src="/brand/von-logo.svg" alt="VON" width={56} height={56}/></Link><p>Thoughtful essentials, made to live with you.</p></div><div className="footer-links"><div><strong>Discover</strong><Link href="/shop">Shop all</Link><Link href="/about">Our story</Link><Link href="/contact">Contact</Link></div><div><strong>Need to know</strong><Link href="/faq">FAQs</Link><Link href="/shipping">Shipping</Link><Link href="/returns">Returns</Link><Link href="/privacy">Privacy</Link></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} VON Bangladesh</span><span>Made with intention <span aria-hidden="true">✳</span></span></div></footer>
  </body></html>;
}
