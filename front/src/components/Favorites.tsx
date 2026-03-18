"use client"
import { useEffect, useState } from "react"
import { Product } from "@/interfaces/product.interface"

interface FavoritesProps {product: Product}

export default function Favorites({product}: FavoritesProps) {
    const [fav, setFav] = useState(false)

    useEffect(()=> {
        if(typeof window !== "undefined") {
        const favs = JSON.parse(localStorage.getItem('favorites') || "[]")
        setFav(favs.some((p: Product) => p.id === product.id))
        }
    }, [product.id])

    const toggleFavorite = () => {
        let favs = JSON.parse(localStorage.getItem('favorites') || "[]")
        if(fav) {
            favs = favs.filter((p: Product) => p.id !== product.id)
        } else {
            favs.push(product)
        }
        localStorage.setItem('favorites', JSON.stringify(favs))
        setFav(!fav)
    }

    return (
        <button onClick={toggleFavorite} className="cursor-pointer font-roboto text-custom-ultralight">
            {fav ? '❤️ Quitar de favoritos' : '🤍 Agregar a favoritos'}
        </button>
    )
}

