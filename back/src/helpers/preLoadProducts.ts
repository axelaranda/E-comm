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
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759730630/dorsalera-remo-3aca321c4c9b97e59617264984278318-640-0_vudv4r.png",
    categoryId: 1,
    stock: 15,
  },

  {
    name: "Pelota de 12 kg",
    price: 42,
    description:
      "Para entrenar la potencia",
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759730719/D_NQ_NP_843771-MLA77685042716_072024-O_pfoeck.webp",
    categoryId: 2,
    stock: 122,
  },

  {
    name: "Proteína",
    price: 31,
    description:
      "Para ganar masa muscular rápidamente",
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759730773/whey-x-pro-ena-double-rich-chocolate-x-1-kg_cnm2cl.jpg",
    categoryId: 3,
    stock: 1430,
  },

  {
    name: "Granola",
    price: 2,
    description:
      "Ideal para tener mucha energía antes de entrenar",
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759730825/Granola_lbgrxc.webp",
    categoryId: 4,
    stock: 133238,
  },

  {
    name: "Curso de preparador físico",
    price: 250,
    description:
      "Para que te dediques a lo que más te gusta y armes rutinas personalizadas",
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759730863/cual_es_la_diferencia_entre_personal_trainer_y_preparador_fisico-1600062999_jf7tu0.jpg",
    categoryId: 5,
    stock: 999999,
  },
  {
    name: "Libro sobre mentalidad",
    price: 9,
    description:
      "ideal para aprender a utilizar al máximo la capacidad de tu mente y dominar en tu disciplina",
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759730902/la-mente-del-deportista_sljbat.jpg",
    categoryId: 6,
    stock: 25,
  },
    {
    name: "Short runner",
    price: 19,
    description:
      "ideal para ir a correr cómodamente",
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759730935/bf908ee5137f55dd437f0b9eac613a6f36ed2a2261c1a08ea8d4df31b64fd63a77067_mdhjpt.jpg",
    categoryId: 7,
    stock: 89,
  },
    {
    name: "Kimono de jiu-jitsu",
    price: 43,
    description:
      "Para luchas en entrenamientos y torneos",
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759730970/AajngHsoVc_gbk6gd.webp",
    categoryId: 8,
    stock: 250,
  },
    {
    name: "Reloj medidor de pulsacionies",
    price: 54,
    description:
      "Para medir con precisión tus latidos y ver cuánto más podés exigirte",
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759731002/D_632614-MLA90644815158_082025-O_uduhht.jpg",
    categoryId: 9,
    stock: 25,
  },
  {
    name: "Aceites esenciales",
    price: 1,
    description:
      "Antisépctico, analgésico y antiinflamatorio",
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759731034/essentialOils-899747886-770x533-1_jpg_pcyist.webp",
    categoryId: 10,
    stock: 23105,
  },
  {
    name: "Crema facial",
    price: 3,
    description:
      "Hidrata, nutre y protege la piel del rostro",
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759731075/205073-800-800_glct6p.webp",
    categoryId: 11,
    stock: 4352,
  },
  {
    name: "App fitness",
    price: 13,
    description:
      "Ideal para rastrear las calorías que consumis y armar un plan de entrenamiento adecuado para vos",
    image: "https://res.cloudinary.com/dahmjd1ew/image/upload/v1759731117/plantilla-aplicacion-fitness-gradient_23-2151095465_bjmokn.avif",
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

