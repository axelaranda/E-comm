import SearchCard from "@/components/SearchCard";

type Product = { id:number; name:string; description:string; price:number; image:string; };

export default async function SearchPage({ searchParams }: { searchParams:{ q?:string } }) {
  const q = (searchParams.q ?? "").trim();

  const results: Product[] = q
    ? await fetch(
        `${process.env.BACKEND_URL ?? "http://localhost:3005"}/products?search=${encodeURIComponent(q)}`,
        { cache: "no-store" }
      ).then((r) => (r.ok ? r.json() : []))
    : [];

  return (
    <div className="bg-custom-ultralight">
      <h1 className="text-2xl font-roboto mb-3">
        Resultados para <span className="text-blue-600">“{q}”</span>
      </h1>

      {results.length === 0 ? (
        <p className="text-gray font-roboto">No encontramos productos que coincidan</p>
      ) : (
        <ul className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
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
