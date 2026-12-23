import type { CategorySlug } from "./site";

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
  /** The first photo is the main one. */
  photos: [ProductPhoto, ...ProductPhoto[]];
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
        src: "/images/web/car-toyota-sedan-outdoors.webp",
        alt: "White Toyota Camry parked outside a building",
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
        src: "/images/web/car-white-suv-outdoors.webp",
        alt: "White Changan SUV with black wheels, parked outdoors",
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
        src: "/images/web/car-black-jetour-suv.webp",
        alt: "Front view of a black Jetour SUV",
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
        src: "/images/web/car-black-suv.webp",
        alt: "Black Mercedes-Benz G-Class parked outdoors",
        position: "50% 75%",
      },
    ],
  },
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
        src: "/images/web/car-white-sedan-outdoors.webp",
        alt: "White Changan sedan parked on a street",
        position: "50% 60%",
      },
    ],
  },
  {
    kind: "machinery",
    slug: "counterbalance-forklift",
    reference: "SB-M-001",
    name: "Counterbalance forklift",
    category: "machinery",
    type: "Forklifts",
    summary:
      "Forklift for warehouses, yards and loading areas. Tell us the lifting capacity, lift height and power source you need.",
    availability: "to-order",
    photos: [
      {
        src: "/images/web/forklift-yard-two.webp",
        alt: "Two orange forklifts in an outdoor yard",
      },
      {
        src: "/images/web/forklift-showroom.webp",
        alt: "Orange forklift with protective wrapping, seen from behind",
      },
    ],
  },
  {
    kind: "furniture",
    slug: "curved-sectional-sofa",
    reference: "SB-F-001",
    name: "Curved sectional sofa",
    category: "building-materials",
    type: "Furniture",
    summary:
      "Curved sofa with a centre console and side table. Tell us the size, fabric and quantity you need.",
    availability: "to-order",
    photos: [
      {
        src: "/images/web/furniture-sectional-sofa.webp",
        alt: "Curved light grey sectional sofa with patterned cushions",
      },
    ],
  },
  {
    kind: "furniture",
    slug: "upholstered-lounge-chair",
    reference: "SB-F-002",
    name: "Upholstered lounge chair",
    category: "building-materials",
    type: "Furniture",
    summary:
      "Lounge chair with a dark frame and curved armrests. Tell us the fabric and quantity you need.",
    availability: "to-order",
    photos: [
      {
        src: "/images/web/furniture-lounge-chairs.webp",
        alt: "Pair of light upholstered lounge chairs with dark frames",
        position: "50% 80%",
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
        src: "/images/web/general-power-adapter.webp",
        alt: "White wall socket with a universal outlet, a USB-C port and a USB-A port",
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
