// Formats a UTC ISO timestamp for display in a given IANA timezone.
// This formatting is correct; it faithfully shows whatever instant it is given.

export interface LocalParts {
  date: string; // e.g. "Mon, Mar 10, 2025"
  time: string; // e.g. "10:00 AM"
  zone: string; // e.g. "Eastern"
}

// A DST-agnostic, human-friendly zone label, e.g. "Eastern" (never "EST"/"EDT").
export function zoneLabel(timeZone: string): string {
  // "longGeneric" gives the daylight-savings-independent name, e.g. "Eastern Time".
  const generic =
    new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "longGeneric" })
      .formatToParts(new Date())
      .find((p) => p.type === "timeZoneName")?.value ?? "";

  // Trim the trailing " Time" so it reads as just "Eastern".
  return generic.replace(/\s+Time$/, "");
}

export function formatLocal(iso: string, timeZone: string): LocalParts {
  const d = new Date(iso);

  const date = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(d);

  const time = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
  }).format(d);

  return { date, time, zone: zoneLabel(timeZone) };
}
