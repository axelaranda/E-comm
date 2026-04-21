"use client"
import { useEffect, useState } from "react"
import { Product } from "@/interfaces/product.interface"
import { useAuth } from "@/app/contexto/AuthContext"
import { useToast } from "./ToastProvider"

interface FavoritesProps {product: Product}

export default function Favorites({product}: FavoritesProps) {
    const [fav, setFav] = useState(false)
    const {dataUser} = useAuth()
    const {warning, success} = useToast()
    const key = `favorites_${dataUser?.user.id}`

    useEffect(()=> {
        if(typeof window !== "undefined") {
            if(dataUser) {
        const favs = JSON.parse(localStorage.getItem(key) || "[]")
        setFav(favs.some((p: Product) => p.id === product.id))
        }
      }
    }, [product.id, dataUser])

    const toggleFavorite = () => {
        if(!dataUser) {
            warning("Tenés que iniciar sesión para agregar favoritos")
            return
        }
        let favs = JSON.parse(localStorage.getItem(key) || "[]")
        if(fav) {
            favs = favs.filter((p: Product) => p.id !== product.id)
            localStorage.setItem(key, JSON.stringify(favs))
            setFav(false)
            success("Producto emilinado de favoritos 🤍")
        } else {
            favs.push(product)
            localStorage.setItem(key, JSON.stringify(favs))
            setFav(true)
            success('Producto agregado a favoritos ❤️')
        }
    }

    return (
        <button onClick={toggleFavorite} className="cursor-pointer font-roboto text-custom-ultralight">
            {fav ? '❤️ Quitar de favoritos' : '🤍 Agregar a favoritos'}
        </button>
    )
}

