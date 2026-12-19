import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, ShieldAlert } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { DynamicIcon } from "@/components/DynamicIcon";
import { HeroBackgroundVideo } from "@/components/HeroBackgroundVideo";
import { FadeIn } from "@/components/MotionPrimitives";
import { INDUSTRIES_LIST } from "@/data/industries";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Discover how indO.Tamil Technologies builds tailored custom software, web, mobile, and e-commerce solutions across Healthcare, Education, FinTech, Retail, Manufacturing, Logistics, Real Estate, Professional Services, and Startups.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#06112F] pt-32 pb-20 lg:pt-40 lg:pb-24 text-white">
        <HeroBackgroundVideo overlayClassName="bg-[#06112F]/45" />
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#FF8500]" />
              <span>Sector-Aligned Digital Solutions</span>
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Technology Engineered for{" "}
              <span className="text-[#818CF8]">
                Every Industry We Serve
              </span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-300">
              {SITE_CONFIG.brandFull} adapts proven custom software, web, mobile,
              and e-commerce engineering to the operational workflows and
              compliance realities of diverse global sectors.
            </p>
          </div>

        </div>
      </section>

      {/* Sticky Sub-Navigation Anchor Strip */}
      <div className="hidden lg:block sticky top-[120px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="w-full flex items-center gap-2 overflow-x-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 py-3">
          {INDUSTRIES_LIST.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="shrink-0 rounded-lg border border-slate-200/80 bg-[#F5F7FC] px-3 py-1.5 text-xs font-semibold text-[#071B5E] transition hover:border-[#087BEF] hover:bg-[#071B5E] hover:text-white"
            >
              {ind.name}
            </a>
          ))}
        </div>
      </div>

      {/* Industry Detailed Cards */}
      <section className="py-16 bg-[#F5F7FC]">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 space-y-10">
          {INDUSTRIES_LIST.map((industry) => {
            const accentColor =
              industry.accent === "orange"
                ? "bg-[#FF8500]/10 text-[#FF8500]"
                : industry.accent === "purple"
                ? "bg-[#772CE8]/10 text-[#772CE8]"
                : "bg-[#087BEF]/10 text-[#087BEF]";

            return (
              <FadeIn key={industry.id}>
                <article
                  id={industry.id}
                  className="scroll-mt-28 rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-10 shadow-sm transition hover:shadow-md"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center border-b border-slate-100 pb-8">
                    <div className="lg:col-span-4">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#06112F] border border-slate-200/80 shadow-sm">
                        <Image
                          src={industry.image}
                          alt={`${industry.name} software engineering visual`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 30vw"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-8 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4 max-w-2xl">
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${accentColor}`}
                        >
                          <DynamicIcon name={industry.icon} className="h-7 w-7" />
                        </div>
                        <div>
                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071B5E]">
                            {industry.name}
                          </h2>
                          <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                            {industry.introduction}
                          </p>
                        </div>
                      </div>

                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          `Industry Inquiry: ${industry.name}`
                        )}`}
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#3730A3] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#312E81]"
                      >
                        Discuss {industry.name} Solution
                        <ArrowRight className="h-4 w-4 text-white" />
                      </Link>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div className="rounded-2xl bg-[#F5F7FC] p-6 border border-slate-200/60">
                      <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071B5E] mb-3">
                        <ShieldAlert className="h-4 w-4 text-[#FF8500]" />
                        Common Business Challenges
                      </h3>
                      <ul className="space-y-2.5 text-sm text-slate-600">
                        {industry.challenges.map((c) => (
                          <li key={c} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8500]" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#F5F7FC] p-6 border border-slate-200/60">
                      <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071B5E] mb-3">
                        <Layers className="h-4 w-4 text-[#772CE8]" />
                        Relevant Software Solutions
                      </h3>
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        {industry.solutions.map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#772CE8]" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#071B5E]/[0.03] p-6 border border-[#087BEF]/20">
                      <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087BEF] mb-3">
                        <CheckCircle2 className="h-4 w-4 text-[#087BEF]" />
                        Potential Business Benefits
                      </h3>
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        {industry.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#087BEF]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
