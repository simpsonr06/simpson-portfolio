import type { Metadata } from "next";
import { ProjectsDirectory } from "@/components/projects/ProjectsDirectory";
import { validatePortfolioData } from "@/lib/validateData";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering directory across cybersecurity, AI/ML, software engineering, research, and experiments.",
};

export default function ProjectsPage() {
  validatePortfolioData();

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Directory / Projects
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Systems, prototypes &amp; engineering builds
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Canonical index of verified engineering projects. Statuses reflect
            documented implementation evidence; private repositories and
            unavailable links are intentionally withheld.
          </p>
        </header>

        <ProjectsDirectory />
      </div>
    </div>
  );
}

