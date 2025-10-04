"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "../context/AuthContext";

type PaymentMethod = "card" | "mercadopago" | "binance";

const fmtARS = (n: number) =>
  n.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  });

export default function PagoPage() {
  const router = useRouter();
  const qs = useSearchParams();

  const total = useMemo(() => Number(qs.get("total") ?? 0), [qs]);

  const [method, setMethod] = useState<PaymentMethod>("card");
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

  useEffect(() => {
    if (!total || Number.isNaN(total) || total <= 0) {
    }
  }, [total]);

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
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || "Error de pago con tarjeta");
      setSuccess("Pago aprobado 🎉");
      router.push("/checkout/exito");
    } catch (e: any) {
      setError(e?.message || "No se pudo procesar el pago");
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
      const j = await r.json();
      if (!r.ok) throw new Error(j?.message || "No se pudo iniciar Mercado Pago");
      window.location.href = j.init_point || j.sandbox_init_point || j.redirectUrl;
    } catch (e: any) {
      setError(e?.message || "No se pudo iniciar Mercado Pago");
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
      const j = await r.json();
      if (!r.ok) throw new Error(j?.message || "No se pudo iniciar Binance Pay");

      if (j.checkoutUrl) {
        window.location.href = j.checkoutUrl;
      } else if (j.qrContent) {
        router.push(`/checkout/binance?qr=${encodeURIComponent(j.qrContent)}`);
      } else {
        setSuccess("Solicitud enviada. Esperando confirmación…");
      }
    } catch (e: any) {
      setError(e?.message || "No se pudo iniciar Binance Pay");
    } finally {
      setLoading(false);
    }
  }

  const MethodCard: React.FC<{
    id: PaymentMethod;
    title: string;
    subtitle?: string;
    children?: React.ReactNode;
  }> = ({ id, title, subtitle, children }) => (
    <div
      className={`rounded-xl border p-4 sm:p-6 transition shadow-sm bg-custom-light text-custom-dark ${
        method === id ? "ring-2 ring-blue-600" : "hover:border-blue-300"
      }`}
    >
      <label className="flex items-start gap-3 cursor-pointer select-none">
        <input
          type="radio"
          name="payment-method"
          className="mt-1"
          checked={method === id}
          onChange={() => setMethod(id)}
        />
        <div>
          <div className="font-poppins text-lg">{title}</div>
          {subtitle && <div className="text-sm text-gray-600">{subtitle}</div>}
        </div>
      </label>
      {method === id && children && <div className="mt-4 font-roboto">{children}</div>}
    </div>
  );

  return (
    <div className="min-h-[calc(100dvh-80px)] bg-custom-medium py-8 px-4">
      <div className="mx-auto grid w-full max-w-6xl gap-6 md:grid-cols-[2fr_1fr]">
        <section className="space-y-4">
          <h1 className="text-3xl font-poppins text-custom-dark">Finalizar compra</h1>
          <p className="text-sm text-gray-700 font-roboto">Elegí tu medio de pago</p>

          <MethodCard id="card" title="Tarjeta de crédito/debito" subtitle="Visa o Mastercard">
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
                  maxLength={4}
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="***"
                  value={card.cvv}
                  onChange={(e) => setCard((s) => ({ ...s, cvv: e.target.value.replace(/\D/g, "").slice(0,4) }))}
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
              {loading ? "Procesando…" : `Pagar ${fmtARS(total)}`}
            </button>
          </MethodCard>

          <MethodCard id="mercadopago" title="Mercado Pago" subtitle="Tarjeta, débito, dinero en cuenta, efectivo">
            <p className="text-sm text-gray-700">
              Serás redirigido a Mercado Pago para completar el pago de forma segura
            </p>
            <button
              disabled={loading}
              onClick={payWithMercadoPago}
              className="mt-4 w-full rounded-xl bg-[#009ee3] px-4 py-2 font-poppins text-custom-dark hover:opacity-90 disabled:opacity-60"
            >
              {loading ? "Redirigiendo…" : `Pagar con Mercado Pago (${fmtARS(total)})`}
            </button>
          </MethodCard>

          <MethodCard id="binance" title="Binance" subtitle="Pagá en USDT, BTC u otras criptos">
            <p className="text-sm text-gray-700">
              Crearemos una orden en Binance
            </p>
            <button
              disabled={loading}
              onClick={payWithBinance}
              className="mt-4 w-full rounded-xl bg-yellow-400 px-4 py-2 font-poppins text-black hover:brightness-95 disabled:opacity-60"
            >
              {loading ? "Creando orden…" : `Pagar con Binance`}
            </button>
          </MethodCard>

          {error && (
            <div className="rounded-xl border border-red-300 bg-red-50 p-3 text-red-700">
              {error}
            </div>
          )}
          {success && (
            <div className="rounded-xl border border-green-300 bg-green-50 p-3 text-green-700">
              {success}
            </div>
          )}
        </section>

        <aside className="h-fit rounded-xl border bg-custom-light p-4 sm:p-6 text-custom-dark shadow-sm">
          <h2 className="font-poppins text-lg">Resumen</h2>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{fmtARS(total)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Envío</span>
              <span>{fmtARS(0)}</span>
            </div>
            <div className="flex items-center justify-between border-t pt-2 font-medium">
              <span>Total</span>
              <span>{fmtARS(total)}</span>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-600">
            Al continuar, aceptás nuestros Términos y Condiciones y Política de Privacidad
          </div>
        </aside>
      </div>
    </div>
  );
}
