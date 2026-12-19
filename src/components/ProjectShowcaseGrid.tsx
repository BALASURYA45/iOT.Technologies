"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, X } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS_LIST,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";

export function ProjectShowcaseGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter portfolio projects by category"
        className="flex flex-wrap items-center gap-2.5 mb-10"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                isSelected
                  ? "bg-[#071B5E] text-white shadow-md"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-[#087BEF]/40 hover:text-[#071B5E]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#087BEF]/30"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06112F]">
              <Image
                src={project.image}
                alt={`${project.title} — ${project.label}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#06112F]/85 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-[#FF8500] ring-1 ring-white/15">
                  {project.label}
                </span>
              </div>
              <div className="absolute bottom-3 left-3">
                <span className="rounded-lg bg-white/95 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-[#071B5E] shadow-sm">
                  {project.category}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-bold text-[#071B5E] group-hover:text-[#087BEF] transition-colors">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 flex-1">
                {project.shortDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[#F5F7FC] px-2.5 py-1 text-xs font-medium text-[#071B5E] ring-1 ring-slate-200/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087BEF] transition hover:text-[#071B5E]"
                >
                  Inspect Architecture
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href={`/contact?service=${encodeURIComponent(project.category)}`}
                  className="text-xs font-semibold text-slate-500 hover:text-[#FF8500] transition"
                >
                  Build Similar
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Project Architecture Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06112F]/70 backdrop-blur-sm p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#06112F]">
              <Image
                src={activeProject.image}
                alt={activeProject.title}
                fill
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#06112F]/80 text-white hover:bg-[#06112F]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-4 left-6 flex items-center gap-2">
                <span className="rounded-full bg-[#06112F]/85 px-3 py-1 text-xs font-semibold text-[#FF8500] ring-1 ring-white/15">
                  {activeProject.label}
                </span>
                <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#071B5E]">
                  {activeProject.category}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-[#071B5E]"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {activeProject.shortDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#F5F7FC] p-5 border border-slate-200/70">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#071B5E]">
                    Business Challenge Addressed
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeProject.challenge}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F5F7FC] p-5 border border-slate-200/70">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#087BEF]">
                    Engineered Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeProject.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071B5E] mb-3">
                  <Layers className="h-4 w-4 text-[#772CE8]" />
                  Target Capabilities &amp; Outcomes
                </h4>
                <ul className="space-y-2">
                  {activeProject.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#087BEF] mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#F5F7FC] px-2.5 py-1 text-xs font-medium text-[#071B5E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(activeProject.category)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#071B5E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087BEF] transition"
                >
                  Discuss a Similar Build
                  <ArrowRight className="h-4 w-4 text-[#FF8500]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
