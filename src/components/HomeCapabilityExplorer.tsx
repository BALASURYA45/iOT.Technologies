import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DynamicIcon } from "./DynamicIcon";
import { SERVICES_LIST } from "@/data/services";

export function HomeCapabilityExplorer() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {SERVICES_LIST.map((service) => (
        <article
          key={service.id}
          className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#3730A3]/50 hover:shadow-xl"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-[#3730A3] opacity-80 group-hover:opacity-100 transition-opacity"
          />
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#3730A3]/10 text-[#3730A3] transition-transform duration-300 group-hover:scale-105">
            <DynamicIcon name={service.icon} className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg font-bold text-[#071B5E] group-hover:text-[#3730A3] transition-colors">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 flex-1">
            {service.shortDescription}
          </p>
          <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
            {service.capabilities.slice(0, 3).map((cap) => (
              <li key={cap} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3730A3]" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
            <Link
              href={`/services#${service.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#071B5E] group-hover:text-[#3730A3] transition-colors"
            >
              Learn More
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
