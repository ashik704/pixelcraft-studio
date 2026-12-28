import Link from "next/link";
import { fileUrl, type CmsItem } from "@/lib/cms";
import { rows } from "@/lib/shop";
import { Art } from "./Art";
import { Newsletter } from "./Form";
import { Section } from "./Section";

function Links({ heading, links }: { heading?: string; links: Record<string, any>[] }) {
  const listed = links.filter((l) => l.label && l.link);
  if (!listed.length) return null;
  return (
    <nav aria-label={heading}>
      <h2 className="mb-3 text-xl!">{heading}</h2>
      <ul>{listed.map((l) => <li key={l.label}><Link href={l.link} className="inline-block py-1.5 hover:text-sun hover:underline">{l.label}</Link></li>)}</ul>
    </nav>
  );
}

export async function Footer({ site }: { site: CmsItem }) {
  const socials = rows(site.social_links).filter((s) => s.platform && s.url);
  const payments = rows(site.payment_icons).filter((p) => p.name);
  const [socialIcons, paymentIcons] = await Promise.all([
    Promise.all(socials.map((s) => fileUrl(s.icon))),
    Promise.all(payments.map((p) => fileUrl(p.icon))),
  ]);
  return (
    <footer>
      <Section tone="sun" id="newsletter" className="pb-20!">
        <div className="grid items-center gap-8 md:grid-cols-[auto_1fr_1.1fr] md:gap-12">
          <Art kind="balloon" className="bob hidden w-36 md:block" />
          <div>
            <h2>{site.newsletter_heading}</h2>
            <p className="mt-3 text-lg text-soft">{site.newsletter_text}</p>
          </div>
          <Newsletter />
        </div>
      </Section>
      <div className="bg-ink pt-14 pb-24 text-white">
        <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <p className="font-display text-3xl font-semibold">{site.site_name}</p>
            <p className="mt-3 text-white/85">{site.footer_intro}</p>
          </div>
          <Links heading={site.quick_links_heading} links={rows(site.quick_links)} />
          <Links heading={site.support_heading} links={rows(site.support_links)} />
          <div className="grid content-start gap-8">
            {socials.length > 0 && (
              <div>
                <h2 className="mb-3 text-xl!">{site.social_heading}</h2>
                <ul className="flex flex-wrap gap-2">
                  {socials.map((s, i) => (
                    <li key={s.platform}><a href={s.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 rounded-xl bg-white/12 px-3 font-bold hover:bg-white/25">{socialIcons[i] && <img src={socialIcons[i]} alt="" className="size-6" />}{s.platform}</a></li>
                  ))}
                </ul>
              </div>
            )}
            {payments.length > 0 && (
              <div>
                <h2 className="mb-3 text-xl!">{site.payment_heading}</h2>
                <ul className="flex flex-wrap gap-2">
                  {payments.map((p, i) => <li key={p.name} className="grid h-10 place-items-center rounded-lg bg-white px-3 text-sm font-bold text-ink">{paymentIcons[i] ? <img src={paymentIcons[i]} alt={p.name} className="h-6 w-auto" /> : p.name}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
        <p className="wrap mt-12 text-sm text-white/80">{site.copyright_text}</p>
      </div>
    </footer>
  );
}
