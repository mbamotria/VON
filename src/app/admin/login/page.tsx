import { SignInForm } from "@/components/admin-forms";
import Link from "next/link";
export const metadata={title:"Admin sign in"};
export default async function Page({searchParams}:{searchParams:Promise<{reason?:string}>}){const {reason}=await searchParams;return <main className="admin-login"><Link className="admin-login-back" href="/">← Back to VON</Link><span className="page-kicker">VON · Studio</span><h1 className="page-title">Welcome back.</h1><p className="page-lede">Sign in to manage your store.</p>{reason&&<p className="form-error">This account doesn’t have VON admin access.</p>}<SignInForm/></main>}
