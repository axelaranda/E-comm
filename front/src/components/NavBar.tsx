"use client"
import { navItems } from "@/helpers/navItems"
import Link from "next/link"
import Image from "next/image"
import miLogo from "@/app/image/logo.png"
import { useAuth } from "@/app/context/AuthContext"
import SearchBar from "@/app/searchBar/page"

const NavBar = () => {

    const {dataUser, logout} = useAuth();
   
    return (

       <nav className="bg-custom-dark flex flex-wrap items-center px-4 py-2 gap-3">

        <section>
            <Link href="/" className="inline-block rounded-full border-2 border-transparent  hover:border-white transition duration-300 ease-in-out">
            <Image src={miLogo} alt="Logo" width={65} height={65} className="rounded-full cursor-pointer" priority/>
            </Link>
        </section>

        <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {navItems.map((navigationitem) => {
            return (
                <div key={navigationitem.route} className="self-center">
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
                                    {navigationitem.icon ?? navigationitem.name}
                </Link>
                </div>
            )
        })}
        </div>

        <div className="flex-1 max-w-xl mx-auto">
        <SearchBar/>
        </div>

        {dataUser ? (    
        <div className="flex items-center gap-3 ml-auto">
            <h2 className="text-3xl text-white font poppins">{dataUser?.user.name}</h2>
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-500 text-white font-poppins rounded-full hover:bg-red-600 transition cursor-pointer"
            >
              Cerrar sesión
            </button>
          </div>
         ) : (
          <div className="flex gap-2 ml-auto">
          <Link
            href="/login"
            className="px-4 py-2 bg-green-500 text-white font-poppins rounded-full hover:bg-green-600 transition cursor-pointer"
          >
            Iniciá sesión
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 bg-green-500 text-white font-poppins rounded-full hover:bg-green-600 transition cursor-pointer"
          >
            Registrate
          </Link>
        </div>
         ) }

       </nav>
    )
}

export default NavBar


