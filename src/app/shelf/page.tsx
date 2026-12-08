import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { shelfItems } from "@/data/shelf";
import { validatePortfolioData } from "@/lib/validateData";

export const metadata: Metadata = {
  title: "Shelf",
  description:
    "Curated personal shelf of research papers, engineering tools, and open-source datasets used across projects.",
};

const SHELF_GROUPS: Array<
  "Research Papers" | "Tools" | "Open-Source & Datasets"
> = ["Research Papers", "Tools", "Open-Source & Datasets"];

export default function ShelfPage() {
  validatePortfolioData();

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 border-b border-border pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Collection / Shelf
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Papers, tools &amp; references
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            A small, curated index of papers, frameworks, and datasets
            directly referenced or used across my engineering builds.
          </p>
        </header>

        <div className="space-y-12">
          {SHELF_GROUPS.map((group) => {
            const items = shelfItems.filter((item) => item.category === group);
            return (
              <section key={group}>
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {group}
                </h2>
                <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <h3 className="text-base font-medium text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-muted">
                          {item.creator}
                        </p>
                        <p className="mt-2 text-sm text-muted">{item.note}</p>
                      </div>

                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-accent/50 hover:text-accent sm:self-center"
                        >
                          Source
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

