import type { MetadataRoute } from "next";
import { navigationLinks, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  return navigationLinks.map(({ href }) => ({
    url: href === "/" ? baseUrl : `${baseUrl}${href}`,
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : 0.8,
  }));
}
