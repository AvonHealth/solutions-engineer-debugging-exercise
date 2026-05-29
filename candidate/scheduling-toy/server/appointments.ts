import type { RecurringAppointment } from "./types";

// Sample recurring appointments.
// One crosses a Daylight Saving Time boundary;
// one never crosses a boundary and acts as a control.
export const appointments: RecurringAppointment[] = [
  {
    id: "appt-1001",
    title: "Dr. Patel — New Patient Block",
    provider: "Dr. Patel",
    displayTimezone: "America/New_York",
    intervalDays: 7,
    count: 12,
    createdAtUtc: "2025-01-06T14:00:00.000Z",
    firstOccurrenceUtc: "2025-01-06T14:00:00.000Z",
    intendedLocalTime: "Mondays at 9:00 AM Eastern",
  },
  {
    id: "appt-1003",
    title: "Group Therapy Session",
    provider: "Dr. Lin",
    displayTimezone: "America/New_York",
    intervalDays: 7,
    count: 4,
    createdAtUtc: "2025-06-02T18:00:00.000Z",
    firstOccurrenceUtc: "2025-06-02T18:00:00.000Z",
    intendedLocalTime: "Mondays at 2:00 PM Eastern",
  },
];
