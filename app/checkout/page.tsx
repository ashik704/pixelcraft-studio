import { CheckoutView } from "@/components/CheckoutView";
import { fileUrl, getSingleton } from "@/lib/cms";
import { loadProducts } from "@/lib/products";
import { rows, texts } from "@/lib/shop";

export const dynamic = "force-dynamic";
export const generateMetadata = async () => ({ title: (await getSingleton("wondernest_checkout_page")).title });

export default async function CheckoutPage() {
  const [page, cart, products] = await Promise.all([getSingleton("wondernest_checkout_page"), getSingleton("wondernest_cart_page"), loadProducts()]);
  const listed = rows(page.payment_methods).filter((m) => m.name);
  const icons = await Promise.all(listed.map((m) => fileUrl(m.icon)));
  const methods = listed.map((m, i) => ({ name: String(m.name), description: m.description ?? "", icon: icons[i] }));
  return (
    <div className="wrap pt-8 pb-28">
      <h1 className="mb-8">{page.title}</h1>
      <CheckoutView products={products} methods={methods} text={texts(page)} shopLabel={cart.continue_button ?? ""} />
    </div>
  );
}
