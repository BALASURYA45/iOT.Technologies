import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Compass,
  Eye,
  HeartHandshake,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { HeroBackgroundVideo } from "@/components/HeroBackgroundVideo";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { WrittenHeroHeading } from "@/components/WrittenHeroHeading";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about indO.Tamil Technologies — our story, mission, vision, and core values. Rooted in Tamil. Driven by Innovation.",
  alternates: { canonical: "/about" },
};

const CORE_VALUES = [
  {
    name: "Innovation",
    description:
      "Continuously exploring modern engineering practices, AI workflows, and scalable architectures to solve real business challenges.",
    icon: Lightbulb,
    accent: "text-[#FF8500] bg-[#FF8500]/10",
  },
  {
    name: "Integrity",
    description:
      "Honest technical counsel, transparent milestones, and ethical stewardship of every client system and dataset.",
    icon: ShieldCheck,
    accent: "text-[#087BEF] bg-[#087BEF]/10",
  },
  {
    name: "Excellence",
    description:
      "Pride in craftsmanship across code maintainability, interface polish, security, and production reliability.",
    icon: Award,
    accent: "text-[#772CE8] bg-[#772CE8]/10",
  },
  {
    name: "Collaboration",
    description:
      "Working side by side with founders, stakeholders, and distributed engineering teams across borders and time zones.",
    icon: Users,
    accent: "text-[#087BEF] bg-[#087BEF]/10",
  },
  {
    name: "Customer Success",
    description:
      "Measuring our engineering output by the clarity, resilience, and measurable commercial progress it creates for clients.",
    icon: HeartHandshake,
    accent: "text-[#FF8500] bg-[#FF8500]/10",
  },
  {
    name: "Continuous Learning",
    description:
      "Cultivating curiosity and technical adaptability so our partners benefit from reliable, forward-looking technology.",
    icon: RefreshCw,
    accent: "text-[#772CE8] bg-[#772CE8]/10",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#06112F] pt-36 pb-24 lg:pt-44 lg:pb-28 text-white">
        <HeroBackgroundVideo overlayClassName="bg-[#06112F]/40" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#3730A3]/25 blur-[120px]"
        />
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <WrittenHeroHeading
            badgeText={`About ${SITE_CONFIG.brandFull}`}
            primaryText="Technology With Purpose."
            accentText="Innovation Without Limits."
            description="We are a global digital engineering company dedicated to empowering startups, growing businesses, and enterprises with dependable custom software, web, mobile, and e-commerce platforms."
          />
        </div>
      </section>

      {/* Our Story + Architectural Visual */}
      <section className="py-20 bg-white">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <FadeIn className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#087BEF]">
                <Compass className="h-4 w-4" />
                <span>Our Story</span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#071B5E] sm:text-4xl">
                Connecting Local Roots With Global Opportunities.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                <strong className="text-[#071B5E]">{SITE_CONFIG.brandFull}</strong>{" "}
                was established with a clear purpose: to connect strong Tamil
                engineering heritage, problem-solving discipline, and creative
                craft with ambitious businesses around the world.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Our tagline—
                <strong className="text-[#071B5E]">
                  &ldquo;{SITE_CONFIG.tagline}&rdquo;
                </strong>
                —reflects how we work. We value grounded relationships, clarity
                of thought, and accountability, while applying modern digital
                engineering practices and international software standards.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Operating <strong>100% remotely</strong> with no fixed physical
                office boundary, our distributed digital engineering model lets
                us collaborate seamlessly across international time zones—focusing
                effort directly on code quality and client outcomes rather than
                office overhead.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Whether partnering with an early-stage startup shaping its first
                product or an established enterprise building custom platforms,
                we act as a dependable long-term technology partner—not merely a
                transactional vendor.
              </p>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#071B5E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#087BEF]"
                >
                  Explore Our Capabilities
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-xl bg-[#F5F7FC]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/remote-engineering.jpg"
                    alt="Remote digital engineering workstation symbolizing global connectivity and software craftsmanship"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="bg-[#06112F] px-6 py-4 text-white flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-slate-300">
                    {SITE_CONFIG.tagline}
                  </span>
                  <span className="text-xs font-semibold text-[#818CF8]">
                    100% Remote Global Delivery
                  </span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#F5F7FC]">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <FadeIn className="rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-10 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#087BEF]/10 text-[#087BEF]">
                <Target className="h-6 w-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087BEF]">
                Our Mission
              </p>
              <blockquote className="mt-3 font-display text-2xl font-bold leading-snug text-[#071B5E]">
                &ldquo;To empower businesses with innovative, reliable and
                accessible technology solutions that create meaningful
                impact.&rdquo;
              </blockquote>
            </FadeIn>

            <FadeIn
              delay={0.1}
              className="rounded-3xl border border-white/10 bg-[#071B5E] p-8 sm:p-10 text-white shadow-xl"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#FF8500]">
                <Eye className="h-6 w-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8500]">
                Our Vision
              </p>
              <blockquote className="mt-3 font-display text-2xl font-bold leading-snug text-white">
                &ldquo;To become a globally trusted technology partner, helping
                businesses build a smarter and more connected future.&rdquo;
              </blockquote>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <FadeIn className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#772CE8]">
              How We Work
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#071B5E] sm:text-4xl">
              Our Core Values
            </h2>
            <p className="text-base text-slate-600">
              Six principles that shape our engineering decisions, client
              collaboration, and company culture.
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <StaggerItem key={val.name}>
                  <div className="h-full rounded-2xl border border-slate-200/80 bg-[#F5F7FC]/50 p-7 transition-all duration-300 hover:bg-white hover:shadow-lg">
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${val.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#071B5E]">
                      {val.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {val.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Culture & Technology Visual Banner */}
      <section className="py-20 bg-[#06112F] text-white">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8500]">
                Engineering Culture
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built for Clarity, Security &amp; Global Collaboration
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Our engineering workflows prioritize clean architecture,
                transparent sprint communication, peer code reviews, and security
                hygiene from the very first commit—giving international clients
                confidence at every milestone.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                { label: "Architecture", value: "Modular & Scalable" },
                { label: "Communication", value: "Transparent Milestones" },
                { label: "Quality", value: "Verified & Tested" },
                { label: "Partnership", value: "Long-Term Stewardship" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#087BEF]">
                    {card.label}
                  </p>
                  <p className="mt-2 font-display text-sm font-bold text-white">
                    {card.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
