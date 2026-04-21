"use client"
import { Product } from "@/interfaces/product.interface";
import Image from "next/image";
import { useCart } from "@/app/contexto/CartContext";
import LoadProvider from "@/components/LoadProvider";
import Favorites from "./Favorites";

interface Props {product: Product}

export default function ProductDetailCard({product}: Props) {
    const {handleAdd, addingId} = useCart();

      return (
        <article className="bg-custom-medium min-h-dvh flex justify-center items-start pt-8 pb-38">
        <section
          className="border rounded-xl flex flex-col h-[700px] w-[700px] overflow-hidden shadow-sm bg-custom-light mt-32"
          aria-label={`Detalle del producto: ${product.name}`}
        >
          
            
            <div className="relative h-1/2 w-full">
              
              <Image
                src={product.image}
                alt={product.name}
                 fill
                 className="object-contain p-3 bg-custom-medium"
                 sizes="(max-width: 768px) 100vw, 700px"/>
            </div>
    
            <div className="flex-1 p-4 flex flex-col">
              <p className="text-2xl font-roboto text-custom-ultralight line-clamp-1">{product.name}</p>
              <p className="text-sm font-roboto text-custom-dark mt-1 line-clamp-2">{product.description}</p>
              <p className="text-3xl font-roboto mt-3 text-custom-dark">${product.price}</p>
    
                    <button
                       onClick={() => handleAdd(product)}
                       disabled={addingId === product.id}
                       className="mt-auto w-full px-5 py-2 mb-3 rounded-xl bg-custom-ultralight text-custom-dark font-poppins hover:bg-blue-400 cursor-pointer transition"
                       type="button"
                       > 
                       {addingId === product.id ? (
                       <span className="inline-flex items-center justify-center gap-2">
                        <LoadProvider/>
                        Agregando...
                       </span>
                       ) : (
                       "Agregar al carrito"
                       )}
                    </button> 

                   <Favorites product={product}/>

            </div>
          
        </section>
        </article>
        
      );

}
