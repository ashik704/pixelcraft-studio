import { Empty } from "@/components/Empty";
import { getSingleton } from "@/lib/cms";

export default async function NotFound() {
  const site = await getSingleton("wondernest_site_settings");
  return (
    <div className="wrap pt-10 pb-28">
      <Empty heading="h1" title={site.not_found_title} text={site.not_found_text} button={site.not_found_button} link="/" kinds={["bunny", "balloon", "elephant"]} />
    </div>
  );
}
