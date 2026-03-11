"use client"
import { userSessionInterface } from "@/interfaces/userSession.interface"
import { createContext, useContext, useEffect, useState } from "react"
import { useCart } from "./CartContext"
import { AuthContextProps } from "@/interfaces/auth.interface"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ToastProvider"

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
    const {success} = useToast()

    useEffect(() => {
        if(dataUser) {
            localStorage.setItem("userSession", JSON.stringify(dataUser))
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
        router.replace("/")
        setDataUser(null)
        clearCart()
        if(typeof window !== "undefined" && window.localStorage) {
            localStorage.removeItem("userSession");
        }
        success("Sesión cerrada exitosamente")
    }

    return(
        <AuthContext.Provider
        value={{dataUser, setDataUser, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)

