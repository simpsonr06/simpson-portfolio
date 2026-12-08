import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, AlertTriangle, CheckCircle2, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { CaseStudy } from "@/data/caseStudies";
import { assetPath } from "@/lib/utils";

interface CaseStudyViewProps {
  study: CaseStudy;
}

export function CaseStudyView({ study }: CaseStudyViewProps) {
  return (
    <article className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Projects
        </Link>

        <header className="mt-8 border-b border-border pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {study.domain}
            </span>
            <StatusBadge status={study.status} />
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-2 text-lg text-muted sm:text-xl">{study.subtitle}</p>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {study.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={study.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" />
              View Public Repository
            </a>
            {study.liveUrl ? (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 font-mono text-xs font-medium text-[#04120c] transition-opacity hover:opacity-90"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </header>

        <div className="mt-12 space-y-12">
          {/* Overview & Problem Statement */}
          <section className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                01 / Project Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {study.overview}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                02 / Problem Statement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {study.problemStatement}
              </p>
            </div>
          </section>

          {/* Engineering Objectives */}
          <section className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              03 / Engineering Objectives
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {study.objectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Architecture */}
          <section>
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                04 / System Architecture
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {study.architecture.summary}
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {study.architecture.layers.map((layer) => (
                <div
                  key={layer.name}
                  className="rounded-xl border border-border bg-surface p-5"
                >
                  <h3 className="text-sm font-semibold text-foreground">
                    {layer.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {layer.responsibility}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Implementation Details */}
          <section className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              05 / Implementation Details
            </h2>
            <ul className="mt-4 space-y-3">
              {study.implementationDetails.map((detail, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Verified Screenshots */}
          {study.screenshots.length > 0 ? (
            <section>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                06 / Verified Screenshots
              </h2>
              <div className="mt-5 grid gap-6">
                {study.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-xl border border-border bg-surface"
                  >
                    <div className="relative aspect-[16/10] w-full bg-background">
                      <Image
                        src={assetPath(shot.src)}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 896px) 100vw, 896px"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption className="border-t border-border px-4 py-3 font-mono text-xs text-muted">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}

          {/* Challenges & Testing */}
          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Technical Challenges
              </h2>
              <ul className="mt-4 space-y-2.5">
                {study.technicalChallenges.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm leading-relaxed text-muted"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Testing &amp; Validation
              </h2>
              <ul className="mt-4 space-y-2.5">
                {study.testingAndValidation.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm leading-relaxed text-muted"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Limitations */}
          <section className="rounded-xl border border-border bg-surface/70 p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-muted" aria-hidden="true" />
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-foreground">
                Scope &amp; Limitations
              </h2>
            </div>
            <ul className="mt-4 space-y-2">
              {study.limitations.map((limitation, idx) => (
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
          </section>
        </div>
      </div>
    </article>
  );
}

