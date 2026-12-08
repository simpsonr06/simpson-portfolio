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
          index="04 / Experience"
          title="Internships, leadership & engineering"
          description="Verified training, technical program documentation, and independent engineering initiatives."
        />

        <div className="space-y-4">
          {verifiedItems.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-[#323c35]"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted">{item.organization}</p>
                </div>
                <span className="self-start rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted sm:self-center">
                  {item.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {item.summary}
              </p>

              <ul className="mt-4 grid gap-2 border-t border-border/80 pt-4 sm:grid-cols-2">
                {item.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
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
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

