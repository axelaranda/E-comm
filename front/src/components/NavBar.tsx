"use client"
import { navItems } from "@/helpers/navItems"
import Link from "next/link"
import Image from "next/image"
import miLogo from "@/app/logo.png"
import { useAuth } from "@/app/context/AuthContext"
import SearchBar from "@/components/SearchBar"
import { useToast } from "@/components/ToastProvider"
import { useCart } from "@/app/context/CartContext"

const NavBar = () => {
    const {dataUser, logout} = useAuth()
    const { error } = useToast()
    const { clearCart } = useCart()

    const handleLogout = () => {
     logout();  
     clearCart();                       
     error("Sesión cerrada exitosamente");          
    };
   
    return (
       <nav className="bg-custom-dark flex flex-wrap items-center px-4 py-2 gap-3">

        <section>
            <Link href="/" className="inline-block rounded-xl transition duration-300 ease-in-out group">
            <Image src={miLogo} alt="Logo" width={65} height={65} className="rounded-xl transition duration-300 ease-in-out group-hover:brightness-125" priority/>
            </Link>
        </section>

        <div className="flex-1 max-w-xl mx-auto">
        <SearchBar/>
        </div>


        <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {navItems.map((navigationitem) => {
            return (
                <div key={navigationitem.route} className="self-center">
                <Link 
                  className="inline-flex items-center justify-center
                  px-6 py-2
                  text-custom-ultralight
                  font-poppins
                  shadow-md 
                  hover:text-blue-400 
                  hover:shadow-lg 
                  transition 
                  duration-300 
                  ease-in-out" href={navigationitem.route}>
                                    {navigationitem.icon ?? navigationitem.name}
                </Link>
                </div>
            )
        })}
        </div>
       
        {dataUser ? (    
        <div className="flex items-center gap-3 ml-auto">
            <Link href="/mi-perfil">
            <h2 className="text-3xl text-orange-400 border rounded-xl px-4 py-2 font-poppins hover:text-orange-600">¡Hola {dataUser?.user.name}!</h2>
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-red-500 font-poppins hover:text-red-700 transition cursor-pointer"
            >
              Cerrar sesión
            </button>
          </div>
         ) : (
          <div className="flex gap-2 ml-auto">
          <Link
            href="/ingreso"
            className="px-4 py-2 text-green-500 font-poppins hover:text-green-700 transition cursor-pointer"
          >
            Iniciá sesión
          </Link>
          <Link
            href="/registro"
            className="px-4 py-2 text-green-500 font-poppins hover:text-green-700 transition cursor-pointer"
          >
            Registrate
          </Link>
        </div>
         ) }

       </nav>
    )
}

export default NavBar


