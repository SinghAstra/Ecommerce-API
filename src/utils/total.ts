import { CartItem } from "../models/types";
import { getProductById } from "../services/products.service";

export const calculateSubtotal = (items: CartItem[]): number => {
  return items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    if (!product) {
      throw new Error(`Product with ID ${item.productId} not found`);
    }
    return sum + product.price * item.quantity;
  }, 0);
};
