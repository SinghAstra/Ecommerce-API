import { orders, discountCodes } from "../store/db";
import { DiscountCode } from "../models/types";

const NTH_ORDER_THRESHOLD = 5;
const DISCOUNT_PERCENTAGE = 10;

export const generateNthOrderDiscount = (): DiscountCode => {
  const totalOrders = orders.length;

  const eligibleMilestones = Math.floor(totalOrders / NTH_ORDER_THRESHOLD);

  const codesGenerated = discountCodes.length;

  if (codesGenerated >= eligibleMilestones) {
    throw new Error(
      `Condition not met. Next discount unlocks at order #${(codesGenerated + 1) * NTH_ORDER_THRESHOLD}. Currently at order #${totalOrders}.`,
    );
  }

  const newCode: DiscountCode = {
    code: `REWARD_${Date.now().toString().slice(-6)}`,
    discountPercentage: DISCOUNT_PERCENTAGE,
    isUsed: false,
    createdAt: new Date(),
  };

  discountCodes.push(newCode);

  return newCode;
};
