import VenderForm from "../../components/forms/VenderForm";
import { CATEGORIES } from "@/config/categories";
import type { Category } from "@/config/categories";

export default function VenderPage() {

  const categories: Category[] = CATEGORIES;

  return <VenderForm categories={categories}/>;
}



