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
    image: "https://www.sagitariodigital.com.ar/wp-content/uploads/2024/09/iph-16-pro-2.jpg",
    categoryId: 1,
    stock: 15,
  },

  {
    name: "Pelota de 12 kg",
    price: 1399,
    description:
      "Para entrenar la potencia",
    image: "https://laptopmedia.com/wp-content/uploads/2024/08/1-30.jpg",
    categoryId: 2,
    stock: 12,
  },

  {
    name: "Proteína",
    price: 1299,
    description:
      "Para ganar masa muscular rápidamente",
    image: "https://www.apple.com/newsroom/images/product/mac/standard/Apple_new-macbookair-wallpaper-screen_11102020_big.jpg.large.jpg",
    categoryId: 3,
    stock: 10,
  },

  {
    name: "Granola",
    price: 499,
    description:
      "Ideal para tener mucha energía antes de entrenar",
    image: "https://www.apple.com/newsroom/images/2024/09/introducing-apple-watch-series-10/article/Apple-Watch-Series-10-watch-face-Flux-240909_inline.jpg.large.jpg",
    categoryId: 4,
    stock: 18,
  },

  {
    name: "Curso de preparador físico",
    price: 249,
    description:
      "Para que te dediques a lo que más te gusta y armes rutinas personalizadas",
    image: "https://cdn-ipoint.waugi.com.ar/25134-large_default/apple-airpods-pro-2da-generacion.jpg",
    categoryId: 5,
    stock: 30,
  },
  {
    name: "Libro sobre mentalidad",
    price: 99,
    description:
      "ideal para aprender a utilizar al máximo la capacidad de tu mente y dominar en tu disciplina",
    image: "https://www.apple.com/newsroom/images/2024/07/apple-introduces-homepod-mini-in-midnight/tile/Apple-HomePod-mini-midnight-lp.jpg.news_app_ed.jpg",
    categoryId: 6,
    stock: 25,
  },
    {
    name: "Short runner",
    price: 190,
    description:
      "ideal para ir a correr cómodamente",
    image: "https://www.apple.com/newsroom/images/2024/07/apple-introduces-homepod-mini-in-midnight/tile/Apple-HomePod-mini-midnight-lp.jpg.news_app_ed.jpg",
    categoryId: 7,
    stock: 32,
  },
    {
    name: "Kimono de jiu-jitsu",
    price: 43,
    description:
      "Para luchas en entrenamientos y torneos",
    image: "https://www.apple.com/newsroom/images/2024/07/apple-introduces-homepod-mini-in-midnight/tile/Apple-HomePod-mini-midnight-lp.jpg.news_app_ed.jpg",
    categoryId: 8,
    stock: 250,
  },
    {
    name: "Reloj medidor de pulsacionies",
    price: 54,
    description:
      "Para medir con precisión tus latidos y ver cuánto más podés exigirte",
    image: "https://www.apple.com/newsroom/images/2024/07/apple-introduces-homepod-mini-in-midnight/tile/Apple-HomePod-mini-midnight-lp.jpg.news_app_ed.jpg",
    categoryId: 9,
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
