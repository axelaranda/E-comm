"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "../context/AuthContext";

type CardPayResponse = { message?: string };
type MercadoPagoInit = {
  init_point?: string;
  sandbox_init_point?: string;
  redirectUrl?: string;
  message?: string;
};
type BinanceInit = {
  checkoutUrl?: string;
  qrContent?: string;
  message?: string;
};

const fmtARS = (n: number) =>
  n.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  });

  function getErrorMessage(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (typeof e === "string") return e;
  try {
    const asObj = e as { message?: unknown };
    if (asObj && typeof asObj.message === "string") return asObj.message;
  } catch {}
  return "Ocurrió un error inesperado";
}

export default function PagoPage() {
  const router = useRouter();
  const qs = useSearchParams();

  const total = useMemo(() => Number(qs.get("total") ?? 0), [qs]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [card, setCard] = useState({
    name: "",
    number: "",
    expMonth: "",
    expYear: "",
    cvv: "",
    dni: "",
    installments: "1",
  });

  const { dataUser } = useAuth();
  useEffect(() => {
  if (!dataUser) router.replace("/");   
  }, [dataUser, router]);

  function validateCard() {
    const errs: string[] = [];
    const num = card.number.replace(/\s+/g, "");
    if (!card.name.trim()) errs.push("El nombre del titular es obligatorio");
    if (!/^\d{13,19}$/.test(num)) errs.push("Número de tarjeta inválido");
    if (!/^\d{2}$/.test(card.expMonth) || Number(card.expMonth) < 1 || Number(card.expMonth) > 12)
      errs.push("Mes de vencimiento inválido");
    if (!/^\d{2}$/.test(card.expYear)) errs.push("Año de vencimiento inválido (dos dígitos)");
    if (!/^\d{3,4}$/.test(card.cvv)) errs.push("CVV inválido");
    if (!/^\d{7,9}$/.test(card.dni)) errs.push("DNI inválido");
    return errs;
  }

  async function payWithCard() {
    const errs = validateCard();
    if (errs.length) {
      setError(errs[0]);
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/payments/card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ total, card }),
      });
      if (!res.ok) {
        const j = (await res.json().catch(() => ({}))) as CardPayResponse;
        throw new Error(j.message || "Error de pago con tarjeta");
      }
      setSuccess("Pago aprobado 🎉");
      router.push("/checkout/exito");
    } catch (e: unknown) {
      setError(getErrorMessage(e) || "No se pudo procesar el pago");
    } finally {
      setLoading(false);
    }
  }

  async function payWithMercadoPago() {
    setError(null);
    setLoading(true);
    try {
      const r = await fetch("/api/payments/mercadopago", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ total }),
      });
      const j = (await r.json()) as MercadoPagoInit;
      if (!r.ok) throw new Error(j?.message || "No se pudo iniciar Mercado Pago");
      window.location.href = j.init_point || j.sandbox_init_point || j.redirectUrl || "/";
    } catch (e: unknown) {
      setError(getErrorMessage(e) || "No se pudo iniciar Mercado Pago");
    } finally {
      setLoading(false);
    }
  }

  async function payWithBinance() {
    setError(null);
    setLoading(true);
    try {
      const r = await fetch("/api/payments/binance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ total }),
      });
      const j = (await r.json()) as BinanceInit;
      if (!r.ok) throw new Error(j?.message || "No se pudo iniciar Binance");

      if (j.checkoutUrl) {
        window.location.href = j.checkoutUrl;
      } else if (j.qrContent) {
        router.push(`/checkout/binance?qr=${encodeURIComponent(j.qrContent)}`);
      } else {
        setSuccess("Solicitud enviada. Esperando confirmación…");
      }
    } catch (e: unknown) {
      setError(getErrorMessage(e) || "No se pudo iniciar Binance");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-custom-medium">
    <article className="mx-auto w-full md:w-1/2 lg:w-1/3 bg-custom-medium p-6">
    <h1 className="text-3xl font-poppins text-custom-dark mt-3">Finalizar compra</h1>
    <p className="text-sm text-gray-700 font-roboto mb-3">Elegí tu medio de pago</p>

    <div className="flex flex-col font-roboto bg-custom-light p-6 border rounded-xl text-custom-dark">
      <h2 className="text-xl mb-3">Tarjeta crédito/débito:</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="text-sm">Titular</label>
                <input
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Nombre y apellido"
                  value={card.name}
                  onChange={(e) => setCard((s) => ({ ...s, name: e.target.value }))}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-sm">Número de tarjeta</label>
                <input
                  inputMode="numeric"
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="0000 0000 0000 0000"
                  value={card.number}
                  onChange={(e) => setCard((s) => ({ ...s, number: e.target.value }))}
                />
              </div>

              <div>
                <label className="text-sm">Mes (MM)</label>
                <input
                  inputMode="numeric"
                  maxLength={2}
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="MM"
                  value={card.expMonth}
                  onChange={(e) => setCard((s) => ({ ...s, expMonth: e.target.value.replace(/\D/g, "").slice(0,2) }))}
                />
              </div>
              <div>
                <label className="text-sm">Año (YY)</label>
                <input
                  inputMode="numeric"
                  maxLength={2}
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="YY"
                  value={card.expYear}
                  onChange={(e) => setCard((s) => ({ ...s, expYear: e.target.value.replace(/\D/g, "").slice(0,2) }))}
                />
              </div>
              <div>
                <label className="text-sm">CVV</label>
                <input
                  inputMode="numeric"
                  maxLength={3}
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="***"
                  value={card.cvv}
                  onChange={(e) => setCard((s) => ({ ...s, cvv: e.target.value.replace(/\D/g, "").slice(0,3) }))}
                />
              </div>
              <div>
                <label className="text-sm">DNI</label>
                <input
                  inputMode="numeric"
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Tu DNI"
                  value={card.dni}
                  onChange={(e) => setCard((s) => ({ ...s, dni: e.target.value.replace(/\D/g, "") }))}
                />
              </div>
              <div>
                <label className="text-sm">Cuotas</label>
                <select
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  value={card.installments}
                  onChange={(e) => setCard((s) => ({ ...s, installments: e.target.value }))}
                >
                  {["1", "3", "6", "12"].map((c) => (
                    <option key={c} value={c}>{c} cuota{c !== "1" ? "s" : ""}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              disabled={loading}
              onClick={payWithCard}
              className="mt-4 w-full rounded-xl bg-green-600 px-4 py-2 font-poppins text-custom-ultralight hover:bg-green-700 disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Procesando…" : `Pagar con tarjeta ${fmtARS(total)}`}
            </button>
            </div>
             
          <div className="flex flex-col font-roboto bg-custom-light p-6 border rounded-xl text-custom-dark">
            <h2 className="text-xl mb-3">Mercado Pago:</h2>
            <p className="text-sm text-gray-700">
              Serás redirigido a Mercado Pago para completar el pago de forma segura
            </p>
            <button
              disabled={loading}
              onClick={payWithMercadoPago}
              className="mt-4 w-full rounded-xl bg-green-600 px-4 py-2 font-poppins text-custom-ultralight hover:bg-green-700 disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Procesando…" : `Pagar con Mercado Pago ${fmtARS(total)}`}
            </button>
            </div>
     
            <div className="flex flex-col font-roboto bg-custom-light p-6 border rounded-xl text-custom-dark">
              <h2 className="text-xl mb-3">Binance:</h2>
            <p className="text-sm text-gray-700">
              Serás redirigido a Binance para completar el pago de forma segura
            </p>
            <button
              disabled={loading}
              onClick={payWithBinance}
              className="mt-4 w-full rounded-xl bg-green-600 px-4 py-2 font-poppins text-custom-ultralight hover:bg-green-700 disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Procesando…" : `Pagar con Binance ${fmtARS(total)}`}
            </button>
            </div>
    </article>
    </section>
  );
}
