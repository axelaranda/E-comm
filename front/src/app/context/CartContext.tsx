"use client"
import { Product } from "@/interfaces/product.interface"
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { useToast } from "@/components/ToastProvider";

interface CartContextProps {
    cartItems: Product[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    clearCart: () => void;
    getIdItems: () => number[];
    getTotal: () => number;
    getItemCount: () => number;
}

const CartContext = createContext<CartContextProps>({
    cartItems: [],
    addToCart: () => {},
    removeFromCart: () => {},
    clearCart: () => {},
    getIdItems: () => [],
    getTotal: () => 0,
    getItemCount: () => 0,
})

interface CartProviderProps {
    children: React.ReactElement;
}

export const CartProvider: React.FC<CartProviderProps> = ({children}) => {
    const {dataUser} = useAuth()
    const [cartItems, setCartItems] = useState<Product[]>([])
    const { info, success, warning, error } = useToast();

     useEffect(() => {
        if(cartItems.length > 0) {
            localStorage.setItem("cart", JSON.stringify(cartItems))
        }
     }, [cartItems])

     useEffect(() => {
        if(typeof window !== "undefined" && window.localStorage) {
            const cartData = localStorage.getItem("cart")
            if(cartData) {
                setCartItems(JSON.parse(cartData))
            }
        }
     }, [])

    const addToCart = (product: Product) => {
        if(!dataUser) {
            warning("Tenés que iniciar sesión para agregar ítems")
            return
        }
        const productExist = cartItems.some(item => item.id === product.id)
        if(productExist){
            info("El producto ya fue agregado")
            return
        }
        setCartItems((prevItems) => [...prevItems, product])
          success("Producto agregado al carrito 🎉")
          return { ok: true };
    }

    const removeFromCart = (productId: number) => {
        setCartItems((prevItems) =>
        prevItems.filter((item) => item.id !== productId))
        error("Producto eliminado del carrito")
     }

     const getTotal = () => {
        return cartItems.reduce((total, item) => total + item.price, 0)
     }

     const getItemCount = () => {
        return cartItems.length
     }

     const clearCart = () => {
        setCartItems([])
        if(typeof window !== "undefined" && window.localStorage) {
            localStorage.removeItem("cart")
        }
     }

     const getIdItems = () => {
        return cartItems.map((item) => item.id)
     }

     return(
        <CartContext.Provider value={{cartItems, addToCart, removeFromCart, getTotal, clearCart, getItemCount, getIdItems}}>
            {children}
        </CartContext.Provider>
     )
};

export const useCart = (): CartContextProps => {
    const context = useContext(CartContext)
    return context
}


