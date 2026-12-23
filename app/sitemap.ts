import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { navigationLinks, siteConfig } from "@/lib/site";
import { getProductUrl } from "@/lib/whatsapp";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const pages: MetadataRoute.Sitemap = navigationLinks.map(({ href }) => ({
    url: href === "/" ? baseUrl : `${baseUrl}${href}`,
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : 0.8,
  }));

  return [
    ...pages,
    ...products.map((product) => ({
      url: getProductUrl(product),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
