import { carts } from "../store/db";
import { CartItem } from "../models/types";
import { getProductById } from "./products.service";

export const getCart = (cartId: string): CartItem[] => {
  return carts.get(cartId) || [];
};

export const addItemToCart = (
  cartId: string,
  productId: string,
  quantity: number,
): CartItem[] => {
  if (quantity <= 0) {
    throw new Error("Quantity must be greater than 0");
  }

  const product = getProductById(productId);
  if (!product) {
    throw new Error("Product not found");
  }

  const cart = carts.get(cartId) || [];

  const existingItemIndex = cart.findIndex(
    (item) => item.productId === productId,
  );

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }

  carts.set(cartId, cart);

  return cart;
};
