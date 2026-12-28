import { fileUrl, getItems, type CmsItem } from "@/lib/cms";
import { rows, toColor, toNumber, type Product } from "@/lib/shop";

/** Products from the CMS in the shape the shop components use. */
export async function loadProducts(filter?: Record<string, string>): Promise<Product[]> {
  const [items, categories] = await Promise.all([
    getItems("wondernest_products", { sort: "sort_order", limit: 1000, filter }),
    getItems("wondernest_categories"),
  ]);
  const colors = new Map(categories.map((c) => [c.slug, c.color]));
  const listed = items.filter((it) => it.slug && it.name);
  const urls = await Promise.all(listed.map((it) => fileUrl(it.image)));
  return listed.map((it: CmsItem, i) => {
    const price = toNumber(it.price);
    const discount = toNumber(it.discount_price);
    return {
      slug: String(it.slug),
      name: String(it.name),
      short: it.short_description ?? "",
      image: urls[i],
      alt: it.image_alt || it.name,
      price,
      discount: price != null && discount != null && discount > 0 && discount < price ? discount : null,
      isSample: Boolean(it.is_sample),
      rating: toNumber(it.rating),
      reviewCount: toNumber(it.review_count),
      category: it.category_slug ?? "",
      color: toColor(colors.get(it.category_slug), i),
      age: it.age_group ?? "",
      inStock: it.in_stock !== false && price != null,
      featured: Boolean(it.featured),
      bestSeller: Boolean(it.best_seller),
      colours: rows(it.colours).filter((c) => c.name).map((c) => ({ name: String(c.name), hex: String(c.hex ?? "") })),
      sizes: rows(it.sizes).filter((s) => s.name).map((s) => String(s.name)),
    };
  });
}
