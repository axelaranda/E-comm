import {ProductCard} from "@/components/ProductCard"; 
import type { Product } from "@/interfaces/product.interface";
import { getProductsByCategoryId } from "@/services/products.services";
import { getCategoryById } from "@/mock/categories";
import { notFound } from "next/navigation";

export default async function Categoria({ params }: { params: { idCategoria: string } }) {
  const id = Number(params.idCategoria);
  const cat = getCategoryById(id); 
  const title = cat?.name ?? `Categoría #${id}`;

  if (Number.isNaN(id)) notFound();

  let all: Product[] = [];
  try {
    all = await getProductsByCategoryId(id); 
  } catch (err) {
    console.error("getProductsByCategoryId:", err);
  }

  const products = all.filter(p => Number(p.categoryId) === id); 

  return (
    <div className="bg-custom-medium">
    <section className="bg-custom-medium p-2 mt-28">
      
      <h1 className="text-3xl font-poppins text-custom-ultralight p-6">
        Categoría: {title}        
      </h1>

      {products.length === 0 ? (
        <p className="text-custom-ultralight font-poppins p-12">No hay productos en esta categoría</p>
      ) : (
        <ul className="bg-custom-medium grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6 mb-32">
          {products.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} /> 
            </li>
          ))}
        </ul>
      )}
    </section>
    </div>
  );
}



