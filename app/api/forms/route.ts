import { getSingleton } from "@/lib/cms";
import { loadProducts } from "@/lib/products";
import { finalPrice, money, rows, type Line } from "@/lib/shop";

// Newsletter sign-ups, contact messages and orders are passed on as JSON to FORMS_WEBHOOK_URL.
// Until that address is set, the visitor sees the error message instead of a false "sent".
const required: Record<string, string[]> = {
  newsletter: ["email"],
  contact: ["name", "email", "subject", "message"],
  order: ["name", "email", "phone", "address", "city", "postcode", "country", "payment"],
};
const fail = (status: number) => Response.json({ ok: false }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const fields = required[body?.kind];
  const data = body?.data;
  if (!fields || !data || JSON.stringify(data).length > 20000) return fail(400);
  if (fields.some((f) => typeof data[f] !== "string" || !data[f].trim())) return fail(400);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) return fail(400);

  const url = process.env.FORMS_WEBHOOK_URL;
  if (!url) return fail(503);

  let order = null;
  if (body.kind === "order") {
    const [products, checkout, settings] = await Promise.all([loadProducts(), getSingleton("wondernest_checkout_page"), getSingleton("wondernest_site_settings")]);
    if (!rows(checkout.payment_methods).some((m) => m.name === data.payment)) return fail(400);
    const lines = rows<Line>(data.lines).map((l) => ({ ...l, product: products.find((p) => p.slug === l.slug) }));
    if (!lines.length || lines.some((l) => !l.product?.inStock || !Number.isInteger(l.qty) || l.qty < 1 || l.qty > 99)) return fail(400);
    const total = lines.reduce((sum, l) => sum + finalPrice(l.product!) * l.qty, 0);
    const now = new Date();
    order = {
      number: `WN-${now.getTime().toString(36).toUpperCase()}`,
      date: now.toISOString().slice(0, 10),
      total: money(total, settings.currency_symbol ?? ""),
      status: "Received",
    };
    data.lines = lines.map(({ product, slug, colour, size, qty }) => ({ slug, name: product!.name, colour, size, qty, price: finalPrice(product!) }));
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: body.kind, data, order }),
      signal: AbortSignal.timeout(10000),
    });
    return res.ok ? Response.json({ ok: true, order }) : fail(502);
  } catch {
    return fail(502);
  }
}
