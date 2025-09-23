import VenderForm from "../../components/forms/VenderForm";
import { CATEGORIES } from "@/app/config/categories";

type Category = { id: number; name: string };

export default async function VenderPage() {
  const base = process.env.NEXT_PUBLIC_BACKEND_URL ?? process.env.BACKEND_URL ?? "http://localhost:3005";

  const categories: Category[] = CATEGORIES;

  return <VenderForm categories={categories} baseUrl={base} />;
}
