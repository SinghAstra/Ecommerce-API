import { carts, orders } from "../store/db";
import { Order, DiscountCode } from "../models/types";
import { calculateSubtotal } from "../utils/totals";
import { validateCoupon, calculateDiscountAmount } from "../utils/coupon";

export const processCheckout = (
  cartId: string,
  discountCode?: string,
): Order => {
  const cartItems = carts.get(cartId);

  if (!cartItems || cartItems.length === 0) {
    throw new Error("Cannot checkout: Cart is empty");
  }

  const subtotal = calculateSubtotal(cartItems);

  let discountAmount = 0;
  let appliedCode: string | null = null;
  let couponRef: DiscountCode | null = null;

  if (discountCode) {
    couponRef = validateCoupon(discountCode);
    discountAmount = calculateDiscountAmount(
      subtotal,
      couponRef.discountPercentage,
    );
    appliedCode = couponRef.code;
  }

  const total = subtotal - discountAmount;

  const order: Order = {
    id: `ord_${Date.now()}_${Math.random().toString(36).substring(7)}`,
    cartId,
    items: [...cartItems],
    subtotal,
    discountCodeApplied: appliedCode,
    discountAmount,
    total,
    createdAt: new Date(),
  };

  orders.push(order);

  if (couponRef) {
    couponRef.isUsed = true;
  }

  carts.delete(cartId);

  return order;
};
