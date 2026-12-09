
import { add, multiply, divide } from "../src/math/basicMathUtils.js";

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
});
