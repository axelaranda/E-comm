/* eslint-disable @typescript-eslint/no-explicit-any */

export type Suggestion = {
  id: number | string;
  name: string;
  price?: number;
  image?: string;
  description?: string;
  category?: string | { name?: string } | any; // tolerante (puede venir array/objeto)
};

export type Options = {
  endpoint?: string;  // default: "/route"
  limit?: number;     // default: 6
  fetchInit?: RequestInit;
  map?: (raw: any) => Suggestion;
};

/* ---------------- helpers ---------------- */

export function norm(s?: string | null): string {
  return String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// toma 1+ etiquetas de categoría, soporta string | objeto(s) | arrays
function catLabels(raw: any): string[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.flatMap(catLabels).filter(Boolean);
  if (typeof raw === "string") return [norm(raw)];
  if (typeof raw === "object") {
    const cand = [
      raw.name, raw.nombre, raw.title, raw.label,
      raw.slug, raw.displayName, raw.name_es, raw.text,
    ].filter(Boolean);
    return cand.map(norm);
  }
  return [];
}

function getCategoryName(c: Suggestion["category"]): string {
  // primera etiqueta “legible” para mostrar/normalizar
  const lbls = catLabels(c as any);
  return lbls[0] ?? "";
}

function N(it: Suggestion) {
  return {
    name: (it as any).__n_name ?? norm(it.name),
    descr: (it as any).__n_descr ?? norm(it.description ?? ""),
    cat:   (it as any).__n_cat  ?? norm(getCategoryName(it.category)),
  };
}

function wordStarts(text: string | undefined, qn: string): boolean {
  if (!text || !qn) return false;
  const words = text.split(/[^a-z0-9]+/);
  return words.some((w) => w.startsWith(qn));
}

/* prefijo > inicio de palabra > incluye; name > cat > descr */
function scoreMatch(item: Suggestion, q: string): number {
  const qn = norm(q);
  const { name, descr, cat } = N(item);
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

/* ---------------- mapping ---------------- */

export const defaultMap = (p: any): Suggestion => ({
  id: p.id ?? p.idProduct ?? p.productId ?? p._id ?? p.uid,
  name: p.name ?? p.title ?? p.nombre ?? "",
  price: p.price,
  image: p.image ?? p.thumbnail,
  description: p.description ?? p.desc ?? p.descripcion ?? "",
  // soporta varias formas: string, objeto(s), arrays
  category:
    p.category ??
    p.categories ??
    p.categoryName ??
    p.categoria ??
    p.subcategory ??
    p.subcategoria ??
    p.category_id ??
    p.cat ??
    null,
});

/* ---------------- cache + índices ---------------- */

let CACHE: Suggestion[] = [];
let loadPromise: Promise<Suggestion[]> | null = null;

// índice “categoria → [items]” con etiquetas normalizadas
let INDEX_BY_CAT: Record<string, Suggestion[]> = {};

export function clearCache(): void {
  CACHE = [];
  INDEX_BY_CAT = {};
}

/* ---------------- red ---------------- */

async function fetchChunk(q: string | null, opts?: Options): Promise<Suggestion[]> {
  const endpoint = opts?.endpoint ?? "/route";
  const limit = opts?.limit ?? 1000;
  const params = new URLSearchParams();
  if (q && q.length) params.set("q", q);
  params.set("limit", String(limit));
  const url = `${endpoint}?${params.toString()}`;

  const res = await fetch(url, { cache: "no-store", ...(opts?.fetchInit ?? {}) });
  if (!res.ok) throw new Error(`HTTP ${res.status} en ${url}`);

  const data = await res.json();
  const arr: any[] = Array.isArray(data) ? data : (data?.results ?? data?.data ?? []);
  const mapFn = opts?.map ?? defaultMap;
  return arr.map(mapFn);
}

function ensureIndexed(it: Suggestion): Suggestion {
  (it as any).__n_name = (it as any).__n_name ?? norm(it.name);
  (it as any).__n_descr = (it as any).__n_descr ?? norm(it.description ?? "");
  (it as any).__n_cat  = (it as any).__n_cat  ?? norm(getCategoryName(it.category));
  return it;
}

/* ---------------- carga ---------------- */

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

    // construir índice por categoría (todas las etiquetas)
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

/* ---------------- búsqueda local ---------------- */

export function findSuggestions(list: Suggestion[], q: string, limit = 6): Suggestion[] {
  const qn = norm(q);
  if (!qn) return [];

  const tokens = qn.split(/\s+/).filter(Boolean);
  const seen = new Set<string>();
  const out: Suggestion[] = [];

  // 1) por categoría: exacto y prefix de etiqueta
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
      .sort((a, b) => (b.s - a.s))
      .slice(0, limit)
      .map(x => x.it);
  }

  // 2) filtrado laxo en name/cat/descr
  const filtered = list.filter((it) => {
    const { name, cat, descr } = N(it);
    const hay = `${name} ${descr} ${cat}`;
    return tokens.every((t) => hay.includes(t));
  });

  const ranked = (out.length ? out : filtered.length ? filtered : list)
    .map((it) => ({ it, s: scoreMatch(it, q) }))
    .sort((a, b) => (b.s - a.s) ||
      ((a.it as any).__n_name ?? norm(a.it.name)).localeCompare(((b.it as any).__n_name ?? norm(b.it.name))))
    .map(x => x.it);

  // si ya teníamos hits por categoría, anteponerlos (y dedupe)
  const merged: Suggestion[] = [];
  const seen2 = new Set<string>();
  for (const it of [...out, ...ranked]) {
    const k = String(it.id);
    if (!seen2.has(k)) { seen2.add(k); merged.push(it); }
    if (merged.length >= limit) break;
  }
  return merged.slice(0, limit);
}

/* ---------------- API principal (con fallback online) ---------------- */

export async function getSuggestions(q: string, opts?: Options): Promise<Suggestion[]> {
  const lim = opts?.limit ?? 6;

  // 1) local
  const all = await loadAllOnce(opts);
  const local = findSuggestions(all, q, lim);
  if (local.length >= Math.min(2, lim)) return local.slice(0, lim);

  // 2) remoto (por término), fusionar y re-rankear
  const remoteRaw = await fetchChunk(q, { ...opts, limit: Math.max(lim, 30) }).catch(() => []);
  const remote = remoteRaw.map(ensureIndexed);

  const byId = new Map<string, Suggestion>();
  for (const it of [...local, ...remote]) byId.set(String(it.id), it);
  const merged = Array.from(byId.values());

  return findSuggestions(merged, q, lim);
}

/* ---------------- util navegación ---------------- */

export function buildDetailHref(it: Suggestion, base = "/product"): string {
  return `${base}/${encodeURIComponent(String(it.id))}`;
}

/* ---------------- debug opcional ---------------- */

export function debugCat(q: string) {
  const qn = norm(q);
  return {
    total: CACHE.length,
    catLabel: qn,
    catSize: INDEX_BY_CAT[qn]?.length ?? 0,
    sample: (INDEX_BY_CAT[qn] ?? []).slice(0, 10).map(it => ({
      id: it.id, name: (it as any).__n_name, cat: (it as any).__n_cat
    })),
  };
}
