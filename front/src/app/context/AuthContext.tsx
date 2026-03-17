"use client"
import { userSessionInterface } from "@/interfaces/userSession.interface"
import { createContext, useContext, useEffect, useState } from "react"
import { useCart } from "./CartContext"
import { AuthContextProps } from "@/interfaces/auth.interface"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ToastProvider"
import Cookies from "js-cookie"

const AuthContext = createContext<AuthContextProps>({
    dataUser: null,
    setDataUser: () => {},
    logout: () => {},
})

interface AuthProviderProps {
    children: React.ReactElement
}

export const AuthProvider: React.FC<AuthProviderProps> = ({children}) => {
    const [dataUser, setDataUser] = useState<userSessionInterface | null>(null)
    const {clearCart} = useCart()
    const router = useRouter()
    const {success, error} = useToast()

    useEffect(() => {
        if(dataUser) {
            localStorage.setItem("userSession", JSON.stringify(dataUser))
            Cookies.set("userSession", JSON.stringify(dataUser))
        }
    }, [dataUser])

    useEffect(() => {
    if(typeof window !== "undefined" && window.localStorage) {
    const dataUser = localStorage.getItem("userSession")
     if (dataUser) {
        setDataUser(JSON.parse(dataUser))
      } 
     }
    }, [])

    const logout = () => {
        try {
        setDataUser(null)
        clearCart()
        if(typeof window !== "undefined" && window.localStorage) {
            localStorage.removeItem("userSession");
        }
        Cookies.remove("userSession", {path:"/"})
        router.replace("/")
        success("Sesión cerrada exitosamente")
     } catch(err) {
        error("No pudimos cerrar tu sesión. Intentá de nuevo")
     }
    }

    return(
        <AuthContext.Provider
        value={{dataUser, setDataUser, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)

