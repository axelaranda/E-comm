"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import type { Product } from "@/interfaces/product.interface";

export default function CategoryCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

    return (
        <section>
                  <article key={product.name} className="border rounded-xl flex flex-col h-[420px] overflow-hidden shadow-sm bg-custom-light">
                    
                      <div className="relative h-1/2 w-full">
                       
                       <Image src={product.image} alt={`Image product ${product.name}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, (max-width:1200px) 25vw, 20vw"/>

                           <Link
                           href={`/product/${encodeURIComponent(String(product.id))}`}
                           aria-label={`Ver ${product.name}`}
                           className="absolute inset-0 z-10 cursor-pointer"
                            >
                            <span className="sr-only">Ver{product.name}</span>
                           </Link>
                        
                      </div> 

                      <div className="flex-1 p-4 flex flex-col">
                         <p className="text-sm font-roboto text-custom-dark line-clamp-1">{product.name}</p>
                         <p className="text-sm font-roboto text-gray-600 mt-1 line-clamp-2">{product.description}</p>
                         <p className="text-3xl font-roboto mt-3 text-custom-dark">${product.price}</p>
                         <button
                         onClick={() => addToCart(product)}
                         className="mt-auto w-full px-5 py-2 mb-3 rounded-xl bg-custom-ultralight text-custom-dark font-poppins hover:bg-blue-400 cursor-pointer transition"
                         type="button"
                         >
                         Agregar al carrito
                        </button> 
                      </div>
                        
                  </article>     
           </section>            
        )
}


