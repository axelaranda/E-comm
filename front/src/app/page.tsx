import { ProductCard } from "@/components/ProductCard";
import { getAllProducts } from "@/services/products.services";

export default async function Home() {
  const allProducts = await getAllProducts();
  
  return (
    <div className="bg-custom-medium">
      <h1 className="text-3xl font-poppins bg-custom-medium text-custom-light p-4 shadow-md text-center mt-4">TU PORTAL HACIA LA FORTALEZA Y EL BIENESTAR</h1>
      <section className="bg-custom-medium grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6">{allProducts.map((product) => {
        return(
          <ProductCard product={product} key={product.name}/>
        )
      })}</section>
    </div>
  );
}


