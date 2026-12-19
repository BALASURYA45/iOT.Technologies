import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[#06112F] pt-36 pb-28 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-60"
      />
      <div className="relative z-10 mx-auto max-w-2xl px-4 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#FF8500] ring-1 ring-white/15">
          <Compass className="h-8 w-8" />
        </div>
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.25em] text-[#087BEF]">
          Error 404
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
          Page Not Found
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          The page you are looking for may have moved or does not exist. Let us
          guide you back to our core services and solutions.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#3730A3] hover:bg-[#312E81] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            Contact Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
