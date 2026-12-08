"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "All Projects" },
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
      return featured.filter(
        (p) => p.domain === "Cybersecurity" || p.domain === "Threat Intelligence"
      );
    }
    if (activeFilter === "ai-ml") {
      return featured.filter(
        (p) =>
          p.domain === "Biomedical AI" || p.domain === "Clinical ML & Data Science"
      );
    }
    return featured.filter(
      (p) =>
        p.domain === "Full-Stack Engineering" ||
        p.domain === "Data & Security Systems"
    );
  }, [activeFilter]);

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
            description="Projects are labeled with verified implementation statuses. Unavailable repositories or deployment URLs are intentionally omitted rather than fabricated."
          />

          <div
            role="tablist"
            aria-label="Filter projects by engineering domain"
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
                      : "border-border bg-surface text-muted hover:border-[#323c35] hover:text-foreground"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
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

