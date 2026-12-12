
/**
 * Unit tests for src/logic/rangeUtils.js.
 * These functions support numerical range checks
 * and room price validation in the Hotel Booking Management System.
 */
import { jest } from "@jest/globals";

import {
  clamp,
  between,
  randomInt,
  randomFloat
} from "../src/logic/rangeUtils.js";

describe("clamp()", () => {
  test("returns minimum when value is below the range", () => {
    expect(clamp(5, 10, 100)).toBe(10);
  });

  test("returns maximum when value is above the range", () => {
    expect(clamp(150, 10, 100)).toBe(100);
  });

  test("keeps a value inside the range unchanged", () => {
    expect(clamp(50, 10, 100)).toBe(50);
  });

  test("keeps a value equal to the minimum unchanged", () => {
    expect(clamp(10, 10, 100)).toBe(10);
  });

  test("keeps a value equal to the maximum unchanged", () => {
    expect(clamp(100, 10, 100)).toBe(100);
  });
});

describe("between()", () => {
  test("returns true for a value inside the range", () => {
    expect(between(50, 10, 100)).toBe(true);
  });

  test("returns true when value equals the minimum", () => {
    expect(between(10, 10, 100)).toBe(true);
  });

  test("returns true when value equals the maximum", () => {
    expect(between(100, 10, 100)).toBe(true);
  });

  test("returns false for a value below the minimum", () => {
    expect(between(5, 10, 100)).toBe(false);
  });

  test("returns false for a value above the maximum", () => {
    expect(between(150, 10, 100)).toBe(false);
  });
});

describe("randomInt()", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("can return the minimum value", () => {
    jest.spyOn(Math, "random").mockReturnValue(0);
    expect(randomInt(10, 100)).toBe(10);
  });

  test("can return the maximum value", () => {
    jest.spyOn(Math, "random").mockReturnValue(0.999999);
    expect(randomInt(10, 100)).toBe(100);
  });

  test("returns an integer within the range", () => {
    jest.spyOn(Math, "random").mockReturnValue(0.5);
    expect(randomInt(10, 100)).toBe(55);
  });
});

describe("randomFloat()", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("can return the minimum value", () => {
    jest.spyOn(Math, "random").mockReturnValue(0);
    expect(randomFloat(10, 100)).toBe(10);
  });

  test("returns the midpoint when Math.random() is 0.5", () => {
    jest.spyOn(Math, "random").mockReturnValue(0.5);
    expect(randomFloat(10, 100)).toBe(55);
  });

  test("returns a value below the maximum", () => {
    jest.spyOn(Math, "random").mockReturnValue(0.999999);
    expect(randomFloat(10, 100)).toBeCloseTo(99.99991);
  });
});
