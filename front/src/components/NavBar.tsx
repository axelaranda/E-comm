import { navItems } from "@/helpers/navItems"
import Link from "next/link"
import Image from "next/image"
import miLogo from "@/app/image/logo.png"

const NavBar = () => {
    return (
       <nav className="bg-custom-medium grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6">
        <section>
            <Image src={miLogo} alt="Logo" width={75} height={75}/>
        </section>
        {navItems.map((navigationitem) => {
            return (
                <Link href={navigationitem.route} key={navigationitem.name}>
                    {navigationitem.name}
                </Link>
            )
        })}
       </nav>
    )
}

export default NavBar


