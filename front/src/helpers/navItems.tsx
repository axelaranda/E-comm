import { type ReactNode } from "react"

const CartIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-6 h-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="9" cy="20" r="1.8" />
    <circle cx="17" cy="20" r="1.8" />
    <path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.6h6.9a2 2 0 0 0 2-1.6L20 8H6.5" />
  </svg>
);

export enum PATHROUTES  {
    CATEGORIES = "/categorias",
    CART = "/carrito",
    VENDER = "/vender",
    DASHBOARD = "/mis-compras",
}

export const navItems: { name?: string; route: string; icon?: ReactNode }[] = [
    {
        name: "Categorías",
        route: PATHROUTES.CATEGORIES,
    },
    {
        name: "Vender",
        route: PATHROUTES.VENDER,
    },
    {
        name: "Mis compras",
        route: PATHROUTES.DASHBOARD,
    },
    {
        icon: CartIcon,
        route: PATHROUTES.CART,
    },
]
