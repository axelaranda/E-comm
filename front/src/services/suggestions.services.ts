type CategoryLike =
  | string
  | number
  | { name?: string; [k: string]: unknown }
  | Array<unknown>
  | Record<string, unknown>
  | null
  | undefined;

export type Suggestion = {
  id: number | string;
  name: string;
  price?: number;
  image?: string;
  description?: string;
  category?: CategoryLike;
};

export type Options = {
  endpoint?: string;  
  limit?: number;     
  fetchInit?: RequestInit;
  map?: (raw: unknown) => Suggestion;   
};

export function norm(s?: string | null): string {
  return String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object";
}
function toStr(v: unknown): string | undefined {
  return typeof v === "string" ? v : undefined;
}
function toNum(v: unknown): number | undefined {
  return typeof v === "number" ? v : undefined;
}

function catLabels(raw: unknown): string[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.flatMap(catLabels).filter(Boolean);
  if (typeof raw === "string") return [norm(raw)];
  if (isRecord(raw)) {
    const cand = [
      raw.name,
      (raw as Record<string, unknown>).nombre,
      (raw as Record<string, unknown>).title,
      (raw as Record<string, unknown>).label,
      (raw as Record<string, unknown>).slug,
      (raw as Record<string, unknown>).displayName,
      (raw as Record<string, unknown>).name_es,
      (raw as Record<string, unknown>).text,
    ].filter(Boolean);
    return cand.map((x) => norm(toStr(x) ?? ""));
  }
  return [];
}

function getCategoryName(c: Suggestion["category"]): string {
  const lbls = catLabels(c);
  return lbls[0] ?? "";
}

type AugSuggestion = Suggestion & {
  __n_name?: string;
  __n_descr?: string;
  __n_cat?: string;
};

function getMeta(it: Suggestion): { name: string; descr: string; cat: string } {
  const s = it as AugSuggestion;
  return {
    name: s.__n_name ?? norm(it.name),
    descr: s.__n_descr ?? norm(it.description ?? ""),
    cat: s.__n_cat ?? norm(getCategoryName(it.category)),
  };
}

function wordStarts(text: string | undefined, qn: string): boolean {
  if (!text || !qn) return false;
  const words = text.split(/[^a-z0-9]+/);
  return words.some((w) => w.startsWith(qn));
}

function scoreMatch(item: Suggestion, q: string): number {
  const qn = norm(q);
  const { name, descr, cat } = getMeta(item);
  const isShort = qn.length <= 1;
  let s = 0;
  if (name.startsWith(qn)) s += isShort ? 150 : 100;
  if (cat.startsWith(qn))  s += isShort ?  90 :  60;
  if (wordStarts(name, qn)) s += 70;
  if (wordStarts(cat, qn))  s += 50;
  if (!isShort && descr.startsWith(qn)) s += 40;
  if (name.includes(qn)) s += 30;
  if (cat.includes(qn))  s += 20;
  if (!isShort && descr.includes(qn)) s += 10;
  return s;
}

export const defaultMap = (p: unknown): Suggestion => {
  const r = isRecord(p) ? p : {};

  const id =
    (r.id as number | string | undefined) ??
    (r.idProduct as number | string | undefined) ??
    (r.productId as number | string | undefined) ??
    (r._id as number | string | undefined) ??
    (r.uid as number | string | undefined) ??
    cryptoRandom(); 

  const name =
    toStr(r.name) ??
    toStr(r.title) ??
    toStr((r as Record<string, unknown>).nombre) ??
    "";

  const price = toNum(r.price);
  const image = toStr(r.image) ?? toStr((r as Record<string, unknown>).thumbnail);

  const description =
    toStr(r.description) ??
    toStr((r as Record<string, unknown>).desc) ??
    toStr((r as Record<string, unknown>).descripcion) ??
    "";

  const rawCategory =
    r.category ??
    (r as Record<string, unknown>).categories ??
    (r as Record<string, unknown>).categoryName ??
    (r as Record<string, unknown>).categoria ??
    (r as Record<string, unknown>).subcategory ??
    (r as Record<string, unknown>).subcategoria ??
    (r as Record<string, unknown>).category_id ??
    (r as Record<string, unknown>).cat ??
    null;

  const categoryValue: CategoryLike =
  typeof rawCategory === "number" ? String(rawCategory) : (rawCategory as CategoryLike);

  return { id, name, price, image, description, category: categoryValue };
};

let CACHE: Suggestion[] = [];
let loadPromise: Promise<Suggestion[]> | null = null;
let INDEX_BY_CAT: Record<string, Suggestion[]> = {};

export function clearCache(): void {
  CACHE = [];
  INDEX_BY_CAT = {};
}

async function fetchChunk(q: string | null, opts?: Options): Promise<Suggestion[]> {
  const endpoint = opts?.endpoint ?? "/route";
  const limit = opts?.limit ?? 1000;
  const params = new URLSearchParams();
  if (q && q.length) params.set("q", q);
  params.set("limit", String(limit));
  const url = `${endpoint}?${params.toString()}`;

  const res = await fetch(url, { cache: "no-store", ...(opts?.fetchInit ?? {}) });
  if (!res.ok) throw new Error(`HTTP ${res.status} en ${url}`);

  const data: unknown = await res.json();
  const arr: unknown[] = Array.isArray(data)
    ? data
    : isRecord(data) && Array.isArray((data as Record<string, unknown>).results)
    ? ((data as Record<string, unknown>).results as unknown[])
    : isRecord(data) && Array.isArray((data as Record<string, unknown>).data)
    ? ((data as Record<string, unknown>).data as unknown[])
    : [];

  const mapFn = opts?.map ?? defaultMap;
  return arr.map(mapFn);
}

function ensureIndexed(it: Suggestion): AugSuggestion {
  const s = it as AugSuggestion;
  s.__n_name = s.__n_name ?? norm(it.name);
  s.__n_descr = s.__n_descr ?? norm(it.description ?? "");
  s.__n_cat = s.__n_cat ?? norm(getCategoryName(it.category));
  return s;
}

export async function loadAllOnce(opts: Options = {}): Promise<Suggestion[]> {
  if (CACHE.length) return CACHE;
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    const mapped = await fetchChunk(null, { ...opts, limit: opts.limit ?? 10000 });
    CACHE = mapped
      .filter((item) => {
        const hasId = item.id != null;
        const hasName = String(item.name ?? "").trim().length > 0;
        const hasCat = getCategoryName(item.category).length > 0;
        return hasId && (hasName || hasCat);
      })
      .map(ensureIndexed);

    INDEX_BY_CAT = {};
    for (const it of CACHE) {
      for (const lbl of catLabels(it.category)) {
        (INDEX_BY_CAT[lbl] ||= []).push(it);
      }
    }
    return CACHE;
  })().finally(() => (loadPromise = null));

  return loadPromise;
}

export function findSuggestions(list: Suggestion[], q: string, limit = 6): Suggestion[] {
  const qn = norm(q);
  if (!qn) return [];

  const tokens = qn.split(/\s+/).filter(Boolean);
  const seen = new Set<string>();
  const out: Suggestion[] = [];

  const catExact = INDEX_BY_CAT[qn] ?? [];
  for (const it of catExact) {
    const k = String(it.id); if (seen.has(k)) continue;
    seen.add(k); out.push(it); if (out.length >= limit) break;
  }
  if (out.length < limit) {
    for (const [lbl, arr] of Object.entries(INDEX_BY_CAT)) {
      if (lbl.startsWith(qn)) {
        for (const it of arr) {
          const k = String(it.id); if (seen.has(k)) continue;
          seen.add(k); out.push(it); if (out.length >= limit) break;
        }
      }
      if (out.length >= limit) break;
    }
  }
  if (out.length >= limit) {
    return out
      .map((it) => ({ it, s: scoreMatch(it, q) }))
      .sort((a, b) => b.s - a.s)
      .slice(0, limit)
      .map((x) => x.it);
  }

  const filtered = list.filter((it) => {
    const { name, cat, descr } = getMeta(it);
    const hay = `${name} ${descr} ${cat}`;
    return tokens.every((t) => hay.includes(t));
  });

  const rankedBase = out.length ? out : filtered.length ? filtered : list;

  const ranked = rankedBase
    .map((it) => ({ it, s: scoreMatch(it, q) }))
    .sort((a, b) => {
      const ds = b.s - a.s;
      if (ds !== 0) return ds;
      const aName = (getMeta(a.it).name);
      const bName = (getMeta(b.it).name);
      return aName.localeCompare(bName);
    })
    .map((x) => x.it);

  const merged: Suggestion[] = [];
  const seen2 = new Set<string>();
  for (const it of [...out, ...ranked]) {
    const k = String(it.id);
    if (!seen2.has(k)) { seen2.add(k); merged.push(it); }
    if (merged.length >= limit) break;
  }
  return merged.slice(0, limit);
}

export async function getSuggestions(q: string, opts?: Options): Promise<Suggestion[]> {
  const lim = opts?.limit ?? 6;

  const all = await loadAllOnce(opts);
  const local = findSuggestions(all, q, lim);
  if (local.length >= Math.min(2, lim)) return local.slice(0, lim);

  const remoteRaw = await fetchChunk(q, { ...opts, limit: Math.max(lim, 30) }).catch(() => []);
  const remote = remoteRaw.map(ensureIndexed);

  const byId = new Map<string, Suggestion>();
  for (const it of [...local, ...remote]) byId.set(String(it.id), it);
  const merged = Array.from(byId.values());

  return findSuggestions(merged, q, lim);
}

export function buildDetailHref(it: Suggestion, base = "/product"): string {
  return `${base}/${encodeURIComponent(String(it.id))}`;
}

export function debugCat(q: string) {
  const qn = norm(q);
  const sample = (INDEX_BY_CAT[qn] ?? []).slice(0, 10).map((it) => {
    const meta = getMeta(it);
    return { id: it.id, name: meta.name, cat: meta.cat };
  });
  return {
    total: CACHE.length,
    catLabel: qn,
    catSize: INDEX_BY_CAT[qn]?.length ?? 0,
    sample,
  };
}

function cryptoRandom(): string {
  return Math.random().toString(36).slice(2);
}

