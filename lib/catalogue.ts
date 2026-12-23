import type { CategorySlug } from "./site";

export type ProductCategory = {
  name: string;
  slug: CategorySlug;
  description: string;
  products: string[];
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
  },
];

export function getProductCategory(slug: string) {
  return productCategories.find((category) => category.slug === slug);
}
