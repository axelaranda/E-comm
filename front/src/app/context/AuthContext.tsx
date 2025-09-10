"use client"
import { createContext } from "react"

interface AuthContextProps {
    dataUser: userSessionInterface | null
    setDataUser: (dataUser: userSessionInterface | null) => void
    logout: () => void
}

const AuthContext = createcontext<AuthContextProps>({
    dataUserr: null,
    setDataUser: () => {},
    logout: () => {},
})

