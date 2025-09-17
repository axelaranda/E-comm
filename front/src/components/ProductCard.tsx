"use client"
import {Product} from "@/interfaces/product.interface";
import Image from "next/image";
import { useCart } from "@/app/context/CartContext";

interface CardProps {
    product: Product;
}

export const ProductCard = ({product}: CardProps) => {
    const {addToCart} = useCart();

    return (
                  <article key={product.name} className="border rounded-xl flex flex-col h-[420px] overflow-hidden shadow-sm bg-custom-light">
                    
                      <div className="relative h-1/2 w-full grid place-items-center">
                       <Image src={product.image} alt={`Image product ${product.name}`}
                        fill
                        className="object-contain p-3"
                        sizes="(max-width: 768px) 50vw, (max-width:1200px) 25vw, 20vw"/>
                      </div> 

                      <div className="flex-1 p-4 flex flex-col">
                         <p className="text-sm font-roboto text-custom-dark line-clamp-1">{product.name}</p>
                         <p className="text-sm font-roboto text-gray-600 mt-1 line-clamp-2">{product.description}</p>
                         <p className="text-3xl font-roboto mt-3 text-custom-dark">${product.price}</p>
                         <button
                         onClick={() => addToCart(product)}
                         className="mt-auto w-full px-5 py-2 mb-3 rounded-full bg-blue-600 text-white font-poppins hover:bg-blue-700 cursor-pointer transition"
                         type="button"
                         >
                         Agregar al carrito
                        </button> 
                      </div>
                        
                  </article>                    
        )
}


 