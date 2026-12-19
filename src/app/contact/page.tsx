import { Suspense } from "react";
import type { Metadata } from "next";
import {
  Clock,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { HeroBackgroundVideo } from "@/components/HeroBackgroundVideo";
import { GMAIL_COMPOSE_URL, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a conversation with indO.Tamil Technologies about custom software development, website development, mobile applications, and e-commerce engineering.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsappHref = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber.replace(
        /\D/g,
        ""
      )}?text=${encodeURIComponent(
        "Hello indO.Tamil Technologies, I would like to discuss a new project."
      )}`
    : null;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#06112F] pt-36 pb-20 lg:pt-44 lg:pb-24 text-white">
        <HeroBackgroundVideo overlayClassName="bg-[#06112F]/45" />
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="mx-auto max-w-4xl text-center flex flex-col items-center space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#818CF8]" />
              <span>Start Your Project Consultation</span>
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s Turn Your Ideas Into{" "}
              <span className="text-[#818CF8]">
                Reality.
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
              Tell us about your project, challenges or business goals.
              Let&apos;s explore how technology can help you move forward.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-[#F5F7FC]">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Form Column */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-slate-200 bg-white p-10 text-sm text-slate-500">
                    Loading consultation form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Direct Channels & Expectations */}
            <aside
              id="direct-channels"
              className="lg:col-span-4 space-y-6 scroll-mt-28"
            >
              <div className="rounded-3xl bg-[#071B5E] p-7 text-white shadow-xl space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FF8500]">
                    Direct Contact Channels
                  </p>
                  <h2 className="mt-2 font-display text-xl font-bold">
                    Connect With {SITE_CONFIG.brandShort}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Reach out directly via email, mobile, WhatsApp, or LinkedIn
                    for remote project consultations worldwide.
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#087BEF]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Business Email
                      </p>
                      <a
                        href={GMAIL_COMPOSE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-[#818CF8] underline transition break-all"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                      <div className="mt-1">
                        <a
                          href={`mailto:${SITE_CONFIG.contact.email}`}
                          className="text-[11px] text-slate-400 hover:text-white transition"
                        >
                          or open in default mail app
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FF8500]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Mobile / Business Phone
                      </p>
                      <a
                        href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                        className="text-white hover:text-[#818CF8] transition"
                      >
                        {SITE_CONFIG.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#25D366]">
                      <MessageCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        WhatsApp Inquiry
                      </p>
                      {whatsappHref ? (
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white underline hover:text-[#818CF8]"
                        >
                          {SITE_CONFIG.contact.whatsappDisplay} — Chat on WhatsApp
                        </a>
                      ) : (
                        <p className="text-slate-200">
                          {SITE_CONFIG.contact.whatsappDisplay}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#087BEF]">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        LinkedIn
                      </p>
                      <a
                        href={SITE_CONFIG.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-[#818CF8] transition"
                      >
                        {SITE_CONFIG.brandFull} on LinkedIn
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#a78bfa]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Office Location
                      </p>
                      <p className="text-slate-200 text-xs leading-relaxed">
                        {SITE_CONFIG.contact.officeLocation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 space-y-4 shadow-sm">
                <h3 className="font-display text-lg font-bold text-[#071B5E]">
                  What Happens Next?
                </h3>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#087BEF] mt-0.5" />
                    <span>
                      We review your inquiry and align the right technical lead
                      for an initial discovery call.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Globe className="h-4 w-4 shrink-0 text-[#772CE8] mt-0.5" />
                    <span>
                      We accommodate international time zones across North
                      America, Europe, the Middle East, and APAC.
                    </span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
