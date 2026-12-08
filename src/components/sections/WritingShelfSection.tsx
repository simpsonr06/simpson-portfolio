import Link from "next/link";
import { ArrowRight, BookMarked } from "lucide-react";
import { writingArticles } from "@/data/writing";
import { shelfItems } from "@/data/shelf";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WritingShelfSection() {
  const latestNotes = writingArticles.slice(0, 3);

  return (
    <MotionSection
      id="writing"
      className="border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            index="06 / Writing & Shelf"
            title="Engineering notes & curated references"
            description="Documented technical notes from implemented systems, paired with a small shelf of papers, tools, and datasets."
          />

          <div className="mb-10 flex flex-wrap gap-3">
            <Link
              href="/writing/"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              All Writing
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/shelf/"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 py-2 font-mono text-xs text-muted transition-colors hover:border-accent/50 hover:text-foreground"
            >
              <BookMarked className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Shelf ({shelfItems.length})
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {latestNotes.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                  <span className="text-accent">{article.category}</span>
                  <span>{article.readingTime}</span>
                </div>
                <h3 className="mt-3 text-base font-semibold leading-snug text-foreground">
                  <Link
                    href={`/writing/${article.slug}/`}
                    className="transition-colors hover:text-accent"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {article.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-border/80 pt-3">
                <Link
                  href={`/writing/${article.slug}/`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80"
                >
                  Read Note
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

