import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileNavMenu } from "@/components/mobile-nav-menu";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "VON — Made for the everyday", template: "%s | VON" },
  description: "Discover VON. Shop the collection with cash on delivery across Bangladesh.",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
};

const themeInitScript = `try{const theme=localStorage.getItem("von-theme");const dark=theme?theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.dataset.theme=dark?"dark":"light";document.documentElement.style.colorScheme=dark?"dark":"light"}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head><body>
    <div className="announcement">A little more care in every detail <span>•</span> Cash on delivery available</div>
    <header className="site-header"><nav className="nav-wrap" aria-label="Main navigation">
      <Link className="brand" href="/" aria-label="VON home"><Image src="/brand/von-logo.svg" alt="VON" width={46} height={46} priority /></Link>
      <div className="desktop-nav"><Link href="/shop">Shop</Link><Link href="/about">Our story</Link><Link href="/faq">Help</Link></div>
      <div className="nav-actions"><Link className="shop-link" href="/shop">Explore the shop <span>↗</span></Link><ThemeToggle/><Link aria-label="Shopping bag" className="bag-link" href="/cart"><ShoppingBag size={19} strokeWidth={1.6}/></Link><MobileNavMenu/></div>
    </nav></header>
    <main>{children}</main>
  <footer className="site-footer"><div className="footer-main"><div><Link href="/" className="footer-logo"><Image src="/brand/von-logo.svg" alt="VON" width={56} height={56}/></Link><p>Thoughtful essentials, made to live with you.</p></div><div className="footer-links"><div><strong>Discover</strong><Link href="/shop">Shop all</Link><Link href="/about">Our story</Link><Link href="/contact">Contact</Link></div><div><strong>Need to know</strong><Link href="/faq">FAQs</Link><Link href="/shipping">Shipping</Link><Link href="/returns">Returns</Link><Link href="/privacy">Privacy</Link></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} VON Bangladesh</span><span>Made with intention <span aria-hidden="true">✳</span></span></div></footer>
  </body></html>;
}
