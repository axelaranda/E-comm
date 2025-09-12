/* eslint-disable @typescript-eslint/no-explicit-any */
import { Product } from "@/interfaces/product.interface";

export const getAllProducts = async() => {
  try {
    const res = await fetch("http://localhost:3000/products", {
      method: "GET"
    });
    if (!res.ok) {
      throw new Error(`Error HTTP: ${res.status}`);
    }
    const products: Product[] = await res.json();
    return products;
  } catch (error: any) {
    console.error("Error en fetch getAllProducts:", error);
    throw new Error(error.message || "Error desconocido");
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
