"use client"
import VenderForm from "../../components/forms/SaleForm";
import { CATEGORIES } from "@/config/categories";
import type { Category } from "@/config/categories";
import Advice from "../advice";
import { useAuth } from "../contexto/AuthContext";

export default function SalePage() {

  const categories: Category[] = CATEGORIES;
  const {dataUser} = useAuth()

     if(!dataUser) return (
     <Advice/>
     )

  return <VenderForm categories={categories}/>;
}



