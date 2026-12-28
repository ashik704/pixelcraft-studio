import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Art, Picture, Playground } from "@/components/Art";
import { CategoryCards, PromiseCards, ReviewCards } from "@/components/Cards";
import { Empty } from "@/components/Empty";
import { MagicalWorld } from "@/components/MagicalWorld";
import { ProductGrid } from "@/components/Product";
import { Section } from "@/components/Section";
import { Showcase } from "@/components/Showcase";
import { Stage } from "@/components/three/Stage";
import { fileUrl, getItems, getSingleton } from "@/lib/cms";
import { loadProducts } from "@/lib/products";
import { rows } from "@/lib/shop";

export const dynamic = "force-dynamic";

// The age cards grow like marks on a height chart
const heights = ["lg:h-[24rem]", "lg:h-[27rem]", "lg:h-[30rem]", "lg:h-[33rem]"];

export default async function Home() {
  const [home, site, shelf, categories, products, reviews] = await Promise.all([
    getSingleton("wondernest_home_page"),
    getSingleton("wondernest_site_settings"),
    getSingleton("wondernest_category_page"),
    getItems("wondernest_categories", { sort: "sort_order" }),
    loadProducts(),
    getItems("wondernest_reviews", { filter: { show_on_home: true }, limit: 6 }),
  ]);
  const toyRows = rows(home.showcase_toys).filter((x) => x.title);
  const friendRows = rows(home.world_characters).filter((x) => x.name);
  const ages = rows(home.age_groups).filter((x) => x.title);
  const [heroImage, worldImage, toyImages, friendImages, ageImages] = await Promise.all([
    fileUrl(home.hero_image),
    fileUrl(home.world_image),
    Promise.all(toyRows.map((x) => fileUrl(x.image))),
    Promise.all(friendRows.map((x) => fileUrl(x.image))),
    Promise.all(ages.map((x) => fileUrl(x.image))),
  ]);
  const slugs = new Set(products.map((p) => p.slug));
  // A toy only links to its product page once that product exists
  const usable = (link: unknown) => (typeof link === "string" && link && (!link.startsWith("/product/") || slugs.has(link.slice(9))) ? link : null);
  const toys = toyRows.map((x, i) => ({ title: String(x.title), description: x.description ?? "", link: usable(x.link), image: toyImages[i] }));
  const friends = friendRows.map((x, i) => ({ name: String(x.name), message: x.message ?? "", image: friendImages[i] }));
  const flagged = products.filter((p) => p.featured);
  const featured = (flagged.length ? flagged : products).slice(0, 8);
  const best = products.filter((p) => p.bestSeller).slice(0, 8);
  const [first, ...rest] = String(home.hero_title ?? "").split(/(?<=,)\s/);

  return (
    <>
      <section className="relative h-[calc(100svh-4.5rem)] max-h-[60rem] min-h-[43rem] overflow-hidden bg-linear-to-b from-sky via-[#d5effa] to-[#ffe9ec] lg:min-h-[36rem]">
        <Stage
          scene="hero"
          className="absolute inset-0"
          fallback={heroImage ? <img src={heroImage} alt="" className="size-full object-cover object-right" /> : <Playground kinds={["blocks", "teddy", "car"]} className="size-full lg:justify-end" />}
        />
        <div className="wrap relative flex h-full flex-col pt-8 sm:pt-14 lg:justify-center lg:pt-0 lg:pb-20">
          <div className="max-w-xl max-lg:mx-auto max-lg:text-center">
            <h1>{first} {rest.length > 0 && <span className="lg:block">{rest.join(" ")}</span>}</h1>
            <p className="mt-4 max-w-md text-lg font-semibold max-lg:mx-auto sm:mt-6 sm:text-xl">{home.hero_text}</p>
            <div className="mt-6 flex flex-wrap gap-3 max-lg:justify-center sm:mt-8 sm:gap-4">
              {home.hero_primary_button && <Link href={home.hero_primary_link || "/shop"} className="btn btn-berry max-sm:px-4!">{home.hero_primary_button}</Link>}
              {home.hero_secondary_button && <a href={home.hero_secondary_link || "#categories"} className="btn btn-white max-sm:px-4!">{home.hero_secondary_button}<ArrowDown className="size-5 max-sm:hidden" aria-hidden /></a>}
            </div>
          </div>
        </div>
      </section>

      <Section id="categories" title={home.categories_heading} text={home.categories_text}>
        <CategoryCards categories={categories} button={home.category_button} />
      </Section>

      <Section tone="mint" title={home.featured_heading} text={home.featured_text} action={featured.length > 0 && home.featured_button && <Link href="/shop" className="btn btn-white">{home.featured_button}</Link>}>
        {featured.length > 0 ? <ProductGrid products={featured} /> : <Empty title={shelf.empty_title} button={shelf.empty_button} link="/shop" kinds={["puzzle", "teddy", "kitchen"]} />}
      </Section>

      {toys.length > 0 && (
        <Section tone="lilac" title={home.showcase_heading} text={home.showcase_text}>
          <Showcase toys={toys} />
        </Section>
      )}

      {best.length > 0 && <Section title={home.best_sellers_heading} text={home.best_sellers_text}><ProductGrid products={best} /></Section>}

      {ages.length > 0 && (
        <Section tone="sun" title={home.age_heading} text={home.age_text}>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:items-end">
            {ages.map((age, i) => (
              <li key={age.title} className={`rise ${heights[i % 4]}`}>
                <Link href={`/shop?age=${encodeURIComponent(age.age_value ?? "")}`} className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white transition-transform duration-300 hover:-translate-y-2 max-sm:flex-row">
                  <Picture src={ageImages[i]} alt={age.title} hint={["bottle", "kitchen", "backpack", "puzzle"][i % 4]} color={["pink", "mint", "blue", "lavender"][i % 4]} zoom className="min-h-40 max-sm:w-2/5 sm:min-h-48 sm:flex-1" />
                  <div className="grid content-center gap-1.5 p-5 max-sm:flex-1 sm:p-6">
                    <h3 className="text-2xl sm:text-3xl">{age.title}</h3>
                    <p className="text-soft">{age.description}</p>
                    <span className="link mt-1 justify-self-start group-hover:text-berry">{home.age_button}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title={home.why_heading} text={home.why_text}><PromiseCards items={home.why_items} /></Section>

      <Section tone="sky" flush title={home.world_heading} text={home.world_text}>
        <MagicalWorld friends={friends} image={worldImage} hint={home.world_hint ?? ""} />
      </Section>

      {reviews.length > 0 && (
        <Section tone="blush" title={home.reviews_heading} text={home.reviews_text} action={<Art kind="bunny" className="hidden w-36 sm:block" />}>
          <ReviewCards reviews={reviews} sampleLabel={site.sample_review_label} />
        </Section>
      )}
    </>
  );
}
