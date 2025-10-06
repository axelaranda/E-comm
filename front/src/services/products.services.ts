/* eslint-disable @typescript-eslint/no-explicit-any */
import { Product } from "@/interfaces/product.interface";

export const getAllProducts = async() => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
      method: "GET",
      cache: "no-store", 
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      throw new Error(`Error HTTP: ${res.status}`);
    }
    const products: Product[] = await res.json();
    return products;
  } catch (error: any) {
    throw new Error(error);
  }
};


export const getProductById = async(id: string) => {
  try {
    const allProducts = await getAllProducts();
    if (!allProducts) {
      throw new Error("No se pudo obtener la lista de productos");
    }

    const product = allProducts.find((p) => p.id.toString() === id);
    if (!product) {
      throw new Error("Producto no encontrado");
    }

    return product;
  } catch (error: any) {
    throw new Error(error.message || "Error en getProductById");
  }
};

export async function getProductsByCategoryId(categoryId: number): Promise<Product[]> {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/products?categoryId=${encodeURIComponent(String(categoryId))}`;
  const res = await fetch(url, { cache: "no-store" }); 
  if (!res.ok) throw new Error(`HTTP ${res.status} al cargar productos de la categoría ${categoryId}`);
  return res.json();
};
