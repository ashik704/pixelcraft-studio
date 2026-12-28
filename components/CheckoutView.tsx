"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import type { Order, Product, Text } from "@/lib/shop";
import { useCartLines } from "./CartView";
import { Empty } from "./Empty";
import { Field, Notice, postForm, useCheckedForm } from "./Form";
import { Loading } from "./Loading";
import { useShop } from "./ShopProvider";

export type Method = { name: string; description: string; icon: string | null };
type Props = { products: Product[]; methods: Method[]; text: Text; shopLabel: string };

export function CheckoutView({ products, methods, text, shopLabel }: Props) {
  const { ready, addOrder, t } = useShop();
  const { lines, format, total, sample, available } = useCartLines(products);
  const [order, setOrder] = useState<Order | null>(null);
  const { errors, state, form } = useCheckedForm(async (values) => {
    const answer = await postForm("order", { ...values, lines: lines.map(({ slug, colour, size, qty }) => ({ slug, colour, size, qty })) });
    addOrder(answer.order);
    setOrder(answer.order);
    window.scrollTo({ top: 0 });
  });

  if (!ready) return <Loading />;
  if (order) return <div role="status"><Empty title={text.success_title} text={`${text.success_text ?? ""} ${order.number}`} button={shopLabel} link="/shop" kinds={["balloon", "teddy", "car"]} /></div>;
  if (!lines.length) return <Empty title={text.empty_text} button={shopLabel} link="/shop" kinds={["bunny", "train"]} />;

  const field = (name: string, autoComplete: string, className = "", type = "text") => <Field name={name} type={type} label={text[`${name}_label`]} errors={errors} autoComplete={autoComplete} className={className} />;
  return (
    <form {...form} className="grid items-start gap-8 lg:grid-cols-[1.600fr_1fr]">
      <div className="grid gap-6">
        <section className="panel grid gap-5 sm:grid-cols-2">
          <h2 className="text-3xl! sm:col-span-2">{text.delivery_heading}</h2>
          {field("name", "name", "sm:col-span-2")}
          {field("email", "email", "", "email")}
          {field("phone", "tel", "", "tel")}
          {field("address", "street-address", "sm:col-span-2")}
          {field("city", "address-level2")}
          {field("postcode", "postal-code")}
          {field("country", "country-name", "sm:col-span-2")}
          <Field name="notes" area optional label={text.notes_label} errors={errors} className="sm:col-span-2" />
        </section>
        <fieldset className="panel">
          <legend className="sr-only">{text.payment_heading}</legend>
          <h2 className="mb-5 text-3xl!">{text.payment_heading}</h2>
          {methods.length === 0 && <p className="rounded-2xl bg-sky px-5 py-4 font-bold">{text.payment_empty}</p>}
          <div className="grid gap-3">
            {methods.map((m, i) => (
              <label key={m.name} className="flex items-center gap-4 rounded-2xl border-2 border-lilac p-4 hover:border-ink has-checked:border-ink has-checked:bg-sun">
                <input type="radio" name="payment" value={m.name} defaultChecked={i === 0} className="size-5 accent-berry" />
                <span className="flex-1"><span className="block font-bold">{m.name}</span><span className="text-soft">{m.description}</span></span>
                {m.icon && <img src={m.icon} alt="" className="h-8 w-auto" />}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <aside className="grid gap-4 rounded-[2rem] bg-sun p-6 sm:p-8 lg:sticky lg:top-24">
        <h2 className="text-3xl!">{text.summary_heading}</h2>
        <ul className="grid gap-3">
          {lines.map((l) => (
            <li key={l.key} className="flex justify-between gap-4">
              <span><b>{l.qty} × {l.product.name}</b><span className="block text-sm text-soft">{[l.colour, l.size].filter(Boolean).join(", ")}</span></span>
              <span className="font-bold">{format(l.sum)}</span>
            </li>
          ))}
        </ul>
        <p className="flex items-baseline justify-between gap-4 border-t-2 border-ink/20 pt-4 text-lg font-bold">{text.total_label}<span className="font-display text-4xl font-semibold">{total}</span></p>
        {sample && <p className="text-sm font-bold">{t("sample_price_label")}</p>}
        {!available && <Notice tone="bad">{t("out_of_stock_label")}</Notice>}
        {state === "error" && <Notice tone="bad">{text.error_message}</Notice>}
        <button className="btn btn-berry" disabled={state === "sending" || !methods.length || !available}>{state === "sending" ? text.processing_label : text.place_order_button}</button>
        <Link href="/cart" className="link flex items-center gap-2 justify-self-center py-1"><ArrowLeft className="size-4.5" aria-hidden />{text.back_label}</Link>
      </aside>
    </form>
  );
}
