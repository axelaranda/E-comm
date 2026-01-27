import { type ReactNode } from "react"

const IconoCarrito = (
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
    CATEGORIAS = "/categorias",
    CARRITO = "/carrito",
    MIS_COMPRAS = "/mis-compras",
}

export const navItems: { name?: string; route: string; icon?: ReactNode }[] = [
    {
        name: "Categorías",
        route: PATHROUTES.CATEGORIAS,
    },
    {
        icon: IconoCarrito,
        route: PATHROUTES.CARRITO,
    },
    {
        name: "Mis compras",
        route: PATHROUTES.MIS_COMPRAS,
    },
]
