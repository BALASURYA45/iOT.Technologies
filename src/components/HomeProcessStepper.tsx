"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DEVELOPMENT_PROCESS } from "@/data/site";

export function HomeProcessStepper() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = DEVELOPMENT_PROCESS[activeIdx];

  return (
    <div className="space-y-8">
      {/* Interactive 6-Step Selector */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {DEVELOPMENT_PROCESS.map((item, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`group text-left rounded-2xl border p-4 transition-all duration-200 ${
                isSelected
                  ? "border-[#071B5E] bg-[#071B5E] text-white shadow-lg"
                  : "border-slate-200 bg-[#F5F7FC]/70 text-[#071B5E] hover:border-[#087BEF]/50 hover:bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-display text-xs font-bold px-2.5 py-1 rounded-lg ${
                    isSelected
                      ? "bg-[#FF8500] text-white"
                      : "bg-white text-[#071B5E] border border-slate-200"
                  }`}
                >
                  {item.step}
                </span>
                <CheckCircle2
                  className={`h-4 w-4 ${
                    isSelected ? "text-[#087BEF]" : "text-slate-300"
                  }`}
                />
              </div>
              <h3 className="mt-3 font-display text-base font-bold">
                {item.title}
              </h3>
              <p
                className={`mt-1 text-xs leading-snug ${
                  isSelected ? "text-slate-200" : "text-slate-500"
                }`}
              >
                {item.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Phase Spotlight Panel */}
      <div className="rounded-3xl border border-slate-200 bg-[#F5F7FC] p-6 sm:p-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#087BEF]">
            <span>Phase {current.step}</span>
            <span>&bull;</span>
            <span>{current.title}</span>
          </div>
          <h4 className="font-display text-2xl font-bold text-[#071B5E]">
            {current.title} — {current.summary}
          </h4>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            {current.detail}
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#071B5E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#087BEF]"
        >
          Start Phase 01 Discovery
          <ArrowRight className="h-4 w-4 text-[#FF8500]" />
        </Link>
      </div>
    </div>
  );
}
