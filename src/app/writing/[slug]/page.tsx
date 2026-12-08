import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FileCode2 } from "lucide-react";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { getArticleBySlug, writingArticles } from "@/data/writing";

export const dynamicParams = false;

export function generateStaticParams() {
  return writingArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
    },
  };
}

export default async function WritingArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  return (
    <article className="bg-background py-16 sm:py-24">
      <ReadingProgress />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/writing/"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Writing
        </Link>

        <header className="mt-8 border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
            <span className="text-accent">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-muted">
            {article.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="mt-10 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-muted"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-12 space-y-6 border-t border-border pt-8">
          {article.references.length > 0 ? (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                References &amp; Citations
              </h2>
              <ul className="mt-3 space-y-2">
                {article.references.map((ref) => (
                  <li key={ref.label} className="text-sm text-muted">
                    {ref.url ? (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent"
                      >
                        {ref.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      ref.label
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {article.relatedCaseStudy ? (
            <div>
              <Link
                href={article.relatedCaseStudy}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 font-mono text-xs text-accent transition-colors hover:border-accent/50"
              >
                <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                Read Full Case Study
              </Link>
            </div>
          ) : null}
        </footer>
      </div>
    </article>
  );
}

