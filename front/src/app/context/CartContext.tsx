"use client"
import { Product } from "@/interfaces/product.interface"
import { createContext, useState } from "react";

interface CartContextProps {
    cartItems: Product[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    isInCart: (productId: number) => void;
    getTotal: () => void;
    getItemCount: () => number;
}

const CartContext = createContext<CartContextProps>({
    cartItems: [],
    addToCart: () => {},
    removeFromCart: () => {},
    isInCart: () => {},
    getTotal: () => {},
    getItemCount: () => 0,
})

interface CartProviderProps {
    children: React.ReactElement;
}

export const CartProvider: React.FC<CartProviderProps> = ({children}) => {
    const [cartItems, setCartItems] = useState<Product[]>([])
    cont addToCart = (product: Product) => {
        const productExist = cartItems.some(item => item.id === product.id)
        if(productExist){
            alert("El producto ya fue agregado")
        }
    }
};

