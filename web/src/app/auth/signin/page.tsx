"use client";
import { signIn } from "next-auth/react";

export default function SignIn() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="card p-8 max-w-md w-full">
        <h1 className="text-2xl font-semibold mb-6">Sign in</h1>
        <div className="flex flex-col gap-3">
          <button className="btn-primary px-4 py-2 rounded-md" onClick={() => signIn("google")}>Continue with Google</button>
          <button className="px-4 py-2 rounded-md border" onClick={() => signIn("email")}>Continue with Email</button>
          <a className="text-sm underline" href="/guest">Continue as guest</a>
        </div>
      </div>
    </main>
  );
}
