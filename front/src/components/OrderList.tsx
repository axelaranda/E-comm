"use client";
import { useAuth } from "@/app/context/AuthContext";
import { getAllOrders } from "@/services/orders.services";
import { useEffect, useState } from "react";
import type { Order } from "@/interfaces/orderInterface";
import Image from "next/image";
import Link from "next/link";

export default function OrderList() {
  const { dataUser } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!dataUser?.token) return;
    setLoading(true);
    setError("");
    getAllOrders(dataUser.token)
      .then(setOrders)
      .catch(() => setError("Ups, no pudimos cargar las órdenes"))
      .finally(() => setLoading(false));
  }, [dataUser?.token]);

  if (loading) return <p>Cargando órdenes…</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (orders.length === 0) return (
    <div className="flex items-center justify-center">
    <p className="font-poppins mx-2 text-custom-dark">No tenés órdenes todavía:</p>
             <Link
             href="/"
             className="rounded-xl text-sm font-poppins bg-custom-ultralight text-custom-dark hover:bg-blue-400 px-4 py-2"
             >
             Ir a los productos
             </Link>
             </div>
  );
  
  return (
    <ul className="space-y-3">
      {orders.map((o, index) => (
        <li key={o.id} className="rounded-xl border p-4 bg-custom-ultralight">
          <p className="font-roboto">Orden #{index + 1}</p>
          <p className="text-sm text-gray-500">
            {new Date(o.date).toLocaleString("es-AR")}
          </p>
          <p className="text-sm mt-1">Estado: {o.status}</p>
       <div className="mt-3 flex gap-2 flex-wrap">
         {o.products.slice(0, 4).map((p) => (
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
  );
}
