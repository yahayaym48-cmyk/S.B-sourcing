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
  { name: "Our Gallery", href: "/portfolio" },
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
  { name: "Our Gallery", href: "/portfolio" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

/** What we do, on the home page. */
export const services = [
  {
    title: "Requirements and supplier search",
    description:
      "We assess your requirement with you, research suitable products and identify manufacturers and suppliers who can provide them.",
  },
  {
    title: "Verification and negotiation",
    description:
      "We verify suppliers, engage and visit factories, evaluate quotations and negotiate price and commercial terms.",
  },
  {
    title: "Purchasing and quality assurance",
    description:
      "We coordinate the purchase, check product specifications against your order and arrange inspection before shipment.",
  },
  {
    title: "Documentation, shipping and delivery",
    description:
      "We organise procurement documents, coordinate international freight and follow the delivery through to handover.",
  },
];
