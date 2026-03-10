import { Product } from "./product.interface";

export interface CartContextProps {
    cartItems: Product[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    clearCart: () => void;
    getTotal: () => number;
    payment: () => Promise<void>;
    isPaying: boolean;
}

