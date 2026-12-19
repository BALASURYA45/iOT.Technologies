"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Globe,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { HeroBackgroundVideo } from "./HeroBackgroundVideo";
import { SITE_CONFIG } from "@/data/site";

const HERO_TRACKS = [
  {
    id: "custom-software",
    tabLabel: "01. Custom Software",
    badge: "Enterprise Software & APIs",
    title: "Custom Software & Business Applications",
    subtitle: "Business Applications, CRM/ERP Systems & Scalable APIs",
    image: "/images/project-erp.jpg",
    highlights: ["Business Applications", "CRM & ERP Platforms", "API Integrations"],
    icon: Code2,
  },
  {
    id: "website-development",
    tabLabel: "02. Website Development",
    badge: "Corporate & Custom Web",
    title: "High-Performance Corporate & Web Platforms",
    subtitle: "Corporate Websites, CMS Platforms & Custom Web Applications",
    image: "/images/remote-engineering.jpg",
    highlights: ["Corporate Websites", "Custom Web Apps", "Technical SEO"],
    icon: Globe,
  },
  {
    id: "mobile-apps",
    tabLabel: "03. Mobile Applications",
    badge: "Android & iOS Engineering",
    title: "Native & Cross-Platform Mobile Applications",
    subtitle: "iOS Apps, Android Apps, Mobile Backends & Ongoing Maintenance",
    image: "/images/project-mobile-fintech.jpg",
    highlights: ["iOS & Android Apps", "Cross-Platform Builds", "Mobile Backends"],
    icon: Smartphone,
  },
  {
    id: "ecommerce",
    tabLabel: "04. E-commerce Platforms",
    badge: "Digital Commerce Engineering",
    title: "Scalable B2B & B2C E-commerce Storefronts",
    subtitle: "Headless Storefronts, Checkout Flows & Inventory Sync",
    image: "/images/project-ecommerce.jpg",
    highlights: ["Custom Storefronts", "Payment Integrations", "ERP Stock Sync"],
    icon: ShoppingBag,
  },
];

export function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTrack = HERO_TRACKS[activeIndex];
  const ActiveIcon = activeTrack.icon;

  return (
    <section className="relative overflow-hidden bg-[#06112F] text-white min-h-[100svh] flex flex-col justify-center">
      <HeroBackgroundVideo overlayClassName="bg-[#06112F]/40" />

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 pt-28 pb-12 lg:pt-36 lg:pb-14 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 my-auto">
          {/* Left Executive Narrative */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold tracking-wide text-slate-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#FF8500]" />
              <span>{SITE_CONFIG.tagline}</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl xl:text-[3.75rem] 2xl:text-[4.25rem] lg:leading-[1.08]">
              Engineering Digital Solutions.{" "}
              <span className="text-[#818CF8]">
                Empowering Global Businesses.
              </span>
            </h1>

            <p className="max-w-3xl text-base sm:text-lg xl:text-xl leading-relaxed text-slate-300">
              At {SITE_CONFIG.brandFull}, we transform ambitious ideas into
              dependable digital products. Specializing in digital
              engineering—custom software, web platforms, mobile apps, and
              e-commerce—we help businesses build, scale, and succeed in a
              connected world.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#3730A3] px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#312E81] hover:shadow-xl"
              >
                Let&apos;s Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.05] px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:border-white/40"
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          {/* Right Interactive Digital Engineering Showcase */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="relative w-full">
              <div className="absolute -inset-2 rounded-3xl bg-[#3730A3]/30 blur-xl opacity-75" />
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#071B5E]/80 shadow-2xl">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    key={activeTrack.id}
                    src={activeTrack.image}
                    alt={activeTrack.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-[#06112F]/25" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#06112F]/85 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15">
                    <ActiveIcon className="h-3.5 w-3.5 text-[#818CF8]" />
                    <span>{activeTrack.badge}</span>
                  </div>
                </div>

                <div className="border-t border-white/10 bg-[#06112F]/95 px-6 py-5 backdrop-blur-md space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-base font-bold text-white">
                        {activeTrack.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {activeTrack.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#3730A3]/30 px-2.5 py-1 text-[11px] font-semibold text-[#818CF8] ring-1 ring-[#818CF8]/30 shrink-0">
                      <Sparkles className="h-3 w-3" />
                      Digital Engineering
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeTrack.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Digital Engineering Pillar Switcher */}
        <div
          role="tablist"
          aria-label="Digital Engineering Services"
          className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4 border-t border-white/10 pt-6"
        >
          {HERO_TRACKS.map((track, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`group text-left rounded-2xl border p-4 transition-all duration-200 ${
                  selected
                    ? "border-[#818CF8]/60 bg-white/[0.08] shadow-lg"
                    : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      selected ? "text-[#818CF8]" : "text-slate-400"
                    }`}
                  >
                    {track.tabLabel}
                  </span>
                  <span
                    className={`h-1.5 w-8 rounded-full transition-all ${
                      selected
                        ? "bg-[#4F46E5]"
                        : "bg-white/10 group-hover:bg-white/25"
                    }`}
                  />
                </div>
                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-white line-clamp-1">
                  {track.badge}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
