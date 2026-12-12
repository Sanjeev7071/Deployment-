/**
 * Unit tests for src/validation/numberValidationUtils.js.
 * These functions support validation of room prices,
 * guest counts and numerical booking inputs in the
 * Hotel Booking Management System.
 */

import {
  isNumber,
  isInteger,
  inRange,
  isFiniteNumber
} from "../src/validation/numberValidationUtils.js";

describe("isNumber()", () => {
  test.each([[100], [12.5], [0], [-10], [-0], [Infinity]])(
    "accepts %p",
    (value) => {
      expect(isNumber(value)).toBe(true);
    }
  );

  test.each([["100"], ["hotel"], [NaN], [null], [undefined], [true], [[]], [{}]])(
    "rejects %p",
    (value) => {
      expect(isNumber(value)).toBe(false);
    }
  );
});

describe("isInteger()", () => {
  test.each([[10], [0], [-5], [5.0]])("accepts %p", (value) => {
    expect(isInteger(value)).toBe(true);
  });

  test.each([[12.5], ["10"], [NaN], [Infinity], [null], [undefined]])(
    "rejects %p",
    (value) => {
      expect(isInteger(value)).toBe(false);
    }
  );
});

describe("inRange()", () => {
  test("accepts a value inside the range", () => {
    expect(inRange(100, 50, 200)).toBe(true);
  });

  test("includes the minimum", () => {
    expect(inRange(50, 50, 200)).toBe(true);
  });

  test("includes the maximum", () => {
    expect(inRange(200, 50, 200)).toBe(true);
  });

  test("rejects a value just below the minimum", () => {
    expect(inRange(49, 50, 200)).toBe(false);
  });

  test("rejects a value just above the maximum", () => {
    expect(inRange(201, 50, 200)).toBe(false);
  });

  test("works with decimal values", () => {
    expect(inRange(0.5, 0, 1)).toBe(true);
  });

  test("works with a negative range", () => {
    expect(inRange(-5, -10, 0)).toBe(true);
  });

  test("rejects NaN", () => {
    expect(inRange(NaN, 50, 200)).toBe(false);
  });

  test("documents current behavior: always false when min is greater than max", () => {
    expect(inRange(5, 10, 1)).toBe(false);
  });
});

describe("isFiniteNumber()", () => {
  test.each([[100], [12.5], [-10], [0]])("accepts %p", (value) => {
    expect(isFiniteNumber(value)).toBe(true);
  });

  test.each([[Infinity], [-Infinity], [NaN], ["100"], [null], [undefined]])(
    "rejects %p",
    (value) => {
      expect(isFiniteNumber(value)).toBe(false);
    }
  );

  test("differs from isNumber for Infinity", () => {
    expect(isNumber(Infinity)).toBe(true);
    expect(isFiniteNumber(Infinity)).toBe(false);
  });
});