// Talks to the Express API (proxied via Vite to http://localhost:8787).

export interface ExpandedAppointment {
  id: string;
  title: string;
  provider: string;
  displayTimezone: string;
  intervalDays: number;
  count: number;
  createdAtUtc: string;
  firstOccurrenceUtc: string;
  intendedLocalTime: string;
  occurrencesUtc: string[];
}

export async function fetchAppointments(): Promise<ExpandedAppointment[]> {
  const res = await fetch("/api/appointments");
  if (!res.ok) {
    throw new Error(`API responded with ${res.status}`);
  }
  return (await res.json()) as ExpandedAppointment[];
}
