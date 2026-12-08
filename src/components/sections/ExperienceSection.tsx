import { experiences } from "@/data/experience";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  const verifiedItems = experiences.filter((item) => item.verified);

  return (
    <MotionSection
      id="experience"
      className="border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04 / Engineering Timeline"
          title="Internships, leadership & systems"
          description="Verified training, technical program documentation, and independent engineering milestones."
        />

        <div className="relative space-y-8 border-l border-border pl-6 sm:pl-8">
          {verifiedItems.map((item, idx) => (
            <article key={item.id} className="relative">
              <span
                className="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-accent bg-background sm:-left-[39px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>

              <div className="rounded-lg border border-border bg-surface p-6 transition-colors hover:border-[#2d3832]">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      0{idx + 1} · {item.category}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted">{item.organization}</p>
                  </div>
                  <span className="self-start rounded border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted sm:self-center">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>

                <ul className="mt-4 grid gap-2 border-t border-border/80 pt-4 sm:grid-cols-2">
                  {item.highlights.map((highlight, hIdx) => (
                    <li
                      key={hIdx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground/90"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
