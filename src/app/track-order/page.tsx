import { TrackOrderForm } from "@/components/track-order-form";
export const metadata={title:"Track an order"};
export default function Page(){return <div className="page-shell"><span className="page-kicker">VON order care</span><h1 className="page-title">Your order, in view.</h1><p className="page-lede">Enter the order reference and private tracking key shown after checkout.</p><TrackOrderForm/></div>}
