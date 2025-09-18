"use client";
import { getProductById } from "@/services/products.services";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Product } from "@/interfaces/product.interface";
import Image from "next/image";
import { useCart } from "@/app/context/CartContext";

export default function ProductDetail() {
  const params = useParams()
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

    <article className="bg-custom-ultralight grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6">
    <section
      className="border rounded-xl flex flex-col h-[420px] overflow-hidden shadow-sm bg-custom-light"
      aria-label={`Detalle del producto: ${productData.name}`}
    >
      
        
        <div className="relative h-1/2 w-full grid place-items-center">
          
          <Image
            src={productData.image}
            alt={productData.name}
             fill
             className="object-contain p-3"
             sizes="(max-width: 768px) 50vw, (max-width:1200px) 25vw, 20vw"/>
        </div>

        <div className="flex-1 p-4 flex flex-col">
          <p className="text-sm font-roboto text-custom-dark line-clamp-1">{productData.name}</p>
          <p className="text-sm font-roboto text-gray-600 mt-1 line-clamp-2">{productData.description}</p>
          <p className="text-3xl font-roboto mt-3 text-custom-dark">{productData.price}</p>

                <button
                   onClick={() => addToCart(productData)}
                   className="mt-auto w-full px-5 py-2 mb-3 rounded-full bg-blue-600 text-white font-poppins hover:bg-blue-700 cursor-pointer transition"
                   type="button"
                   >
                   Agregar al carrito
                </button> 
        </div>
      
    </section>
    </article>
    
  );

}
 



