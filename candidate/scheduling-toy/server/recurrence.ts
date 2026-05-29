// recurrence.ts
// -------------
// Expands a recurring appointment into individual occurrences.
//
// Everything in our system is stored in UTC. A recurring appointment is defined
// by its first occurrence (a UTC timestamp), an interval in days (7 = weekly),
// and a count. We convert to the clinic's local timezone only at display time.

// rrule ships as CommonJS; default-import + destructure is the ESM interop.
import pkg from "rrule";
const { RRule } = pkg;

/**
 * Generate `count` occurrences starting from the first one.
 * Returns an array of UTC ISO-8601 strings.
 */
export function expandOccurrences(
  firstOccurrenceUtc: string,
  intervalDays: number,
  count: number,
): string[] {
  const rule = new RRule({
    freq: RRule.DAILY,
    interval: intervalDays,
    count,
    dtstart: new Date(firstOccurrenceUtc),
  });

  return rule.all().map((d) => d.toISOString());
}
