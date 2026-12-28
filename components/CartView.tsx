"use client";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { finalPrice, lineKey, money, type Product, type Text } from "@/lib/shop";
import { Picture } from "./Art";
import { Empty } from "./Empty";
import { Loading } from "./Loading";
import { ProductGrid, Stepper } from "./Product";
import { useShop } from "./ShopProvider";

/** The cart's lines with their current products and prices from the CMS. */
export function useCartLines(products: Product[]) {
  const { cart, t } = useShop();
  const lines = cart.flatMap((line) => {
    const product = products.find((p) => p.slug === line.slug);
    return product ? [{ ...line, product, key: lineKey(line), sum: finalPrice(product) * line.qty }] : [];
  });
  const format = (n: number) => money(n, t("currency_symbol"));
  return { lines, format, total: format(lines.reduce((sum, l) => sum + l.sum, 0)), sample: lines.some((l) => l.product.isSample), available: lines.every((l) => l.product.inStock) };
}

export function CartView({ products, text }: { products: Product[]; text: Text }) {
  const { ready, setQty, t } = useShop();
  const { lines, format, total, sample, available } = useCartLines(products);
  if (!ready) return <Loading />;
  if (!lines.length) return <Empty title={text.empty_title} text={text.empty_text} button={text.empty_button} link="/shop" kinds={["blocks", "train"]} />;
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.900fr_1fr]">
      <ul className="grid gap-4" aria-label={text.product_label}>
        {lines.map((l) => (
          <li key={l.key} className="flex gap-4 rounded-[1.750rem] bg-white p-3 sm:gap-6 sm:p-4">
            <Picture src={l.product.image} alt={l.product.alt} hint={l.product.name} color={l.product.color} className="size-24 shrink-0 self-start rounded-2xl sm:size-36" />
            <div className="flex flex-1 flex-col justify-between gap-3">
              <div>
                <h2 className="text-xl!"><Link href={`/product/${l.slug}`} className="hover:text-berry">{l.product.name}</Link></h2>
                <p className="text-soft">{[l.colour, l.size].filter(Boolean).join(", ")}</p>
                <p className="text-sm text-soft">{text.price_label}: {format(finalPrice(l.product))}</p>
                {!l.product.inStock && <p className="font-bold text-berry-deep">{t("out_of_stock_label")}</p>}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Stepper qty={l.qty} onChange={(qty) => setQty(l.key, qty)} />
                <button type="button" onClick={() => setQty(l.key, 0)} aria-label={`${text.remove_label}: ${l.product.name}`} className="flex min-h-11 items-center gap-1.5 font-bold hover:text-berry"><Trash2 className="size-4.5" aria-hidden />{text.remove_label}</button>
                <p className="ml-auto font-display text-xl font-semibold">{format(l.sum)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <aside className="grid gap-4 rounded-[2rem] bg-sun p-6 sm:p-8 lg:sticky lg:top-24">
        <h2 className="text-3xl!">{text.summary_heading}</h2>
        <p className="flex items-baseline justify-between gap-4 text-lg font-bold">{text.total_label}<span className="font-display text-4xl font-semibold" aria-live="polite">{total}</span></p>
        {sample && <p className="text-sm font-bold">{t("sample_price_label")}</p>}
        <p className="text-soft">{text.delivery_note}</p>
        {available && <Link href="/checkout" className="btn btn-berry">{text.checkout_button}</Link>}
        <Link href="/shop" className="link justify-self-center py-1">{text.continue_button}</Link>
      </aside>
    </div>
  );
}

export function WishlistView({ products, text }: { products: Product[]; text: Text }) {
  const { ready, wishes } = useShop();
  const saved = wishes.flatMap((slug) => products.find((p) => p.slug === slug) ?? []);
  if (!ready) return <Loading />;
  if (!saved.length) return <Empty title={text.empty_title} text={text.empty_text} button={text.empty_button} link="/shop" kinds={["bunny", "balloon"]} />;
  return <ProductGrid products={saved} />;
}
