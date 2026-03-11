import { Product } from "./product.interface";

export interface CartContextProps {
    cartItems: Product[];
    addToCart: (product: Product) => void;
    handleAdd: (Product: Product) => Promise<void>;
    removeFromCart: (productId: number) => void;
    clearCart: () => void;
    getTotal: () => number;
    payment: () => Promise<void>;
    isPaying: boolean;
    addingId: number | null;
}

