import { discountCodes } from "../store/db";
import { DiscountCode } from "../models/types";

export const validateCoupon = (code: string): DiscountCode => {
  const coupon = discountCodes.find((c) => c.code === code);

  if (!coupon) {
    throw new Error("Invalid discount code");
  }

  if (coupon.isUsed) {
    throw new Error("Discount code has already been used");
  }

  return coupon;
};

export const calculateDiscountAmount = (
  subtotal: number,
  percentage: number,
): number => {
  return (subtotal * percentage) / 100;
};
