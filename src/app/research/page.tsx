import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileCode2 } from "lucide-react";
import { researchItems } from "@/data/research";
import { DomainVisual } from "@/components/visualizations/DomainVisuals";
import { validatePortfolioData } from "@/lib/validateData";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Applied research archive distinguishing completed experiments, ongoing prototypes, and proposed cybersecurity & AI investigations.",
};

const STAGE_STYLES = {
  Published: "border-accent/40 bg-accent/10 text-accent",
  "Completed Experiment": "border-accent/35 bg-accent/10 text-accent",
  Ongoing: "border-[#323c35] bg-elevated text-foreground",
  Proposed: "border-border bg-background text-muted",
} as const;

export default function ResearchPage() {
  validatePortfolioData();

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 border-b border-border pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Archive / Research
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Research &amp; technical investigations
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            Structured record of empirical experiments, ongoing prototypes, and
            proposed research directions. Each entry explicitly distinguishes
            experimental status, methodology, findings, and limitations.
          </p>

          <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface/70 px-6 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Research Topology (Illustrative)
              </p>
              <p className="mt-1 text-xs text-muted">
                Connecting retrieval verification, clinical calibration, and defensive security telemetry.
              </p>
            </div>
            <div className="w-full max-w-xs">
              <DomainVisual variant="research" />
            </div>
          </div>
        </header>

        <div className="space-y-8">
          {researchItems.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {item.area}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${STAGE_STYLES[item.stage]}`}
                >
                  {item.stage}
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                {item.title}
              </h2>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="rounded-lg border border-border/80 bg-background/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    Research Question
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                    {item.researchQuestion}
                  </p>
                </div>

                <div className="rounded-lg border border-border/80 bg-background/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    Methodology
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.methodology}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">
                    Findings
                  </h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {item.findings.map((finding, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm leading-relaxed text-muted"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">
                    Limitations
                  </h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {item.limitations.map((limitation, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm leading-relaxed text-muted"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted"
                          aria-hidden="true"
                        />
                        <span>{limitation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {item.references.length > 0 ||
              item.relatedProjects.length > 0 ||
              item.repoUrl ? (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                  <div className="flex flex-wrap items-center gap-4">
                    {item.relatedProjects.map((rel) => (
                      <Link
                        key={rel.href}
                        href={rel.href}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80"
                      >
                        <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {rel.name}
                      </Link>
                    ))}
                    {item.repoUrl ? (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground transition-colors hover:text-accent"
                      >
                        Repository
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>

                  {item.references.length > 0 ? (
                    <div className="flex flex-wrap gap-3 font-mono text-[11px] text-muted">
                      {item.references.map((ref) =>
                        ref.url ? (
                          <a
                            key={ref.label}
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-border underline-offset-4 hover:text-foreground"
                          >
                            {ref.label}
                          </a>
                        ) : (
                          <span key={ref.label}>{ref.label}</span>
                        )
                      )}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

