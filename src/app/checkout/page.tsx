import { CheckoutForm } from "@/components/checkout-form";
export const metadata={title:"Checkout"};
export default function Page(){return <div className="page-shell"><span className="page-kicker">Cash on delivery</span><h1 className="page-title">Almost yours.</h1><p className="page-lede">Share your delivery details and we’ll prepare your order.</p><CheckoutForm/></div>}
