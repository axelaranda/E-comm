import { NAVITEMS } from "@/helpers/navItems"
import Link from "next/link"

const NavBar = () => {
    return (
       <nav>
        <section>LOGO</section>
        <section>
            <Link href={NAVITEMS.HOME}>HOME</Link>
            <Link href={NAVITEMS.ABOUT}>NOSOTROS</Link>
            <Link href={NAVITEMS.CART}>CARRITO</Link>
            <Link href={NAVITEMS.DASHBOARD}>DASHBOARD</Link>
        </section>
       </nav>
    )
}

export default NavBar


