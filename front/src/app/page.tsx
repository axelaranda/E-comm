import { ProductCard } from "@/components/ProductCard";
import { getAllProducts } from "@/services/products.services";
import Carousel from "@/components/Carousel";

export default async function Home() {
  const allProducts = await getAllProducts();
  const carouselImages = allProducts.map(product => product.image);
  
  return (
    <div className="bg-custom-medium">
      <h1 className="text-2xl sm:text-4xl md:text-6xl lg:text-8xl font-poppins bg-custom-medium text-custom-ultralight p-4 shadow-md text-center mt-32">TU PORTAL HACIA LA FORTALEZA Y EL BIENESTAR</h1>
          <Carousel images={carouselImages}/>
      <section className="bg-custom-medium grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-16 p-4 mb-32">{allProducts.map((product) => {
        return(
          <ProductCard key={product.id} product={product}/>
        )
      })}</section>
    </div>
  );
}


