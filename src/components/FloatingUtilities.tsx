"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Cookie, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function FloatingUtilities() {
  const [showTop, setShowTop] = useState(false);
  const [cookieStatus, setCookieStatus] = useState<string | null>("loading");

  useEffect(() => {
    const stored = window.localStorage.getItem("indotamil_cookie_consent");
    setCookieStatus(stored);

    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const acceptCookies = (mode: "all" | "essential") => {
    window.localStorage.setItem("indotamil_cookie_consent", mode);
    setCookieStatus(mode);
  };

  const whatsappHref = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber.replace(
        /\D/g,
        ""
      )}?text=${encodeURIComponent(
        "Hello indO.Tamil Technologies, I would like to discuss a technology project."
      )}`
    : "/contact#direct-channels";

  return (
    <>
      {/* Floating WhatsApp & Back-to-top actions */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#071B5E] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#071B5E] hover:text-white"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}

        <Link
          href={whatsappHref}
          target={SITE_CONFIG.contact.whatsappNumber ? "_blank" : undefined}
          rel={
            SITE_CONFIG.contact.whatsappNumber
              ? "noopener noreferrer"
              : undefined
          }
          aria-label="Start WhatsApp or Project Inquiry"
          className="inline-flex items-center gap-2 rounded-full bg-[#071B5E] px-4 py-3 text-xs font-semibold text-white shadow-xl ring-1 ring-white/15 transition hover:bg-[#087BEF] hover:-translate-y-0.5"
        >
          <MessageCircle className="h-4 w-4 text-[#FF8500]" />
          <span className="hidden sm:inline">WhatsApp Inquiry</span>
        </Link>
      </div>

      {/* Cookie Consent Banner */}
      {cookieStatus === null && (
        <aside
          aria-label="Cookie Consent"
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-md p-5 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#071B5E]">
              <Cookie className="h-4 w-4 text-[#FF8500]" />
              <span>Privacy &amp; Cookie Preferences</span>
            </div>
            <button
              type="button"
              onClick={() => acceptCookies("essential")}
              aria-label="Dismiss cookie notice"
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            We use essential storage to keep this site secure and remember your
            preferences. Review our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-[#087BEF] underline"
            >
              Privacy Policy
            </Link>{" "}
            for details.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => acceptCookies("all")}
              className="rounded-lg bg-[#071B5E] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#087BEF]"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => acceptCookies("essential")}
              className="rounded-lg border border-slate-200 bg-[#F5F7FC] px-3.5 py-2 text-xs font-semibold text-[#071B5E] transition hover:bg-slate-200/70"
            >
              Essential Only
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
