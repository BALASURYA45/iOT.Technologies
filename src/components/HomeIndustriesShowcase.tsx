"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DynamicIcon } from "./DynamicIcon";
import { INDUSTRIES_LIST } from "@/data/industries";

export function HomeIndustriesShowcase() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES_LIST[0].id);
  const active =
    INDUSTRIES_LIST.find((ind) => ind.id === selectedId) ?? INDUSTRIES_LIST[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: All 9 Industries Visual Selector Cards */}
      <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {INDUSTRIES_LIST.map((industry) => {
          const isSelected = industry.id === active.id;
          return (
            <button
              key={industry.id}
              type="button"
              onClick={() => setSelectedId(industry.id)}
              className={`group flex flex-col overflow-hidden text-left rounded-2xl border transition-all duration-200 ${
                isSelected
                  ? "border-[#3730A3] bg-[#071B5E] text-white shadow-xl ring-2 ring-[#3730A3]/30 -translate-y-0.5"
                  : "border-slate-200/90 bg-white text-[#071B5E] hover:border-[#3730A3]/40 hover:shadow-md"
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#06112F]">
                <Image
                  src={industry.image}
                  alt={`${industry.name} digital engineering solutions`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 transition-opacity ${
                    isSelected ? "bg-[#06112F]/20" : "bg-[#06112F]/15 group-hover:bg-[#06112F]/5"
                  }`}
                />
                <div
                  className={`absolute top-2.5 left-2.5 flex h-8 w-8 items-center justify-center rounded-lg backdrop-blur-md transition-colors ${
                    isSelected
                      ? "bg-[#3730A3] text-white"
                      : "bg-[#06112F]/80 text-[#818CF8]"
                  }`}
                >
                  <DynamicIcon name={industry.icon} className="h-4 w-4" />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <h3 className="font-display text-sm sm:text-base font-bold leading-snug">
                  {industry.name}
                </h3>
                <span
                  className={`mt-2 text-[11px] font-semibold uppercase tracking-wider ${
                    isSelected ? "text-[#818CF8]" : "text-slate-400"
                  }`}
                >
                  {isSelected ? "Viewing Solutions" : "Select Sector"}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: Enterprise Vertical Inspector Panel */}
      <div className="lg:col-span-5">
        <div className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between">
          <div>
            <div className="relative aspect-[16/9] w-full bg-[#06112F]">
              <Image
                key={active.id}
                src={active.image}
                alt={active.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#06112F]/35" />
              <div className="absolute bottom-4 left-6 right-6 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3730A3] text-white shadow-lg">
                  <DynamicIcon name={active.icon} className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#818CF8]">
                    Industry Focus
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {active.name}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-7 sm:p-8 space-y-5">
              <p className="text-sm leading-relaxed text-slate-600">
                {active.introduction}
              </p>

              <div className="space-y-3 rounded-2xl bg-[#F5F7FC] p-5 border border-slate-200/60">
                <p className="text-xs font-bold uppercase tracking-wider text-[#071B5E]">
                  Key Software Solutions
                </p>
                <ul className="space-y-2">
                  {active.solutions.map((sol) => (
                    <li
                      key={sol}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3730A3] mt-0.5" />
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Primary Outcomes
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {active.benefits.join(" • ")}
                </p>
              </div>
            </div>
          </div>

          <div className="px-7 sm:px-8 pb-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <Link
              href={`/industries#${active.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3730A3] hover:text-[#071B5E] transition"
            >
              Full {active.name} Details
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/contact?service=${encodeURIComponent(
                `Industry Inquiry: ${active.name}`
              )}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#3730A3] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#312E81] transition"
            >
              Consult Our Team
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
