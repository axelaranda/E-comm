import { ProductCard } from "@/components/ProductCard";
import { getAllProducts } from "@/services/products.services";

export default async function Home() {
  const allProducts = await getAllProducts();
  return (
    <div className="bg-custom-ultralight">
      <h1 className="text-3xl font-poppins bg-custom-medium text-orange-400 p-4 shadow-md text-center [text-shadow:2px_2px_0_theme(colors.orange.600),4px_4px_0_theme(colors.orange.700)]">CONSEGUÍ EL PRODUCTO O SERVICIO QUE TANTO BUSCÁS:</h1>
      <section className="bg-custom-ultralight grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6">{allProducts.map((product) => {
        return(
          <ProductCard product={product} key={product.name}/>
        )
      })}</section>
    </div>
  );
}


