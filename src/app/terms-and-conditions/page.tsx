import type { Metadata } from "next";
import Link from "next/link";
import { GMAIL_COMPOSE_URL, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions governing use of the ${SITE_CONFIG.brandFull} corporate website and consultation services.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087BEF]">
            Legal &amp; Governance
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#071B5E]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {SITE_CONFIG.brandFull} — {SITE_CONFIG.tagline}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-700">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#071B5E]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using this website operated by{" "}
              {SITE_CONFIG.brandFull}, you agree to comply with these Terms and
              Conditions and all applicable laws.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#071B5E]">
              2. Intellectual Property
            </h2>
            <p>
              The {SITE_CONFIG.brandShort} name, emblem, visual assets, copy,
              and software code presented on this site are the property of{" "}
              {SITE_CONFIG.brandFull} unless otherwise noted. Unauthorized
              reproduction, distortion, or commercial redistribution is
              prohibited.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#071B5E]">
              3. Demonstration Concepts &amp; Project Inquiries
            </h2>
            <p>
              Portfolio items labelled as &ldquo;Demonstration Concept&rdquo;
              illustrate sample architectural capabilities and design patterns.
              Submitting a project inquiry does not form a binding services
              contract; formal engagements are governed by separate written
              statements of work or master services agreements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#071B5E]">
              4. Limitation of Liability
            </h2>
            <p>
              This website and its informational content are provided on an
              &ldquo;as-is&rdquo; basis without warranties of any kind.{" "}
              {SITE_CONFIG.brandFull} is not liable for indirect or consequential
              damages arising from use of this website.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#071B5E]">
              5. Contact Information
            </h2>
            <p>
              Questions regarding these terms may be directed to{" "}
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#087BEF] underline"
              >
                {SITE_CONFIG.contact.email}
              </a>{" "}
              or via our{" "}
              <Link
                href="/contact"
                className="font-semibold text-[#087BEF] underline"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
