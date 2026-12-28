import Link from "next/link";
import { Art, Playground } from "@/components/Art";
import { PromiseCards } from "@/components/Cards";
import { Section } from "@/components/Section";
import { fileUrl, getSingleton } from "@/lib/cms";

export const dynamic = "force-dynamic";
export const generateMetadata = async () => ({ title: (await getSingleton("wondernest_about_page")).hero_title });

export default async function AboutPage() {
  const page = await getSingleton("wondernest_about_page");
  const [hero, story] = await Promise.all([fileUrl(page.hero_image), fileUrl(page.story_image)]);
  return (
    <>
      <div className="wrap pt-8 pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <h1>{page.hero_title}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-soft sm:text-xl">{page.hero_text}</p>
        </div>
        {hero ? <img src={hero} alt={page.hero_image_alt ?? ""} className="mt-10 h-[26rem] w-full rounded-[3rem] object-cover lg:h-[34rem]" /> : <Playground kinds={["elephant", "teddy", "train"]} className="mt-10 h-80 rounded-[3rem] sm:h-[26rem] lg:h-[32rem]" />}
      </div>
      <Section tone="mint">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          {story ? <img src={story} alt={page.story_image_alt ?? ""} loading="lazy" className="aspect-square w-full rounded-t-full rounded-b-[3rem] object-cover" /> : <Playground kinds={["bunny", "blocks"]} className="aspect-square rounded-t-full rounded-b-[3rem] max-md:order-last" />}
          <div>
            <h2 className="mb-6">{page.story_heading}</h2>
            <div className="rich text-lg" dangerouslySetInnerHTML={{ __html: page.story_body ?? "" }} />
          </div>
        </div>
      </Section>
      <Section title={page.promises_heading}><PromiseCards items={page.promises} /></Section>
      <Section tone="sky">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:text-left">
          <Art kind="kite" className="bob w-40 shrink-0" />
          <div className="flex-1"><h2>{page.cta_heading}</h2><p className="mt-3 text-lg">{page.cta_text}</p></div>
          {page.cta_button && <Link href={page.cta_link || "/shop"} className="btn btn-berry">{page.cta_button}</Link>}
        </div>
      </Section>
    </>
  );
}
