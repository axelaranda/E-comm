import VenderForm from "../../components/forms/VenderForm";
import { CATEGORIES } from "@/app/config/categories";
import type { Category } from "@/app/config/categories";

export default function VenderPage() {

  const categories: Category[] = CATEGORIES;

  return <VenderForm categories={categories}/>;
}



