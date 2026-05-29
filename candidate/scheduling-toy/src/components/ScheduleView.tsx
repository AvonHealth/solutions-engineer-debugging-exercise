import { useEffect, useState } from "react";
import { fetchAppointments, type ExpandedAppointment } from "../api";
import AppointmentCard from "./AppointmentCard";

export default function ScheduleView() {
  const [appointments, setAppointments] = useState<ExpandedAppointment[] | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAppointments()
      .then(setAppointments)
      .catch((e) => setError(String(e)));
  }, []);

  if (error) {
    return (
      <div className="rounded-lg border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800">
        <p className="font-semibold">Couldn’t reach the scheduling API.</p>
        <p className="mt-1">
          Make sure the server is running. Start everything with{" "}
          <code className="rounded bg-rose-100 px-1 font-mono">npm run dev</code>, or
          run the console version with{" "}
          <code className="rounded bg-rose-100 px-1 font-mono">npm run demo</code>.
        </p>
        <p className="mt-2 font-mono text-xs text-rose-500">{error}</p>
      </div>
    );
  }

  if (!appointments) {
    return <p className="text-sm text-slate-500">Loading schedule…</p>;
  }

  return (
    <div className="space-y-6">
      {appointments.map((appt) => (
        <AppointmentCard key={appt.id} appointment={appt} />
      ))}
    </div>
  );
}
