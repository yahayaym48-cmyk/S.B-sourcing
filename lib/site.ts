import { getProductCategory } from "./catalogue";
import { divisions } from "./divisions";

export const siteConfig = {
  name: "Silicon Base Sourcing",
  shortName: "S.B Sourcing",
  slogan: "Source. Secure. Deliver. Grow.",
  whatsappNumber: "2348126154899",
  phoneDisplay: "+234 812 615 4899",
  email: "siliconbasesourcing@gmail.com",
  address: "Sambrerio Close, Maitama, Abuja",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.sbsourcing.com.ng"
  ).replace(/\/$/, ""),
};

export const navigationLinks: {
  name: string;
  href: string;
  /** Other pages that belong to this link. */
  related?: string[];
}[] = [
  { name: "Home", href: "/" },
  ...divisions.map(({ shortName, categories: [first, ...others] }) => ({
    name: shortName,
    href: `/${first}`,
    related: others.map((slug) => `/${slug}`),
  })),
  { name: "Portfolio", href: "/portfolio" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

/** Every main page, for the footer and the sitemap. */
export const pageLinks = [
  { name: "Home", href: "/" },
  ...divisions
    .flatMap(({ categories }) => categories)
    .map((slug) => ({
      name: getProductCategory(slug)?.name ?? slug,
      href: `/${slug}`,
    })),
  { name: "All Products", href: "/products" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

export const processSteps = [
  {
    title: "Send your request",
    description: "Share the product and any requirements you have.",
  },
  {
    title: "We source and compare options",
    description: "We research suitable products and compare available options.",
  },
  {
    title: "You approve the quote",
    description: "Review the quote and confirm how you would like to proceed.",
  },
  {
    title: "We procure and arrange delivery",
    description: "We coordinate procurement and delivery arrangements.",
  },
];
