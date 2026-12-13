import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.siteUrl) return [];

  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const routes = ["", "about", "services", "industries", "catalogue", "contact"];
  return routes.map((route) => ({
    url: route ? `${baseUrl}/${route}` : baseUrl,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route ? 0.8 : 1,
  }));
}
