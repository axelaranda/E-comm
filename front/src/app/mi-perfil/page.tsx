"use client"
import { useAuth } from "../contexto/AuthContext"
import Link from "next/link";

const miPerfil = () => {
  const {dataUser} = useAuth();

  return (
    <div className='bg-custom-medium'>
      <h1 className="text-center pt-8 text-custom-ultralight font-poppins text-3xl mt-30 mb-20">Tus datos:</h1>
      <main className="p-8 mb-20 text-custom-ultralight underline text-center font-roboto flex flex-col gap-8">
      <p>Nombre: {dataUser?.user?.name}</p>
      <p>Email: {dataUser?.user?.email}</p>
      <p>Dirección: {dataUser?.user?.address}</p>
      <p>Teléfono: {dataUser?.user?.phone}</p>
      </main>

              <div className="text-center">
                    <Link
                      href="/mi-perfil/favoritos"
                      className="inline-block mt-4 font-poppins rounded-xl bg-custom-ultralight px-5 py-2.5 text-sm text-custom-dark hover:bg-blue-400 transition mb-30"
                    >
                      Ver tus favoritos
                    </Link>
              </div>

    </div>
  )
}

export default miPerfil
