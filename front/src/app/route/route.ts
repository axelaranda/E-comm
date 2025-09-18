import { NextResponse } from "next/server";
import { CATEGORIES } from "@/app/config/categories";

export const revalidate = 0;

function normalize(s: string) {
  return (s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  const limit = Number(searchParams.get("limit") || "6");

  const base =
    process.env.NEXT_PUBLIC_BACKEND_URL ??
    process.env.BACKEND_URL ??
    "http://localhost:3005";

  const query = encodeURIComponent(q);
  const url = `${base}/products${q ? `?search=${query}&q=${query}` : ""}`;

  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) return NextResponse.json({ results: [] }, { status: r.status });

  type ApiProduct = {
  id: number | string;
  name: string;
  description?: string;
  price?: number;
  image?: string;
  categoryId?: number;
};

const arr = (await r.json()) as ApiProduct[]; 


  const nq = normalize(q);
  const catById = new Map(CATEGORIES.map(c => [c.id, normalize(c.name)]));
  const filtered = nq
    ? arr.filter((p) => {
        const name = normalize(p.name);
        const desc = normalize(p.description ?? "");
        const cat = normalize(catById.get(Number(p.categoryId)) ?? "");
        return name.includes(nq) || desc.includes(nq) || cat.includes(nq);
      })
    : arr;

  const results = filtered.slice(0, limit).map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.image,
  }));

  return NextResponse.json({ results });
}
