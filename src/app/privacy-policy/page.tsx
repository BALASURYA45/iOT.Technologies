import type { Metadata } from "next";
import Link from "next/link";
import { GMAIL_COMPOSE_URL, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.brandFull}. How we collect, process, and protect inquiry information.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087BEF]">
            Legal &amp; Governance
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#071B5E]">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Applies to {SITE_CONFIG.brandFull} ({SITE_CONFIG.siteUrl})
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-700">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#071B5E]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project consultation inquiry through our website,
              we collect the contact and project details you voluntarily provide,
              including your name, business email address, phone number, company
              name, country, service requirements, estimated budget, timeline, and
              project description.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#071B5E]">
              2. How We Use Information
            </h2>
            <p>
              We use submitted information strictly to respond to your inquiry,
              evaluate project scope, prepare technical proposals, and improve our
              digital services. We do not sell, rent, or trade your contact
              information to third-party data brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#071B5E]">
              3. Cookies &amp; Essential Storage
            </h2>
            <p>
              This website uses essential browser storage to remember your cookie
              consent preference and maintain security controls. You may clear
              your browser storage at any time through your browser settings.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#071B5E]">
              4. Data Security &amp; Retention
            </h2>
            <p>
              We apply technical and organizational safeguards to protect project
              inquiries from unauthorized access, alteration, or disclosure.
              Information is retained only as long as necessary for business
              communication or legal obligations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#071B5E]">
              5. Contact Regarding Privacy
            </h2>
            <p>
              If you have questions about this Privacy Policy or wish to request
              correction or deletion of inquiry records, please contact us at{" "}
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
