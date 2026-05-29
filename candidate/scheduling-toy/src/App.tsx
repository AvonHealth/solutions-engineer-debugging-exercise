import ScheduleView from "./components/ScheduleView";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-6 py-5">
          <div className="flex items-center gap-2">
            <div className="h-6 w-1.5 rounded-full bg-teal-600" />
            <h1 className="text-lg font-semibold">Lakeside Family Health</h1>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Recurring appointments · calendar view
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8">
        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <span className="inline-block h-3 w-3 rounded-sm border border-amber-300 bg-amber-50" />
          Highlighted rows show a time that differs from the first occurrence.
        </div>
        <ScheduleView />
      </main>
    </div>
  );
}
