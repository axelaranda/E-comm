import type { Metadata } from "next";
import { Poppins, Roboto } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { AuthProvider } from "./contexto/AuthContext";
import { CartProvider } from "./contexto/CartContext";
import { ToastProvider } from "@/components/ToastProvider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Magni",
  description: "Fitness y wellness",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${roboto.variable} antialiased min-h-screen flex flex-col`}
      >
       <AuthProvider>
       <ToastProvider>
       <CartProvider>
        <>
         <NavBar/>
         {children}
         <Footer/>
        </>
       </CartProvider>
       </ToastProvider>
       </AuthProvider>
      </body>
    </html>
  );
}
