import { randomUUID } from "node:crypto";
import { Art } from "@/components/Art";
import { ShopBrowser } from "@/components/ShopBrowser";
import { getItems, getSingleton } from "@/lib/cms";
import { loadProducts } from "@/lib/products";
import { rows, texts } from "@/lib/shop";

export const dynamic = "force-dynamic";
export const generateMetadata = async () => ({ title: (await getSingleton("wondernest_shop_page")).title });

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [query, page, site, home, categories, products] = await Promise.all([
    searchParams,
    getSingleton("wondernest_shop_page"),
    getSingleton("wondernest_site_settings"),
    getSingleton("wondernest_home_page"),
    getItems("wondernest_categories", { sort: "sort_order" }),
    loadProducts(),
  ]);
  const one = (key: string) => (typeof query[key] === "string" ? query[key] : "");
  return (
    <div className="wrap pt-8 pb-28">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div className="max-w-2xl"><h1>{page.title}</h1><p className="mt-3 text-lg text-soft">{page.intro}</p></div>
        <Art kind="car" className="bob hidden w-44 sm:block" />
      </div>
      {/* A new key on every visit, so a search from the top bar starts with its own words */}
      <ShopBrowser
        key={randomUUID()}
        products={products}
        text={texts({ ...page, search_label: site.search_label })}
        initial={{ q: one("q"), category: one("category"), age: one("age"), sort: one("sort") }}
        categories={categories.map((c) => ({ value: String(c.slug), label: String(c.name) }))}
        ages={rows(home.age_groups).filter((a) => a.age_value).map((a) => ({ value: String(a.age_value), label: String(a.title ?? a.age_value) }))}
      />
    </div>
  );
}
