import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { pageLinks, siteConfig } from "@/lib/site";
import { getProductUrl } from "@/lib/whatsapp";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pageLinks.map(({ href }) => ({
      url: href === "/" ? siteConfig.siteUrl : `${siteConfig.siteUrl}${href}`,
    })),
    ...products.map((product) => ({ url: getProductUrl(product) })),
  ];
}
