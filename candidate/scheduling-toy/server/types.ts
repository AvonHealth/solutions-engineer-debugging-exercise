// Shared domain types for the scheduling service.

export interface RecurringAppointment {
  id: string;
  title: string;
  provider: string;
  /** IANA timezone the clinic sees this appointment in, e.g. "America/New_York". */
  displayTimezone: string;
  /** 7 = weekly, 14 = biweekly, etc. */
  intervalDays: number;
  /** How many occurrences to generate. */
  count: number;
  /** When the rule was created, stored in UTC (like everything in our DB). */
  createdAtUtc: string;
  /** The first occurrence, stored in UTC. */
  firstOccurrenceUtc: string;
  /** Human note of what the clinic actually intended. */
  intendedLocalTime: string;
}

/** What the API returns: an appointment plus its expanded occurrences (UTC ISO strings). */
export interface ExpandedAppointment extends RecurringAppointment {
  occurrencesUtc: string[];
}
