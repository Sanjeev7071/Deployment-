
/**
 * Unit tests for src/math/basicMathUtils.js.
 * These functions support hotel booking calculations,
 * including room costs, discounts and payment balances.
 */

import { add, subtract, multiply, divide } from "../src/math/basicMathUtils.js";

describe("Basic Math Utilities", () => {
  test("add should correctly add two numbers", () => {
    expect(add(10, 5)).toBe(15);
  });

  test("multiply should correctly multiply two numbers", () => {
    expect(multiply(10, 5)).toBe(50);
  });

  test("add should handle negative numbers", () => {
    expect(add(-5, 3)).toBe(-2);
  });

  test("multiply should handle zero", () => {
    expect(multiply(10, 0)).toBe(0);
  });

  test("divide should correctly divide two numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });

  test("subtract should correctly subtract two numbers", () => {
    expect(subtract(10, 5)).toBe(5);
  });

  test("subtract should handle negative numbers", () => {
    expect(subtract(-5, 3)).toBe(-8);
  });

  test("divide should return a decimal result", () => {
    expect(divide(10, 3)).toBeCloseTo(3.3333);
  });

  test("divide should return Infinity when dividing by zero", () => {
    expect(divide(5, 0)).toBe(Infinity);
  });

  test("multiply should handle larger numbers", () => {
    expect(multiply(89, 3)).toBe(267);
  });

  test("divide should correctly divide to a decimal", () => {
    expect(divide(10, 4)).toBe(2.5);
  });
});
