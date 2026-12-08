import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";

export const metadata: Metadata = {
  title: "About",
  description:
    "Engineering narrative, cybersecurity training, applied AI/ML work, and technical philosophy of Simpson R.",
};

export default function AboutPage() {
  const verifiedExperiences = experiences.filter((e) => e.verified);

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 border-b border-border pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Profile / About
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {profile.name} — {profile.designation}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {profile.subheadline}
          </p>
        </header>

        <section className="space-y-5">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Engineering Narrative
          </h2>
          {profile.introduction.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-base leading-relaxed text-muted sm:text-[17px]"
            >
              {paragraph}
            </p>
          ))}
        </section>

        <section className="mt-14 border-t border-border pt-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Experience &amp; Leadership
          </h2>
          <div className="mt-6 space-y-4">
            {verifiedExperiences.map((exp) => (
              <div
                key={exp.id}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      {exp.category}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-foreground">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-muted">{exp.organization}</p>
                  </div>
                  <span className="rounded border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {exp.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 flex flex-wrap items-center gap-4 border-t border-border pt-10">
          <Link
            href="/projects/"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-[#04120c] transition-opacity hover:opacity-90"
          >
            Browse Project Directory
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/research/"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50"
          >
            Explore Research Archive
          </Link>
          <Link
            href="/shelf/"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50"
          >
            View Personal Shelf
          </Link>
        </section>
      </div>
    </div>
  );
}

