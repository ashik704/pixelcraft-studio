"use client";
import Form from "next/form";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useShop } from "./ShopProvider";

type Props = { siteName: string; logo: string | null; nav: { label: string; link: string }[] };

function SearchForm({ className = "", autoFocus = false, onDone }: { className?: string; autoFocus?: boolean; onDone?: () => void }) {
  const { t } = useShop();
  return (
    <Form action="/shop" role="search" className={`relative ${className}`} onSubmit={onDone}>
      <input type="search" name="q" autoFocus={autoFocus} aria-label={t("search_label")} placeholder={t("search_placeholder")} className="field pr-13!" />
      <button className="round-btn absolute top-0.5 right-1" aria-label={t("search_label")}><Search className="size-5" /></button>
    </Form>
  );
}

function Badge({ count }: { count: number }) {
  if (!count) return null;
  return <span key={count} className="pop absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-berry px-1 text-xs font-extrabold text-white">{count}</span>;
}

export function Header({ siteName, logo, nav }: Props) {
  const { t, cart, wishes } = useShop();
  const path = usePathname();
  const [open, setOpen] = useState<"menu" | "search" | null>(null);
  const count = cart.reduce((sum, l) => sum + l.qty, 0);
  const close = () => setOpen(null);
  const toggle = (what: "menu" | "search") => setOpen(open === what ? null : what);

  useEffect(close, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = (className: string) =>
    nav.map((item) => (
      <Link key={item.link + item.label} href={item.link} onClick={close} aria-current={path === item.link ? "page" : undefined} className={className}>
        {item.label}
      </Link>
    ));

  return (
    <header className="sticky top-0 z-40 bg-cream">
      <div className="wrap flex h-18 items-center gap-3">
        <Link href="/" className="mr-auto flex items-center gap-2 font-display text-2xl font-semibold whitespace-nowrap">
          {logo ? (
            <img src={logo} alt={siteName} className="h-11 w-auto" />
          ) : (
            <>
              <svg viewBox="0 0 48 48" className="size-10" aria-hidden="true">
                <path d="M24 3l4 8.6 9.4 1.2-6.900 6.500 1.800 9.300L24 24l-8.300 4.600 1.800-9.300-6.900-6.500 9.400-1.200z" fill="#FFBE2E" />
                <path d="M3 25h42q-2 20-21 20T3 25z" fill="#C98A52" /><path d="M8 32q16 7 32 0M13 39q11 4 22 0" stroke="#8A5630" strokeWidth="2.500" fill="none" strokeLinecap="round" />
              </svg>
              {siteName}
            </>
          )}
        </Link>
        <nav aria-label={siteName} className="hidden lg:flex">
          {links("rounded-full px-3.5 py-2 font-bold whitespace-nowrap transition-colors hover:bg-sun aria-[current=page]:bg-sun")}
        </nav>
        <SearchForm className="ml-3 hidden w-64 xl:block" />
        <div className="flex items-center">
          <button className="round-btn xl:hidden" aria-label={t("search_label")} aria-expanded={open === "search"} onClick={() => toggle("search")}><Search className="size-5.5" /></button>
          <Link href="/account" className="round-btn hidden! sm:inline-grid!" aria-label={t("account_label")}><User className="size-5.5" /></Link>
          <Link href="/wishlist" className="round-btn relative hidden! sm:inline-grid!" aria-label={`${t("wishlist_label")} (${wishes.length})`}><Heart className="size-5.5" /><Badge count={wishes.length} /></Link>
          <Link href="/cart" className="round-btn relative" aria-label={`${t("cart_label")} (${count})`}><ShoppingCart className="size-5.5" /><Badge count={count} /></Link>
          <button className="round-btn lg:hidden" aria-label={open === "menu" ? t("close_label") : t("menu_label")} aria-expanded={open === "menu"} onClick={() => toggle("menu")}>
            {open === "menu" ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open === "search" && <div className="wrap absolute inset-x-0 top-full max-w-none! rounded-b-3xl bg-cream pt-1 pb-5 shadow-xl shadow-ink/10 xl:hidden"><SearchForm autoFocus onDone={close} /></div>}
      {open === "menu" && (
        <nav aria-label={t("menu_label")} className="absolute inset-x-0 top-full grid max-h-[calc(100svh-4.5rem)] gap-1 overflow-y-auto rounded-b-3xl bg-cream px-4 pt-1 pb-6 shadow-xl shadow-ink/10 lg:hidden">
          {links("rounded-2xl px-4 py-3 font-display text-xl font-medium hover:bg-sun aria-[current=page]:bg-sun")}
          <div className="mt-3 grid grid-cols-2 gap-3 sm:hidden">
            <Link href="/account" className="flex items-center gap-2 rounded-2xl bg-sky px-4 py-3 font-bold"><User className="size-5" aria-hidden />{t("account_label")}</Link>
            <Link href="/wishlist" className="flex items-center gap-2 rounded-2xl bg-blush px-4 py-3 font-bold"><Heart className="size-5" aria-hidden />{t("wishlist_label")}</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
