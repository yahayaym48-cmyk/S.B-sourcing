export const siteConfig = {
  name: "Silicon Base Sourcing",
  shortName: "S.B Sourcing",
  slogan: "Source. Secure. Deliver. Grow.",
  whatsappNumber: "2348126154899",
  phoneDisplay: "+234 812 615 4899",
  email: "siliconbasesourcing@gmail.com",
  address: "Sambrerio Close, Maitama, Abuja",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sbsourcing.com.ng",
};

export const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Automotive", href: "/automotive" },
  { name: "Machinery", href: "/machinery" },
  { name: "Healthcare", href: "/healthcare" },
  { name: "Building Materials", href: "/building-materials" },
  { name: "China Gallery", href: "/china" },
  { name: "Contact", href: "/contact" },
] as const;

export const categories = [
  {
    name: "Automotive",
    slug: "automotive",
    description: "Cars and commercial vehicles sourced to your requirements.",
  },
  {
    name: "Machinery",
    slug: "machinery",
    description: "Forklifts and machinery for your project requirements.",
  },
  {
    name: "Healthcare",
    slug: "healthcare",
    description: "Healthcare equipment and supplies sourced to specification.",
  },
  {
    name: "Building Materials",
    slug: "building-materials",
    description: "Construction materials, finishes and interiors.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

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

export const chinaVisitPhotos = [
  {
    src: "/images/web/china-factory-walk.webp",
    alt: "Visitors walking through a factory",
  },
  {
    src: "/images/web/china-generator-visit.webp",
    alt: "Visitors beside red generators",
  },
  {
    src: "/images/web/china-production-floor.webp",
    alt: "Visitors among factory equipment",
  },
  {
    src: "/images/web/china-equipment-inspection.webp",
    alt: "Visitors viewing a factory machine",
  },
  {
    src: "/images/web/china-container-unloading.webp",
    alt: "Workers unloading wrapped goods",
  },
  {
    src: "/images/web/china-office-meeting.webp",
    alt: "People seated at an office table",
  },
  {
    src: "/images/web/china-factory-visit.webp",
    alt: "Visitors viewing machinery inside a factory",
  },
];
