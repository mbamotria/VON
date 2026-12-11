import type { StoreProduct } from "@/lib/store";

const pictures = {
  tote: "https://cdn.openart.ai/watermarked_images/xxuqt0wHaP43aD5y0e9p/thumbnail_3ed274b9_1797011544990.webp",
  pouch: "https://cdn.openart.ai/watermarked_images/xxuqt0wHaP43aD5y0e9p/thumbnail_43b4f3d5_1797011544743.webp",
  life: "https://cdn.openart.ai/watermarked_images/xxuqt0wHaP43aD5y0e9p/thumbnail_87aca17f_1797011550289.webp",
  sling: "https://cdn.openart.ai/watermarked_images/xxuqt0wHaP43aD5y0e9p/thumbnail_dbf4d93f_1797011547676.webp",
};

export const sampleProducts: StoreProduct[] = [
  { id:"sample-tote", slug:"everyday-tote", name:"The Everyday Tote", description:"A roomy canvas carryall for the everyday edit.", featured:true, sampleOnly:true, product_images:[{storage_path:pictures.tote,alt_text:"Forest green handled canvas tote on a limestone plinth"}], product_variants:[{id:"sample-tote-natural",name:"Natural / Forest",price_bdt:1450,inventory:[{quantity:12}]}] },
  { id:"sample-pouch", slug:"little-pouch", name:"The Little Pouch", description:"A small zip pouch for the pieces you reach for most.", featured:true, sampleOnly:true, product_images:[{storage_path:pictures.pouch,alt_text:"Sand and sage canvas zip pouches"}], product_variants:[{id:"sample-pouch-sage",name:"Sage & Sand",price_bdt:680,inventory:[{quantity:18}]}] },
  { id:"sample-sling", slug:"daily-sling", name:"The Daily Sling", description:"A hands-free canvas companion with room for the essentials.", featured:true, sampleOnly:true, product_images:[{storage_path:pictures.sling,alt_text:"Forest green canvas crossbody sling bag"}], product_variants:[{id:"sample-sling-green",name:"Forest",price_bdt:1950,inventory:[{quantity:8}]}] },
  { id:"sample-market", slug:"market-tote", name:"The Market Tote", description:"A relaxed carryall, made for slower mornings and full days.", featured:true, sampleOnly:true, product_images:[{storage_path:pictures.life,alt_text:"Canvas market tote carried through a sunlit Dhaka courtyard"}], product_variants:[{id:"sample-market-natural",name:"Natural Canvas",price_bdt:1250,inventory:[{quantity:10}]}] },
];

export function getSampleProduct(slug: string) { return sampleProducts.find((product) => product.slug === slug); }
