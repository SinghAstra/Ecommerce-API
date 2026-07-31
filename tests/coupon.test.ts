import { describe, it, expect, beforeEach } from "vitest";
import { validateCoupon, calculateDiscountAmount } from "../src/utils/coupon";
import { discountCodes } from "../src/store/db";

describe("Coupon Validation", () => {
  beforeEach(() => {
    discountCodes.length = 0;
  });

  it("successfully validates a valid, unused coupon", () => {
    discountCodes.push({
      code: "VALID10",
      discountPercentage: 10,
      isUsed: false,
      createdAt: new Date(),
    });

    const coupon = validateCoupon("VALID10");
    expect(coupon.code).toBe("VALID10");
    expect(coupon.discountPercentage).toBe(10);
  });

  it("throws an error if the coupon does not exist", () => {
    expect(() => validateCoupon("FAKECODE")).toThrowError(
      /Invalid discount code/i,
    );
  });

  it("throws an error if the coupon is already used", () => {
    discountCodes.push({
      code: "USED10",
      discountPercentage: 10,
      isUsed: true,
      createdAt: new Date(),
    });

    expect(() => validateCoupon("USED10")).toThrowError(/already been used/i);
  });

  it("calculates the correct discount dollar amount", () => {
    const subtotal = 200;
    const percentage = 15;
    expect(calculateDiscountAmount(subtotal, percentage)).toBe(30);
  });
});
