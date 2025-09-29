"use client";
import Link from "next/link";
import { CATEGORIES } from "@/app/config/categories"; 

export default function Categorias({ activeId }: { activeId?: number }) {

    return (
      <section className="bg-custom-medium">
        <h1 className="text-3xl font-poppins text-custom-dark bg-custom-medium py-2 px-6 mt-6 text-center">Categorías</h1>

      <div className="mx-auto w-full md:w-1/2 lg:w-1/3 p-6">
        <ul className="flex flex-col bg-custom-light p-6 border rounded-xl">
          {CATEGORIES.map((c) => (
            <li key={c.id} className="mb-3">
              <Link
                href={`/categories/${c.id}`}
                className={`block w-full px-5 py-2 rounded-xl font-poppins transition
                  ${activeId === c.id
                    ? "bg-blue-500 text-white"
                    : "bg-custom-ultralight text-custom-dark hover:bg-blue-400"}`}
                aria-current={activeId === c.id ? "page" : undefined}
                aria-label={`Ver productos en ${c.name}`}
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      </section>
    )
}



