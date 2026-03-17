"use client"
import { useAuth } from "../context/AuthContext"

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
    </div>
  )
}

export default miPerfil
