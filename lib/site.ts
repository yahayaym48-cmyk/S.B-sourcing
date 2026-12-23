import { getProductCategory } from "./catalogue";
import { divisions } from "./divisions";

export const siteConfig = {
  name: "Silicon Base Sourcing",
  shortName: "S.B Sourcing",
  legalName: "S.B Sourcing Ltd",
  registrationNumber: "9857553",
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

/** What we do, on the home page. */
export const services = [
  {
    title: "Supplier identification and sourcing",
    description:
      "We turn your requirement into a clear specification, then identify and assess manufacturers who can supply it.",
  },
  {
    title: "Negotiation and procurement",
    description:
      "We negotiate price and terms, then coordinate the purchase against the agreed specification.",
  },
  {
    title: "Quality assurance and inspection",
    description:
      "We visit factories and coordinate inspection, so goods are checked against your order before shipment.",
  },
  {
    title: "Logistics and delivery",
    description:
      "We coordinate freight, shipping documents and delivery, and keep you informed until handover.",
  },
];
