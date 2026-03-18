import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
    const {pathname} = request.nextUrl

    if((pathname === "/mi-perfil" || pathname === "/mi-perfil/favoritos" || pathname === "/mis-compras" || pathname === "/carrito") && !request.cookies.get("userSession")?.value) {
    return NextResponse.redirect(new URL ("/aviso", request.url))
    } else {
        return NextResponse.next()
    }
} 

