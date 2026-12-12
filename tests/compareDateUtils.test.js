
/**
 * Unit tests for src/dates/compareDateUtils.js.
 * These functions support hotel booking date validation,
 * same-day arrival and departure checks, and stay-duration calculations.
 * Dates use local constructors to avoid time-zone parsing differences.
 */

import {
  isBefore,
  isAfter,
  isSameDay,
  differenceInDays
} from "../src/dates/compareDateUtils.js";

const checkIn = new Date(2026, 11, 10);
const checkOut = new Date(2026, 11, 13);

describe("isBefore()", () => {
  test("check-in is before check-out", () => {
    expect(isBefore(checkIn, checkOut)).toBe(true);
  });

  test("check-out is not before check-in", () => {
    expect(isBefore(checkOut, checkIn)).toBe(false);
  });

  test("equal dates are not before each other", () => {
    expect(isBefore(checkIn, new Date(2026, 11, 10))).toBe(false);
  });

  test("works across a year boundary", () => {
    expect(isBefore(new Date(2026, 11, 31), new Date(2027, 0, 1))).toBe(true);
  });
});

describe("isAfter()", () => {
  test("check-out is after check-in", () => {
    expect(isAfter(checkOut, checkIn)).toBe(true);
  });

  test("check-in is not after check-out", () => {
    expect(isAfter(checkIn, checkOut)).toBe(false);
  });

  test("equal dates are not after each other", () => {
    expect(isAfter(checkIn, new Date(2026, 11, 10))).toBe(false);
  });
});

describe("isSameDay()", () => {
  test("same date at different times is the same day", () => {
    expect(isSameDay(new Date(2026, 5, 1, 8, 0), new Date(2026, 5, 1, 18, 0))).toBe(true);
  });

  test("consecutive days are different", () => {
    expect(isSameDay(new Date(2026, 11, 10), new Date(2026, 11, 11))).toBe(false);
  });

  test("same weekday one week apart is different", () => {
    expect(isSameDay(new Date(2026, 5, 1), new Date(2026, 5, 8))).toBe(false);
  });

  test("same day and month in different years is different", () => {
    expect(isSameDay(new Date(2026, 11, 10), new Date(2027, 11, 10))).toBe(false);
  });
});

describe("differenceInDays()", () => {
  test("four-night stay", () => {
    expect(differenceInDays(new Date(2026, 5, 5), new Date(2026, 5, 1))).toBe(4);
  });

  test("one day apart", () => {
    expect(differenceInDays(new Date(2026, 11, 11), new Date(2026, 11, 10))).toBe(1);
  });

  test("same date gives zero", () => {
    expect(differenceInDays(checkIn, new Date(2026, 11, 10))).toBe(0);
  });

  test("earlier first date gives a negative number", () => {
    expect(differenceInDays(checkIn, checkOut)).toBe(-3);
  });
});
