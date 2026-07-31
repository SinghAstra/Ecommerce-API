export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  cartId: string;
  items: CartItem[];
  subtotal: number;
  discountCodeApplied: string | null;
  discountAmount: number;
  total: number;
  createdAt: Date;
}

export interface DiscountCode {
  code: string;
  discountPercentage: number;
  isUsed: boolean;
  createdAt: Date;
}
