import VenderForm from "./vender-form";

type Category = { id: number; name: string };

export default async function VenderPage() {
  const base = process.env.NEXT_PUBLIC_BACKEND_URL ?? process.env.BACKEND_URL ?? "http://localhost:3005";

  const categories: Category[] = await fetch(`${base}/categories`, {
    cache: "no-store",
   
  }).then(r => (r.ok ? r.json() : []));

  return <VenderForm categories={categories} baseUrl={base} />;
}
