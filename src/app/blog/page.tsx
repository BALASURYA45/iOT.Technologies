import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { HeroBackgroundVideo } from "@/components/HeroBackgroundVideo";
import { BLOG_POSTS } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Insights & Blog",
  description:
    "Digital engineering articles and perspectives from indO.Tamil Technologies covering custom software, web development, mobile applications, and e-commerce.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#06112F] pt-32 pb-20 lg:pt-40 lg:pb-24 text-white">
        <HeroBackgroundVideo overlayClassName="bg-[#06112F]/45" />
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-slate-200">
              <BookOpen className="h-3.5 w-3.5 text-[#FF8500]" />
              <span>{SITE_CONFIG.brandShort} Engineering Insights</span>
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Software, Web &amp;{" "}
              <span className="text-[#818CF8]">
                Mobile Engineering
              </span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-300">
              Practical perspectives on custom software development, modern web
              platforms, mobile applications, and e-commerce engineering.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F5F7FC]">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[#087BEF]/10 px-3 py-1 font-semibold text-[#087BEF]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-bold text-[#071B5E] group-hover:text-[#087BEF] transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-xs font-medium text-slate-400">
                    {post.publishedLabel}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071B5E] group-hover:text-[#FF8500] transition"
                  >
                    Read Article
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
