import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, Layers, ShieldAlert } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { DynamicIcon } from "@/components/DynamicIcon";
import { HeroBackgroundVideo } from "@/components/HeroBackgroundVideo";
import { FadeIn } from "@/components/MotionPrimitives";
import { SERVICES_LIST } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore digital engineering services from indO.Tamil Technologies: custom software development, website development, mobile application development, and e-commerce platforms.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: SERVICES_LIST.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.whatItIs,
        provider: {
          "@type": "Organization",
          name: SITE_CONFIG.brandFull,
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#06112F] pt-32 pb-20 lg:pt-40 lg:pb-24 text-white">
        <HeroBackgroundVideo overlayClassName="bg-[#06112F]/45" />
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#818CF8]" />
              <span>Digital Engineering Services</span>
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Focused Digital{" "}
              <span className="text-[#818CF8]">
                Engineering Services
              </span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-300">
              We build custom software, responsive websites, mobile apps, and
              e-commerce platforms tailored to your business goals and growth
              trajectory.
            </p>
          </div>

          {/* Hero Summary */}
        </div>
      </section>

      {/* Sticky Sub-Navigation Anchor Strip */}
      <div className="hidden lg:block sticky top-[120px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="w-full flex items-center gap-2 overflow-x-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 py-3">
          {SERVICES_LIST.map((service) => (
            <a
              key={service.id}
              href={`#${service.slug}`}
              className="shrink-0 rounded-lg border border-slate-200/80 bg-[#F5F7FC] px-3 py-1.5 text-xs font-semibold text-[#071B5E] transition hover:border-[#087BEF] hover:bg-[#071B5E] hover:text-white"
            >
              {service.title}
            </a>
          ))}
        </div>
      </div>

      {/* Detailed Service Sections */}
      <section className="py-16 bg-[#F5F7FC]">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 space-y-12">
          {SERVICES_LIST.map((service, idx) => {
            const isDarkHighlight = idx % 2 === 1;
            return (
              <FadeIn key={service.id}>
                <article
                  id={service.slug}
                  className={`scroll-mt-28 rounded-3xl border p-8 sm:p-10 lg:p-12 shadow-sm ${
                    isDarkHighlight
                      ? "border-slate-200/90 bg-white"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                    {/* Left Column: Overview + Capabilities + Tech */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#071B5E] text-[#FF8500] shadow-md">
                          <DynamicIcon name={service.icon} className="h-7 w-7" />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-widest text-[#087BEF]">
                            Service {String(idx + 1).padStart(2, "0")}
                          </span>
                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071B5E]">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          What It Is
                        </h3>
                        <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                          {service.whatItIs}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#F5F7FC] p-5 border border-slate-200/70">
                        <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071B5E] mb-3">
                          <Layers className="h-4 w-4 text-[#772CE8]" />
                          Core Scope &amp; Deliverables
                        </h3>
                        <ul className="space-y-2">
                          {service.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="flex items-center gap-2.5 text-sm font-medium text-[#06112F]"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#FF8500]" />
                              {cap}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                          <Cpu className="h-4 w-4 text-[#087BEF]" />
                          Technologies Involved
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#071B5E]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Challenges, Approach, Benefits, CTA */}
                    <div className="lg:col-span-7 flex flex-col justify-between space-y-6 lg:border-l lg:border-slate-100 lg:pl-10">
                      <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-100 bg-[#F5F7FC]/60 p-6">
                          <h3 className="flex items-center gap-2 text-sm font-bold text-[#071B5E]">
                            <ShieldAlert className="h-4 w-4 text-[#FF8500]" />
                            Business Challenges It Solves
                          </h3>
                          <ul className="mt-3 space-y-2">
                            {service.challengesSolved.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-slate-600"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#087BEF]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-sm font-bold text-[#071B5E]">
                            Our Engineering Approach
                          </h3>
                          <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                            {service.approach}
                          </p>
                        </div>

                        <div>
                          <h3 className="text-sm font-bold text-[#071B5E]">
                            Key Business Benefits
                          </h3>
                          <ul className="mt-3 grid grid-cols-1 gap-2.5">
                            {service.benefits.map((benefit) => (
                              <li
                                key={benefit}
                                className="flex items-start gap-2.5 text-sm text-slate-700"
                              >
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#087BEF] mt-0.5" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                        <span className="text-xs font-medium text-slate-500">
                          Ready to scope your {service.title.toLowerCase()} needs?
                        </span>
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#071B5E] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#087BEF]"
                        >
                          Discuss Your Requirements
                          <ArrowRight className="h-4 w-4 text-[#FF8500]" />
                        </Link>
                      </div>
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
