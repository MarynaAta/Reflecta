export default function Dashboard() {
  return (
    <main className="p-6">
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <section className="card p-4">
          <h2 className="font-semibold mb-2">Mood</h2>
          <p className="text-sm text-zinc-600">Track daily moods.</p>
        </section>
        <section className="card p-4">
          <h2 className="font-semibold mb-2">Action Plan</h2>
          <p className="text-sm text-zinc-600">Short practices and lessons.</p>
        </section>
        <section className="card p-4">
          <h2 className="font-semibold mb-2">Appointments</h2>
          <p className="text-sm text-zinc-600">Upcoming sessions will appear here.</p>
        </section>
      </div>
    </main>
  );
}
