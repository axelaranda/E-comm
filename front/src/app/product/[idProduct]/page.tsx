"use client";
import { getProductById } from "@/services/products.services";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Product } from "@/interfaces/product.interface";
import Image from "next/image";
import { useCart } from "@/app/context/CartContext";

export default function ProductDetail() {
  const params = useParams<{ idProduct: string }>()
  const [productData, setProductData] = useState<Product | null>(null)
  const {addToCart} = useCart()

  useEffect(() => {
    console.log(params.idProduct)
    const fetchProductById = async () => {
      const product = await getProductById(params.idProduct as string);
      setProductData(product)
    };
    fetchProductById()
  }, [params.idProduct]);

  if (!productData) return <p className="font-roboto text-custom-dark bg-custom-ultralight p-3">Cargando...</p>


  return (

    <article className="bg-custom-medium min-h-screen flex items-center justify-center">
    <section
      className="border rounded-xl flex flex-col h-[700px] w-[700px] overflow-hidden shadow-sm bg-custom-light"
      aria-label={`Detalle del producto: ${productData.name}`}
    >
      
        
        <div className="relative h-1/2 w-full">
          
          <Image
            src={productData.image}
            alt={productData.name}
             fill
             className="object-contain p-3 bg-custom-medium"
             sizes="(max-width: 768px) 100vw, 700px"/>
        </div>

        <div className="flex-1 p-4 flex flex-col">
          <p className="text-2xl font-roboto text-custom-dark line-clamp-1">{productData.name}</p>
          <p className="text-xl font-roboto text-gray-600 mt-1 line-clamp-2">{productData.description}</p>
          <p className="text-3xl font-roboto mt-3 text-custom-dark">{productData.price}</p>

                <button
                   onClick={() => addToCart(productData)}
                   className="mt-auto w-full px-5 py-2 mb-3 rounded-xl bg-custom-ultralight text-custom-dark font-poppins hover:bg-blue-400 cursor-pointer transition"
                   type="button"
                   >
                   Agregar al carrito
                </button> 
        </div>
      
    </section>
    </article>
    
  );

}
 



