"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Eye, Heart, Minus, Plus, ShoppingCart, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { finalPrice, money, type Product } from "@/lib/shop";
import { Picture } from "./Art";
import { useShop } from "./ShopProvider";
import { Stars } from "./Stars";

export function Price({ product, big }: { product: Product; big?: boolean }) {
  const { t } = useShop();
  if (product.price == null) return null;
  const symbol = t("currency_symbol");
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className={`font-display font-semibold ${big ? "text-4xl" : "text-xl"} ${product.discount != null ? "text-berry" : ""}`}>{money(finalPrice(product), symbol)}</span>
      {product.discount != null && <del className="text-soft">{money(product.price, symbol)}</del>}
      {product.isSample && <span className="text-sm font-bold text-soft">{t("sample_price_label")}</span>}
    </p>
  );
}

export function Rating({ product }: { product: Product }) {
  const { t } = useShop();
  if (!product.rating) return null;
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-sm text-soft">
      <Stars value={product.rating} />
      {product.reviewCount != null && <span>{product.reviewCount} {t("reviews_label")}</span>}
      {product.isSample && <span className="sr-only">{t("sample_review_label")}</span>}
    </p>
  );
}

export function WishButton({ slug, className = "" }: { slug: string; className?: string }) {
  const { t, wishes, toggleWish } = useShop();
  const saved = wishes.includes(slug);
  return (
    <button type="button" onClick={() => toggleWish(slug)} aria-label={t(saved ? "remove_from_wishlist_label" : "save_to_wishlist_label")} aria-pressed={saved} className={`round-btn bg-white ${className}`}>
      <Heart key={String(saved)} className={`size-5.5 text-berry ${saved ? "pop fill-berry" : ""}`} />
    </button>
  );
}

function AddButton({ disabled, onAdd, className = "" }: { disabled?: boolean; onAdd: () => boolean; className?: string }) {
  const { t } = useShop();
  const [added, setAdded] = useState(0);
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(0), 1400);
    return () => clearTimeout(timer);
  }, [added]);
  const Icon = added ? Check : ShoppingCart;
  return (
    <button type="button" disabled={disabled} onClick={() => onAdd() && setAdded(Date.now())} className={`btn btn-honey ${added ? "pop" : ""} ${className}`}>
      <Icon className="size-5 shrink-0 max-sm:hidden" aria-hidden />
      {t(disabled ? "out_of_stock_label" : "add_to_cart_label")}
    </button>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { t, add, setQuick } = useShop();
  const href = `/product/${product.slug}`;
  const needsChoice = product.colours.length > 1 || product.sizes.length > 1;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white p-2.5 transition-[transform,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-ink/12">
      <div className="relative">
        <Link href={href} tabIndex={-1} aria-hidden="true"><Picture src={product.image} alt={product.alt} hint={product.name} color={product.color} zoom className="aspect-square rounded-[1.35rem]" /></Link>
        {product.discount != null && <span className="absolute top-2.5 left-2.5 -rotate-6 rounded-xl bg-berry px-3 py-1 font-display text-sm font-semibold text-white">{t("sale_label")}</span>}
        <WishButton slug={product.slug} className="absolute! top-2 right-2" />
        <button type="button" onClick={() => setQuick(product)} aria-label={`${t("quick_view_label")}: ${product.name}`} className="absolute inset-x-3 bottom-3 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white font-bold transition hover:bg-sun focus-visible:opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:focus-visible:opacity-100">
          <Eye className="size-4.5" aria-hidden />{t("quick_view_label")}
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-1.5 pt-4 pb-2 sm:px-2.5">
        <h3 className="text-lg sm:text-xl"><Link href={href} className="hover:text-berry">{product.name}</Link></h3>
        <Rating product={product} />
        <div className="mt-auto grid gap-3 pt-1">
          <Price product={product} />
          <AddButton
            disabled={!product.inStock}
            className="w-full px-2!"
            onAdd={() => {
              if (needsChoice) {
                setQuick(product);
                return false;
              }
              add({ slug: product.slug, colour: product.colours[0]?.name ?? "", size: product.sizes[0] ?? "", qty: 1 });
              return true;
            }}
          />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">{products.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}</ul>;
}

export function Stepper({ qty, onChange, min = 1 }: { qty: number; onChange: (qty: number) => void; min?: number }) {
  const { t } = useShop();
  return (
    <div role="group" aria-label={t("quantity_label")} className="inline-flex items-center rounded-2xl bg-cream">
      <button type="button" className="round-btn" disabled={qty <= min} onClick={() => onChange(qty - 1)} aria-label={t("decrease_label")}><Minus className="size-4.5" /></button>
      <output className="min-w-8 text-center font-display text-lg font-semibold">{qty}</output>
      <button type="button" className="round-btn" disabled={qty >= 99} onClick={() => onChange(qty + 1)} aria-label={t("increase_label")}><Plus className="size-4.5" /></button>
    </div>
  );
}

function Options({ legend, value, options, onPick }: { legend: string; value: string; options: { name: string; hex?: string }[]; onPick: (name: string) => void }) {
  if (!options.length) return null;
  return (
    <fieldset>
      <legend className="mb-2 text-lg">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <label key={o.name} className="flex min-h-11 items-center gap-2 rounded-2xl border-2 border-lilac bg-white px-3.5 font-bold transition-colors hover:border-ink has-checked:border-ink has-checked:bg-sun has-focus-visible:outline-3 has-focus-visible:outline-berry">
            <input type="radio" className="sr-only" name={legend} checked={value === o.name} onChange={() => onPick(o.name)} />
            {o.hex && <span className="size-6 rounded-full border-2 border-ink/20" style={{ background: o.hex }} />}
            {o.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Colours, sizes, quantity and the buy buttons; used on the product page and in Quick View. */
export function Purchase({ product, onDone }: { product: Product; onDone?: () => void }) {
  const { t, add } = useShop();
  const router = useRouter();
  const [colour, setColour] = useState(product.colours.length === 1 ? product.colours[0].name : "");
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : "");
  const [qty, setQty] = useState(1);
  const [missing, setMissing] = useState(false);

  const put = () => {
    const incomplete = (product.colours.length > 0 && !colour) || (product.sizes.length > 0 && !size);
    setMissing(incomplete);
    if (!incomplete) add({ slug: product.slug, colour, size, qty });
    return !incomplete;
  };

  return (
    <div className="grid gap-5">
      <Options legend={t("colour_label")} value={colour} options={product.colours} onPick={(v) => { setColour(v); setMissing(false); }} />
      <Options legend={t("size_label")} value={size} options={product.sizes.map((name) => ({ name }))} onPick={(v) => { setSize(v); setMissing(false); }} />
      <div className="flex items-center gap-4"><span className="font-display text-lg font-semibold">{t("quantity_label")}</span><Stepper qty={qty} onChange={setQty} /></div>
      {missing && <p role="alert" className="rounded-2xl bg-blush px-4 py-3 font-bold">{t("choose_options_message")}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <AddButton disabled={!product.inStock} onAdd={put} className="flex-1" />
        {product.inStock && (
          <button type="button" className="btn btn-berry flex-1" onClick={() => { if (put()) { onDone?.(); router.push("/checkout"); } }}>{t("buy_now_label")}</button>
        )}
        <WishButton slug={product.slug} />
      </div>
    </div>
  );
}

export function QuickView() {
  const { t, quick, setQuick } = useShop();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (quick) ref.current?.showModal();
    else ref.current?.close();
  }, [quick]);
  const close = () => setQuick(null);
  return (
    <dialog ref={ref} onClose={close} onClick={(e) => e.target === e.currentTarget && close()} aria-label={quick?.name} className="m-auto max-h-[92svh] w-[min(58rem,94vw)] overflow-y-auto rounded-[2rem] bg-white text-ink">
      {quick && (
        <div className="relative grid gap-6 p-5 sm:p-7 md:grid-cols-2">
          <button type="button" onClick={close} aria-label={t("close_label")} className="round-btn absolute! top-3 right-3 z-10 bg-white"><X className="size-6" /></button>
          <Picture src={quick.image} alt={quick.alt} hint={quick.name} color={quick.color} className="aspect-4/3 rounded-3xl md:aspect-square" />
          <div className="grid content-start gap-4 md:pt-4">
            <h2 className="pr-10 text-3xl!">{quick.name}</h2>
            <Rating product={quick} />
            <Price product={quick} />
            {quick.short && <p>{quick.short}</p>}
            <Purchase key={quick.slug} product={quick} onDone={close} />
            <Link href={`/product/${quick.slug}`} onClick={close} className="link justify-self-start">{t("view_details_label")}</Link>
          </div>
        </div>
      )}
    </dialog>
  );
}
