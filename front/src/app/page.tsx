import { ProductCard } from "@/components/ProductCard";
import {mockProducts} from "@/helpers/mockProducts"

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold bg-custom-dark text-orange-400 p-8 shadow-md text-center [text-shadow:2px_2px_0_theme(colors.orange.600),4px_4px_0_theme(colors.orange.700)]">CONSEGUÍ EL PRODUCTO QUE TANTO BUSCÁS</h1>
      <h2 className="text-3xl font-extrabold bg-custom-medium text-custom-dark p-4 shadow-md text-left pl-8">Nuestros productos:</h2>
      <section className="bg-custom-ultralight grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6">{mockProducts.map((product) => {
        return(
          <ProductCard product={product} key={product.name}/>
        )
      })}</section>
    </div>
  );
}


