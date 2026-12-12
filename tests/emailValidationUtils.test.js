/**
 * Unit tests for src/validation/emailValidationUtils.js.
 * These functions support customer email validation during
 * registration in the Hotel Booking Management System.
 */

import {
  isEmail,
  hasAtSymbol,
  hasDomain,
  hasValidLength
} from "../src/validation/emailValidationUtils.js";

describe("isEmail()", () => {
  test("accepts an email containing @", () => {
    expect(isEmail("customer@example.com")).toBe(true);
  });
  test("rejects an email without @", () => {
    expect(isEmail("customerexample.com")).toBe(false);
  });
  test("rejects an empty string", () => {
    expect(isEmail("")).toBe(false);
  });
  test("documents current behavior: a lone @ is accepted", () => {
    expect(isEmail("@")).toBe(true);
  });
  test("throws a TypeError for null", () => {
    expect(() => isEmail(null)).toThrow(TypeError);
  });
});

describe("hasAtSymbol()", () => {
  test("true when @ exists", () => {
    expect(hasAtSymbol("customer@example.com")).toBe(true);
  });
  test("false when @ is missing", () => {
    expect(hasAtSymbol("customerexample.com")).toBe(false);
  });
  test("true when @ is the first character", () => {
    expect(hasAtSymbol("@example.com")).toBe(true);
  });
  test("false for an empty string", () => {
    expect(hasAtSymbol("")).toBe(false);
  });
});

describe("hasDomain()", () => {
  test("true when text follows the @", () => {
    expect(hasDomain("customer@example.com")).toBe(true);
  });
  test("false without an @", () => {
    expect(hasDomain("customerexample.com")).toBe(false);
  });
  test("false when nothing follows the @", () => {
    expect(hasDomain("customer@")).toBe(false);
  });
  test("false with two @ symbols", () => {
    expect(hasDomain("a@b@c")).toBe(false);
  });
  test("false for an empty string", () => {
    expect(hasDomain("")).toBe(false);
  });
});

describe("hasValidLength()", () => {
  test("6 characters is valid", () => {
    expect(hasValidLength("abc123")).toBe(true);
  });
  test("5 characters is not valid (documents current minimum)", () => {
    expect(hasValidLength("abc12")).toBe(false);
  });
  test("a short string is not valid", () => {
    expect(hasValidLength("abc")).toBe(false);
  });
  test("an empty string is not valid", () => {
    expect(hasValidLength("")).toBe(false);
  });
});