import "./globals.css";
import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { QuickView } from "@/components/Product";
import { ShopProvider } from "@/components/ShopProvider";
import { fileUrl, getSingleton } from "@/lib/cms";
import { rows, texts } from "@/lib/shop";

export const dynamic = "force-dynamic";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSingleton("wondernest_site_settings");
  const name = site.site_name ?? "";
  return { title: { default: name, template: `%s | ${name}` }, description: site.meta_description ?? undefined };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [site, product, cart] = await Promise.all([
    getSingleton("wondernest_site_settings"),
    getSingleton("wondernest_product_page"),
    getSingleton("wondernest_cart_page"),
  ]);
  const { colour_label, size_label, quantity_label, buy_now_label, choose_options_message } = product;
  const { increase_label, decrease_label } = cart;
  const labels = texts({ ...site, colour_label, size_label, quantity_label, buy_now_label, choose_options_message, increase_label, decrease_label });
  const nav = rows(site.navigation).filter((n) => n.label && n.link).map((n) => ({ label: String(n.label), link: String(n.link) }));
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>
        <ShopProvider labels={labels}>
          <Header siteName={site.site_name ?? ""} logo={await fileUrl(site.logo)} nav={nav} />
          <main className="min-h-[60svh]">{children}</main>
          <Footer site={site} />
          <QuickView />
        </ShopProvider>
      </body>
    </html>
  );
}
