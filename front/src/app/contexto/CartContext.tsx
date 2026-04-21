"use client"
import { Product } from "@/interfaces/product.interface"
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { useToast } from "@/components/ToastProvider";
import { CartContextProps } from "@/interfaces/cart.interface";
import { useRouter } from "next/navigation";
import { postOrder } from "@/services/pay.services";
import { useRef } from "react";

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
    const isFirstLoad = useRef(true)

    useEffect(() => {
        if (!dataUser?.user.id) { 
            setCartItems([]) 
            return
        }
        const key = `cart_${dataUser.user.id}`
        const cartData = localStorage.getItem(key)
        if (cartData) {
           try { setCartItems(JSON.parse(cartData))
           } catch {
                setCartItems([])
            }        
        } else {
            setCartItems([])
        }
    }, [dataUser])

    useEffect(() => {
       if (!dataUser?.user.id) return
       if (isFirstLoad.current) {
        isFirstLoad.current = false;
        return;
      }
      const key = `cart_${dataUser.user.id}`
      localStorage.setItem(key, JSON.stringify(cartItems))
    }, [cartItems, dataUser])

    const addToCart = (product: Product) => {
        try {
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
    } catch(err) {
        error("No pudimos agregar el producto. Intentá de nuevo")
    }
    }

    const handleAdd = async (product: Product) => {
        if(addingId === product.id) return
        setAddingId(product.id)
        await new Promise((r) => setTimeout(r, 800))
        await addToCart(product)
        setAddingId(null)
    }

    const removeFromCart = (productId: number) => {
        try {
        const resultado = confirm("¿Estás seguro de que querés eliminar esto?")
        if(resultado === true) {
        setCartItems((prevItems) =>
        prevItems.filter((item) => item.id !== productId))
        success("Producto eliminado del carrito")
       }
     } catch(err) {
        error("No pudimos eliminar el producto. Intentá de nuevo")
     }
    }

     const getTotal = () => {
        return cartItems.reduce((total, item) => total + item.price, 0)
     }

     const clearCart = (showToast = true) => {
        try {
        const resultado = confirm("¿Estás seguro de que querés vaciar tu carrito?")
        if(resultado === true) {
        setCartItems([])
         if (dataUser?.user.id) {
           const key = `cart_${dataUser.user.id}`
           localStorage.removeItem(key)
     }
         if(showToast) {
        success("Carrito vaciado con éxito")
         }
        }
      } catch(err) {
        error("No pudimos vaciar el carrito. Intentá de nuevo")
      }
     }

     const payment = async () => {
       try {
       if (!dataUser) return;         
       if (isEmpty) return;           
       setIsPaying(true);              
       try {
         await sleep(2000);
         await postOrder(cartItems, dataUser); 
         clearCart(false);                         
         router.replace("/mis-compras");       
       } finally {
         setIsPaying(false);
       }
       success("¡Felicidades, compra finalizada con éxito!")
       } catch(err) {
        error("No pudimos procesar el pago. Intentá ded nuevo")
       }
       }

     return(
        <CartContext.Provider value={{cartItems, addToCart, handleAdd, removeFromCart, getTotal, clearCart, payment, isPaying, addingId}}>
            {children}
        </CartContext.Provider>
     )
}

export const useCart = (): CartContextProps => {
    const context = useContext(CartContext)
    return context
}


