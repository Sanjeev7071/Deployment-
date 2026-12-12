/**
 * Unit tests for src/arrays/searchArrayUtils.js.
 * These functions support searching, counting and filtering
 * room amenities in the Hotel Booking Management System.
 */

import {
  contains,
  indexOf,
  count,
  unique
} from "../src/arrays/searchArrayUtils.js";

describe("contains()", () => {
  test("returns true when value exists at index 0", () => {
    expect(contains(["parking", "wifi"], "parking")).toBe(true);
  });

  test("returns true when value exists at another index", () => {
    expect(contains(["parking", "wifi"], "wifi")).toBe(true);
  });

  test("returns true when value is the last element", () => {
    expect(contains(["parking", "wifi", "pool"], "pool")).toBe(true);
  });

  test("returns true for a one-element array containing the value", () => {
    expect(contains(["parking"], "parking")).toBe(true);
  });

  test("returns true when the value is duplicated", () => {
    expect(contains(["wifi", "wifi"], "wifi")).toBe(true);
  });

  test("returns false when value does not exist", () => {
    expect(contains(["parking", "wifi"], "breakfast")).toBe(false);
  });

  test("returns false for an empty array", () => {
    expect(contains([], "parking")).toBe(false);
  });

  test("compares strictly, so 2 and '2' are different", () => {
    expect(contains([1, 2, 3], "2")).toBe(false);
  });

  test("finds undefined when it is stored in the array", () => {
    expect(contains([undefined, "wifi"], undefined)).toBe(true);
  });

  test("finds null when it is stored in the array", () => {
    expect(contains([null, "wifi"], null)).toBe(true);
  });

  // Documents current behavior: indexOf compares strictly, and NaN !== NaN.
  test("does not find NaN", () => {
    expect(contains([NaN], NaN)).toBe(false);
  });

  test("throws a TypeError when the array is null", () => {
    expect(() => contains(null, "wifi")).toThrow(TypeError);
  });
});

describe("indexOf()", () => {
  test("returns the index of a value", () => {
    expect(indexOf(["parking", "wifi", "pool"], "wifi")).toBe(1);
  });

  test("returns zero when the value is first", () => {
    expect(indexOf(["parking", "wifi"], "parking")).toBe(0);
  });

  test("returns -1 when the value is missing", () => {
    expect(indexOf(["parking", "wifi"], "pool")).toBe(-1);
  });

  test("returns -1 for an empty array", () => {
    expect(indexOf([], "parking")).toBe(-1);
  });

  test("throws a TypeError when the array is null", () => {
    expect(() => indexOf(null, "wifi")).toThrow(TypeError);
  });
});

describe("count()", () => {
  test("counts occurrences of a value", () => {
    expect(count(["wifi", "parking", "wifi"], "wifi")).toBe(2);
  });

  test("returns zero when the value is missing", () => {
    expect(count(["wifi", "parking"], "pool")).toBe(0);
  });

  test("returns zero for an empty array", () => {
    expect(count([], "wifi")).toBe(0);
  });

  test("counts all matching values", () => {
    expect(count(["wifi", "wifi", "wifi"], "wifi")).toBe(3);
  });

  // Design observation, not a defect: count() uses loose equality (==),
  // while contains() and indexOf() compare strictly. The doc comment does
  // not say which comparison is intended, so this documents current behavior.
  test("uses loose equality for numeric strings", () => {
    expect(count([1, 2, 3], "2")).toBe(1);
  });

  // Another consequence of loose equality: null == undefined is true.
  test("counts null and undefined as the same value", () => {
    expect(count([null, undefined], null)).toBe(2);
  });
});

describe("unique()", () => {
  test("removes duplicate values", () => {
    expect(unique(["wifi", "parking", "wifi"])).toEqual([
      "wifi",
      "parking"
    ]);
  });

  test("keeps the original order of unique values", () => {
    expect(unique(["pool", "wifi", "parking"])).toEqual([
      "pool",
      "wifi",
      "parking"
    ]);
  });

  test("returns an empty array for empty input", () => {
    expect(unique([])).toEqual([]);
  });

  test("handles repeated numbers", () => {
    expect(unique([1, 2, 1, 3, 2])).toEqual([1, 2, 3]);
  });

  test("treats 1 and '1' as different values", () => {
    expect(unique([1, "1"])).toEqual([1, "1"]);
  });

  test("merges repeated NaN values", () => {
    expect(unique([NaN, NaN])).toEqual([NaN]);
  });
});