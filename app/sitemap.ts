import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { navigationLinks, siteConfig } from "@/lib/site";
import { getProductUrl } from "@/lib/whatsapp";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navigationLinks.map(({ href }) => ({
      url: href === "/" ? siteConfig.siteUrl : `${siteConfig.siteUrl}${href}`,
    })),
    { url: `${siteConfig.siteUrl}/products` },
    ...products.map((product) => ({ url: getProductUrl(product) })),
  ];
}
