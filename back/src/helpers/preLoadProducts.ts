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
    name: "iPhone 16 Pro",
    price: 1199,
    description:
      "The iPhone 16 Pro redefines premium smartphones with its titanium design, making it both stronger and lighter. Powered by the A18 Pro chip, it delivers lightning-fast performance for gaming, photography, and multitasking. The advanced pro-camera system captures incredible detail even in low-light conditions. Its Super Retina XDR display provides vivid colors and stunning brightness outdoors. All enhanced with iOS 18 and new AI features that simplify everyday tasks.",
    image: "https://www.sagitariodigital.com.ar/wp-content/uploads/2024/09/iph-16-pro-2.jpg",
    categoryId: 1,
    stock: 15,
  },

  {
    name: "iPad Pro 13”",
    price: 1399,
    description:
      "The iPad Pro with M4 is Apple’s most powerful tablet, built for creatives and demanding professionals. Its Ultra Retina XDR OLED display brings deep blacks and cinematic visuals for immersive viewing. The M4 chip handles advanced workflows like 3D design, photo editing, and video production effortlessly. With support for Apple Pencil Pro and Magic Keyboard, it transforms into a true creative workstation. Thin, portable, and versatile, it’s designed to replace your laptop when needed.",
    image: "https://laptopmedia.com/wp-content/uploads/2024/08/1-30.jpg",
    categoryId: 3,
    stock: 12,
  },

  {
    name: "MacBook Air",
    price: 1299,
    description:
      "The MacBook Air with M3 combines power and portability in an ultra-thin design, just 11 mm thick. With up to 18 hours of battery life, you can work or study all day without worry. The 13.6-inch Liquid Retina display delivers sharp images and true-to-life colors, perfect for editing photos, videos, or enjoying media. Thanks to the M3 chip, demanding apps run smoothly and quietly. Ideal for anyone who needs professional performance in a lightweight laptop.",
    image: "https://www.apple.com/newsroom/images/product/mac/standard/Apple_new-macbookair-wallpaper-screen_11102020_big.jpg.large.jpg",
    categoryId: 2,
    stock: 10,
  },

  {
    name: "Apple Watch",
    price: 499,
    description:
      "The Apple Watch Series 10 is slimmer and features a larger display for an enhanced viewing experience. Powered by the S10 chip, it delivers faster performance and smoother animations. Advanced health sensors track heart rate, blood oxygen, and sleep patterns with precision. With watchOS 11, you get new workout modes, customizable watch faces, and seamless integration with your iPhone. It’s designed for both style and functionality, keeping you connected and active throughout your day.",
    image: "https://www.apple.com/newsroom/images/2024/09/introducing-apple-watch-series-10/article/Apple-Watch-Series-10-watch-face-Flux-240909_inline.jpg.large.jpg",
    categoryId: 4,
    stock: 18,
  },

  {
    name: "AirPods Pro",
    price: 249,
    description:
      "AirPods Pro 2nd generation with USB-C offers immersive spatial audio and active noise cancellation for an unparalleled listening experience. Transparency mode lets you hear your surroundings when needed. The customizable fit ensures comfort during long listening sessions, while the new case supports fast charging and wireless charging. With seamless integration across Apple devices, you can switch between iPhone, iPad, and Mac effortlessly. Ideal for music lovers, gamers, and on-the-go professionals.",
    image: "https://cdn-ipoint.waugi.com.ar/25134-large_default/apple-airpods-pro-2da-generacion.jpg",
    categoryId: 5,
    stock: 30,
  },
  {
    name: "HomePod mini",
    price: 99,
    description:
      "HomePod mini delivers 360° rich, detailed sound from a compact speaker. With Siri built-in, it becomes your intelligent home assistant, capable of controlling smart devices, sending messages, and managing your daily schedule. Its small size doesn’t compromise on performance, providing deep bass and crisp highs. You can create a multi-room audio setup with multiple HomePods for a complete home experience. Perfect for music, podcasts, and smart home control in any room.",
    image: "https://www.apple.com/newsroom/images/2024/07/apple-introduces-homepod-mini-in-midnight/tile/Apple-HomePod-mini-midnight-lp.jpg.news_app_ed.jpg",
    categoryId: 6,
    stock: 25,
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
