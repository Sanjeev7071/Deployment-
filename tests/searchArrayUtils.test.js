
/**
 * Unit tests for contains() in src/arrays/searchArrayUtils.js.
 * In the hotel app it is used to check whether a room has a given amenity.
 */

import { contains } from "../src/arrays/searchArrayUtils.js";

describe("contains", () => {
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

  test("throws a TypeError when the array is null", () => {
    expect(() => contains(null, "wifi")).toThrow(TypeError);
  });
});
