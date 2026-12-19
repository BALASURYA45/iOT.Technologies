"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Globe2,
  Mail,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { DynamicIcon } from "./DynamicIcon";
import { GMAIL_COMPOSE_URL, SITE_CONFIG } from "@/data/site";
import { SERVICES_LIST } from "@/data/services";
import { INDUSTRIES_LIST } from "@/data/industries";
import { PROJECT_CATEGORIES } from "@/data/projects";

type MegaMenuKey = "services" | "industries" | "work" | null;

const DIGITAL_ENGINEERING_SLUGS = [
  "custom-software-development",
  "website-development",
  "mobile-app-development",
  "ecommerce-development",
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MegaMenuKey>(null);
  const [activeMega, setActiveMega] = useState<MegaMenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMega(null);
  }, [pathname]);

  const openMega = (key: MegaMenuKey) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveMega(key);
  };

  const scheduleCloseMega = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => setActiveMega(null), 160);
  };

  const getMegaKey = (href: string): MegaMenuKey => {
    if (href === "/services") return "services";
    if (href === "/industries") return "industries";
    if (href === "/our-work") return "work";
    return null;
  };

  const isLightTopPage =
    pathname.startsWith("/privacy-policy") ||
    pathname.startsWith("/terms-and-conditions") ||
    pathname.startsWith("/blog/");

  const useDarkSurfaceNav = !isLightTopPage;

  return (
    <header
      onMouseLeave={scheduleCloseMega}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        useDarkSurfaceNav
          ? scrolled || activeMega || mobileOpen
            ? "bg-[#06112F]/80 backdrop-blur-md border-b border-white/10 shadow-[0_8px_32px_rgba(6,17,47,0.28)]"
            : "bg-transparent border-b border-transparent"
          : scrolled || activeMega || mobileOpen
          ? "bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-[0_8px_32px_rgba(6,17,47,0.08)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Enterprise Top Utility Bar */}
      <div
        className={`hidden lg:block border-b transition-colors duration-300 ${
          useDarkSurfaceNav
            ? "bg-transparent text-slate-300 border-white/10"
            : "bg-transparent text-slate-600 border-slate-200/70"
        }`}
      >
        <div className="w-full flex h-10 items-center justify-between px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 text-sm">
          <div className="flex items-center gap-4">
            <span
              className={`inline-flex items-center gap-2 font-medium ${
                useDarkSurfaceNav ? "text-white" : "text-[#071B5E]"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF8500]" />
              {SITE_CONFIG.tagline}
            </span>
            <span
              className={useDarkSurfaceNav ? "text-slate-500" : "text-slate-300"}
            >
              |
            </span>
            <span
              className={useDarkSurfaceNav ? "text-slate-300" : "text-slate-600"}
            >
              {SITE_CONFIG.positioning}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link
              href="/blog"
              className={
                useDarkSurfaceNav
                  ? "hover:text-white transition-colors"
                  : "hover:text-[#071B5E] transition-colors"
              }
            >
              Insights &amp; Blog
            </Link>
            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#818CF8] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#818CF8]" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
            <span
              className={`inline-flex items-center gap-1.5 ${
                useDarkSurfaceNav ? "text-slate-300" : "text-slate-600"
              }`}
            >
              <Globe2 className="h-3.5 w-3.5 text-[#818CF8]" />
              Global Delivery
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="w-full flex h-20 items-center justify-between px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <BrandLogo variant={useDarkSurfaceNav ? "dark" : "light"} size="md" />

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1.5 xl:gap-2.5"
        >
          {SITE_CONFIG.navLinks.map((item) => {
            const megaKey = getMegaKey(item.href);
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const isMegaOpen = megaKey !== null && activeMega === megaKey;

            return (
              <div
                key={item.href}
                onMouseEnter={() => openMega(megaKey)}
                className="relative"
              >
                <Link
                  href={item.href}
                  aria-expanded={megaKey ? isMegaOpen : undefined}
                  className={`relative inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                    useDarkSurfaceNav
                      ? isActive || isMegaOpen
                        ? "text-white bg-white/10 font-semibold"
                        : "text-slate-200 hover:text-white hover:bg-white/10"
                      : isActive || isMegaOpen
                      ? "text-[#071B5E] bg-[#071B5E]/5 font-semibold"
                      : "text-slate-700 hover:text-[#071B5E] hover:bg-slate-900/5"
                  }`}
                >
                  <span>{item.label}</span>
                  {megaKey && (
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isMegaOpen
                          ? "rotate-180 text-[#818CF8]"
                          : useDarkSurfaceNav
                          ? "text-slate-300"
                          : "text-slate-400"
                      }`}
                    />
                  )}
                  {(isActive || isMegaOpen) && (
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full ${
                        useDarkSurfaceNav ? "bg-[#818CF8]" : "bg-[#3730A3]"
                      }`}
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#3730A3] px-6 py-3 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#312E81] hover:shadow-lg hover:-translate-y-0.5"
          >
            Get a Free Consultation
            <ArrowRight className="h-4 w-4 text-white" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex lg:hidden items-center justify-center rounded-xl border p-2.5 transition ${
            useDarkSurfaceNav
              ? "border-white/20 text-white hover:bg-white/10"
              : "border-slate-200 text-[#071B5E] hover:bg-[#F5F7FC]"
          }`}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Desktop Enterprise Mega-Menu Panel */}
      {activeMega && (
        <div
          onMouseEnter={() => openMega(activeMega)}
          onMouseLeave={scheduleCloseMega}
          className="hidden lg:block absolute left-0 right-0 top-full border-t border-slate-200 bg-white shadow-[0_24px_60px_rgba(6,17,47,0.14)]"
        >
          <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 py-8">
            {activeMega === "services" && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-8 space-y-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#087BEF] border-b border-slate-100 pb-2">
                    Digital Engineering
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {DIGITAL_ENGINEERING_SLUGS.map((slug) => {
                      const svc = SERVICES_LIST.find((s) => s.slug === slug);
                      if (!svc) return null;
                      return (
                        <Link
                          key={svc.id}
                          href={`/services#${svc.slug}`}
                          onClick={() => setActiveMega(null)}
                          className="group flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F5F7FC]/40 p-3.5 transition hover:border-[#3730A3]/30 hover:bg-white hover:shadow-sm"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#071B5E]/5 text-[#071B5E] group-hover:bg-[#3730A3] group-hover:text-white transition">
                            <DynamicIcon name={svc.icon} className="h-4 w-4" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-[#071B5E] group-hover:text-[#3730A3]">
                              {svc.title}
                            </span>
                            <span className="mt-0.5 block text-xs text-slate-500">
                              {svc.capabilities.slice(0, 2).join(" • ")}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Spotlight Card */}
                <div className="col-span-4 rounded-2xl bg-[#06112F] p-6 text-white flex flex-col justify-between relative overflow-hidden">
                  <div className="bg-tech-grid-dark absolute inset-0 opacity-60 pointer-events-none" />
                  <div className="relative z-10 space-y-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#818CF8]">
                      <Sparkles className="h-3 w-3" />
                      Digital Engineering Focus
                    </span>
                    <h3 className="font-display text-lg font-bold">
                      Custom Software, Web, Mobile &amp; E-commerce
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-300">
                      Explore our focused digital engineering capabilities or
                      discuss your custom application requirements with our
                      engineering team.
                    </p>
                  </div>
                  <div className="relative z-10 mt-6 flex items-center gap-3">
                    <Link
                      href="/services"
                      onClick={() => setActiveMega(null)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#3730A3] px-4 py-2 text-xs font-semibold text-white hover:bg-[#312E81] transition"
                    >
                      All Services
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/contact"
                      onClick={() => setActiveMega(null)}
                      className="text-xs font-semibold text-slate-200 hover:text-[#818CF8] transition"
                    >
                      Start a Project
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {activeMega === "industries" && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#087BEF] border-b border-slate-100 pb-2 mb-4">
                    Sectors &amp; Vertical Solutions
                  </p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {INDUSTRIES_LIST.map((ind) => (
                      <Link
                        key={ind.id}
                        href={`/industries#${ind.id}`}
                        onClick={() => setActiveMega(null)}
                        className="group flex items-center gap-3 rounded-xl border border-transparent p-2.5 transition hover:border-slate-200 hover:bg-[#F5F7FC]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#071B5E]/5 text-[#071B5E] group-hover:bg-[#071B5E] group-hover:text-white transition">
                          <DynamicIcon name={ind.icon} className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-semibold text-[#071B5E] group-hover:text-[#087BEF]">
                          {ind.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="col-span-4 rounded-2xl bg-[#F5F7FC] border border-slate-200 p-6 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#772CE8]">
                      Domain Engineering
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#071B5E]">
                      Software Adapted to Your Industry Realities
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600">
                      Review common operational challenges, reference architectures,
                      and tailored digital workflows across all 9 industries we serve.
                    </p>
                  </div>
                  <Link
                    href="/industries"
                    onClick={() => setActiveMega(null)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#071B5E] hover:text-[#087BEF]"
                  >
                    Explore All Industries
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {activeMega === "work" && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-7 space-y-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#087BEF] border-b border-slate-100 pb-2">
                    Demonstration Solution Blueprints
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {PROJECT_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <Link
                        key={cat}
                        href="/our-work"
                        onClick={() => setActiveMega(null)}
                        className="group flex items-center justify-between rounded-xl border border-slate-200/80 bg-[#F5F7FC]/60 px-4 py-3 text-sm font-semibold text-[#071B5E] transition hover:border-[#087BEF]/40 hover:bg-white"
                      >
                        <span>{cat}</span>
                        <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#FF8500] transition" />
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="col-span-5 rounded-2xl bg-[#071B5E] p-6 text-white flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#FF8500]">
                      Reference Architecture Library
                    </span>
                    <h3 className="font-display text-lg font-bold">
                      Explore Sample Platforms &amp; Tech Stacks
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-300">
                      Inspect interactive UI previews, engineering challenges, and
                      solution architectures across ERP, FinTech, Web, and E-commerce.
                    </p>
                  </div>
                  <Link
                    href="/our-work"
                    onClick={() => setActiveMega(null)}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#FF8500]"
                  >
                    Open Portfolio Showcase
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-4 shadow-xl max-h-[80vh] overflow-y-auto"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {SITE_CONFIG.navLinks.map((item) => {
              const megaKey = getMegaKey(item.href);
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const isExpanded = megaKey !== null && mobileExpanded === megaKey;

              return (
                <div key={item.href} className="border-b border-slate-100 last:border-0">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className={`flex-1 rounded-xl px-3 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "text-[#071B5E] font-semibold"
                          : "text-slate-700"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {megaKey && (
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded(isExpanded ? null : megaKey)
                        }
                        aria-label={`Toggle ${item.label} submenu`}
                        className="p-2.5 text-slate-500"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {isExpanded && megaKey === "services" && (
                    <div className="pl-4 pb-3 space-y-1.5">
                      {SERVICES_LIST.map((svc) => (
                        <Link
                          key={svc.id}
                          href={`/services#${svc.slug}`}
                          className="block rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-[#F5F7FC]"
                        >
                          {svc.title}
                        </Link>
                      ))}
                    </div>
                  )}

                  {isExpanded && megaKey === "industries" && (
                    <div className="pl-4 pb-3 space-y-1.5">
                      {INDUSTRIES_LIST.map((ind) => (
                        <Link
                          key={ind.id}
                          href={`/industries#${ind.id}`}
                          className="block rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-[#F5F7FC]"
                        >
                          {ind.name}
                        </Link>
                      ))}
                    </div>
                  )}

                  {isExpanded && megaKey === "work" && (
                    <div className="pl-4 pb-3 space-y-1.5">
                      <Link
                        href="/our-work"
                        className="block rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-[#F5F7FC]"
                      >
                        All Demonstration Concepts
                      </Link>
                      <Link
                        href="/blog"
                        className="block rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-[#F5F7FC]"
                      >
                        Engineering Insights &amp; Blog
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#3730A3] px-5 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#312E81]"
            >
              Get a Free Consultation
              <ArrowRight className="h-4 w-4 text-white" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
