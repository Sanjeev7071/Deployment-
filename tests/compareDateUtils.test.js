import {
  isBefore,
  isAfter,
  isSameDay,
  differenceInDays
} from "../src/dates/compareDateUtils.js";

describe("Date Comparison Utilities", () => {
  test("isBefore should identify an earlier date", () => {
    expect(
      isBefore(new Date("2026-06-01"), new Date("2026-06-05"))
    ).toBe(true);
  });

  test("isAfter should identify a later date", () => {
    expect(
      isAfter(new Date("2026-06-05"), new Date("2026-06-01"))
    ).toBe(true);
  });

  test("isSameDay should identify the same calendar date", () => {
    expect(
      isSameDay(
        new Date("2026-06-01T08:00:00"),
        new Date("2026-06-01T18:00:00")
      )
    ).toBe(true);
  });

  test("isSameDay should reject different dates on the same weekday", () => {
    expect(
      isSameDay(new Date("2026-06-01"), new Date("2026-06-08"))
    ).toBe(false);
  });

  test("differenceInDays should calculate the correct number of days", () => {
    expect(
      differenceInDays(new Date("2026-06-05"), new Date("2026-06-01"))
    ).toBe(4);
  });
});