import {Product} from "@/interfaces/product.interface"
import Image from "next/image";

interface CardProps {
    product: Product;
}

export const ProductCard = ({product}: CardProps) => {
    return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
                     <article key={product.name} className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
                      <div className="bg-custom-ultralight relative w-full aspect-[4/3]">
                       <Image src={product.image} alt={`Image product ${product.name}`}
                       width={360} height={200}/>
                        <div className="p-4 flex-1">
                         <p className="text-sm font-medium text-gray-800">{product.name}</p>
                         <p className="text-sm text-gray-600 mt-1 line-clamp-2">{product.description}</p>
                         <p className="text-3xl font-semibold mt-3 text-custom-dark">${product.price}</p>
                        </div>
                      </div>
                     </article>
                    </div>
        )
}

 