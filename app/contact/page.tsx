import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Playground } from "@/components/Art";
import { ContactForm } from "@/components/ContactForm";
import { fileUrl, getSingleton } from "@/lib/cms";
import { texts } from "@/lib/shop";

export const dynamic = "force-dynamic";
export const generateMetadata = async () => ({ title: (await getSingleton("wondernest_contact_page")).title });

export default async function ContactPage() {
  const [page, site] = await Promise.all([getSingleton("wondernest_contact_page"), getSingleton("wondernest_site_settings")]);
  const image = await fileUrl(page.image);
  const details = [
    { Icon: Mail, heading: page.email_heading, value: site.contact_email, href: `mailto:${site.contact_email}` },
    { Icon: Phone, heading: page.phone_heading, value: site.contact_phone, href: `tel:${String(site.contact_phone).replace(/[^+\d]/g, "")}` },
    { Icon: MapPin, heading: page.address_heading, value: site.contact_address },
    { Icon: Clock, heading: page.hours_heading, value: site.opening_hours },
  ].filter((d) => d.value);
  return (
    <div className="wrap grid gap-10 pt-8 pb-28 lg:grid-cols-[1fr_1.200fr] lg:gap-16">
      <div>
        <h1>{page.title}</h1>
        <p className="mt-4 max-w-md text-lg text-soft">{page.intro}</p>
        {image ? <img src={image} alt="" className="mt-8 h-72 w-full rounded-[2.500rem] object-cover" /> : <Playground kinds={["bunny", "elephant"]} className="mt-8 h-64 rounded-[2.500rem] sm:h-80" />}
        {details.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-4 text-3xl!">{page.details_heading}</h2>
            <ul className="grid gap-4">
              {details.map(({ Icon, heading, value, href }) => (
                <li key={heading} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sky"><Icon className="size-6" aria-hidden /></span>
                  <div><h3 className="text-lg">{heading}</h3>{href ? <a href={href} className="link">{value}</a> : <p className="whitespace-pre-line">{value}</p>}</div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="self-start"><ContactForm text={texts(page)} /></div>
    </div>
  );
}
