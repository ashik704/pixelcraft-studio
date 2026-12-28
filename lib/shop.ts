// Shared types and helpers that are safe in server and client components.
export type Color = "yellow" | "pink" | "blue" | "mint" | "lavender";

export type Product = {
  slug: string;
  name: string;
  short: string;
  image: string | null;
  alt: string;
  price: number | null;
  discount: number | null;
  isSample: boolean;
  rating: number | null;
  reviewCount: number | null;
  category: string;
  color: Color;
  age: string;
  inStock: boolean;
  featured: boolean;
  bestSeller: boolean;
  colours: { name: string; hex: string }[];
  sizes: string[];
};

export type Line = { slug: string; colour: string; size: string; qty: number };
export type Order = { number: string; date: string; total: string; status: string };
export type Text = Record<string, string>;

const tints: Record<Color, string> = {
  yellow: "bg-sun",
  pink: "bg-blush",
  blue: "bg-sky",
  mint: "bg-mint",
  lavender: "bg-lilac",
};
export const colorNames = Object.keys(tints) as Color[];
export const toColor = (value: unknown, index = 0): Color =>
  colorNames.includes(value as Color) ? (value as Color) : colorNames[index % colorNames.length];
export const tint = (value: unknown, index = 0) => tints[toColor(value, index)];

export const rows = <T = Record<string, any>>(value: unknown): T[] =>
  Array.isArray(value) ? value.filter((row) => row && typeof row === "object") : [];

/** Only the text fields of a CMS record, to hand to client components. */
export const texts = (record: Record<string, unknown>): Text =>
  Object.fromEntries(Object.entries(record).filter(([, v]) => typeof v === "string")) as Text;

export const toNumber = (value: unknown): number | null => {
  if (value == null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

export const finalPrice = (p: Product) => p.discount ?? p.price ?? 0;
export const money = (n: number, symbol = "") => `${symbol}${n.toFixed(2)}`;
export const lineKey = (l: Omit<Line, "qty">) => [l.slug, l.colour, l.size].join("|");
