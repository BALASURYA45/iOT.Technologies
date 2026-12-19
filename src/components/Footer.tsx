import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Linkedin, Globe } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { GMAIL_COMPOSE_URL, SITE_CONFIG } from "@/data/site";
import { SERVICES_LIST } from "@/data/services";
import { INDUSTRIES_LIST } from "@/data/industries";

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappHref = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, "")}`
    : "/contact#direct-channels";

  return (
    <footer className="bg-[#06112F] text-slate-300 border-t border-white/10">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" size="md" />
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-sm">
              {SITE_CONFIG.brandFull} partners with startups, SMEs, and global
              enterprises to engineer scalable custom software, web platforms,
              mobile applications, and e-commerce solutions.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-[#FF8500]" />
              {SITE_CONFIG.tagline}
            </div>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_CONFIG.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="indO.Tamil Technologies on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition hover:border-[#087BEF] hover:bg-[#087BEF]/20 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={whatsappHref}
                target={SITE_CONFIG.contact.whatsappNumber ? "_blank" : undefined}
                rel={
                  SITE_CONFIG.contact.whatsappNumber
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label="WhatsApp Inquiry"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition hover:border-[#FF8500] hover:bg-[#FF8500]/20 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                aria-label="Global Project Consultation"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition hover:border-[#772CE8] hover:bg-[#772CE8]/20 hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300/85 transition hover:text-[#FF8500]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-slate-300/85 transition hover:text-[#818CF8]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries & Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
                Industries
              </h3>
              <ul className="grid grid-cols-1 gap-2 text-sm">
                {INDUSTRIES_LIST.slice(0, 6).map((ind) => (
                  <li key={ind.id}>
                    <Link
                      href={`/industries#${ind.id}`}
                      className="text-slate-300/85 transition hover:text-[#FF8500]"
                    >
                      {ind.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5 space-y-2.5 text-xs text-slate-300/90">
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#087BEF] shrink-0 mt-0.5" />
                <a
                  href={GMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#FF8500] shrink-0 mt-0.5" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#772CE8] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.officeLocation}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>
            &copy; {year} {SITE_CONFIG.brandFull}. All rights reserved.{" "}
            <span className="text-slate-300 font-medium">
              {SITE_CONFIG.tagline}
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-white transition"
            >
              Terms &amp; Conditions
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
