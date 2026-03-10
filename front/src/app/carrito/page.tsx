"use client";
import { useCart } from "../context/CartContext";
import Link from "next/link";
import { Product } from "@/interfaces/product.interface";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import React, { useState } from "react";
import LoadProvider from "@/components/LoadProvider";
import Advice from "../advice";
import { postOrder } from "@/services/pay.services";
import { useToast } from "@/components/ToastProvider";

const Carrito = () => {
  const {
    cartItems,
    clearCart,
    getTotal,
    removeFromCart,
  } = useCart();
  const isEmpty = !cartItems || cartItems.length === 0;
  const {dataUser} = useAuth()
  const router = useRouter();
  const formatCurrency = (n: number) =>
    n.toLocaleString("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
  const [isPaying, setIsPaying] = useState(false);
  const {success} = useToast();

  const goToPayment = async () => {
  if (!dataUser) return;         
  if (isEmpty) return;           
  setIsPaying(true);              
  try {
    await sleep(2000);
    await postOrder(cartItems, dataUser); 
    clearCart();                         
    router.push("/mis-compras");       
  } finally {
    setIsPaying(false);
  }
  success("¡Felicidades, compra finalizada con éxito!")
  };

   if(!dataUser) return (
   <Advice/>
   )

  return (
    <main className="min-h-screen bg-custom-medium">
      <div className="mx-auto w-full max-w-6xl px-4 py-8">

        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-poppins tracking-tight text-custom-light">Tu carrito</h1>
            <p className="text-custom-light font-roboto mt-1">
              {isEmpty ? "No agregaste productos todavía" : "Revisá los productos antes de pagar"}
            </p>
          </div>          
        </div>
        
        <section className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="lg:col-span-2">
            <div className="rounded-xl border bg-custom-light shadow-sm">
              {isEmpty ? (
                <div className="p-10 text-center">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-xl border flex items-center justify-center text-custom-dark">   
                                 
                                 <Image
                                  src="https://cdn-icons-png.flaticon.com/512/3144/3144456.png"
                                  alt="Icono carrito"
                                  width={40}
                                  height={40}
                                  className="h-10 w-10"
                                  />
                                       
                  </div>
                  <h2 className="text-lg font-roboto text-custom-dark">Tu carrito está vacío</h2>
                  <p className="text-custom-dark font-roboto mt-1">Sumá productos para verlos acá</p>
                  <Link
                    href="/"
                    className="inline-block mt-4 font-poppins rounded-xl bg-custom-ultralight px-5 py-2.5 text-sm text-custom-dark hover:bg-blue-400 transition"
                  >
                    Ir a comprar
                  </Link>
                </div>
              ) : (
                <>
                  <ul className="divide-y">
                   {cartItems.map((item: Product) => {
                    const qty = 1; 
                    const price = Number(item.price) || 0;
                    const lineTotal = price; 

                return (
                        <li key={item?.id} className="flex flex-col sm:flex-row gap-4 p-4">
                          <div className="w-full sm:w-32 aspect-square overflow-hidden rounded-xl bg-neutral-100">
                            <Image
                              src={item?.image || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop"}
                              alt={item?.name || "Producto"}
                              width={512}
                              height={512}
                              className="h-full w-full object-cover"
                            />
                          </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4">
                         <div>
                          <h3 className="text-base font-roboto text-custom-dark">
                            {item.name}
                                  </h3>

                            {item.description && (
                             <p className="text-sm text-neutral-500 font-roboto line-clamp-2">
                            {item.description}
                              </p>
                            )}
      
                            </div>

                              <button
                                type="button"
                                onClick={() => removeFromCart(item?.id)}
                                className="text-sm font-roboto text-custom-dark bg-red-500 hover:bg-red-600 transition px-2 py-1 cursor-pointer border rounded-xl"
                              >
                                &times;
                              </button>
                            </div>

                            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                             
                              <div className="inline-flex items-center rounded-xl border font-roboto px-3 py-1.5 text-sm">
                                <span className="text-neutral-500">Cantidad:</span>
                                <span className="ml-2 text-custom-dark">{qty}</span>
                              </div>

                              <div className="text-right font-roboto sm:text-left">
                                <p className="text-sm text-neutral-500">
                                  {formatCurrency(price)} c/u
                                </p>
                                <p className="text-lg text-custom-dark">
                                  {formatCurrency(lineTotal)}
                                </p>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="flex items-center justify-between gap-3 p-4 border-t">
                    <Link
                      href="/"
                      className="inline-block mt-4 font-poppins rounded-xl bg-custom-ultralight px-5 py-2.5 text-sm text-custom-dark hover:bg-blue-400 transition"
                    >
                      Seguir comprando
                    </Link>

                    <button
                      type="button"
                      onClick={(_e) => clearCart()}
                      className="rounded-xl border border-neutral-300 font-poppins bg-red-500 px-4 py-2 text-sm text-custom-dark hover:bg-red-600 cursor-pointer"
                    >
                      Vaciar carrito
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-6 space-y-4">
              <div className="rounded-xl border bg-custom-light p-4 shadow-sm">
                <h2 className="text-sm font-roboto text-custom-dark">Resumen</h2>

                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-custom-dark font-roboto">Subtotal</dt>
                    <dd className="text-neutral-400">
                      {formatCurrency(getTotal())}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between">
                    <dt className="text-custom-dark">Envío</dt>
                    <dd className="text-custom-dark font-roboto"></dd>
                  </div>

                  <div className="flex items-center justify-between">
                    <dt className="text-custom-dark">Descuentos</dt>
                    <dd className="text-custom-dark font-roboto"></dd>
                  </div>

                  <div className="h-px bg-neutral-100 my-2" />

                  <div className="flex items-center font-roboto rounded-xl justify-between">
                    <dt className="text-custom-dark">Total</dt>
                    <dd className="text-custom-dark font-roboto">
                      {formatCurrency(getTotal())}
                    </dd>
                  </div>
                </dl>
                                 
                <button
                  type="button"
                  onClick={!dataUser ? () => router.push("/ingreso") : goToPayment}
                  disabled={dataUser ? (isEmpty || !getTotal() || isPaying) : false}
                  className="mt-4 w-full rounded-xl font-poppins bg-green-500 px-4 py-3 text-sm text-custom-dark shadow-sm cursor-pointer hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99] transition"
                >
                  {isPaying
                  ? (
                  <span className="inline-flex items-center justify-center gap-2">
                    <LoadProvider/> Procesando...
                  </span>
                  )
                  : (!dataUser ? "Ingresá para comprar" : "Finalizar compra")
                  }
                </button>

              </div>

              <div className="rounded-xl border bg-custom-light p-4 shadow-sm">
                <ul className="grid grid-cols-1 gap-3 text-sm text-custom-dark">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-xl border text-xs">
                      ✓
                    </span>
                    <div>
                      <p className="font-medium font-roboto">Envíos a todo el país</p>
                      <p className="text-neutral-500 font-roboto">Llega entre 2 y 5 días hábiles</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-roboto inline-flex h-5 w-5 items-center justify-center rounded-xl border text-xs">
                      ✓
                    </span>
                    <div>
                      <p className="font-medium font-roboto">Devoluciones fáciles</p>
                      <p className="text-neutral-500 font-roboto">Tenés 10 días desde que lo recibís</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-xl border text-xs">
                      ✓
                    </span>
                    <div>
                      <p className="font-medium font-roboto">Pagos 100% seguros</p>
                      <p className="text-neutral-500 font-roboto">Aceptamos tarjetas y transferencias</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
};

export default Carrito;
