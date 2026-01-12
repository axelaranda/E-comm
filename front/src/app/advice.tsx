import Link from "next/link";

export default function Advice() {
  return (
    <main className="min-h-screen grid place-items-center bg-custom-medium">
      <section className="text-center px-6">
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/ingreso"
            className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-poppins shadow-sm bg-custom-ultralight text-custom-dark hover:bg-blue-400 transition"
          >
            Tenés que ingresar para acceder a la página que deseas 
          </Link>
        </div>
      </section>
    </main>
  );
}

