import type { MetadataRoute } from "next";
import { portfolio } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: portfolio.site.url,
      lastModified: new Date("2026-01-01T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
