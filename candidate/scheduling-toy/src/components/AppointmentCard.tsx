import type { ExpandedAppointment } from "../api";
import { formatLocal, zoneLabel } from "../format";

interface Props {
  appointment: ExpandedAppointment;
}

export default function AppointmentCard({ appointment }: Props) {
  const { occurrencesUtc, displayTimezone, firstOccurrenceUtc } = appointment;

  // The first occurrence defines what time the clinic expects to see.
  const expectedTime = formatLocal(firstOccurrenceUtc, displayTimezone).time;

  return (
    <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <header className="flex items-baseline justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            {appointment.title}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            {appointment.provider} · {zoneLabel(appointment.displayTimezone)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Intended
          </p>
          <p className="text-sm font-medium text-slate-700">
            {appointment.intendedLocalTime}
          </p>
        </div>
      </header>

      <ul className="divide-y divide-slate-50">
        {occurrencesUtc.map((iso, i) => {
          const { date, time, zone } = formatLocal(iso, displayTimezone);
          const drifted = time !== expectedTime;
          return (
            <li
              key={iso}
              className={
                "flex items-center justify-between px-5 py-2.5 text-sm " +
                (drifted ? "bg-amber-50" : "")
              }
            >
              <span className="flex items-center gap-3">
                <span className="w-6 text-right font-mono text-xs text-slate-400">
                  {i + 1}
                </span>
                <span className="text-slate-700">{date}</span>
              </span>
              <span className="flex items-center gap-2">
                <span
                  className={
                    "font-mono " +
                    (drifted ? "font-medium text-amber-700" : "text-slate-800")
                  }
                >
                  {time} {zone}
                </span>
                {drifted && (
                  <span className="rounded bg-amber-200/70 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                    shifted
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
