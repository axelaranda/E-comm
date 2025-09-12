import {Product} from "@/interfaces/product.interface"
import Image from "next/image";

interface CardProps {
    product: Product;
}

export const ProductCard = ({product}: CardProps) => {
    return (
                     <article key={product.name} className="border rounded-full overflow-hidden shadow-sm hover:shadow-md transition bg-custom-light">
                      <div className="relative w-full aspect-[4/3]">
                       <Image src={product.image} alt={`Image product ${product.name}`}
                       width={200} height={300}/>
                      </div> 
                        <div className="p-4 flex-1">
                         <p className="text-sm font-roboto text-custom-dark">{product.name}</p>
                         <p className="text-sm font-roboto text-gray-600 mt-1 line-clamp-2">{product.description}</p>
                         <p className="text-3xl font-roboto mt-3 text-custom-dark">${product.price}</p>
                        </div>
                        <button
                         onClick={() => addItem(product, 1)}
                         className="px-5 py-2 rounded-full bg-blue-600 text-white font-poppins hover:bg-blue-700 cursor-pointer transition"
                         type="button"
                         >
                         Agregar al carrito
                        </button>
                     </article>                    
        )
}

 