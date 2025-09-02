import { navItems } from "@/helpers/navItems"
import Link from "next/link"
import Image from "next/image"
import miLogo from "@/app/image/logo.png"

const NavBar = () => {
    return (
       <nav className="bg-custom-medium">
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


