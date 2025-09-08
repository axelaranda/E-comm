/* eslint-disable @typescript-eslint/no-explicit-any */
import { Product } from "@/interfaces/product.interface";

export const getAllProducts = async() => {
    try {
        const res = await fetch(`http://localhost:3000/products`,{
            method: "GET"
        });
        const products: Product[] = await res.json();
        return products;
    } catch (error: any) {
        throw new Error (error);
    }
};



