import {mockProducts} from "@/helpers/mockProducts"

export default function Home() {
  return (
    <div>
      <h1>CONSEGUÍ LA LIBERTAD QUE TANTO BUSCÁS</h1>
      <h2>Nuestros vehículos</h2>
      <section>{mockProducts.map((product) => {
        return(
          <div key={product.name}></div>
        )
      })}</section>
    </div>
  );
}
