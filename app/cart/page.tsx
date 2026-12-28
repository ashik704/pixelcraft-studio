import { CartView } from "@/components/CartView";
import { getSingleton } from "@/lib/cms";
import { loadProducts } from "@/lib/products";
import { texts } from "@/lib/shop";

export const dynamic = "force-dynamic";
export const generateMetadata = async () => ({ title: (await getSingleton("wondernest_cart_page")).title });

export default async function CartPage() {
  const [page, products] = await Promise.all([getSingleton("wondernest_cart_page"), loadProducts()]);
  return (
    <div className="wrap pt-8 pb-28">
      <h1 className="mb-8">{page.title}</h1>
      <CartView products={products} text={texts(page)} />
    </div>
  );
}
