import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://simpsonr06.github.io/simpson-portfolio";

  return [
    {
      url: `${siteUrl.replace(/\/$/, "")}/`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

