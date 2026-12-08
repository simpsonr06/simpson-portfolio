import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileCode2 } from "lucide-react";
import { researchItems } from "@/data/research";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DomainVisual } from "@/components/visualizations/DomainVisuals";

export function ResearchSection() {
  const featuredResearch = researchItems.slice(0, 3);

  return (
    <MotionSection
      id="research"
      className="border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05 / Research & Experimentation"
          title="Technical investigations & prototypes"
          description="Applied research across grounded voice AI, zero-execution phishing triage, and defensive ML security."
        />

        <div className="mb-8 flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface/70 px-6 py-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Research Topology (Illustrative)
            </p>
            <p className="mt-1 text-xs text-muted">
              Connecting retrieval verification, adversarial robustness, and defensive telemetry.
            </p>
          </div>
          <div className="w-full max-w-xs">
            <DomainVisual variant="research" />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {featuredResearch.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-[#323c35]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {item.area}
                  </span>
                  <StatusBadge status={item.status} />
                </div>

                <h3 className="mt-3 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-border/80 pt-4">
                  {item.focusPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground/90"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {item.repoUrl || item.caseStudyUrl ? (
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border pt-4">
                  {item.caseStudyUrl ? (
                    <Link
                      href={item.caseStudyUrl}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80"
                    >
                      <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Case Study
                    </Link>
                  ) : null}
                  {item.repoUrl ? (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground transition-colors hover:text-accent"
                    >
                      Inspect Repository
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : (
                <div className="mt-6 border-t border-border pt-4">
                  <span className="font-mono text-[11px] text-muted/80">
                    Internal research backlog
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <Link
            href="/research/"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            Explore Research Archive ({researchItems.length})
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </MotionSection>
  );
}

