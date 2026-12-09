import {
  isEmail,
  hasAtSymbol,
  hasDomain,
  hasValidLength
} from "../src/validation/emailValidationUtils.js";

describe("Email Validation Utilities", () => {
  test("isEmail should accept an email containing @", () => {
    expect(isEmail("customer@example.com")).toBe(true);
  });

  test("isEmail should reject an email without @", () => {
    expect(isEmail("customerexample.com")).toBe(false);
  });

  test("hasAtSymbol should return true when @ exists", () => {
    expect(hasAtSymbol("customer@example.com")).toBe(true);
  });

  test("hasAtSymbol should return false when @ is missing", () => {
    expect(hasAtSymbol("customerexample.com")).toBe(false);
  });

  test("hasDomain should reject an email without @", () => {
    expect(hasDomain("customerexample.com")).toBe(false);
  });

  test("hasValidLength should check the minimum length", () => {
    expect(hasValidLength("abc123")).toBe(true);
    expect(hasValidLength("abc")).toBe(false);
  });
});