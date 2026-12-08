"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, FileCode2 } from "lucide-react";
import { projects } from "@/data/projects";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDiagram } from "@/components/graphics/ProjectDiagrams";
import { assetPath, cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "All Featured" },
  { id: "security", label: "Cybersecurity" },
  { id: "ai-ml", label: "AI & ML" },
  { id: "systems", label: "Full-Stack & Systems" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const filteredProjects = useMemo(() => {
    const featured = projects.filter((p) => p.featured);
    if (activeFilter === "all") return featured;
    if (activeFilter === "security") {
      return featured.filter((p) => p.categories.includes("Cybersecurity"));
    }
    if (activeFilter === "ai-ml") {
      return featured.filter((p) => p.categories.includes("AI / ML"));
    }
    return featured.filter((p) =>
      p.categories.includes("Software Engineering")
    );
  }, [activeFilter]);

  const flagship = activeFilter === "all" ? filteredProjects[0] : undefined;
  const secondary = flagship ? filteredProjects.slice(1) : filteredProjects;

  return (
    <MotionSection
      id="projects"
      className="border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="02 / Selected Projects"
            title="Engineering builds & prototypes"
            description="Each project carries its own architectural diagram or verified screenshot, with evidence-based status labels."
          />

          <div
            role="tablist"
            aria-label="Filter featured projects"
            className="mb-10 flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    "rounded-md border px-3 py-1.5 font-mono text-xs transition-colors",
                    isSelected
                      ? "border-accent/50 bg-accent/10 text-accent"
                      : "border-border bg-surface text-muted hover:border-[#2d3832] hover:text-foreground"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Editorial Feature Composition */}
        {flagship ? (
          <article className="mb-8 grid overflow-hidden rounded-lg border border-border bg-surface lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-background lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r">
              {flagship.image ? (
                <Image
                  src={assetPath(flagship.image)}
                  alt={flagship.imageAlt ?? flagship.name}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-top"
                />
              ) : (
                <ProjectDiagram projectId={flagship.id} />
              )}
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    Flagship · {flagship.domain}
                  </span>
                  <StatusBadge status={flagship.status} />
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {flagship.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-muted">
                  {flagship.summary}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {flagship.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-border/80 pt-4">
                  {flagship.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-muted"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <div className="flex flex-wrap gap-4">
                  {flagship.caseStudyUrl ? (
                    <Link
                      href={flagship.caseStudyUrl}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80"
                    >
                      <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Read Case Study
                    </Link>
                  ) : null}
                  {flagship.githubUrl ? (
                    <a
                      href={flagship.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground transition-colors hover:text-accent"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      Source
                    </a>
                  ) : null}
                  {flagship.liveUrl ? (
                    <a
                      href={flagship.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {secondary.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <Link
            href="/projects/"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            View All Projects ({projects.length})
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </MotionSection>
  );
}
