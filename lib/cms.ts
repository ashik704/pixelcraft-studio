// Reads this website's content from WebGro CMS. Written by the Site Builder.
const CMS_URL = (process.env.CMS_URL ?? "").replace(/\/+$/, "");
const CMS_TOKEN = process.env.CMS_TOKEN ?? "";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type CmsItem = Record<string, any>;

async function get<T>(path: string): Promise<T | null> {
  if (!CMS_URL) throw new Error("CMS_URL is not set - copy .env.example to .env.local");
  const res = await fetch(CMS_URL + path, {
    headers: CMS_TOKEN ? { Authorization: "Bearer " + CMS_TOKEN } : {},
    cache: "no-store",
  });
  if (res.status === 404 || res.status === 403) return null;
  if (!res.ok) throw new Error("CMS request failed (" + res.status + "): " + path);
  return (await res.json()) as T;
}

function isPublished(item: CmsItem): boolean {
  return item.status == null || item.status === "published";
}

/** A singleton's one record; {} when it has none yet. */
export async function getSingleton(collection: string): Promise<CmsItem> {
  return (await get<CmsItem>("/items/" + encodeURIComponent(collection) + "/singleton")) ?? {};
}

export type ListOptions = {
  /** A field to sort by; "-" in front sorts newest/largest first, e.g. "-created_at". */
  sort?: string;
  limit?: number;
  /** Fields that must equal these values. */
  filter?: Record<string, string | number | boolean>;
};

/** The published items of a collection. */
export async function getItems(collection: string, opts: ListOptions = {}): Promise<CmsItem[]> {
  const q = new URLSearchParams();
  q.set("limit", String(opts.limit ?? 100));
  if (opts.sort) q.set("sort", opts.sort);
  for (const [field, value] of Object.entries(opts.filter ?? {})) {
    q.set("filter[" + field + "][_eq]", String(value));
  }
  const data = await get<CmsItem[] | { data: CmsItem[] }>("/items/" + encodeURIComponent(collection) + "?" + q.toString());
  const list = Array.isArray(data) ? data : (data?.data ?? []);
  return list.filter(isPublished);
}

/** One published item by its slug (or another field). */
export async function getItem(collection: string, slug: string, field = "slug"): Promise<CmsItem | null> {
  const items = await getItems(collection, { filter: { [field]: slug }, limit: 1 });
  return items[0] ?? null;
}

const fileUrls = new Map<string, Promise<string | null>>();

/** The address of an image or file field's value; null when empty. */
export function fileUrl(id: unknown): Promise<string | null> {
  if (typeof id !== "string" || id === "") return Promise.resolve(null);
  if (/^https?:\/\//.test(id)) return Promise.resolve(id);
  let url = fileUrls.get(id);
  if (!url) {
    url = get<{ url?: string }>("/files/" + encodeURIComponent(id)).then(
      (f) => {
        const u = f?.url;
        if (!u) return null;
        return u.startsWith("/") ? CMS_URL + u : u;
      },
      () => {
        fileUrls.delete(id);
        return null;
      },
    );
    fileUrls.set(id, url);
  }
  return url;
}
