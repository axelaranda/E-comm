export type Suggestion = {
  id: number | string;
  name: string;
  price?: number;
  image?: string;
  description?: string;
  category?: string | { name?: string };
};

export type Options = {
  endpoint?: string;       
  limit?: number;          
  fetchInit?: RequestInit;
  map?: (raw: any) => Suggestion;
};

export function norm(s?: string | null): string {
  return String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function getCategoryName(c: Suggestion["category"]): string {
  return !c ? "" : typeof c === "string" ? c : (c.name ?? "");
}

function firstAlpha(s?: string): string {
  const t = norm(s);
  const m = t.match(/[a-z0-9]/);
  return m ? m[0] : "";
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

export const defaultMap = (p: any): Suggestion => ({
  id: p.id ?? p.idProduct ?? p.productId ?? p._id ?? p.uid,
  name: p.name ?? p.title ?? p.nombre ?? "",
  price: p.price,
  image: p.image ?? p.thumbnail,
  description: p.description ?? p.desc ?? p.descripcion ?? "",
  category: p.category ?? p.categoryName ?? p.categoria ?? p.category_id,
});

let CACHE: Suggestion[] = [];
let loadPromise: Promise<Suggestion[]> | null = null;

let INDEX_FIRST: Record<string, Suggestion[]> = {};

export function clearCache(): void {
  CACHE = [];
  INDEX_FIRST = {};
}

export function findSuggestions(list: Suggestion[], q: string, limit = 6): Suggestion[] {
  const qn = norm(q);
  if (!qn) return [];

  const CAP_PREF = Math.max(limit * 20, 120);
  const CAP_WS   = Math.max(limit * 15,  90);
  const CAP_INC  = Math.max(limit * 10,  60);

  if (qn.length === 1) {
    const bucket = INDEX_FIRST[qn] ?? [];

    const pref: Suggestion[] = [];
    for (const it of bucket) {
      const { name, cat } = N(it);
      if (name.startsWith(qn) || cat.startsWith(qn)) {
        pref.push(it);
        if (pref.length >= CAP_PREF) break;
      }
    }

    const out: Suggestion[] = [...pref];
    const seen = new Set<string>(pref.map(p => String(p.id)));

    if (out.length < limit) {
      let added = 0;
      for (const it of list) {
        const { name, cat } = N(it);
        if (wordStarts(name, qn) || wordStarts(cat, qn)) {
          const k = String(it.id);
          if (!seen.has(k)) {
            seen.add(k);
            out.push(it);
            added++;
            if (added >= CAP_WS) break;
            if (out.length >= limit + CAP_WS) break;
          }
        }
      }
    }

    if (out.length < limit) {
      let added = 0;
      for (const it of list) {
        const { name, cat, descr } = N(it);
        if (name.includes(qn) || cat.includes(qn) || descr.includes(qn)) {
          const k = String(it.id);
          if (!seen.has(k)) {
            seen.add(k);
            out.push(it);
            added++;
            if (added >= CAP_INC) break;
            if (out.length >= limit + CAP_PREF + CAP_WS + CAP_INC) break;
          }
        }
      }
    }

    if (out.length === 0) {
      const naive: Suggestion[] = [];
      for (const it of list) {
        const { name, cat, descr } = N(it);
        if (name.includes(qn) || cat.includes(qn) || descr.includes(qn)) {
          naive.push(it);
          if (naive.length >= limit) break;
        }
      }
      if (naive.length) return naive;
    }

    return out
      .map(it => ({ it, s: scoreMatch(it, qn) }))
      .sort((a, b) => {
        if (b.s !== a.s) return b.s - a.s;
        const an = (a.it as any).__n_name as string | undefined;
        const bn = (b.it as any).__n_name as string | undefined;
        return (an ?? "").localeCompare(bn ?? "");
      })
      .slice(0, limit)
      .map(x => x.it);
  }

  const tokens = qn.split(/\s+/).filter(Boolean);

  const filtered: Suggestion[] = [];
  for (const it of list) {
    const { name, cat, descr } = N(it);
    const hay = `${name} ${descr} ${cat}`.trim();
    if (tokens.every(t => hay.includes(t))) {
      filtered.push(it);
      if (filtered.length >= CAP_PREF) break; 
    }
  }

  if (filtered.length === 0) {
    const naive: Suggestion[] = [];
    for (const it of list) {
      const { name, cat, descr } = N(it);
      if (name.includes(qn) || cat.includes(qn) || descr.includes(qn)) {
        naive.push(it);
        if (naive.length >= limit) break;
      }
    }
    if (naive.length) return naive;
    return []; 
  }

  return filtered
    .map(it => ({ it, s: scoreMatch(it, qn) }))
    .sort((a, b) => {
      if (b.s !== a.s) return b.s - a.s;
      const an = (a.it as any).__n_name as string | undefined;
      const bn = (b.it as any).__n_name as string | undefined;
      return (an ?? "").localeCompare(bn ?? "");
    })
    .slice(0, limit)
    .map(x => x.it);
}

export async function loadAllOnce(opts: Options = {}): Promise<Suggestion[]> {
  if (CACHE.length) return CACHE;
  if (loadPromise) return loadPromise;

  const endpoint = opts.endpoint ?? "/route";
  const url = `${endpoint}?limit=${opts.limit ?? 10000}`;
  const map = opts.map ?? defaultMap;

  loadPromise = (async () => {
    const res = await fetch(url, { cache: "no-store", ...(opts.fetchInit ?? {}) });
    if (!res.ok) throw new Error(`HTTP ${res.status} en ${url}`);

    const data = await res.json();
    const arr: any[] = Array.isArray(data) ? data : (data?.results ?? data?.data ?? []);

    const mapFn: (raw: any) => Suggestion = map;
    const mapped: Suggestion[] = arr.map(mapFn);

    const indexItem = (it: Suggestion): Suggestion => {
      (it as any).__n_name = norm(it.name);
      (it as any).__n_descr = norm(it.description ?? "");
      (it as any).__n_cat  = norm(getCategoryName(it.category));
      return it;
    };

    CACHE = mapped
      .filter((item) => {
        const hasId = item.id != null;
        const hasName = String(item.name ?? "").trim().length > 0;
        const hasCat = String(getCategoryName(item.category) ?? "").trim().length > 0;
        return hasId && (hasName || hasCat); 
      })
      .map(indexItem);

    INDEX_FIRST = {};
    for (const it of CACHE) {
      const n = (it as any).__n_name as string | undefined;
      const c = (it as any).__n_cat  as string | undefined;

      const fn = firstAlpha(n);
      if (fn) (INDEX_FIRST[fn] ||= []).push(it);

      const fc = firstAlpha(c);
      if (fc && fc !== fn) (INDEX_FIRST[fc] ||= []).push(it);
    }

    return CACHE;
  })().finally(() => {
    loadPromise = null;
  });

  return loadPromise;
}

export async function getSuggestions(q: string, opts?: Options): Promise<Suggestion[]> {
  const all = await loadAllOnce(opts);
  return findSuggestions(all, q, opts?.limit ?? 6);
}

export function buildDetailHref(it: Suggestion, base = "/product"): string {
  return `${base}/${encodeURIComponent(String(it.id))}`;
}

export function debugIndexFirst(letter = "a") {
  return {
    total: CACHE.length,
    bucket: letter,
    bucketSize: INDEX_FIRST[letter]?.length ?? 0,
    sample: (INDEX_FIRST[letter] ?? []).slice(0, 10).map(it => ({
      id: it.id,
      name: (it as any).__n_name,
      cat: (it as any).__n_cat,
    })),
  };
}

export function debugFindById(id: string | number) {
  const k = String(id);
  return CACHE.find(it => String(it.id) === k) ?? null;
}

export function debugFindByName(sub: string) {
  const q = norm(sub);
  return CACHE
    .filter(it => (((it as any).__n_name as string) ?? "").includes(q))
    .slice(0, 20)
    .map(it => ({ id: it.id, name: it.name }));
}
