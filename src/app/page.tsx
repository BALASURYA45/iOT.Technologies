import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { DynamicIcon } from "@/components/DynamicIcon";
import { HomeCapabilityExplorer } from "@/components/HomeCapabilityExplorer";
import { HomeHero } from "@/components/HomeHero";
import { HomeIndustriesShowcase } from "@/components/HomeIndustriesShowcase";
import { HomeProcessStepper } from "@/components/HomeProcessStepper";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { BLOG_POSTS } from "@/data/blog";
import { PROJECTS_LIST } from "@/data/projects";
import { SITE_CONFIG, WHY_CHOOSE_PILLARS } from "@/data/site";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.brandFull} | Digital Engineering & Software Development`,
  description:
    "Engineering Digital Solutions. Empowering Global Businesses. Digital engineering across custom software, website development, mobile applications, and e-commerce.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featuredProjects = PROJECTS_LIST.filter((p) => p.featured).slice(0, 4);
  const featuredInsights = BLOG_POSTS.slice(0, 3);

  return (
    <>
      {/* 1. INTERACTIVE ENTERPRISE HERO */}
      <HomeHero />

      {/* 2. TRUST INTRODUCTION (Infinite / Infosys Executive Split) */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <FadeIn className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087BEF]">
                Trusted Technology Partnership
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#071B5E] sm:text-4xl lg:leading-[1.15]">
                Your Technology Partner for What&apos;s Next.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Great software requires more than clean code—it demands a deep
                understanding of your business model, your customers, and the
                operational realities you navigate every day.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                At <strong className="text-[#071B5E]">{SITE_CONFIG.brandFull}</strong>,
                we combine technical expertise, creative thinking, and business
                understanding to deliver meaningful digital solutions that help
                startups, SMEs, and enterprises grow globally.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#071B5E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#087BEF] transition"
                >
                  About {SITE_CONFIG.brandShort}
                  <ArrowRight className="h-4 w-4 text-[#FF8500]" />
                </Link>
                <Link
                  href="/our-work"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F5F7FC] px-5 py-3 text-sm font-semibold text-[#071B5E] hover:bg-slate-200/60 transition"
                >
                  Explore Demonstration Work
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <div className="relative aspect-[16/9] w-full bg-[#06112F]">
                  <Image
                    src="/images/remote-engineering.jpg"
                    alt="Remote digital engineering workstation connected across global software networks"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "Engineering Precision",
                    text: "Modular, well-tested software built for longevity.",
                    accent: "border-t-[#3730A3]",
                  },
                  {
                    title: "Product Craftsmanship",
                    text: "Clean web, mobile, and commerce builds focused on usability.",
                    accent: "border-t-[#3730A3]",
                  },
                  {
                    title: "Business Clarity",
                    text: "Software delivery aligned directly to commercial goals.",
                    accent: "border-t-[#3730A3]",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className={`rounded-2xl border border-slate-200/90 border-t-4 ${item.accent} bg-[#F5F7FC]/70 p-4`}
                  >
                    <h3 className="font-display text-sm font-bold text-[#071B5E]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW (Zoho Suite Tabs + 10 Capability Cards) */}
      <section className="py-24 bg-[#F5F7FC]">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <FadeIn className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#3730A3]">
                Digital Engineering
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#071B5E] sm:text-4xl">
                Focused Digital Engineering Services
              </h2>
              <p className="text-base text-slate-600">
                Purpose-built software, web, mobile, and e-commerce engineering
                crafted around your business roadmap.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#071B5E] hover:text-[#087BEF] transition shrink-0"
            >
              View Full Service Specifications
              <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>

          <HomeCapabilityExplorer />
        </div>
      </section>

      {/* 4. WHY CHOOSE indO.Tamil? (HCLTech Executive Split Band) */}
      <section className="relative overflow-hidden py-24 bg-[#06112F] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-50"
        />
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Sticky Left Narrative */}
            <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-32 lg:self-start">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-[#FF8500]">
                Why Partner With Us
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Why Choose {SITE_CONFIG.brandShort}?
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Built on disciplined engineering standards, transparent
                communication, and a global collaboration mindset—so every
                release earns long-term confidence.
              </p>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-[#087BEF]">
                  Our Positioning
                </p>
                <p className="text-sm font-medium text-white">
                  {SITE_CONFIG.tagline}
                </p>
                <p className="text-xs text-slate-400">
                  {SITE_CONFIG.positioning}
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#3730A3] hover:bg-[#312E81] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
              >
                Schedule a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Right 8-Pillar Architectural Grid */}
            <StaggerGrid className="lg:col-span-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <StaggerItem key={pillar.title}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#087BEF]/50 hover:bg-white/[0.07]">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#3730A3]/30 text-[#818CF8] ring-1 ring-white/10">
                      <DynamicIcon name={pillar.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 5. OUR DEVELOPMENT PROCESS (Interactive 6-Step Stepper) */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <FadeIn className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087BEF]">
              Structured Execution
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#071B5E] sm:text-4xl">
              Our Six-Step Development Process
            </h2>
            <p className="text-base text-slate-600">
              Select any stage below to review how we guide engagements from
              discovery through deployment and ongoing support.
            </p>
          </FadeIn>

          <HomeProcessStepper />
        </div>
      </section>

      {/* 6. INDUSTRIES WE SERVE (Interactive Sector Inspector + 9 Sectors) */}
      <section className="py-24 bg-[#F5F7FC]">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <FadeIn className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8500]">
                Domain Versatility
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#071B5E] sm:text-4xl">
                Industries We Serve
              </h2>
              <p className="text-base text-slate-600">
                Tailored software, web, mobile, and e-commerce solutions adapted
                to the operational needs of nine core industries.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#071B5E] hover:text-[#087BEF] transition shrink-0"
            >
              Explore All Industry Solutions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>

          <HomeIndustriesShowcase />
        </div>
      </section>

      {/* 7. FEATURED PROJECTS (CLEARLY LABELLED DEMONSTRATION CONCEPTS) */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <FadeIn className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#772CE8]">
                Solution Blueprints
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#071B5E] sm:text-4xl">
                Featured Demonstration Projects
              </h2>
              <p className="text-base text-slate-600">
                Sample architecture concepts illustrating the design polish,
                technical depth, and business workflows we build for clients.
              </p>
            </div>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#071B5E] hover:text-[#087BEF] transition shrink-0"
            >
              View All Our Work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <StaggerItem key={project.id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#06112F]">
                    <Image
                      src={project.image}
                      alt={`${project.title} — ${project.label}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="rounded-full bg-[#06112F]/85 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-[#FF8500] ring-1 ring-white/15">
                        {project.label}
                      </span>
                      <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#071B5E]">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-xl font-bold text-[#071B5E]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 flex-1">
                      {project.shortDescription}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[#F5F7FC] px-2.5 py-1 text-xs font-medium text-[#071B5E]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#087BEF]" />
                        Sample Reference Architecture
                      </span>
                      <Link
                        href="/our-work"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087BEF] hover:text-[#071B5E] transition"
                      >
                        View Project
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 8. THOUGHT LEADERSHIP & INSIGHTS (Infosys / HCLTech Editorial Strip) */}
      <section className="py-20 bg-[#F5F7FC] border-t border-slate-200/70">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <FadeIn className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#087BEF]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Insights &amp; Perspectives</span>
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#071B5E] sm:text-4xl">
                Software Engineering &amp; Product Thinking
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#071B5E] hover:text-[#087BEF] transition shrink-0"
            >
              Read All Insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredInsights.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[#087BEF]/10 px-3 py-1 font-semibold text-[#087BEF]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#071B5E] group-hover:text-[#087BEF] transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#071B5E] group-hover:text-[#FF8500] transition"
                >
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CALL-TO-ACTION SECTION */}
      <CtaBanner />
    </>
  );
}
