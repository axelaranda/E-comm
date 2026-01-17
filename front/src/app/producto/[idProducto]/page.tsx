"use client";
import { getProductById } from "@/services/products.services";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Product } from "@/interfaces/product.interface";
import Image from "next/image";
import { useCart } from "@/app/contexto/CartContext";
import ExpandableText from "@/components/ExpandableText";
import Loader from "@/components/LoadProvider"

export default function ProductDetail() {
  const params = useParams<{ idProducto: string }>()
  const [productData, setProductData] = useState<Product | null>(null)
  const {addToCart} = useCart()
  const [isAdding, setIsAdding] = useState(false)

  useEffect(() => {
    console.log(params.idProducto)
    const fetchProductById = async () => {
      const product = await getProductById(params.idProducto as string);
      setProductData(product)
    };
    fetchProductById()
  }, [params.idProducto]);

  function waitFrames(frames = 10) {
  return new Promise<void>((resolve) => {
    let left = frames;
    const tick = () => (--left <= 0 ? resolve() : requestAnimationFrame(tick));
    requestAnimationFrame(tick);
  });
}

const handleAdd = async () => {
  if (isAdding || !productData) return;
  if (isAdding) return;
  setIsAdding(true);
  try {
    await waitFrames(10);
    await addToCart(productData); 
  } finally {
    setIsAdding(false);
  }
};

  if (!productData) return <p className="font-roboto bg-custom-medium p-6">Cargando...</p>

  return (

    <article className="bg-custom-medium min-h-dvh flex items-center justify-center items-start pt-8">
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
          <ExpandableText
          key={productData.description} 
          text={productData.description}
          initialLines={4}
          />
          <p className="text-3xl font-roboto mt-3 text-custom-dark">${productData.price}</p>

                <button
                   onClick={handleAdd}
                   disabled={isAdding}
                   className="mt-auto w-full px-5 py-2 mb-3 rounded-xl bg-custom-ultralight text-custom-dark font-poppins hover:bg-blue-400 cursor-pointer transition"
                   type="button"
                   > 
                   {isAdding ? (
                   <span className="inline-flex items-center justify-center gap-2">
                    <Loader/>
                    Agregando...
                   </span>
                   ) : (
                   "Agregar al carrito"
                   )}
                </button> 
        </div>
      
    </section>
    </article>
    
  );

}
 



