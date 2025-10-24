import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ServiceWorkerRegistrar } from "@/components/ServiceWorkerRegistrar";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Serenity – Private Wellness Companion",
  description: "Privacy-first wellness app with an accessible conversational avatar, content, and provider marketplace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ServiceWorkerRegistrar />
        <header className="w-full p-4 flex items-center justify-between">
          <Link href="/" className="font-semibold">Serenity</Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/auth/signin">Sign in</Link>
          </nav>
        </header>
        {children}
        <footer className="w-full p-6 text-center text-xs text-zinc-500">
          <p>
            Not a medical service. For emergencies, call your local hotline.
          </p>
        </footer>
      </body>
    </html>
  );
}
