import Link from "next/link";
import { requireAdmin } from "@/lib/admin";

export default async function AdminLayout({children}:{children:React.ReactNode}){
 await requireAdmin();
 return <><header className="admin-header"><Link href="/admin" className="admin-brand">VON <span>· STUDIO</span></Link><nav><Link href="/admin/products">Products</Link><Link href="/admin/orders">Orders</Link><Link href="/admin/inventory">Inventory</Link><Link href="/admin/settings">Settings</Link><form action="/auth/signout" method="post"><button>Sign out</button></form></nav></header><main className="admin-main">{children}</main></>;
}
