import {Product} from "@/interfaces/product.interface"
import Image from "next/image";

interface CardProps {
    product: Product;
}

export const ProductCard = ({product}: CardProps) => {
    return (
                    <div key={product.name} className="w-[360px] h-[600px] bg-green-300">
                      <Image src={product.image} alt={`Image product ${product.name}`} width={360} height={200}/>
                      <p>{product.name}</p>
                      <p>{product.description}</p>
                      <p className="text-blue-700 text-3xl">${product.price}</p>
                    </div>
        )
}

