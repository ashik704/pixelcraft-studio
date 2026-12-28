"use client";
import Link from "next/link";
import { Check } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { lineKey, type Line, type Order, type Product, type Text } from "@/lib/shop";

type Saved = { cart: Line[]; wishes: string[]; orders: Order[] };
type Shop = Saved & {
  ready: boolean;
  t: (key: string) => string;
  add: (line: Line) => void;
  setQty: (key: string, qty: number) => void;
  clearCart: () => void;
  toggleWish: (slug: string) => void;
  addOrder: (order: Order) => void;
  quick: Product | null;
  setQuick: (product: Product | null) => void;
};

const KEY = "wondernest-shop";
const empty: Saved = { cart: [], wishes: [], orders: [] };
const ShopContext = createContext<Shop | null>(null);

export function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("useShop needs ShopProvider");
  return shop;
}

function read(): Saved {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    const list = (value: unknown) => (Array.isArray(value) ? value : []);
    return { cart: list(data.cart).filter((l) => l?.slug && l.qty > 0), wishes: list(data.wishes), orders: list(data.orders) };
  } catch {
    return empty;
  }
}

export function ShopProvider({ labels, children }: { labels: Text; children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>(empty);
  const [ready, setReady] = useState(false);
  const [quick, setQuick] = useState<Product | null>(null);
  const [toast, setToast] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setSaved(read());
    setReady(true);
    const sync = (e: StorageEvent) => e.key === KEY && setSaved(read());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const update = useCallback((change: (now: Saved) => Partial<Saved>) => {
    const now = read();
    const next = { ...now, ...change(now) };
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Private browsing: the cart still works until the page closes.
    }
    setSaved(next);
  }, []);

  const shop: Shop = {
    ...saved,
    ready,
    t: (key) => labels[key] ?? "",
    add: (line) => {
      update(({ cart }) => {
        const key = lineKey(line);
        const found = cart.some((l) => lineKey(l) === key);
        return { cart: found ? cart.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(99, l.qty + line.qty) } : l)) : [...cart, line] };
      });
      clearTimeout(timer.current);
      setToast(Date.now());
      timer.current = setTimeout(() => setToast(0), 4000);
    },
    setQty: (key, qty) =>
      update(({ cart }) => ({ cart: cart.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(99, qty) } : l)).filter((l) => l.qty > 0) })),
    clearCart: () => update(() => ({ cart: [] })),
    toggleWish: (slug) => update(({ wishes }) => ({ wishes: wishes.includes(slug) ? wishes.filter((s) => s !== slug) : [...wishes, slug] })),
    addOrder: (order) => update(({ orders }) => ({ orders: [order, ...orders], cart: [] })),
    quick,
    setQuick,
  };

  return (
    <ShopContext value={shop}>
      {children}
      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex justify-center">
        {toast > 0 && (
          <p key={toast} className="toast pointer-events-auto flex items-center gap-3 rounded-2xl bg-ink px-5 py-3 font-bold text-white">
            <Check className="size-5 shrink-0 text-honey" aria-hidden /> {shop.t("added_to_cart_label")}
            <Link href="/cart" className="text-sun underline underline-offset-4">{shop.t("cart_label")}</Link>
          </p>
        )}
      </div>
    </ShopContext>
  );
}
