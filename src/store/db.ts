import { Product, CartItem, Order, DiscountCode } from "../models/types";

export const products: Product[] = [
  { id: "p1", name: "Mechanical Keyboard", price: 120.0 },
  { id: "p2", name: "Wireless Mouse", price: 50.0 },
  { id: "p3", name: "Desk Mat", price: 25.0 },
  { id: "p4", name: "USB-C Cable", price: 15.0 },
];

export const carts = new Map<string, CartItem[]>();

export const orders: Order[] = [];

export const discountCodes: DiscountCode[] = [];
