import { notFound } from "next/navigation";
import { ReviewCards } from "@/components/Cards";
import { Gallery } from "@/components/Gallery";
import { Price, ProductGrid, Purchase, Rating } from "@/components/Product";
import { Section } from "@/components/Section";
import { fileUrl, getItem, getItems, getSingleton } from "@/lib/cms";
import { loadProducts } from "@/lib/products";
import { rows } from "@/lib/shop";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const item = await getItem("wondernest_products", (await params).slug);
  return { title: item?.name, description: item?.short_description };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [item, products, page, site, reviews] = await Promise.all([
    getItem("wondernest_products", slug),
    loadProducts(),
    getSingleton("wondernest_product_page"),
    getSingleton("wondernest_site_settings"),
    getItems("wondernest_reviews", { filter: { product_slug: slug }, limit: 20 }),
  ]);
  const product = products.find((p) => p.slug === slug);
  if (!item || !product) notFound();

  const gallery = rows(item.gallery);
  const urls = await Promise.all(gallery.map((g) => fileUrl(g.image)));
  const images = [{ src: product.image, alt: product.alt }, ...gallery.map((g, i) => ({ src: urls[i], alt: String(g.alt || product.name) }))]
    .filter((img): img is { src: string; alt: string } => Boolean(img.src));
  const specs = rows(item.specifications).filter((s) => s.label);
  const others = products.filter((p) => p.slug !== slug);
  const related = [...others.filter((p) => p.category === product.category), ...others.filter((p) => p.category !== product.category)].slice(0, 4);

  return (
    <>
      <div className="wrap grid gap-8 pt-6 pb-16 md:grid-cols-2 lg:gap-14">
        <Gallery key={slug} images={images} name={product.name} color={product.color} />
        <div className="grid content-start gap-5 lg:pt-6">
          <h1 className="text-[clamp(2.200rem,4.500vw,3.500rem)]!">{product.name}</h1>
          <Rating product={product} />
          <Price product={product} big />
          {product.short && <p className="text-lg text-soft">{product.short}</p>}
          <Purchase key={slug} product={product} />
        </div>
      </div>
      <div className="wrap grid gap-6 pb-28 lg:grid-cols-[1.500fr_1fr]">
        {item.description && (
          <div className="panel"><h2 className="mb-4 text-3xl!">{page.description_heading}</h2><div className="rich max-w-prose" dangerouslySetInnerHTML={{ __html: item.description ?? "" }} /></div>
        )}
        <div className="grid content-start gap-6">
          {item.age_advice && <div className="rounded-[2rem] bg-sun p-6 sm:p-8"><h2 className="mb-2 text-2xl!">{page.age_heading}</h2><p>{item.age_advice}</p></div>}
          {specs.length > 0 && (
            <div className="panel">
              <h2 className="mb-3 text-2xl!">{page.specifications_heading}</h2>
              <dl>{specs.map((s) => <div key={s.label} className="flex justify-between gap-6 border-b-2 border-cream py-2.5 last:border-0"><dt className="font-bold">{s.label}</dt><dd className="text-right">{s.value}</dd></div>)}</dl>
            </div>
          )}
        </div>
      </div>
      <Section tone="blush" title={page.reviews_heading}>
        {reviews.length ? <ReviewCards reviews={reviews} sampleLabel={site.sample_review_label} /> : <p className="text-lg">{page.reviews_empty}</p>}
      </Section>
      {related.length > 0 && <Section title={page.related_heading}><ProductGrid products={related} /></Section>}
    </>
  );
}
