
/**
 * Unit tests for src/validation/passwordValidationUtils.js.
 * These functions support password requirements during
 * customer registration in the Hotel Booking Management System.
 */

import {
  hasUppercase,
  hasLowercase,
  hasNumber,
  hasMinimumLength
} from "../src/validation/passwordValidationUtils.js";

describe("hasUppercase()", () => {
  test("detects uppercase letters", () => {
    expect(hasUppercase("HotelBooking")).toBe(true);
  });

  test("returns false when there are no uppercase letters", () => {
    expect(hasUppercase("hotelbooking")).toBe(false);
  });

  test("returns false for an empty string", () => {
    expect(hasUppercase("")).toBe(false);
  });
});

describe("hasLowercase()", () => {
  test("detects lowercase letters", () => {
    expect(hasLowercase("Hotel123")).toBe(true);
  });

  test("returns false when there are no lowercase letters", () => {
    expect(hasLowercase("HOTEL123")).toBe(false);
  });

  test("returns false for an empty string", () => {
    expect(hasLowercase("")).toBe(false);
  });
});

describe("hasNumber()", () => {
  test("returns true when numbers exist", () => {
    expect(hasNumber("Hotel123")).toBe(true);
  });

  test("returns false when numbers are missing", () => {
    expect(hasNumber("HotelBooking")).toBe(false);
  });

  test("returns a boolean value", () => {
    expect(typeof hasNumber("Hotel123")).toBe("boolean");
  });

  test("returns false for an empty string", () => {
    expect(hasNumber("")).toBe(false);
  });
});

describe("hasMinimumLength()", () => {
  test("accepts a password at the exact minimum length", () => {
    expect(hasMinimumLength("Hotel123", 8)).toBe(true);
  });

  test("rejects a password one character below the minimum", () => {
    expect(hasMinimumLength("Hotel12", 8)).toBe(false);
  });

  test("accepts a password longer than the minimum", () => {
    expect(hasMinimumLength("HotelBooking123", 8)).toBe(true);
  });

  test("rejects an empty password", () => {
    expect(hasMinimumLength("", 8)).toBe(false);
  });
});
