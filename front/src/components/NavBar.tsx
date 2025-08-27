import { navItems } from "@/helpers/navItems"
import Link from "next/link"

const NavBar = () => {
    return (
       <nav>
        <section>LOGO</section>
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


