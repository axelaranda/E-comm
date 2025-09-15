"use client";
/* eslint-disable @next/next/no-img-element */
import React from "react";
import { useCart } from "../context/CartContext";
import Link from "next/link";
import { Product } from "@/interfaces/product.interface";
import { createOrder } from "@/services/orders.services";
import { useAuth } from "../context/AuthContext";

const Cart = () => {
  const {
    cartItems,
    clearCart,
    getItemCount,
    getTotal,
    getIdItems,
    removeFromCart,
  } = useCart();

  const isEmpty = !cartItems || cartItems.length === 0;

  const {dataUser} = useAuth()

  const handleCheckOut = async() => {
    try{
       await createOrder(getIdItems(), dataUser?.token)
       clearCart()
    } catch(error) {
       
    }
  }

  const formatCurrency = (n: number) =>
    n.toLocaleString("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });

  return (
    <main className="min-h-screen bg-custom-ultralight">
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        {/* Migas + Título */}
        <nav className="text-sm text-neutral-500 font-poppins mb-3">
          <span className="hover:text-neutral-700 rounded-full cursor-pointer">Inicio</span>
          <span className="mx-2">/</span>
          <span className="text-neutral-700 rounded-full">Carrito</span>
        </nav>

        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-poppins tracking-tight text-neutral-900">Tu carrito</h1>
            <p className="text-neutral-500 font-roboto mt-1">
              {isEmpty ? "No agregaste productos todavía." : "Revisá los productos antes de pagar."}
            </p>
          </div>

          {!isEmpty && (
            <button
              type="button"
              onClick={clearCart}
              className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-poppins text-neutral-700 hover:bg-neutral-50"
            >
              Vaciar carrito
            </button>
          )}
        </div>

        {/* Grid principal */}
        <section className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista de productos */}
          <div className="lg:col-span-2">
            <div className="rounded-full border bg-white shadow-sm">
              {isEmpty ? (
                <div className="p-10 text-center">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-full border flex items-center justify-center text-neutral-400">
                    🛒
                  </div>
                  <h2 className="text-lg font-roboto text-neutral-900">Tu carrito está vacío</h2>
                  <p className="text-neutral-500 font-roboto mt-1">Sumá productos para verlos acá</p>
                  <Link
                    href="/"
                    className="inline-block mt-4 font-poppins rounded-full bg-blue-600 px-5 py-2.5 text-sm text-white hover:bg-blue-700 transition"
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

                    <h1 className="text-2xl font-roboto">
                    Tu carrito ({getItemCount()} {getItemCount() === 1 ? "producto" : "productos"})
                    </h1>


                      return (
                        <li key={item?.id} className="flex flex-col sm:flex-row gap-4 p-4">
                          <div className="w-full sm:w-32 aspect-square overflow-hidden rounded-full bg-neutral-100">
                            <img
                              src={item?.image || item?.image || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop"}
                              alt={item?.name || "Producto"}
                              className="h-full w-full object-cover"
                            />
                          </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4">
                         <div>
                          <h3 className="text-base font-roboto text-neutral-900">
                            {item.name}
                                  </h3>

      {/* Mostramos descripción si existe */}
                        {item.description && (
                             <p className="text-sm text-neutral-500 font-roboto line-clamp-2">
                            {item.description}
                              </p>
                            )}
      {/* Si preferís mostrar la categoría: */}
      {/* <p className="text-xs text-neutral-400">Cat #{item.categoryId}</p> */}
                            </div>

                              <button
                                type="button"
                                onClick={() => removeFromCart(item?.id)}
                                className="text-sm font-roboto text-white bg-red-500 hover:bg-red-600 transition"
                                aria-label="Quitar producto"
                              >
                                &times;
                              </button>
                            </div>

                            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              {/* Cantidad (solo visual mientras no haya acciones para +/-) */}
                              <div className="inline-flex items-center rounded-full border bg-white px-3 py-1.5 text-sm">
                                <span className="text-neutral-500">Cantidad:</span>
                                <span className="ml-2 text-neutral-900">{qty}</span>
                              </div>

                              <div className="text-right font-roboto sm:text-left">
                                <p className="text-sm text-neutral-500">
                                  {formatCurrency(price)} c/u
                                </p>
                                <p className="text-lg text-neutral-900">
                                  {formatCurrency(lineTotal)}
                                </p>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Acciones lista */}
                  <div className="flex items-center justify-between gap-3 p-4 border-t bg-neutral-50/50">
                    <Link
                      href="/"
                      className="rounded-full text-sm font-poppins bg-green-500 text-white hover:bg-green-600 underline-offset-4 hover:underline"
                    >
                      Seguir comprando
                    </Link>

                    <button
                      type="button"
                      onClick={clearCart}
                      className="rounded-full border border-neutral-300 font-poppins bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
                    >
                      Vaciar carrito
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Resumen del pedido */}
          <aside className="lg:col-span-1">
            <div className="sticky top-6 space-y-4">
              <div className="rounded-full border bg-white p-4 shadow-sm">
                <h2 className="text-sm font-roboto text-neutral-900">Resumen</h2>

                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-neutral-500 font-roboto">Subtotal</dt>
                    <dd className="text-neutral-900">
                      {formatCurrency(getTotal())}
                    </dd>
                  </div>

                  {/* Envío y descuentos son placeholders visuales; ajustá según tu negocio */}
                  <div className="flex items-center justify-between">
                    <dt className="text-neutral-500">Envío</dt>
                    <dd className="text-emerald-600 font-medium">Gratis</dd>
                  </div>

                  <div className="flex items-center justify-between">
                    <dt className="text-neutral-500">Descuentos</dt>
                    <dd className="text-emerald-600">- {formatCurrency(0)}</dd>
                  </div>

                  <div className="h-px bg-neutral-100 my-2" />

                  <div className="flex items-center font-roboto ruounded-full justify-between">
                    <dt className="text-neutral-900">Total</dt>
                    <dd className="text-neutral-900">
                      {formatCurrency(getTotal())}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleCheckOut}
                  className="mt-4 w-full rounded-full font-poppins bg-green-500 px-4 py-3 text-sm text-white shadow-sm hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99] transition"
                >
                  {!dataUser ? "Ingresá para comprar" : "Finalizar compra"}
                </button>

              </div>

              {/* Beneficios */}
              <div className="rounded-full border bg-white p-4 shadow-sm">
                <ul className="grid grid-cols-1 gap-3 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border text-xs">
                      ✓
                    </span>
                    <div>
                      <p className="font-medium font-roboto text-neutral-900">Envíos a todo el país</p>
                      <p className="text-neutral-500 font-roboto">Llega entre 2 y 5 días hábiles</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-roboto inline-flex h-5 w-5 items-center justify-center rounded-full border text-xs">
                      ✓
                    </span>
                    <div>
                      <p className="font-medium font-roboto text-neutral-900">Devoluciones fáciles</p>
                      <p className="text-neutral-500 font-roboto">Tenés 10 días desde que lo recibís</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border text-xs">
                      ✓
                    </span>
                    <div>
                      <p className="font-medium text-neutral-900 font-roboto">Pagos 100% seguros</p>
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

export default Cart;
