import type { CategorySlug } from "./catalogue";
import { constructionPhoto, type Photo, stockPhotos } from "./photos";

/** The services, in the order a customer meets them. */
export const servicePhases = [
  {
    title: "Before you commit",
    description:
      "We define what you need and find out who can supply it, before you place an order.",
    services: [
      "Requirement assessment and consultation",
      "Product research and identification",
      "Supplier identification and verification",
      "Manufacturer engagement",
      "Price negotiation",
    ],
  },
  {
    title: "While your order is prepared",
    description:
      "We follow the purchase, and have the goods checked against what you agreed to.",
    services: [
      "Product sourcing and procurement",
      "Purchase coordination",
      "Quality control",
      "Product testing and verification, where applicable",
      "Pre-shipment inspection",
    ],
  },
  {
    title: "Until it reaches you",
    description:
      "We keep the paperwork and the freight moving, and stay available after handover.",
    services: [
      "Documentation assistance",
      "Shipping and logistics coordination",
      "Importation support",
      "Delivery coordination",
      "After-procurement assistance",
    ],
  },
];

export const processStages = [
  {
    title: "Consultation",
    description:
      "We establish your requirements, specifications, budget and expectations.",
  },
  {
    title: "Research & sourcing",
    description:
      "We identify suitable products, and the manufacturers and suppliers behind them.",
  },
  {
    title: "Verification & negotiation",
    description:
      "We evaluate suppliers, confirm specifications and negotiate the terms.",
  },
  {
    title: "Procurement",
    description:
      "We coordinate the purchase and make sure the order reflects what was agreed.",
  },
  {
    title: "Inspection & quality assurance",
    description:
      "We coordinate the appropriate inspections and verification before shipment.",
  },
  {
    title: "Logistics & shipping",
    description:
      "We coordinate shipping, documentation and the logistics arrangements.",
  },
  {
    title: "Delivery & handover",
    description:
      "We coordinate the final stages of delivery and hand the goods over to you.",
  },
];

export const industries: {
  name: string;
  slug: CategorySlug;
  description: string;
  photo: Photo;
}[] = [
  {
    name: "Automotive and mobility",
    slug: "automotive",
    description:
      "New and used cars, electric and hybrid models, pickups and commercial vehicles. We search by make, model, year and budget, and confirm the exact vehicle before you order.",
    photo: {
      src: "/products/mercedes-g-class.webp",
      alt: "Mercedes-Benz G-Class parked outdoors",
    },
  },
  {
    name: "Building and construction",
    slug: "building-materials",
    description:
      "Structural materials, roofing, plumbing, electrical, doors, windows, tiles and finishes. Several product types can be combined in one request for a single room or a whole building.",
    photo: constructionPhoto,
  },
  {
    name: "Furniture and interior solutions",
    slug: "furniture",
    description:
      "Home, office and hospitality furniture, matched to your dimensions, materials, finish and quantity.",
    photo: {
      src: "/products/curved-sofa-console.webp",
      alt: "Curved grey sofa with a centre console and side table",
    },
  },
  {
    name: "Healthcare and medical equipment",
    slug: "healthcare",
    description:
      "Equipment for hospitals, clinics, laboratories and dentists. Certification, power supply and intended use are part of the specification from the start.",
    photo: stockPhotos.radiotherapyRoom,
  },
  {
    name: "Industrial machinery and equipment",
    slug: "machinery",
    description:
      "Generators, forklifts, industrial pipes, production and heavy-duty equipment, selected for the job, the site and the operating conditions.",
    photo: {
      src: "/portfolio/extrusion-line.webp",
      alt: "Plastics extrusion machine with its control panel in a factory",
      position: "50% 70%",
    },
  },
];

/** Confirmed by management. The establishment year was corrected in January 2027. */
export const figures = [
  { value: "2021", label: "Year established" },
  { value: "100+", label: "Clients served" },
  { value: "50+", label: "Vehicles procured in 2026" },
  { value: "500+", label: "Carpets sourced for one company" },
];

/** Only work we can show or that management has confirmed. */
export const experience: {
  title: string;
  description: string;
  photo: Photo;
}[] = [
  {
    title: "Vehicles",
    description: "More than 50 vehicles procured for clients in 2026.",
    photo: {
      src: "/products/toyota-camry.webp",
      alt: "White Toyota Camry parked outdoors",
    },
  },
  {
    title: "Machinery and equipment",
    description:
      "Forklifts supplied and delivered. Factory visits covering engines, containerised units and plastics machinery.",
    photo: {
      src: "/portfolio/new-forklifts.webp",
      alt: "Two yellow and black forklifts parked in a yard",
    },
  },
  {
    title: "Furniture and interiors",
    description:
      "Furniture supplied and delivered, and more than 500 carpets sourced for one company.",
    photo: {
      src: "/products/lounge-chairs.webp",
      alt: "Two light grey lounge chairs with dark frames",
    },
  },
  {
    title: "Loading and shipment",
    description:
      "Machinery and wrapped goods followed through to container loading.",
    photo: {
      src: "/portfolio/container-machinery.webp",
      alt: "Wrapped machinery strapped down inside a shipping container",
    },
  },
];

export const reasons = [
  {
    title: "One point of contact",
    description:
      "You brief one team. We deal with the manufacturer, the inspector and the freight company, and report back to you.",
  },
  {
    title: "The whole process, not only the purchase",
    description:
      "Our work starts with your specification and continues through inspection and shipping to delivery.",
  },
  {
    title: "Direct access to manufacturers",
    description:
      "We meet manufacturers and suppliers at their own factories, not only through a catalogue.",
  },
  {
    title: "Suppliers evaluated before you commit",
    description:
      "We evaluate who is behind the offer and confirm the specification with you before an order is placed.",
  },
  {
    title: "Inspection built into the order",
    description:
      "We agree what has to be checked at the start, so quality is not left until the goods arrive.",
  },
  {
    title: "Five sectors, one request",
    description:
      "A project that needs a generator, tiles, furniture and a vehicle can go through the same team.",
  },
];
