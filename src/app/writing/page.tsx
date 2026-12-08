import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { writingArticles } from "@/data/writing";
import { validatePortfolioData } from "@/lib/validateData";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical writing and documented engineering notes across cybersecurity, Voice AI RAG, and machine learning evaluation.",
};

export default function WritingPage() {
  validatePortfolioData();

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 border-b border-border pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Archive / Writing
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Technical writing &amp; engineering notes
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Concise engineering notes distilled directly from implemented
            systems, failure-mode analyses, and reproducible evaluations.
          </p>
        </header>

        <div className="space-y-6">
          {writingArticles.map((article) => (
            <article
              key={article.slug}
              className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                <span className="text-accent">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readingTime}</span>
              </div>

              <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                <Link
                  href={`/writing/${article.slug}/`}
                  className="transition-colors hover:text-accent"
                >
                  {article.title}
                </Link>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {article.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border/80 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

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
    </div>
  );
}

