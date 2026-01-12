"use client"
import Image from "next/image"
import miLogo from "@/app/imagen/logo.png"
import Link from "next/link"
import { useAuth } from "@/app/contexto/AuthContext"

export const Footer = () => {

    const {dataUser} = useAuth()

    return (
      <section className="bg-custom-dark "> 
    
        <h1 className="text-custom-ultralight font-roboto text-3xl text-center mt-30">CUIDÁ TU CUERPO, ES EL ÚNICO QUE TENÉS
        </h1>
        <h2 className="text-custom-ultralight font-roboto text-xl text-center mt-6 ml-6 mr-6">En MAGNI nuestra principal preocupación es que tu cuerpo y tu mente esten en óptimas condiciones para que puedas disfrutar al máximo cada momento de tu vida, por eso hemos creado este lugar donde vas a encontrar los mejores productos relacionados al fitness y al wellness
        </h2>
         
         <div className="w-full flex justify-center mt-6">
          <Link href="/" className="inline-block rounded-xl transition duration-300 ease-in-out group">
          <Image src={miLogo} alt="Logo"
          className="rounded-xl transition duration-300 ease-in-out group-hover:brightness-125"
          width={300}
          height={300}
          />
          </Link>
         </div>

             <div className="text-center text-sm py-6 flex-1 font-roboto">
              <ul className="mt-3 space-y-2">
                <li><a href="/categorias" className="hover:text-custom-medium">Categorías</a></li>
                <li><a href="/carrito" className="hover:text-custom-medium">Carrito</a></li>
                <li><a href="/vender" className="hover:text-custom-medium">Vender</a></li>
                <li><a href="/dashboard" className="hover:text-custom-medium">Mis compras</a></li>
                {!dataUser && (
                <>
                <li><a href="/login" className="hover:text-custom-medium">Iniciá sesión</a></li>
                <li><a href="/register" className="hover:text-custom-medium">Registrate</a></li>
                </>
                )}
              </ul>
             </div>

          <div className="text-center text-sm py-6 flex-1 font-roboto">
            <p>Localidad: Argentina</p>
            <p>Idioma: Español</p>
            <p>Todos los derechos reservados</p>
          </div>
      </section> 
    )
}

