"use client"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Suggestion, getSuggestions, buildDetailHref, loadAllOnce } from "@/services/suggestions.services"
import Image from "next/image"

export default function SearchBar() {
  const [q, setQ] = useState("")
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [items, setItems] = useState<Suggestion[]>([])
  const [active, setActive] = useState(0)
  const router = useRouter()
  const boxRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null) 
  const seqRef = useRef(0)

  useEffect(() => {
    const handler = (e: PointerEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("pointerdown", handler)
    return () => window.removeEventListener("pointerdown", handler)
  }, [])

  const warmup = () => { loadAllOnce({ endpoint: "/route" }).catch(() => {}) }

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    const qtrim = q.trim()
    if (!qtrim) { setItems([]); setOpen(false); return }

    const mySeq = ++seqRef.current 
    timerRef.current = setTimeout(async () => {
      setLoading(true)
      try {
        const results = await getSuggestions(qtrim, { endpoint: "/route", limit: 6 })
        if (seqRef.current !== mySeq) return 
        setItems(results)
        setOpen(true)
      } catch (e) {
        if (seqRef.current !== mySeq) return
        console.error("[Search] suggestions error:", e)
        setItems([])
        setOpen(true)
      } finally {
        if (seqRef.current === mySeq) setLoading(false)
      }
    }, 250)
  }, [q])

  useEffect(() => { setActive(0) }, [items])

  const goToResults = (value?: string) => {
    const term = (value ?? q).trim()
    if (!term) return
    setOpen(false)
    router.push(`/search?q=${encodeURIComponent(term)}`)
  }

    const goToItem = (it: Suggestion) => {
    const href = buildDetailHref(it, "/product") 
    setOpen(false)
    router.push(href)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      if (open && items.length > 0) {
        const pick = items[active]
        if (pick) {
           goToItem(pick)
        } else {
          goToResults()
        }
      } else {
        goToResults()
      }
      return
    }
    if (!open || !items.length) return
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((p) => (p + 1) % items.length) }
    if (e.key === "ArrowUp")   { e.preventDefault(); setActive((p) => (p - 1 + items.length) % items.length) }
  }

  return (
    <div ref={boxRef} className="relative w-full max-w-2xl">
      <div className="flex items-center text-custom-dark gap-2 rounded-xl border border-custom-medium bg-gray-300 px-4 py-2 shadow-sm focus-within:ring-2"
      onFocus={warmup}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Buscá productos"
          className="w-full outline-none text-sm md:text-base"
          aria-label="Buscar productos"
        />
        <button onClick={() => goToResults()} className="transition duration-300 ease-in-out cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 md:w-5 md:h-5 stroke-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M16 16 L22.5 22.5" strokeWidth="3.2" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border bg-gray-300 shadow-xl">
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
                onMouseDown={(e) => { e.preventDefault(); e.stopPropagation(); goToItem(it); }}
                className={`flex cursor-pointer items-center gap-3 px-4 py-3 text-sm md:text-base ${i === active ? "bg-gray-100" : ""}`}
              >
                {it.image ? (
                    <Image
                    src={it.image}
                    alt={it.name ?? "Producto"}
                    width={40}
                    height={40}
                    className="h-10 w-10 object-cover rounded"
                     />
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
            <button onClick={() => goToResults()} className="w-full border-t px-4 py-3 text-left text-custom-dark font-poppins">
              Ver todos los resultados para “{q}”
            </button>
          )}
        </div>
      )}
    </div>
  )
}
