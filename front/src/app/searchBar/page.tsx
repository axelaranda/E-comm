"use client"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"

type Suggestion = { id: number | string; name: string; price?: number; image?: string; slug?: string }

export default function SearchBar() {
  const [q, setQ] = useState("")
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [items, setItems] = useState<Suggestion[]>([])
  const [active, setActive] = useState(0)
  const router = useRouter()
  const boxRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("click", handler)
    return () => window.removeEventListener("click", handler)
  }, [])

  
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (!q.trim()) { setItems([]); setOpen(false); return }
    timerRef.current = setTimeout(async () => {
      try {
        setLoading(true)
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=6`)
        const data = await res.json()
        setItems(data?.results ?? [])
        setOpen(true)
      } finally {
        setLoading(false)
      }
    }, 300)
  }, [q])

  const goToResults = (value?: string) => {
    const term = (value ?? q).trim()
    if (!term) return
    setOpen(false)
    router.push(`/search?q=${encodeURIComponent(term)}`)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === "Enter") {
    e.preventDefault();
    if (open && items.length > 0) {
      const pick = items[active];
      if (pick) {
        // si tenés slug real usalo, si no navega por id
        pick.slug ? router.push(`/products/${pick.slug}`) : router.push(`/products/${pick.id}`);
      } else {
        goToResults();
      }
    } else {
      goToResults(); 
    }
    return;
  }

  if (!open || !items.length) return;

  if (e.key === "ArrowDown") { e.preventDefault(); setActive((p) => (p + 1) % items.length); }
  if (e.key === "ArrowUp")   { e.preventDefault(); setActive((p) => (p - 1 + items.length) % items.length); }
};


  return (
    <div ref={boxRef} className="relative w-full max-w-2xl">
      <div className="flex items-center gap-2 rounded-full border bg-white px-4 py-2 shadow-sm focus-within:ring-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Buscá productos"
          className="w-full outline-none text-sm md:text-base"
          aria-label="Buscar productos"
        />
        <button
          onClick={() => goToResults()}
          className="transition duration-300 ease-in-out cursor-pointer"
        >
            <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 md:w-5 md:h-5 stroke-2"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            >
            <circle cx="11" cy="11" r="7" />
            <path d="M16 16 L22.5 22.5" strokeWidth="3.2"/>
            </svg>
        </button>
      </div>

      {open && (
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border bg-white shadow-xl">
          {loading && <div className="px-4 py-3 text-sm text-gray-500 font-roboto">Buscando…</div>}
          {!loading && items.length === 0 && (
            <div className="px-4 py-3 text-sm text-gray-500 font-roboto">Sin resultados</div>
          )}
          <ul role="listbox">
            {items.map((it, i) => (
              <li
                key={String(it.id)}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => it.slug ? router.push(`/product/${it.slug}`) : goToResults(it.name)}
                className={`flex cursor-pointer items-center gap-3 px-4 py-3 text-sm md:text-base 
                  ${i === active ? "bg-gray-100" : ""}`}
              >
                {it.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.image} alt="" className="h-10 w-10 object-cover rounded" />
                ) : (
                  <div className="h-10 w-10 rounded bg-gray-200" />
                )}
                <div className="min-w-0">
                  <p className="truncate font-medium">{it.name}</p>
                  {it.price != null && <p className="text-sm text-gray-600">${it.price}</p>}
                </div>
              </li>
            ))}
          </ul>

         
          {!!q && (
            <button
              onClick={() => goToResults()}
              className="w-full border-t px-4 py-3 text-left text-sm text-blue-700 hover:bg-gray-50 font-roboto"
            >
              Ver todos los resultados para “{q}”
            </button>
          )}
        </div>
      )}
    </div>
  )
}
