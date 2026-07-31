import { describe, it, expect, beforeEach } from "vitest";
import { generateNthOrderDiscount } from "../src/services/discount.service";
import { orders, discountCodes } from "../src/store/db";
import { Order } from "../src/models/types";

describe("generateNthOrderDiscount", () => {
  beforeEach(() => {
    orders.length = 0;
    discountCodes.length = 0;
  });

  it("throws an error if the Nth order condition (5 orders) is not met", () => {
    orders.push({} as Order, {} as Order, {} as Order, {} as Order);
    expect(() => generateNthOrderDiscount()).toThrowError(/Condition not met/i);
  });

  it("generates a 10% discount code successfully exactly on the 5th order", () => {
    orders.push(
      {} as Order,
      {} as Order,
      {} as Order,
      {} as Order,
      {} as Order,
    );

    const coupon = generateNthOrderDiscount();

    expect(coupon.discountPercentage).toBe(10);
    expect(coupon.isUsed).toBe(false);
    expect(discountCodes.length).toBe(1);
  });

  it("prevents generating duplicate codes if the admin clicks the button twice on the 5th order", () => {
    orders.push(
      {} as Order,
      {} as Order,
      {} as Order,
      {} as Order,
      {} as Order,
    );
    discountCodes.push({
      code: "EXISTING_CODE",
      discountPercentage: 10,
      isUsed: false,
      createdAt: new Date(),
    });

    expect(() => generateNthOrderDiscount()).toThrowError(/Condition not met/i);
    expect(discountCodes.length).toBe(1);
  });
});
