"use client"
import { createContext, useEffect, useState } from "react"

interface AuthContextProps {
    dataUser: userSessionInterface | null
    setDataUser: (dataUser: userSessionInterface | null) => void
    logout: () => void
}

const AuthContext = createContext<AuthContextProps>({
    dataUser: null,
    setDataUser: () => {},
    logout: () => {},
})

export const AuthProvider = () => {

    const [dataUser, setDataUser] = useState<userSessionInterface | null>(null)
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
        setDataUser(null)
        if(typeof window !== "undefined" && window.localStorage) {
            localStorage.removeItem("userSession");
        }
    }
}



