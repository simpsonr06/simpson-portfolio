import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ENGINEERING_PRINCIPLES = [
  {
    label: "01",
    title: "Security-First Architecture",
    detail:
      "Designing systems with explicit trust boundaries, deterministic validation, and verifiable failure modes.",
  },
  {
    label: "02",
    title: "Evidence Over Hype",
    detail:
      "Treating tests, reproducible benchmarks, and documented limitations as first-class engineering deliverables.",
  },
  {
    label: "03",
    title: "End-to-End Execution",
    detail:
      "Moving across threat modeling, ML pipelines, typed APIs, and responsive interfaces without handoffs.",
  },
];

export function AboutSection() {
  return (
    <MotionSection
      id="about"
      className="border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01 / Introduction"
          title="Engineering mindset & multidisciplinary focus"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            {profile.introduction.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-muted sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
            <div className="pt-2">
              <Link
                href="/about/"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80"
              >
                Read full background
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            {ENGINEERING_PRINCIPLES.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-border bg-surface p-5 transition-colors hover:border-[#323c35]"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-accent">
                    {item.label}
                  </span>
                  <h3 className="text-sm font-medium text-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}

