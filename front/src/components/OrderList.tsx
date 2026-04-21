"use client";
import { useAuth } from "@/app/contexto/AuthContext";
import { getAllOrders } from "@/services/orders.services";
import { useEffect, useState} from "react";
import type { Order } from "@/interfaces/order.interface";
import Image from "next/image";
import Link from "next/link";

export default function OrderList() {
  const { dataUser } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  const handleGetAllOrders = async () => {
    if(dataUser?.token) {
      const orders = await getAllOrders(dataUser?.token)
      setOrders(orders)
    }
  }

  useEffect(() => {
    if(dataUser?.token) {
      handleGetAllOrders()
    }
  },[dataUser])

   if (orders.length === 0) return (
    <div className="flex items-center justify-center bg-custom-medium">
    <p className="font-poppins text-custom-ultralight mt-30 mb-30 mx-10">No tenés órdenes todavía:</p>
             <Link
             href="/"
             className="rounded-xl text-sm font-poppins bg-custom-ultralight text-custom-dark hover:bg-blue-400 px-4 py-2"
             >
             Ir a los productos
             </Link>
             </div>
  );
  
  return (
    <div>
    <h1 className="text-3xl font-poppins text-custom-ultralight bg-custom-medium py-2 px-6 mb-3 text-center">Mis compras</h1>
    <ul className="space-y-3">
      {orders.map((o, index) => (
        <li key={o.id} className="rounded-xl border p-4 bg-custom-light">
          <p className="font-roboto">Número de orden: {o.id}</p>
          <p className="font-roboto">Pedido de {dataUser?.user.name} número: {index + 1}</p>
          <p className="text-sm text-custom-ultralight">
            {new Date(o.date).toLocaleString("es-AR")}
          </p>
          <p className="text-sm mt-1 text-custom-ultralight">Estado: {o.status === "approved" ? "aprobado" : "cancelado"}</p>
       <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-2 mt-4">
         {o.products.map((p: any) => (
          <Image
            key={p.id}
            src={p.image}
            alt={p.name}
            width={48}
            height={48}
            className="h-12 w-12 rounded object-cover border"
          />
        ))}
      </div>
        </li>
      ))}
    </ul>
    </div>
  );
}
