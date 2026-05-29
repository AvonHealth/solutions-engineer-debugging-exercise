// server/index.ts
// ---------------
// Minimal Node/Express API for the scheduling service.
//
//   npm run server   -> starts the API on http://localhost:8787
//   npm run demo     -> prints the schedule to the console (no browser needed)
//
// The React app fetches GET /api/appointments from this server.

import express from "express";
import { appointments } from "./appointments";
import { expandOccurrences } from "./recurrence";
import type { ExpandedAppointment } from "./types";

const PORT = 8787;

export function buildExpanded(): ExpandedAppointment[] {
  return appointments.map((appt) => ({
    ...appt,
    occurrencesUtc: expandOccurrences(
      appt.firstOccurrenceUtc,
      appt.intervalDays,
      appt.count,
    ),
  }));
}

function formatLocal(iso: string, tz: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(iso));
}

// `npm run demo` -> console output, equivalent to what the clinic sees.
export function runDemo(): void {
  for (const appt of buildExpanded()) {
    console.log("=".repeat(64));
    console.log(`${appt.id}  |  ${appt.title}`);
    console.log(`Timezone shown to clinic: ${appt.displayTimezone}`);
    console.log(`Intended: ${appt.intendedLocalTime}`);
    console.log("-".repeat(64));
    appt.occurrencesUtc.forEach((iso, i) => {
      const n = String(i + 1).padStart(2, " ");
      console.log(`  occurrence ${n}:  ${formatLocal(iso, appt.displayTimezone)}`);
    });
    console.log("");
  }
}

function startServer(): void {
  const app = express();
  app.get("/api/appointments", (_req, res) => {
    res.json(buildExpanded());
  });
  app.listen(PORT, () => {
    console.log(`Scheduling API running at http://localhost:${PORT}`);
    console.log(`Try: curl http://localhost:${PORT}/api/appointments`);
  });
}

// Decide what to do based on how the file was invoked.
const mode = process.argv[2];
if (mode === "demo") {
  runDemo();
} else {
  startServer();
}
