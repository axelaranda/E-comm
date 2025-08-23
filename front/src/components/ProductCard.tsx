import {Product} from "@/interfaces/product.interface"
import Image from "next/image";

interface CardProps {
    product: Product;
}

export const ProductCard = ({product}: CardProps) => {
    return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
                    <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
                    <div key={product.name} className="w-[360px] h-[800px] bg-[#94B4C1]
                    relative w-full h-48">
                      <Image src={product.image} alt={`Image product ${product.name}`}
                       width={360} height={200}/>
                      <p>{product.name}</p>
                      <p>{product.description}</p>
                      <p className="text-blue-700 text-3xl">${product.price}</p>
                    </div>
                    </div>
                    </div>
        )
}

