import { skillCategories } from "@/data/expertise";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DomainVisual } from "@/components/visualizations/DomainVisuals";

export function ExpertiseSection() {
  return (
    <MotionSection
      id="expertise"
      className="border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03 / Technical Expertise"
          title="Capabilities across the stack"
          description="Practical engineering domains grounded in shipped prototypes, tested pipelines, and documented systems."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-[#323c35]"
            >
              <div>
                <div className="mb-4 rounded-lg border border-border/80 bg-background/80 px-3 py-2">
                  <DomainVisual
                    variant={
                      category.id as
                        | "cybersecurity"
                        | "ai-llm"
                        | "machine-learning"
                        | "backend"
                        | "frontend"
                        | "devops"
                    }
                  />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {category.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-border/80 pt-4">
                  {category.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground/90"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
                {category.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

