"use client"
import OrderList from "@/components/OrderList"
import { useAuth } from "../context/AuthContext"
import Link from "next/link"

const Dashboard = () => {
    const {dataUser} = useAuth()

    return (
        <div className="bg-custom-medium">
          <div className="mx-auto w-full md:w-1/2 lg:w-1/3 bg-custom-medium p-6">
            <h1 className="text-3xl font-poppins text-custom-dark bg-custom-medium py-2 px-6 mb-3 text-center">Tus compras</h1>
            {!dataUser ?
                 <div className="flex flex-col"> 
                <Link 
       href="/login"
        className="inline-flex items-center justify-center
                  py-2
                  mt-4
                  mb-2
                  bg-green-600 
                  text-custom-ultralight 
                  font-poppins 
                  rounded-xl 
                  shadow-md 
                  hover:bg-green-700 
                  hover:shadow-lg 
                  transition 
                  duration-300 
                  ease-in-out
                  cursor-pointer"
       >Iniciá sesión para ver los productos que has adquirido</Link>
                </div>
       :
            <OrderList/>}
          </div>
        </div>
    )
    
}

export default Dashboard

