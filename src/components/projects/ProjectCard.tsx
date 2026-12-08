"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, FileCode2, Lock } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/lib/types";
import { assetPath } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface ProjectCardProps {
  project: Project;
}

function CardVisualFallback({ project }: { project: Project }) {
  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden border-b border-border bg-background p-5">
      {/* Subtle project-specific schematic pattern */}
      {project.id === "aeris" ? (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          viewBox="0 0 320 180"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="240" cy="90" r="54" stroke="#10B981" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="240" cy="90" r="28" stroke="#242B26" strokeWidth="1" />
          <path d="M40 120 Q120 40 200 100 T300 70" stroke="#10B981" strokeOpacity="0.45" strokeWidth="1.2" />
        </svg>
      ) : project.id === "threat-atlas" ? (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
          viewBox="0 0 320 180"
          fill="none"
          aria-hidden="true"
        >
          <path d="M40 130 L110 60 L190 110 L270 45" stroke="#10B981" strokeOpacity="0.5" strokeWidth="1.2" />
          <path d="M110 60 L230 140 M190 110 L280 120" stroke="#242B26" strokeWidth="1" />
          {[
            [40, 130],
            [110, 60],
            [190, 110],
            [270, 45],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#10B981" />
          ))}
        </svg>
      ) : project.id === "ivf-insight" ? (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
          viewBox="0 0 320 180"
          fill="none"
          aria-hidden="true"
        >
          <line x1="36" y1="144" x2="284" y2="36" stroke="#242B26" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M36 144 C96 138 140 88 284 36" stroke="#10B981" strokeWidth="1.5" />
          <path d="M36 144 C110 142 170 112 284 54" stroke="#929B94" strokeOpacity="0.4" strokeWidth="1" />
        </svg>
      ) : (
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#242b26_1px,transparent_1px)] [background-size:16px_16px] opacity-80"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 flex items-center justify-between">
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

      <div className="relative z-10 font-mono text-xs text-muted/90">
        {project.stack.slice(0, 3).join(" · ")}
      </div>
    </div>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), {
    stiffness: 240,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), {
    stiffness: 240,
    damping: 26,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const hasLinks = Boolean(
    project.githubUrl || project.liveUrl || project.caseStudyUrl
  );

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
      }
      className="group flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-elevated/60"
    >
      <div>
        {project.image ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-background">
            <Image
              src={assetPath(project.image)}
              alt={project.imageAlt ?? `${project.name} interface preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <CardVisualFallback project={project} />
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
              className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted transition-colors duration-200 group-hover:border-[#323c35] group-hover:text-foreground/90"
            >
              {tech}
            </span>
          ))}
        </div>

        {hasLinks ? (
          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
            {project.caseStudyUrl ? (
              <Link
                href={project.caseStudyUrl}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80"
              >
                <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                Case Study
              </Link>
            ) : null}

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
          </div>
        ) : (
          <div className="mt-5 border-t border-border pt-4">
            <span className="font-mono text-[11px] text-muted/80">
              {project.visibilityNote ?? "Documentation & links pending"}
            </span>
          </div>
        )}
      </div>
    </motion.article>
  );
}
