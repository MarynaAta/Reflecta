import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="card max-w-xl w-full p-8">
        <h1 className="text-3xl font-semibold mb-3">Serenity</h1>
        <p className="text-zinc-600 mb-6">
          Privacy-first wellness companion. Create a conversational avatar to assess how you feel,
          get quick practices, and connect with licensed professionals.
        </p>
        <div className="flex gap-3">
          <Link className="btn-primary px-4 py-2 rounded-md" href="/auth/signin">Get started</Link>
          <Link className="btn-success px-4 py-2 rounded-md" href="/guest">Try as guest</Link>
        </div>
      </div>
    </main>
  );
}
