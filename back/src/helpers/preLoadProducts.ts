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
    name: "Dorsalera",
    price: 1199,
    description:
      "Ideal para trabajar la espalda",
    image: "https://acdn-us.mitiendanube.com/stores/002/280/059/products/dorsalera-remo-3aca321c4c9b97e59617264984278318-640-0.png",
    categoryId: 1,
    stock: 15,
  },

  {
    name: "Pelota de 12 kg",
    price: 42,
    description:
      "Para entrenar la potencia",
    image: "https://http2.mlstatic.com/D_NQ_NP_843771-MLA77685042716_072024-O.webp",
    categoryId: 2,
    stock: 122,
  },

  {
    name: "Proteína",
    price: 31,
    description:
      "Para ganar masa muscular rápidamente",
    image: "https://cdn.newgarden.com.ar/media/catalog/product/cache/dda7253a1a2f6711745de410175d10f8/w/h/whey-x-pro-ena-double-rich-chocolate-x-1-kg.jpg",
    categoryId: 3,
    stock: 1430,
  },

  {
    name: "Granola",
    price: 2,
    description:
      "Ideal para tener mucha energía antes de entrenar",
    image: "https://ebtshopper.com/wp-content/uploads/2022/06/Granola.jpg",
    categoryId: 4,
    stock: 133238,
  },

  {
    name: "Curso de preparador físico",
    price: 250,
    description:
      "Para que te dediques a lo que más te gusta y armes rutinas personalizadas",
    image: "https://cdn.euroinnova.edu.es/img/subidasEditor/cual%20es%20la%20diferencia%20entre%20personal%20trainer%20y%20preparador%20fisico-1600062999.jpg",
    categoryId: 5,
    stock: 999999,
  },
  {
    name: "Libro sobre mentalidad",
    price: 9,
    description:
      "ideal para aprender a utilizar al máximo la capacidad de tu mente y dominar en tu disciplina",
    image: "https://www.quade.com.ar/30822-large_default/la-mente-del-deportista.jpg",
    categoryId: 6,
    stock: 25,
  },
    {
    name: "Short runner",
    price: 19,
    description:
      "ideal para ir a correr cómodamente",
    image: "https://d22fxaf9t8d39k.cloudfront.net/bf908ee5137f55dd437f0b9eac613a6f36ed2a2261c1a08ea8d4df31b64fd63a77067.jpg",
    categoryId: 7,
    stock: 89,
  },
    {
    name: "Kimono de jiu-jitsu",
    price: 43,
    description:
      "Para luchas en entrenamientos y torneos",
    image: "https://ss-static-001.esmsv.com/r/content/host1/db4ff25de96683d8cf97cec22dd71cc8//img/products/AajngHsoVc.webp",
    categoryId: 8,
    stock: 250,
  },
    {
    name: "Reloj medidor de pulsacionies",
    price: 54,
    description:
      "Para medir con precisión tus latidos y ver cuánto más podés exigirte",
    image: "https://http2.mlstatic.com/D_632614-MLA90644815158_082025-O.jpg",
    categoryId: 9,
    stock: 25,
  },
  {
    name: "Aceites esenciales",
    price: 1,
    description:
      "Antisépctico, analgésico y antiinflamatorio",
    image: "https://phoenixliposuction.com/wp-content/uploads/2024/10/essentialOils-899747886-770x533-1_jpg.webp",
    categoryId: 10,
    stock: 23105,
  },
  {
    name: "Crema facial",
    price: 3,
    description:
      "Hidrata, nutre y protege la piel del rostro",
    image: "https://pedidosfarma.vtexassets.com/arquivos/ids/205073-800-800?v=638494163426270000&width=800&height=800&aspect=true",
    categoryId: 11,
    stock: 4352,
  },
  {
    name: "App fitness",
    price: 13,
    description:
      "Ideal para rastrear las calorías que consumis y armar un plan de entrenamiento adecuado para vos",
    image: "https://img.freepik.com/vector-gratis/plantilla-aplicacion-fitness-gradient_23-2151095465.jpg?semt=ais_incoming&w=740&q=80",
    categoryId: 12,
    stock: 999999,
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
