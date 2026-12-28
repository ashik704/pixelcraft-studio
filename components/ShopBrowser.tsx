"use client";
import { Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { finalPrice, type Product, type Text } from "@/lib/shop";
import { ProductGrid } from "./Product";
import { Empty } from "./Empty";

type Option = { value: string; label: string };
type Filters = { q: string; category: string; age: string; sort: string };
type Props = {
  products: Product[];
  text: Text;
  initial?: Partial<Filters>;
  categories?: Option[];
  ages?: Option[];
  /** Shown instead of the filter message, for a category without products. */
  empty?: ReactNode;
};
const blank: Filters = { q: "", category: "", age: "", sort: "" };

function Select({ label, value, options, onChange }: { label?: string; value: string; options: Option[]; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-1.5 font-bold">
      {label}
      <select className="field font-semibold" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

export function ShopBrowser({ products, text, initial, categories, ages, empty }: Props) {
  const [f, setF] = useState<Filters>({ ...blank, ...initial });
  const change = (part: Partial<Filters>) => {
    const next = { ...f, ...part };
    setF(next);
    const query = new URLSearchParams(Object.entries(next).filter(([, v]) => v)).toString();
    try {
      window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
    } catch {
      // The address is only a convenience; filtering goes on without it.
    }
  };

  const categoryName = new Map(categories?.map((c) => [c.value, c.label]));
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = products.filter((p) => {
    const all = [p.name, p.short, categoryName.get(p.category), ...p.colours.map((c) => c.name)].join(" ").toLowerCase();
    return words.every((w) => all.includes(w)) && (!f.category || p.category === f.category) && (!f.age || p.age === f.age);
  });
  if (f.sort) shown.sort((a, b) => (finalPrice(a) - finalPrice(b)) * (f.sort === "high" ? -1 : 1));
  const filtered = Boolean(f.q || f.category || f.age);

  if (!products.length && empty) return empty;
  return (
    <>
      <div className={`mb-8 grid gap-4 ${categories ? "rounded-[2rem] bg-white p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-[1.600fr_1fr_1fr_1fr]" : "sm:max-w-xs"}`}>
        {categories && (
          <label className="grid gap-1.5 font-bold">
            {text.search_label}
            <span className="relative">
              <Search className="pointer-events-none absolute top-3.5 left-4 size-5" aria-hidden />
              <input type="search" className="field pl-12! font-semibold" value={f.q} placeholder={text.search_placeholder} onChange={(e) => change({ q: e.target.value })} />
            </span>
          </label>
        )}
        {categories && <Select label={text.category_filter_label} value={f.category} onChange={(category) => change({ category })} options={[{ value: "", label: text.all_categories_label }, ...categories]} />}
        {ages && <Select label={text.age_filter_label} value={f.age} onChange={(age) => change({ age })} options={[{ value: "", label: text.all_ages_label }, ...ages]} />}
        <Select label={text.sort_label} value={f.sort} onChange={(sort) => change({ sort })} options={[{ value: "", label: text.sort_default }, { value: "low", label: text.sort_price_low }, { value: "high", label: text.sort_price_high }]} />
      </div>
      <div className="mb-5 flex min-h-8 flex-wrap items-center gap-x-5">
        <p role="status" className="font-bold">{shown.length} {text.results_label}</p>
        {filtered && <button type="button" className="link" onClick={() => change({ q: "", category: "", age: "" })}>{text.clear_filters_label}</button>}
      </div>
      {shown.length ? <ProductGrid products={shown} /> : <Empty title={text.empty_title} text={text.empty_text} kinds={["bunny", "balloon"]} />}
    </>
  );
}
