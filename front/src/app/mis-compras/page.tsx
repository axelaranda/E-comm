"use client"
import OrderList from "@/components/OrderList"
import { useAuth } from "../context/AuthContext"
import Advice from "../advice"

const MisCompras = () => {
    const {dataUser} = useAuth()

        if(!dataUser) return (
         <Advice/>
         )

    return (
        <div className="bg-custom-medium">
          <div className="mx-auto w-full md:w-1/2 lg:w-1/3 bg-custom-medium p-6">
            <h1 className="text-3xl font-poppins text-custom-light bg-custom-medium py-2 px-6 mb-3 text-center">Tus compras</h1>
                   <OrderList/>
          </div>
        </div>
    )
    
}

export default MisCompras

