import { ProductCard } from "@/components/ProductCard";
import {mockProducts} from "@/helpers/mockProducts"

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl bg-custom-dark text-orange-400 border p-8 shadow-md text-center">CONSEGUÍ EL PRODUCTO QUE TANTO BUSCÁS</h1>
      <h2 className="text-3xl bg-custom-medium border p-4 shadow-md text-center">Nuestros productos:</h2>
      <section className="bg-custom-ultralight">{mockProducts.map((product) => {
        return(
          <ProductCard product={product} key={product.name}/>
        )
      })}</section>
    </div>
  );
}


