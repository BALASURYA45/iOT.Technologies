import type { Metadata } from "next";
import { Info } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { HeroBackgroundVideo } from "@/components/HeroBackgroundVideo";
import { ProjectShowcaseGrid } from "@/components/ProjectShowcaseGrid";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore sample architecture blueprints and demonstration software concepts by indO.Tamil Technologies across web development, mobile applications, custom software, and e-commerce.",
  alternates: { canonical: "/our-work" },
};

export default function OurWorkPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#06112F] pt-32 pb-20 lg:pt-40 lg:pb-24 text-white">
        <HeroBackgroundVideo overlayClassName="bg-[#06112F]/45" />
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#772CE8]" />
              <span>Portfolio &amp; Reference Architectures</span>
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Solution Blueprints &amp;{" "}
              <span className="text-[#818CF8]">
                Demonstration Work
              </span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-300">
              Explore how {SITE_CONFIG.brandFull} architects custom software
              systems, web platforms, mobile applications, and modern
              e-commerce storefronts.
            </p>
          </div>
        </div>
      </section>

      {/* Transparency Banner + Filterable Showcase */}
      <section className="py-16 bg-[#F5F7FC]">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="mb-10 flex items-start gap-3 rounded-2xl border border-[#087BEF]/25 bg-white p-5 shadow-sm">
            <Info className="h-5 w-5 shrink-0 text-[#087BEF] mt-0.5" />
            <div className="text-sm text-slate-600 leading-relaxed">
              <strong className="text-[#071B5E]">
                Demonstration Concepts Notice:
              </strong>{" "}
              The showcases below are clearly labelled sample solution
              blueprints created by {SITE_CONFIG.brandFull} to demonstrate our
              engineering standards, interface quality, and technical stack—until
              verified client case studies are published with client permission.
            </div>
          </div>

          <ProjectShowcaseGrid />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
