import {
  hasUppercase,
  hasLowercase,
  hasNumber,
  hasMinimumLength
} from "../src/validation/passwordValidationUtils.js";

describe("Password Validation Utilities", () => {
  test("hasUppercase should detect uppercase letters", () => {
    expect(hasUppercase("HotelBooking")).toBe(true);
    expect(hasUppercase("hotelbooking")).toBe(false);
  });

  test("hasLowercase should detect lowercase letters", () => {
    expect(hasLowercase("HOTEL123")).toBe(false);
    expect(hasLowercase("Hotel123")).toBe(true);
  });

  test("hasNumber should return a boolean", () => {
    expect(hasNumber("Hotel123")).toBe(true);
    expect(hasNumber("HotelBooking")).toBe(false);
  });

  test("hasMinimumLength should accept the exact minimum length", () => {
    expect(hasMinimumLength("Hotel123", 8)).toBe(true);
  });

  test("hasMinimumLength should reject shorter passwords", () => {
    expect(hasMinimumLength("Hotel12", 8)).toBe(false);
  });
});