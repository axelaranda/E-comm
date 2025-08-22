import {mockProducts} from "@/helpers/mockProducts"

export default function Home() {
  return (
    <div>
      <h1>CONSEGUÍ LA LIBERTAD QUE TANTO BUSCÁS</h1>
      <h2>Nuestros vehículos</h2>
      <section>{mockProducts.map((product) => {
        return(
          <div key={product.name} className="w-[360px] h-[600px] bg-green-400">
            <img src={product.image} alt=""/>
            <p>{product.name}</p>
            <p>{product.description}</p>
            <p className="text-blue-700 text-3xl">${product.price}</p>
          </div>
        )
      })}</section>
    </div>
  );
}
