import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface CtaBannerProps {
  headline?: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
}

export function CtaBanner({
  headline = "Have an Idea? Let's Build Something Great Together.",
  description = "Whether you're launching a new product or transforming an existing business, our team is ready to help.",
  buttonLabel = "Start Your Project",
  href = "/contact",
}: CtaBannerProps) {
  return (
    <section className="py-20 bg-white">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <div className="relative overflow-hidden rounded-3xl bg-[#06112F] px-6 py-14 sm:px-12 sm:py-18 lg:px-16 shadow-2xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#087BEF]/25 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#FF8500]/20 blur-[100px]"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-slate-200">
                <Sparkles className="h-3.5 w-3.5 text-[#FF8500]" />
                <span>indO.Tamil Technologies — Partner With Us</span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {headline}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href={href}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#3730A3] hover:bg-[#312E81] px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:shadow-[#087BEF]/30 hover:-translate-y-0.5"
              >
                {buttonLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
