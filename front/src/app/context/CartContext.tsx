"use client"
import { Product } from "@/interfaces/product.interface"
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { useToast } from "@/components/ToastProvider";
import { CartContextProps } from "@/interfaces/cart.interface";
import { useRouter } from "next/navigation";
import { postOrder } from "@/services/pay.services";

const CartContext = createContext<CartContextProps>({
    cartItems: [],
    addToCart: () => {},
    handleAdd: async() => {},
    removeFromCart: () => {},
    clearCart: () => {},
    getTotal: () => 0,
    payment: async() => {},
    isPaying: false,
    addingId: null,
})

interface CartProviderProps {children: React.ReactElement}

export const CartProvider: React.FC<CartProviderProps> = ({children}) => {
    const {dataUser} = useAuth()
    const [cartItems, setCartItems] = useState<Product[]>([])
    const { info, success, warning, error } = useToast();
    const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
    const [isPaying, setIsPaying] = useState(false);
    const router = useRouter();
    const isEmpty = !cartItems || cartItems.length === 0;
    const [addingId, setAddingId] = useState<number | null>(null)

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

    const handleAdd = async (product: Product) => {
        if(addingId === product.id) return
        setAddingId(product.id)
        await new Promise((r) => setTimeout(r, 800))
        await addToCart(product)
        setAddingId(null)
    }

    const removeFromCart = (productId: number) => {
        setCartItems((prevItems) =>
        prevItems.filter((item) => item.id !== productId))
        error("Producto eliminado del carrito")
     }

     const getTotal = () => {
        return cartItems.reduce((total, item) => total + item.price, 0)
     }

     const clearCart = () => {
        setCartItems([])
        if(typeof window !== "undefined" && window.localStorage) {
            localStorage.removeItem("cart")
        }
     }

     const payment = async () => {
       if (!dataUser) return;         
       if (isEmpty) return;           
       setIsPaying(true);              
       try {
         await sleep(2000);
         await postOrder(cartItems, dataUser); 
         clearCart();                         
         router.replace("/mis-compras");       
       } finally {
         setIsPaying(false);
       }
       success("¡Felicidades, compra finalizada con éxito!")
       };

     return(
        <CartContext.Provider value={{cartItems, addToCart, handleAdd, removeFromCart, getTotal, clearCart, payment, isPaying, addingId}}>
            {children}
        </CartContext.Provider>
     )
};

export const useCart = (): CartContextProps => {
    const context = useContext(CartContext)
    return context
}


