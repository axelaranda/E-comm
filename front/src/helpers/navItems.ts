export enum PATHROUTES  {
    CATEGORIES = "/categorias",
    CART = "/carrito",
    VENDER = "/vender",
}

export const navItems = [
    {
        name: "Categorías",
        route: PATHROUTES.CATEGORIES,
    },
    {
        name: "Carrito",
        route: PATHROUTES.CART,
    },
    {
        name: "Vender",
        route: PATHROUTES.VENDER,
    },
]
