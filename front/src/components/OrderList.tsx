"use client"
import { useAuth } from "@/app/context/AuthContext";
import { Order } from "@/interfaces/orderInterface";
import { getAllOrders } from "@/services/orders.services";
import Link from "next/link";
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

    return (
  <main className="mx-auto w-full max-w-4xl px-4 border border rounded-xl">
    {dataUser && isLoading ? (
      <div className="rounded-xl border p-6 text-gray-700">Cargando órdenes…</div>
    ) : error ? (
      <div className="rounded-xl border p-6 text-red-600">{error}</div>
    ) : orders.length === 0 ? (
      <div className="flex flex-col items-center justify-center rounded-xl border p-8">
        <div className="mb-4 h-16 w-16 rounded-xl border flex items-center justify-center">
          
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-10 w-10" fill="currentColor">
            <path d="M7 18a2 2 0 100 4 2 2 0 000-4zm10 0a2 2 0 100 4 2 2 0 000-4zM7.16 14.26l-.03.01L6.1 10h11.45c.75 0 1.41-.41 1.75-1.03l3.24-5.9a1 1 0 10-1.75-.94L16.91 8H5.21L4.27 4H1a1 1 0 100 2h2.03l2.3 8.5c.21.77.91 1.5 1.83 1.5H19a1 1 0 100-2H7.84c-.31 0-.6-.2-.68-.24z" />
          </svg>
        </div>
        <h2 className="text-lg font-roboto text-custom-dark">No tenés órdenes todavía</h2>
        <p className="text-custom-dark font-roboto mt-1">Cuando compres algo, lo vas a ver acá</p>
      </div>
    ) : (
      <div className="space-y-4">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-poppins">Tus órdenes</h1>
          <span className="text-sm text-gray-500">
            {orders.length} {orders.length === 1 ? "orden" : "órdenes"}
          </span>
        </header>

        <ul className="rounded-xl border bg-white divide-y">
          {orders.map((o: any, idx: number) => {
            const id = String(o?.id ?? o?._id ?? idx);
            const created = o?.createdAt ?? o?.date ?? Date.now();
            const status = o?.status ?? o?.state ?? "—";
            const total = Number(o?.total ?? o?.amount ?? 0);
            const itemsCount = Array.isArray(o?.items)
              ? o.items.reduce((a: number, it: any) => a + (Number(it?.quantity ?? 1) || 0), 0)
              : Number(o?.itemsCount ?? 0);

            return (
              <li key={id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-roboto">Orden #{id}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(created).toLocaleString("es-AR")}
                  </p>
                  {itemsCount ? (
                    <p className="text-xs text-gray-500 mt-1">
                      {itemsCount} {itemsCount === 1 ? "ítem" : "ítems"}
                    </p>
                  ) : null}
                </div>
                <div className="text-right">
                  <span className="inline-block rounded-xl border px-2 py-0.5 text-xs text-gray-700 bg-gray-50">
                    {status}
                  </span>
                  <p className="font-roboto mt-2">
                    {total.toLocaleString("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 })}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    )}
  </main>
);

}

export default OrderList

