import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteConfig.siteUrl
      ? { sitemap: `${siteConfig.siteUrl.replace(/\/$/, "")}/sitemap.xml` }
      : {}),
  };
}
