import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";
import { writingArticles } from "@/data/writing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://simpsonr06.github.io/simpson-portfolio"
  ).replace(/\/$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    "/",
    "/projects/",
    "/writing/",
    "/research/",
    "/shelf/",
    "/about/",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-08"),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.85,
  }));

  const projectRoutes: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: `${baseUrl}/projects/${study.slug}/`,
    lastModified: new Date("2026-12-08"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const writingRoutes: MetadataRoute.Sitemap = writingArticles.map((article) => ({
    url: `${baseUrl}/writing/${article.slug}/`,
    lastModified: new Date("2026-12-08"),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...projectRoutes, ...writingRoutes];
}
