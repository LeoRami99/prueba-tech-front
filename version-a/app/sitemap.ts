import type { MetadataRoute } from "next";
import { SEO_CONFIG, SITE_URL } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: SEO_CONFIG.lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
