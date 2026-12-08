import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://simpsonr06.github.io/simpson-portfolio"
  ).replace(/\/$/, "");

  const projectRoutes: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: `${baseUrl}/projects/${study.slug}/`,
    lastModified: new Date("2026-12-08"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
