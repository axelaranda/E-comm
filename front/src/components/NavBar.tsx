"use client"
import { navItems } from "@/helpers/navItems"
import Link from "next/link"
import Image from "next/image"
import miLogo from "@/app/image/logo.png"
import { useAuth } from "@/app/context/AuthContext"

const NavBar = () => {

    const {dataUser, logout} = useAuth();
   
    return (
       <nav className="bg-custom-dark grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <section>
            <Link href="/" className="inline-block border-2 border-transparent  hover:border-white transition duration-300 ease-in-out">
            <Image src={miLogo} alt="Logo" width={65} height={65} className="cursor-pointer"/>
            </Link>
        </section>
        {navItems.map((navigationitem) => {
            return (
                <div key={navigationitem.name} className="self-center">
                <Link 
                  className="inline-flex items-center justify-center
                  px-6 py-2
                  bg-blue-600 
                  text-white 
                  font-poppins 
                  rounded-full 
                  shadow-md 
                  hover:bg-blue-700 
                  hover:shadow-lg 
                  transition 
                  duration-300 
                  ease-in-out" href={navigationitem.route}>
                    {navigationitem.name}
                </Link>
                </div>
            )
        })}
        <h2 className="text-3xl">{dataUser?.user.name}</h2>
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
            >
              Cerrar sesión
            </button>
       </nav>
    )
}

export default NavBar


