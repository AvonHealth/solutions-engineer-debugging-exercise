import { describe, it, expect } from "vitest";
import { expandOccurrences } from "./recurrence";

// These tests currently pass. They were written when the feature shipped.

function localTimes(firstUtc: string, intervalDays: number, count: number, tz: string): string[] {
  return expandOccurrences(firstUtc, intervalDays, count).map((iso) =>
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso)),
  );
}

describe("expandOccurrences", () => {
  it("first occurrence is correct", () => {
    const t = localTimes("2025-01-06T14:00:00.000Z", 7, 1, "America/New_York");
    expect(t[0]).toBe("09:00 AM");
  });

  it("weekly block stays at 9:00 AM in winter", () => {
    // Four weeks, all in January (no DST change in this window).
    const t = localTimes("2025-01-06T14:00:00.000Z", 7, 4, "America/New_York");
    expect(t.every((x) => x === "09:00 AM")).toBe(true);
  });

  it("weekly block stays at 2:00 PM in summer", () => {
    // Four weeks in June (no DST change in this window).
    const t = localTimes("2025-06-02T18:00:00.000Z", 7, 4, "America/New_York");
    expect(t.every((x) => x === "02:00 PM")).toBe(true);
  });
});
