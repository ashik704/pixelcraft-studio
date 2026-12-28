import { WishlistView } from "@/components/CartView";
import { getSingleton } from "@/lib/cms";
import { loadProducts } from "@/lib/products";
import { texts } from "@/lib/shop";

export const dynamic = "force-dynamic";
export const generateMetadata = async () => ({ title: (await getSingleton("wondernest_wishlist_page")).title });

export default async function WishlistPage() {
  const [page, products] = await Promise.all([getSingleton("wondernest_wishlist_page"), loadProducts()]);
  return (
    <div className="wrap pt-8 pb-28">
      <h1>{page.title}</h1>
      <p className="mt-3 mb-8 text-lg text-soft">{page.intro}</p>
      <WishlistView products={products} text={texts(page)} />
    </div>
  );
}
