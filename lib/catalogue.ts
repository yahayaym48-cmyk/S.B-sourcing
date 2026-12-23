import type { CategorySlug } from "./site";

export type ProductPhoto = {
  src: string;
  alt: string;
};

export type ProductCategory = {
  name: string;
  slug: CategorySlug;
  description: string;
  products: string[];
  photos: ProductPhoto[];
  brands?: {
    region: string;
    names: string[];
  }[];
};

const vehicleBrands = [
  {
    region: "Chinese manufacturers",
    names: [
      "Avatr",
      "BAIC",
      "BYD",
      "Changan",
      "Chery",
      "Deepal",
      "Dongfeng",
      "GAC",
      "Geely",
      "Great Wall Motor (GWM)",
      "Haval",
      "Hongqi",
      "JAC",
      "Jetour",
      "Leapmotor",
      "Li Auto",
      "Lynk & Co",
      "MG",
      "NIO",
      "XPeng",
      "Zeekr",
    ],
  },
  {
    region: "International manufacturers",
    names: [
      "Audi",
      "BMW",
      "Chevrolet",
      "Ford",
      "Honda",
      "Hyundai",
      "Kia",
      "Land Rover",
      "Lexus",
      "Mercedes-Benz",
      "Nissan",
      "Porsche",
      "Range Rover",
      "Tesla",
      "Toyota",
      "Volkswagen",
      "Volvo",
    ],
  },
];

export const productCategories: ProductCategory[] = [
  {
    name: "Automotive",
    slug: "automotive",
    description: "Cars and commercial vehicles sourced to your requirements.",
    products: [
      "Sedans",
      "SUVs and crossovers",
      "Electric and hybrid vehicles",
      "Pickup trucks",
      "Light commercial vehicles",
      "Vehicle parts and accessories",
    ],
    photos: [
      {
        src: "/images/web/car-white-toyota-sedan.webp",
        alt: "White Toyota sedan outdoors",
      },
      {
        src: "/images/web/car-dark-sedan.webp",
        alt: "Dark sedan parked outdoors",
      },
      {
        src: "/images/web/car-black-suv.webp",
        alt: "Black SUV outdoors",
      },
      {
        src: "/images/web/car-white-suv-front.webp",
        alt: "White SUV viewed from the front",
      },
      {
        src: "/images/web/car-white-suv-outdoors.webp",
        alt: "White SUV outdoors",
      },
      {
        src: "/images/web/car-mercedes-suv.webp",
        alt: "White Mercedes-Benz SUV",
      },
      {
        src: "/images/web/car-toyota-sedan-showroom.webp",
        alt: "White sedan in a showroom",
      },
      {
        src: "/images/web/car-white-sedan-outdoors.webp",
        alt: "White sedan outdoors",
      },
      {
        src: "/images/web/car-mercedes-canopy.webp",
        alt: "Black Mercedes-Benz SUV under a canopy",
      },
      {
        src: "/images/web/car-toyota-sedan-outdoors.webp",
        alt: "White sedan outside",
      },
      {
        src: "/images/web/car-black-pickup.webp",
        alt: "Black pickup truck outdoors",
      },
    ],
    brands: vehicleBrands,
  },
  {
    name: "Machinery",
    slug: "machinery",
    description: "Forklifts and machinery sourced to your application and specifications.",
    products: [
      "Forklifts",
      "Production and processing machinery",
      "CNC and manufacturing machines",
      "Packaging equipment",
      "Agricultural machinery",
      "Construction machinery",
      "Industrial tools and components",
      "Automation equipment",
      "Engineering spare parts",
    ],
    photos: [
      {
        src: "/images/web/forklift-yard-two.webp",
        alt: "Two orange forklifts outdoors",
      },
      {
        src: "/images/web/forklift-inspection.webp",
        alt: "Forklift with its rear compartment open",
      },
      {
        src: "/images/web/forklift-showroom.webp",
        alt: "Orange forklift inside a warehouse",
      },
      {
        src: "/images/web/forklift-loading.webp",
        alt: "Forklift loading machinery onto a truck",
      },
    ],
  },
  {
    name: "Healthcare",
    slug: "healthcare",
    description: "Healthcare equipment and supplies sourced to specification.",
    products: [
      "Hospital beds and medical furniture",
      "Patient monitors",
      "Diagnostic and laboratory equipment",
      "Medical imaging equipment",
      "Surgical equipment",
      "Healthcare devices and consumables",
    ],
    photos: [],
  },
  {
    name: "Building Materials",
    slug: "building-materials",
    description: "Construction materials, finishes and interiors.",
    products: [
      "Doors, windows and aluminium systems",
      "Tiles, stone and flooring",
      "Wall coverings and ceiling systems",
      "Electrical cables, fittings and lighting",
      "Plumbing, pipes and sanitary ware",
      "Paints, coatings and insulation",
      "Kitchen cabinets and interior fittings",
      "Office, home and hospitality furniture",
      "Carpets and rugs",
    ],
    photos: [
      {
        src: "/images/web/furniture-sectional-sofa.webp",
        alt: "Curved sectional sofa",
      },
      {
        src: "/images/web/furniture-lounge-chairs.webp",
        alt: "Pair of upholstered lounge chairs",
      },
    ],
  },
];

export function getProductCategory(slug: string) {
  return productCategories.find((category) => category.slug === slug);
}
