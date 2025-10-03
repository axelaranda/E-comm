import SearchCard from "@/components/SearchCard";
import { Product } from "@/interfaces/product.interface";
import { CATEGORIES } from "@/app/config/categories";

function normalize(s: string) {
  return (s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export default async function SearchPage({ searchParams }: { searchParams:{ q?:string } }) {
  const q = (searchParams.q ?? "").trim();
  const base = process.env.BACKEND_URL ?? "http://localhost:3005";

  const query = encodeURIComponent(q);
  const url = `${base}/products${q ? `?search=${query}&q=${query}` : ""}`;

  const res = await fetch(url, { cache: "no-store" });
  const raw: Product[] = res.ok ? ((await res.json()) as Product[]) : [];

  const nq = normalize(q);
  const catById = new Map<number, string>(CATEGORIES.map(c => [c.id, normalize(c.name)]));

  const results: Product[] = nq
    ? raw.filter((p) => {
        const name = normalize(p.name);
        const desc = normalize(p.description ?? "");
        const cat = normalize(catById.get(p.categoryId) ?? "");
        return name.includes(nq) || desc.includes(nq) || cat.includes(nq);
      })
    : raw;

  return (
    <div className="bg-custom-medium">
           <h1 className="text-2xl font-poppins text-custom-dark ml-6 mt-3">
        {q
          ? <>Resultados para <span>“{q}”</span></>
          : "Todos los productos"}
      </h1>

      {results.length === 0 ? (
        <p className="text-red-500 font-roboto ml-6 mb-2">Disculpas, no encontramos productos que coincidan</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6">
          {results.map((product) => (
            <li key={product.id}>
              <SearchCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
