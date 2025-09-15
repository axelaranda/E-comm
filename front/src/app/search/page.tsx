import Link from "next/link";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
};

function formatARS(n?: number) {
  if (typeof n !== "number") return "";
  return n.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  });
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = (searchParams.q ?? "").trim();

  const results: Product[] = q
    ? await fetch(
        `${process.env.BACKEND_URL ?? "http://localhost:3000"}/products?search=${encodeURIComponent(q)}`,
        { cache: "no-store" }
      ).then((r) => (r.ok ? r.json() : []))
    : [];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-roboto mb-3">
        Resultados para <span className="text-blue-600">“{q}”</span>
      </h1>

      {results.length === 0 ? (
        <p className="text-gray font-roboto">No encontramos productos que coincidan.</p>
      ) : (
        <ul className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <li
              key={String(p.id)}
              className="border rounded-full overflow-hidden hover:shadow-md transition bg-white"
            >
              <Link href={`/products/${p.id}`} className="block p-3">
                <div className="aspect-square bg-gray-100 rounded-full mb-3 overflow-hidden">
                  {/* Si usás next/image y tenés URL válida: 
                  <Image src={p.image!} alt={p.name} fill className="object-cover" /> */}
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  ) : null}
                </div>
                <h2 className="font-poppins line-clamp-2">{p.name}</h2>
                {p.description && (
                  <p className="text-sm text-gray font-roboto line-clamp-2">{p.description}</p>
                )}
                <p className="mt-2 font-roboto">{formatARS(p.price)}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
