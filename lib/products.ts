import type { CategorySlug } from "./catalogue";

export type ProductPhoto = {
  src: string;
  alt: string;
  /** Which part of the photo to keep when a card crops it, e.g. "50% 70%". */
  position?: string;
};

type ProductBase = {
  /** Page address: /products/<slug>. Do not change it once published. */
  slug: string;
  /** Quoted in WhatsApp enquiries. Must be unique. */
  reference: string;
  name: string;
  category: CategorySlug;
  /** Subcategory shown to customers, e.g. "SUVs". */
  type: string;
  summary: string;
  availability: "in-stock" | "to-order" | "sold";
  /** Leave out to show "Price on request". */
  price?: { amount: number; currency: "NGN" | "USD" };
  /** Choices for the same product, e.g. { name: "Colour", values: ["Grey"] }. */
  options?: { name: string; values: string[] }[];
  /** Optional. The first photo is the main one. */
  photos?: ProductPhoto[];
};

export type VehicleProduct = ProductBase & {
  kind: "vehicle";
  make: string;
  model?: string;
  year?: number;
  condition?: "New" | "Used";
  mileageKm?: number;
  powertrain?: "Petrol" | "Diesel" | "Hybrid" | "Plug-in hybrid" | "Electric";
  transmission?: "Automatic" | "Manual";
  engine?: string;
  electricRangeKm?: number;
  colour?: string;
};

export type MachineryProduct = ProductBase & {
  kind: "machinery";
  manufacturer?: string;
  model?: string;
  capacity?: string;
  powerSource?: string;
  condition?: "New" | "Used";
  warranty?: string;
};

export type MaterialProduct = ProductBase & {
  kind: "material";
  material?: string;
  dimensions?: string;
  finish?: string;
  features?: string;
  application?: string;
  minimumOrder?: string;
};

export type FurnitureProduct = ProductBase & {
  kind: "furniture";
  setting?: string;
  material?: string;
  dimensions?: string;
  colour?: string;
  minimumOrder?: string;
};

export type MedicalProduct = ProductBase & {
  kind: "medical";
  manufacturer?: string;
  model?: string;
  intendedUse?: string;
  /** Only fill this in when you hold the certificate. */
  certification?: string;
  warranty?: string;
};

export type Product =
  | VehicleProduct
  | MachineryProduct
  | MaterialProduct
  | FurnitureProduct
  | MedicalProduct;

export const products: Product[] = [
  {
    kind: "vehicle",
    slug: "changan-sedan",
    reference: "SB-V-005",
    name: "Changan sedan",
    category: "automotive",
    type: "Sedans",
    summary:
      "Sedan from Chinese manufacturer Changan. Tell us the model, year and specification you want.",
    availability: "to-order",
    make: "Changan",
    photos: [
      {
        src: "/products/changan-sedan.webp",
        alt: "White Changan sedan parked outdoors, seen from the front",
      },
    ],
  },
  {
    kind: "machinery",
    slug: "counterbalance-forklift",
    reference: "SB-M-001",
    name: "Electric counterbalance forklift",
    category: "machinery",
    type: "Forklifts",
    summary:
      "Electric forklift for warehouses, yards and loading areas. Tell us the lifting capacity and lift height you need.",
    availability: "to-order",
    powerSource: "Electric",
    photos: [
      {
        src: "/products/forklift.webp",
        alt: "Yellow and black forklift parked in a yard",
      },
    ],
  },
  {
    kind: "furniture",
    slug: "curved-sectional-sofa",
    reference: "SB-F-001",
    name: "Curved sectional sofa",
    category: "furniture",
    type: "Home furniture",
    summary:
      "Curved sofa with a side table, with or without a centre console. Tell us the size, fabric and quantity you need.",
    availability: "to-order",
    options: [
      { name: "Centre console", values: ["With console", "Without console"] },
    ],
    photos: [
      {
        src: "/products/curved-sofa-console.webp",
        alt: "Curved grey sofa with a centre console and a side table at one end",
      },
      {
        src: "/products/curved-sofa.webp",
        alt: "The same curved grey sofa without the centre console",
      },
    ],
  },
  {
    kind: "furniture",
    slug: "upholstered-lounge-chair",
    reference: "SB-F-002",
    name: "Upholstered lounge chair",
    category: "furniture",
    type: "Home furniture",
    summary:
      "Lounge chair with a dark frame and curved armrests. Tell us the fabric and quantity you need.",
    availability: "to-order",
    photos: [
      {
        src: "/products/lounge-chairs.webp",
        alt: "Two light grey lounge chairs with dark frames and patterned cushions",
      },
    ],
  },
  {
    kind: "vehicle",
    slug: "toyota-camry",
    reference: "SB-V-001",
    name: "Toyota Camry",
    category: "automotive",
    type: "Sedans",
    summary:
      "Mid-size sedan, sourced to your preferred year, specification and budget.",
    availability: "to-order",
    make: "Toyota",
    model: "Camry",
    photos: [
      {
        src: "/products/toyota-camry.webp",
        alt: "White Toyota Camry parked outdoors",
      },
    ],
  },
  {
    kind: "vehicle",
    slug: "changan-suv",
    reference: "SB-V-002",
    name: "Changan SUV",
    category: "automotive",
    type: "SUVs and crossovers",
    summary:
      "SUV from Chinese manufacturer Changan. Tell us the model, year and specification you want.",
    availability: "to-order",
    make: "Changan",
    photos: [
      {
        src: "/products/changan-suv.webp",
        alt: "White Changan SUV in a car park",
      },
    ],
  },
  {
    kind: "vehicle",
    slug: "jetour-suv",
    reference: "SB-V-003",
    name: "Jetour SUV",
    category: "automotive",
    type: "SUVs and crossovers",
    summary:
      "SUV from Chinese manufacturer Jetour. Tell us the model, year and specification you want.",
    availability: "to-order",
    make: "Jetour",
    photos: [
      {
        src: "/products/jetour-suv.webp",
        alt: "Black Jetour SUV seen from the front",
      },
    ],
  },
  {
    kind: "vehicle",
    slug: "mercedes-benz-g-class",
    reference: "SB-V-004",
    name: "Mercedes-Benz G-Class",
    category: "automotive",
    type: "SUVs and crossovers",
    summary:
      "Luxury SUV, sourced to your preferred year, specification and budget.",
    availability: "to-order",
    make: "Mercedes-Benz",
    model: "G-Class",
    photos: [
      {
        src: "/products/mercedes-g-class.webp",
        alt: "Black Mercedes-Benz G-Class outdoors",
      },
    ],
  },
  {
    kind: "material",
    slug: "universal-wall-socket-usb",
    reference: "SB-B-001",
    name: "Universal wall socket with USB",
    category: "building-materials",
    type: "Electrical",
    summary:
      "Wall socket with a universal outlet and built-in USB charging. Tell us the quantity and finish you need.",
    availability: "to-order",
    features: "Universal outlet, USB-C port, USB-A port",
    photos: [
      {
        src: "/products/wall-socket.webp",
        alt: "White wall socket with a universal outlet and USB ports",
      },
    ],
  },
];

export const availabilityLabels: Record<Product["availability"], string> = {
  "in-stock": "In stock",
  "to-order": "Available to order",
  sold: "Sold",
};

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: CategorySlug) {
  return products.filter((product) => product.category === category);
}

export function formatPrice(price: Product["price"]) {
  if (!price) return "Price on request";
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: price.currency,
    maximumFractionDigits: 0,
  }).format(price.amount);
}

const formatKm = (value?: number) =>
  value === undefined ? undefined : `${value.toLocaleString("en-NG")} km`;

/** The details that apply to this kind of product and have a value. */
export function getSpecifications(product: Product) {
  const rows = (): [string, string | undefined][] => {
    switch (product.kind) {
      case "vehicle":
        return [
          ["Make", product.make],
          ["Model", product.model],
          ["Year", product.year?.toString()],
          ["Condition", product.condition],
          ["Mileage", formatKm(product.mileageKm)],
          ["Powertrain", product.powertrain],
          ["Transmission", product.transmission],
          ["Engine", product.engine],
          ["Electric range", formatKm(product.electricRangeKm)],
          ["Colour", product.colour],
        ];
      case "machinery":
        return [
          ["Manufacturer", product.manufacturer],
          ["Model", product.model],
          ["Capacity", product.capacity],
          ["Power source", product.powerSource],
          ["Condition", product.condition],
          ["Warranty", product.warranty],
        ];
      case "material":
        return [
          ["Material", product.material],
          ["Dimensions", product.dimensions],
          ["Finish", product.finish],
          ["Features", product.features],
          ["Application", product.application],
          ["Minimum order", product.minimumOrder],
        ];
      case "furniture":
        return [
          ["Setting", product.setting],
          ["Material", product.material],
          ["Dimensions", product.dimensions],
          ["Colour", product.colour],
          ["Minimum order", product.minimumOrder],
        ];
      case "medical":
        return [
          ["Manufacturer", product.manufacturer],
          ["Model", product.model],
          ["Intended use", product.intendedUse],
          ["Certification", product.certification],
          ["Warranty", product.warranty],
        ];
    }
  };

  const specifications = [
    ...rows(),
    ...(product.options ?? []).map(({ name, values }): [string, string] => [
      name,
      values.join(", "),
    ]),
  ];
  return specifications.filter((row): row is [string, string] => !!row[1]);
}
