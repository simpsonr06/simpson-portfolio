import { projects } from "@/data/projects";
import { researchItems } from "@/data/research";
import { writingArticles } from "@/data/writing";
import { shelfItems } from "@/data/shelf";

const FORBIDDEN_PRIVATE_PATTERNS = ["simpsonr06/AERIS", "simpsonr06/print-it"];

export function validatePortfolioData(): void {
  for (const project of projects) {
    if (!project.id || !project.name || !project.description) {
      throw new Error(`Invalid project entry: ${project.id}`);
    }
    if (
      project.githubUrl &&
      FORBIDDEN_PRIVATE_PATTERNS.some((p) => project.githubUrl?.includes(p))
    ) {
      throw new Error(`Private repository URL exposed in project: ${project.id}`);
    }
  }

  for (const item of researchItems) {
    if (!item.id || !item.title || !item.researchQuestion) {
      throw new Error(`Invalid research entry: ${item.id}`);
    }
  }

  for (const article of writingArticles) {
    if (!article.slug || !article.title || article.sections.length === 0) {
      throw new Error(`Invalid writing entry: ${article.slug}`);
    }
  }

  for (const shelf of shelfItems) {
    if (!shelf.id || !shelf.title) {
      throw new Error(`Invalid shelf entry: ${shelf.id}`);
    }
  }
}

