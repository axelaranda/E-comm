"use client"
import Image from "next/image"
import miLogo from "@/app/logo.png"
import Link from "next/link"
import { useAuth } from "@/app/contexto/AuthContext"

export const Footer = () => {
   const {dataUser} = useAuth()

    return (
      <section className="bg-custom-dark "> 
    
        <h1 className="text-custom-ultralight font-roboto text-3xl text-center mt-32">CUIDÁ TU CUERPO, ES EL ÚNICO QUE TENÉS
        </h1>
        <h2 className="text-custom-ultralight font-roboto text-xl text-center mt-6 ml-6 mr-6">En MAGNI nuestra principal preocupación es que tu cuerpo y tu mente esten en óptimas condiciones para que puedas disfrutar al máximo cada momento de tu vida, por eso hemos creado este lugar donde vas a encontrar los mejores productos relacionados al fitness y al wellness
        </h2>
         
         <div className="w-full flex justify-center mt-6">
          <Link href="/" className="inline-block rounded-xl transition duration-300 ease-in-out group">
          <Image src={miLogo} alt="Logo"
          className="rounded-xl transition duration-300 ease-in-out group-hover:brightness-225 m-30 mx-auto object-contain"
          width={300}
          height={300}
          />
          </Link>
         </div>

             <div className="text-center text-sm py-6 flex-1 font-roboto">
              <ul className="mt-3 space-y-2">
                <li><a href="/categorias" className="text-custom-ultralight hover:text-custom-light">Categorías</a></li>
                <li><a href="/carrito" className="text-custom-ultralight hover:text-custom-light">Carrito</a></li>
                <li><a href="/mis-compras" className="text-custom-ultralight hover:text-custom-light">Mis compras</a></li>
                {!dataUser && (
                <>
                <li><a href="/ingreso" className="text-custom-ultralight hover:text-custom-light">Iniciá sesión</a></li>
                <li><a href="/registro" className="text-custom-ultralight hover:text-custom-light">Registrate</a></li>
                </>
                )}
              </ul>
             </div>

          <div className="text-center text-custom-ultralight text-sm py-6 flex-1 font-roboto mb-32">
            <p>Localidad: Argentina</p>
            <p>Idioma: Español</p>
            <p>Todos los derechos reservados</p>
          </div>
      </section> 
    )
}

