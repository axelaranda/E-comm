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

  if (!productData) return <p className="font-roboto">Cargando...</p>

  const handleAddCart = () => {
       addToCart(productData)
       alert("Item agregado al carrito")
  }

  return (
    
    <section
      className="w-full max-w-5xl mx-auto rounded-full border bg-custom-ultralight shadow-sm overflow-hidden"
      aria-label={`Detalle del producto: ${productData.name}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        
        <div className="relative aspect-[4/3] md:aspect-auto md:h-80 bg-gray-50">
          
          <Image
            src={productData.image}
            alt={productData.name}
            width={200} height={300}/>
        </div>

        <div className="p-6 flex flex-col justify-center gap-3">
          <p className="text-2xl font-roboto text-gray-900">{productData.name}</p>
          <p className="text-gray-700 font-roboto leading-relaxed">{productData.description}</p>
          <p className="text-3xl font-roboto text-gray-900 mt-2">{productData.price}</p>

          
          <div className="mt-4 flex gap-3">
            <button
              className="px-5 py-2 rounded-full cursor-pointer bg-blue-600 text-white font-poppins hover:bg-blue-700 transition"
              type="button"
              onClick={handleAddCart}
            >
              Agregar al carrito
            </button>
            <button
              className="px-5 py-2 rounded-full cursor-pointer font-poppins border border-gray-300 text-white bg-green-600 hover:bg-green-700 transition"
              type="button"
            >
              Comprar ahora
            </button>
          </div>
        </div>
      </div>
    </section>
    
  );

}
 



