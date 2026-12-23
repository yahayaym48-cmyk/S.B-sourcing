import type { Metadata } from "next";
import { siteConfig } from "./site";

/** Title, description, canonical address and link preview for one page. */
export function pageMetadata({
  title,
  description,
  path,
  images,
}: {
  title: string;
  description: string;
  path: string;
  images?: { url: string; alt: string }[];
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_NG",
      title,
      description,
      url: path,
      images: images?.length
        ? images
        : [
            {
              url: "/og.png",
              width: 1200,
              height: 630,
              alt: `${siteConfig.name}: international sourcing and procurement`,
            },
          ],
    },
    twitter: { card: "summary_large_image" },
  };
}
