"use client";
import { getProductById } from "@/services/products.services";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Product } from "@/interfaces/product.interface";
import ProductDetailCard from "@/components/ProductDetailCard";

export default function Producto() {
  const params = useParams<{ idProducto: string }>()
  const [productData, setProductData] = useState<Product | null>(null)

  useEffect(() => {
    const fetchProductById = async () => {
    const product = await getProductById(params.idProducto as string);
    setProductData(product)
    };
    fetchProductById()
  }, [params.idProducto]);

  if (!productData) return <p className="font-poppins text-custom-ultralight bg-custom-medium p-12">Cargando...</p>

  return (
    <ProductDetailCard product={productData}/>
  );

}
 



