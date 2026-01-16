import { Product } from "@/interfaces/product.interface";
import { userSessionInterface } from "@/interfaces/userSession.interface";

export const postOrder = async (
  clientOrder: Product[],
  user: userSessionInterface
) => {
  const data = {
    userId: user.user.id,
    products: clientOrder.map((item) => item.id),
  };

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
      Authorization: user.token,
    },
  });

  return await res.json();
};
