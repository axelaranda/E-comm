"use client"
import { useEffect, useState } from "react"
import { Product } from "@/interfaces/product.interface"
import Link from "next/link"

export default function Favoritos() {
   const [favorites, setFavorites] = useState<Product[]>([])

   useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]")
    if(Array.isArray(favs)) {
        setFavorites(favs)
    } else {
    setFavorites([])
    }
   },[])

   if(favorites.length === 0) {

    return (
    <div className="flex items-center justify-center bg-custom-medium">
       <p className="font-poppins text-custom-ultralight mt-70 mb-70 mx-10">No tenés favoritos todavía:</p>

                 <div className="text-center bg-custom-medium">
                   <Link
                      href="/"
                      className="mt-4 font-poppins rounded-xl bg-custom-ultralight px-5 py-2.5 text-sm text-custom-dark hover:bg-blue-400 transition mb-30"
                    >
                      Ir a los productos
                    </Link>
                </div>
        </div>
    )
   }

   return (
    <div>
        <h1 className="text-custom-ultralight font-poppins">Tus favoritos</h1>
        {favorites.map((p) => (
            <div key={p.id}>
              <p>{p.name}</p>
              <img src={p.image} alt={p.name}/>
              <p>${p.price}</p>
            </div>
        ))}
    </div>
   )
}
