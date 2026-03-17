import Link from "next/link";
import { CATEGORIES } from "@/mock/categories"; 

export default function Categorias({ activeId }: { activeId?: number }) {

    return (
      <section className="bg-custom-medium">
        <h1 className="text-3xl font-poppins text-custom-ultralight bg-custom-medium py-2 px-6 mt-32 text-center">Categorías</h1>

      <div className="mx-auto w-full md:w-1/2 lg:w-1/3 p-6 mb-32">
        <ul className="flex flex-col bg-custom-light p-6 border rounded-xl">
          {CATEGORIES.map((c) => (
            <li key={c.categoryId} className="mb-3">
              <Link
                href={`/categoria/${c.categoryId}`}
                className={`block w-full px-5 py-2 rounded-xl font-poppins transition
                  ${activeId === c.categoryId
                    ? "bg-blue-500 text-white"
                    : "bg-custom-ultralight text-custom-dark hover:bg-blue-400"}`}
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



