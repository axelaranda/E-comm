"use client"
import { useAuth } from "@/app/context/AuthContext";
import { Order } from "@/interfaces/orderInterface";
import { getAllOrders } from "@/services/orders.services";
import { useEffect, useState } from "react";

function OrderList() {
    const [orders, setOrders] = useState<Order[]>([])
    const {dataUser} = useAuth()
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchOrders = async () => {
           if (!dataUser?.token) {
            setOrders([])
            return
           }
           setIsLoading(true)
           setError(null)

           try{
            const ordersResponse = await getAllOrders(dataUser?.token)
            setOrders(ordersResponse)
           } catch (err) {
            console.error("Error al traer información", err)
            setError("Ups, no pudimos cargar esa información")
            setOrders([])
           } finally{
            setIsLoading(false)
           }
        }   

        fetchOrders()
    }, [dataUser?.token])

    return <div>OrderList</div>
}

export default OrderList

