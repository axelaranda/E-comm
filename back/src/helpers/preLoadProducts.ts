import { AppDataSource } from "../config/dataSource";
import { Product } from "../entities/Product";
import { ProductRepository } from "../repositories/product.repository";

interface IProduct {
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: number;
  stock: number;
}

const productsToPreLoad: IProduct[] = [
  {
    name: "Toyota Hilux",
    price: 50000,
    description:
      "Excelent reliability, offroad and cargo capacity",
    image:
      "https://res.cloudinary.com/dahmjd1ew/image/upload/v1755802096/toyota-hilux-2021-preventa-01_gfq1b7.jpg",
    categoryId: 1,
    stock: 20,
  },
  {
    name: "Toyota Etios",
    price: 20000,
    description:
      "Excelent reliability and low consume",
    image:
      "https://res.cloudinary.com/dahmjd1ew/image/upload/v1755802077/506456_tvzpfg.webp",
    categoryId: 2,
    stock: 30,
  },
  {
    name: "Honda Tornado",
    price: 10000,
    description:
      "Excelent reliability and offroad capacity",
    image:
      "https://res.cloudinary.com/dahmjd1ew/image/upload/v1755834156/20230723_170941_uuvs9a.jpg",
    categoryId: 3,
    stock: 40,
  },
  {
    name: "Volvo Truck",
    price: 100000,
    description:
      "Excelent reliability and towing capacity",
    image:
      "https://res.cloudinary.com/dahmjd1ew/image/upload/v1755834183/Volvo-FH-2025-port_fxyi6f.jpg",
    categoryId: 4,
    stock: 10,
  },
  {
    name: "Mercedes Benz Bus",
    price: 80000,
    description:
      "Excelent reliability and passenger capacity",
    image:
      "https://res.cloudinary.com/dahmjd1ew/image/upload/v1755834169/mercedes-benz-lat.bus24_j7vmyp.jpg",
    categoryId: 5,
    stock: 5,
  },
];

export const preLoadProducts = async () => {
  const products = await ProductRepository.find();
  if (!products.length)
    await AppDataSource.createQueryBuilder()
      .insert()
      .into(Product)
      .values(productsToPreLoad)
      .execute();
  console.log("Products preloaded");
};
