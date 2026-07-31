import { orders, discountCodes } from "../store/db";

export const getBusinessStats = () => {
  let totalRevenue = 0;
  let totalItemsPurchased = 0;
  let totalDiscountAmount = 0;

  for (const order of orders) {
    totalRevenue += order.total;
    totalDiscountAmount += order.discountAmount;

    const itemsInOrder = order.items.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );
    totalItemsPurchased += itemsInOrder;
  }

  return {
    totalItemsPurchased,
    totalRevenue,
    discountCodesGenerated: discountCodes.length,
    totalDiscountAmountGiven: totalDiscountAmount,
  };
};
