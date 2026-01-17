"use client"
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/interfaces/product.interface";

export default function SearchBar() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Product[]>([]);

    useEffect(() => {
    const text = q.trim();
    if (!text) {
      setResults([]);
      return;
    }

    (async () => {
      const query = encodeURIComponent(text);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?search=${query}`)
      const data: Product[] = res.ok ? await res.json() : [];
      const ordered = data.sort((a, b) => {
      const A = a.name.toLowerCase();
      const B = b.name.toLowerCase();
      const Q = text.toLowerCase();
      const aStarts = A.startsWith(Q) ? 0 : 1;
      const bStarts = B.startsWith(Q) ? 0 : 1;
     return aStarts - bStarts;
    });

setResults(ordered);

    })();
  }, [q]);

  const top = results.slice(0, 6);

  function handleEnter(e: React.KeyboardEvent<HTMLInputElement>) {
  if (e.key === "Enter" && top[0]) {
    goToProduct(top[0].id);
   }
  }


  function goToProduct(id: number | string) {
    setQ("");
    setResults([]);
    router.push(`/producto/${id}`);
  }

  return (
    <div className="relative w-full max-w-2xl">
      <div className="flex items-center text-custom-dark gap-2 rounded-xl border border-custom-medium bg-gray-300 px-4 py-2 shadow-sm">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={handleEnter}
          placeholder="Buscá productos"
          className="w-full bg-transparent outline-none text-sm md:text-base"
          aria-label="Buscar productos"
        />

        <button
          type="button"
          onClick={() => top[0] && goToProduct(top[0].id)}
          className="transition duration-300 ease-in-out cursor-pointer"
          aria-label="Buscar"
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
            <path d="M16 16 L22.5 22.5" strokeWidth="3.2" />
          </svg>
        </button>
      </div>

      {q && (
      <div className="absolute left-0 right-0 mt-2 rounded-xl border bg-gray-300 shadow-lg z-[9999]">
      {results.length === 0 ? (
      <p className="p-3 text-sm text-gray-600">Sin resultados</p>
      ) : (
      results.slice(0, 6).map((p) => (
       <button
                key={p.id}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  goToProduct(p.id);
                }}
                className="w-full text-left p-3 text-sm hover:bg-gray-100 cursor-pointer"
              >
                {p.name}
              </button>
      ))
      )}
      </div>
      )}

    </div>
  )
}
