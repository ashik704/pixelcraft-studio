import { AccountView } from "@/components/AccountView";
import { getSingleton } from "@/lib/cms";
import { texts } from "@/lib/shop";

export const dynamic = "force-dynamic";
export const generateMetadata = async () => ({ title: (await getSingleton("wondernest_account_page")).title });

export default async function AccountPage() {
  const page = await getSingleton("wondernest_account_page");
  return (
    <div className="wrap pt-8 pb-28">
      <h1 className="mb-8">{page.title}</h1>
      <AccountView text={texts(page)} />
    </div>
  );
}
