/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";
import { getProductById } from "@/services/products.services";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Product } from "@/interfaces/product.interface";

export default function ProductDetail() {
  const params = useParams()
  const [productData, setProductData] = useState<Product>()

  useEffect(() => {
    console.log(params.idProduct)
    const fetchProductById = async () => {
      const product = await getProductById(params.idProduct as string);
      setProductData(product)
    };
    fetchProductById()
  }, [params.idProduct]);

  return (
  <div className="mx-auto w-full max-w-5xl px-4 py-8 bg-custom-ultralight">
    {!productData ? (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-pulse">
        <div className="aspect-square rounded-2xl border bg-gray-100" />
        <div>
          <div className="h-7 w-2/3 bg-gray-100 rounded mb-4" />
          <div className="h-4 w-full bg-gray-100 rounded mb-2" />
          <div className="h-4 w-5/6 bg-gray-100 rounded mb-6" />
          <div className="h-10 w-48 bg-gray-100 rounded" />
        </div>
      </div>
    ) : (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Galería */}
        <div>
          <div className="relative w-full aspect-square overflow-hidden rounded-2xl border">
            <img
              src={(productData as any)?.images?.[0] ?? (productData as any)?.image ?? "/placeholder.png"}
              alt={(productData as any)?.name ?? "Producto"}
              className="w-full h-full object-cover"
            />
          </div>

          {(productData as any)?.images?.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {(productData as any).images.slice(1, 5).map((src: string, i: number) => (
                <div key={src + i} className="relative aspect-square overflow-hidden rounded-xl border">
                  <img src={src} alt={`Vista ${i + 2}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <h1 className="text-2xl md:text-3xl font-poppins">
            {(productData as any)?.name ?? "Producto"}
          </h1>

          {(productData as any)?.description && (
            <p className="mt-3 text-gray-700 leading-relaxed">{(productData as any).description}</p>
          )}

          {(productData as any)?.price !== undefined && (
            <p className="mt-6 text-3xl font-bold tracking-tight">
              $
              {Number((productData as any).price).toLocaleString("es-AR", {
                minimumFractionDigits: 0,
              })}
            </p>
          )}

          {/* Botón Agregar al carrito */}
          <button
            className="mt-8 inline-flex items-center justify-center rounded-xl border bg-black text-white px-5 py-3 font-poppins hover:opacity-90"
            onClick={() => {
              try {
                const key = "cart";
                const current = JSON.parse(localStorage.getItem(key) || "[]");
                const id = (productData as any).id ?? (productData as any)._id;
                const idx = current.findIndex((i: any) => i.id === id);
                if (idx >= 0) current[idx].qty += 1;
                else current.push({ id, qty: 1 });
                localStorage.setItem(key, JSON.stringify(current));
                alert("¡Agregado al carrito!");
              } catch {
                alert("No se pudo agregar al carrito.");
              }
            }}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    )}
  </div>
)

}
