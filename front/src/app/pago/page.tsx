"use client";

const fmtARS = (n: number) =>
  n.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  })

  const MOCK_TOTAL = 123456;

  export default function PagoPage() {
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
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-sm">Número de tarjeta</label>
                <input
                  inputMode="numeric"
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="0000 0000 0000 0000"
                />
              </div>

              <div>
                <label className="text-sm">Mes (MM)</label>
                <input
                  inputMode="numeric"
                  maxLength={2}
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="MM"
                />
              </div>
              <div>
                <label className="text-sm">Año (YY)</label>
                <input
                  inputMode="numeric"
                  maxLength={2}
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="YY"
                />
              </div>
              <div>
                <label className="text-sm">CVV</label>
                <input
                  inputMode="numeric"
                  maxLength={3}
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="***"
                />
              </div>
              <div>
                <label className="text-sm">DNI</label>
                <input
                  inputMode="numeric"
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Tu DNI"
                />
              </div>
              <div>
                <label className="text-sm">Cuotas</label>
                <select
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {["1", "3", "6", "12"].map((c) => (
                    <option key={c} value={c}>{c} cuota{c !== "1" ? "s" : ""}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              className="mt-4 w-full rounded-xl bg-green-600 px-4 py-2 font-poppins text-custom-ultralight hover:bg-green-700 disabled:opacity-60 cursor-pointer"
            >
              Pagar con tarjeta {fmtARS(MOCK_TOTAL)}
            </button>
            </div>
             
          <div className="flex flex-col font-roboto bg-custom-light p-6 border rounded-xl text-custom-dark">
            <h2 className="text-xl mb-3">Mercado Pago:</h2>
            <p className="text-sm text-gray-700">
              Serás redirigido a Mercado Pago para completar el pago de forma segura
            </p>
            <button
              className="mt-4 w-full rounded-xl bg-green-600 px-4 py-2 font-poppins text-custom-ultralight hover:bg-green-700 disabled:opacity-60 cursor-pointer"
            >
              Pagar con Mercado Pago {fmtARS(MOCK_TOTAL)}
            </button>
            </div>
     
            <div className="flex flex-col font-roboto bg-custom-light p-6 border rounded-xl text-custom-dark">
              <h2 className="text-xl mb-3">Binance:</h2>
            <p className="text-sm text-gray-700">
              Serás redirigido a Binance para completar el pago de forma segura
            </p>
            <button
              className="mt-4 w-full rounded-xl bg-green-600 px-4 py-2 font-poppins text-custom-ultralight hover:bg-green-700 disabled:opacity-60 cursor-pointer"
            >
              Pagar con Binance {fmtARS(MOCK_TOTAL)}
            </button>
            </div>
    </article>
    </section>
  );
}
