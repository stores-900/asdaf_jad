import { describe, expect, it } from "vitest";

import { calcTotals, formatSAR, getProduct, PRODUCTS } from "@/lib/store";

describe("Product pricing", () => {
  it("uses positive whole integers for every product price and regularPrice", () => {
    for (const p of PRODUCTS) {
      expect(Number.isInteger(p.price)).toBe(true);
      expect(p.price).toBeGreaterThan(0);
      expect(Number.isInteger(p.regularPrice)).toBe(true);
      expect(p.regularPrice).toBeGreaterThanOrEqual(p.price);
    }
  });

  it("sets Guess Berta handbag (588543266) price to 370 SAR", () => {
    const bag = getProduct("588543266");
    expect(bag?.price).toBe(370);
    expect(bag?.regularPrice).toBe(420);
  });

  it("formats prices without halala decimal places", () => {
    const formatted = formatSAR(370);
    expect(formatted).toContain("ر.س");
    expect(formatted.replace(" ر.س", "")).not.toMatch(/[.,٫]/);

    const rounded = formatSAR(calcTotals(370).vat);
    expect(rounded.replace(" ر.س", "")).not.toMatch(/[.,٫]/);
  });
});
