import Image from "next/image";
import { ArrowUpRight, FileCode2, Lock } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/lib/types";
import { assetPath } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const hasLinks = Boolean(
    project.githubUrl || project.liveUrl || project.caseStudyUrl
  );

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-[#323c35] hover:bg-elevated/60">
      <div>
        {project.image ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-background">
            <Image
              src={assetPath(project.image)}
              alt={project.imageAlt ?? `${project.name} interface preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/9] w-full flex-col justify-between border-b border-border bg-background bg-[radial-gradient(#242b26_1px,transparent_1px)] [background-size:16px_16px] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {"// system architecture"}
              </span>
              {project.visibilityNote ? (
                <span className="inline-flex items-center gap-1 rounded border border-border bg-surface/90 px-2 py-0.5 font-mono text-[11px] text-muted">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  {project.visibilityNote}
                </span>
              ) : null}
            </div>
            <div className="font-mono text-xs text-muted/80">
              {project.stack.slice(0, 3).join(" · ")}
            </div>
          </div>
        )}

        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {project.domain}
            </span>
            <StatusBadge status={project.status} />
          </div>

          <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
            {project.name}
          </h3>
          <p className="mt-1 text-xs font-medium text-accent/90">
            {project.summary}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.description}
          </p>

          {project.highlights.length > 0 ? (
            <ul className="mt-4 space-y-1.5 border-t border-border/80 pt-4">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs leading-relaxed text-muted"
                >
                  <span
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/80"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {hasLinks ? (
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground transition-colors hover:text-accent"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                Source
              </a>
            ) : null}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            {project.caseStudyUrl ? (
              <a
                href={project.caseStudyUrl}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground transition-colors hover:text-accent"
              >
                <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                Case Study
              </a>
            ) : null}
          </div>
        ) : (
          <div className="mt-5 border-t border-border pt-4">
            <span className="font-mono text-[11px] text-muted/80">
              {project.visibilityNote ?? "Documentation & links pending"}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
