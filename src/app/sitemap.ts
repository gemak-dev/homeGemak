import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { SYSTEMS } from "@/data/systems";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21T00:00:00.000Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_CONFIG.url}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_CONFIG.url}/sistemas`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/nosotros`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/contacto`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const systemRoutes: MetadataRoute.Sitemap = SYSTEMS.map((system) => ({
    url: `${SITE_CONFIG.url}/sistemas/${system.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...systemRoutes];
}
