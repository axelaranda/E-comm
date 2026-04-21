"use client"
import { useEffect, useState } from "react"
import { Product } from "@/interfaces/product.interface"
import Link from "next/link"
import { useAuth } from "@/app/contexto/AuthContext"

export default function Favoritos() {
   const [favorites, setFavorites] = useState<Product[]>([])
   const {dataUser} = useAuth()

   useEffect(() => {
    if(typeof window !== "undefined") {
      if(dataUser) {
        const key = `favorites_${dataUser?.user.id}`
        const favs = JSON.parse(localStorage.getItem(key) || "[]")
    if(Array.isArray(favs)) {
        setFavorites(favs)
    } else {
    setFavorites([])
    }
    } else {
      setFavorites([])
    }
   }
   },[dataUser])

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
    <div className="bg-custom-medium">
    <div className="mx-auto w-full md:w-1/2 lg:w-1/3 bg-custom-medium p-6">
        <h1 className="text-custom-ultralight font-poppins text-3xl mt-30 mb-6">Tus favoritos</h1>
        <div className="mb-32">
        {favorites.map((p) => (
          <Link key={p.id} href={`/producto/${encodeURIComponent(String(p.id))}`}>
            <div className="font-roboto text-gray-100">
              <p className="mt-6">{p.name}</p>
              <p>${p.price}</p>
              <img className="border rounded-2xl"
              src={p.image} 
              alt={p.name}
              width={250}
              height={250}
              />
            </div>
          </Link>
        ))}
        </div>
    </div>
    </div>
   )
}
