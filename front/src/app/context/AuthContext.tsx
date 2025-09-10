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

    }, [])
}

