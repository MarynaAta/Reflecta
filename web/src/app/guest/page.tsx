export default function Guest() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="card p-8 max-w-md w-full">
        <h1 className="text-2xl font-semibold mb-2">Guest Mode</h1>
        <p className="text-sm text-zinc-600 mb-4">
          Limited functionality. Data stored locally; no account linkage.
        </p>
        <a className="btn-success px-4 py-2 rounded-md" href="/dashboard">Continue</a>
      </div>
    </main>
  );
}
