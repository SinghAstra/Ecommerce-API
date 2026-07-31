import { describe, it, expect } from "vitest";
import { CartItem } from "../src/models/types";
import { calculateSubtotal } from "../src/utils/total";

describe("calculateSubtotal", () => {
  it("calculates the correct subtotal for valid cart items", () => {
    const items: CartItem[] = [
      { productId: "p1", quantity: 2 },
      { productId: "p2", quantity: 1 },
    ];

    expect(calculateSubtotal(items)).toBe(290);
  });

  it("throws an error if a product does not exist", () => {
    const items: CartItem[] = [{ productId: "invalid_id", quantity: 1 }];

    expect(() => calculateSubtotal(items)).toThrowError(/not found/i);
  });
});
