import { ProductCard } from "@/components/ProductCard";
import {mockProducts} from "@/helpers/mockProducts"

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl bg-green-500">CONSEGUÍ LA LIBERTAD QUE TANTO BUSCÁS</h1>
      <h2 className="text-3xl">Nuestros vehículos:</h2>
      <section>{mockProducts.map((product) => {
        return(
          <ProductCard product={product} key={product.name}/>
        )
      })}</section>
    </div>
  );
}
