import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { BLOG_POSTS } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <article className="pt-28 pb-16 lg:pt-36 lg:pb-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#087BEF] hover:text-[#071B5E] transition mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Insights
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-[#F5F7FC] px-3 py-1 font-semibold text-[#071B5E]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
            <span className="text-slate-400">{post.publishedLabel}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071B5E]">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-slate-600 border-b border-slate-100 pb-8">
            {post.excerpt}
          </p>

          <div className="mt-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#071B5E]">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-base leading-relaxed text-slate-700"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#F5F7FC] p-6 border border-slate-200">
            <p className="text-sm font-semibold text-[#071B5E]">
              Published by {SITE_CONFIG.brandFull}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {SITE_CONFIG.tagline} — {SITE_CONFIG.positioning}
            </p>
          </div>
        </div>
      </article>

      <CtaBanner />
    </>
  );
}
