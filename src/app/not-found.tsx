import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-bg text-fg flex min-h-dvh flex-col items-center justify-center px-6 py-24">
      <div className="border-border bg-surface w-full max-w-xl rounded-[24px] border p-8 sm:p-12">
        <p className="text-accent font-mono text-xs tracking-[0.2em] uppercase">
          404 / Not Found
        </p>
        <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight italic sm:text-6xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="text-fg-muted mt-4 text-base leading-relaxed">
          The route you requested could not be found. Return to the portfolio
          home page to view projects, experience, and contact details.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="bg-inverted-bg text-inverted-fg hover:bg-accent hover:text-accent-fg inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wider uppercase transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
