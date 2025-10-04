import VenderForm from "../../components/forms/VenderForm";
import { CATEGORIES } from "@/app/config/categories";

type Category = { id: number; name: string };

export default async function VenderPage() {

  const categories: Category[] = CATEGORIES;

  return <VenderForm categories={categories} baseUrl={process.env.BACKEND_URL!} />;
}



