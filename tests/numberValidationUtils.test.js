import { isNumber, inRange } from "../src/validation/numberValidationUtils.js";

describe("Number Validation Utilities", () => {
  test("isNumber should accept valid numbers", () => {
    expect(isNumber(100)).toBe(true);
    expect(isNumber(12.5)).toBe(true);
    expect(isNumber(0)).toBe(true);
  });

  test("isNumber should reject invalid numbers", () => {
    expect(isNumber("100")).toBe(false);
    expect(isNumber(NaN)).toBe(false);
    expect(isNumber("hotel")).toBe(false);
  });

  test("inRange should accept values within the range", () => {
    expect(inRange(100, 50, 200)).toBe(true);
  });

  test("inRange should include minimum and maximum values", () => {
    expect(inRange(50, 50, 200)).toBe(true);
    expect(inRange(200, 50, 200)).toBe(true);
  });

  test("inRange should reject values outside the range", () => {
    expect(inRange(40, 50, 200)).toBe(false);
    expect(inRange(250, 50, 200)).toBe(false);
  });
});