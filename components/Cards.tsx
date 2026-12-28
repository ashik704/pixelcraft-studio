import Link from "next/link";
import { Leaf, PiggyBank, ShieldCheck, Smile, Truck, Undo2 } from "lucide-react";
import { fileUrl, type CmsItem } from "@/lib/cms";
import { rows, tint, toNumber } from "@/lib/shop";
import { Art, Picture, type ArtKind } from "./Art";
import { Stars } from "./Stars";

const floats: ArtKind[] = ["star", "balloon", "kite", "blocks"];

export async function CategoryCards({ categories, button }: { categories: CmsItem[]; button?: string }) {
  const urls = await Promise.all(categories.map((c) => fileUrl(c.image)));
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-12">
      {categories.map((c, i) => (
        <li key={c.slug} className={`rise ${i % 2 ? "lg:mt-10 lg:-mb-10" : ""}`}>
          <Link href={`/categories/${c.slug}`} className="group relative flex h-full flex-col transition-transform duration-300 hover:-translate-y-2">
            <Picture src={urls[i]} alt={c.image_alt ?? c.name} hint={c.slug} color={c.color} zoom className="aspect-[4/5] rounded-t-full rounded-b-[2rem]" />
            <Art kind={floats[i % floats.length]} className="bob absolute top-0 right-0 w-[24%]" />
            <h3 className="mt-4 group-hover:text-berry sm:text-2xl">{c.name}</h3>
            {button && c.description && <p className="mt-1 mb-4 hidden text-soft sm:block">{c.description}</p>}
            {button && <span className="btn btn-white mt-auto max-sm:mt-3 max-sm:px-2! max-sm:text-sm">{button}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

const icons = [ShieldCheck, Leaf, PiggyBank, Truck, Undo2];

/** Promise cards: a row of three, then wider ones to fill the last row. */
export async function PromiseCards({ items }: { items: unknown }) {
  const list = rows(items).filter((it) => it.title);
  const urls = await Promise.all(list.map((it) => fileUrl(it.icon)));
  const wideFrom = list.length % 3 === 2 ? list.length - 2 : list.length % 3 === 1 ? Math.max(0, list.length - 4) : list.length;
  return (
    <ul className="grid gap-4 sm:gap-6 lg:grid-cols-6">
      {list.map((it, i) => {
        const Icon = icons[i % icons.length];
        return (
          <li key={it.title} className={`flex items-start gap-5 rounded-[2rem] p-6 sm:p-8 ${tint(null, i)} ${i >= wideFrom ? "lg:col-span-3" : "lg:col-span-2"}`}>
            <span className="grid size-16 shrink-0 place-items-center rounded-[46%_54%_58%_42%/52%_44%_56%_48%] bg-white">
              {urls[i] ? <img src={urls[i]} alt="" className="size-9" /> : <Icon className="size-8" aria-hidden />}
            </span>
            <div><h3 className="text-2xl">{it.title}</h3><p className="mt-2">{it.description}</p></div>
          </li>
        );
      })}
    </ul>
  );
}

export async function ReviewCards({ reviews, sampleLabel }: { reviews: CmsItem[]; sampleLabel?: string }) {
  const photos = await Promise.all(reviews.map((r) => fileUrl(r.photo)));
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {reviews.map((r, i) => (
        <li key={r.id ?? i}>
          <figure className="flex h-full flex-col">
            <blockquote className="relative flex-1 rounded-[2rem] bg-white p-6 text-lg after:absolute after:top-full after:left-9 after:size-6 after:-translate-y-1/2 after:rotate-45 after:rounded-sm after:bg-white sm:p-8 sm:text-xl">
              {r.review_text}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-4 pl-4">
              {photos[i] ? <img src={photos[i]} alt={r.parent_name ?? ""} loading="lazy" className="size-16 rounded-full object-cover" /> : <span className={`grid size-16 shrink-0 place-items-center rounded-full border-4 border-white ${tint(null, i + 2)}`}><Smile className="size-8" aria-hidden /></span>}
              <span>
                <span className="block font-display text-lg font-semibold">{r.parent_name}</span>
                <span className="flex flex-wrap items-center gap-x-3">
                  {toNumber(r.rating) && <Stars value={toNumber(r.rating)!} />}
                  {r.is_sample && <span className="text-sm font-bold text-soft">{sampleLabel}</span>}
                </span>
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
