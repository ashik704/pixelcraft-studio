import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Picture } from "@/components/Art";
import { CategoryCards } from "@/components/Cards";
import { Empty } from "@/components/Empty";
import { Section } from "@/components/Section";
import { ShopBrowser } from "@/components/ShopBrowser";
import { fileUrl, getItem, getItems, getSingleton } from "@/lib/cms";
import { loadProducts } from "@/lib/products";
import { texts, tint } from "@/lib/shop";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const category = await getItem("wondernest_categories", (await params).slug);
  return { title: category?.name, description: category?.description };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getItem("wondernest_categories", slug);
  if (!category) notFound();
  const [page, shop, all, products, image] = await Promise.all([
    getSingleton("wondernest_category_page"),
    getSingleton("wondernest_shop_page"),
    getItems("wondernest_categories", { sort: "sort_order" }),
    loadProducts({ category_slug: slug }),
    fileUrl(category.image),
  ]);
  const at = all.findIndex((c) => c.slug === slug);
  const others = [...all.slice(at + 1), ...all.slice(0, Math.max(0, at))].slice(0, 4);
  return (
    <>
      <div className="wrap pt-4 pb-14">
        <div className={`grid overflow-hidden rounded-[2.500rem] md:grid-cols-2 ${tint(category.color)}`}>
          <div className="flex flex-col items-start justify-center gap-4 p-7 sm:p-12">
            <Link href="/shop" className="link flex items-center gap-2"><ArrowLeft className="size-4.5" aria-hidden />{page.back_label}</Link>
            <h1>{category.name}</h1>
            <p className="max-w-md text-lg">{category.description}</p>
          </div>
          <Picture src={image} alt={category.image_alt ?? category.name} hint={slug} color={category.color} eager className="min-h-72 md:min-h-96" />
        </div>
      </div>
      <div className="wrap pb-28">
        {products.length > 0 && <h2 className="mb-6">{page.products_heading}</h2>}
        <ShopBrowser
          products={products}
          text={texts(shop)}
          empty={<Empty title={page.empty_title} text={page.empty_text} button={page.empty_button} link="/shop" kinds={["blocks", "elephant", "train"]} />}
        />
      </div>
      {others.length > 0 && <Section tone="lilac" title={page.other_categories_heading}><CategoryCards categories={others} /></Section>}
    </>
  );
}
