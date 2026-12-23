export type CategorySlug =
  | "automotive"
  | "building-materials"
  | "furniture"
  | "healthcare"
  | "machinery";

export type ProductCategory = {
  /** Shown in the menu, headings and WhatsApp messages. */
  name: string;
  /**
   * Page address. Older addresses redirect to these permanently, so renaming
   * one can trap returning visitors in a redirect loop.
   */
  slug: CategorySlug;
  /** One line for cards. */
  description: string;
  /** Opening paragraph of the category page. */
  introduction: string;
  metaTitle: string;
  metaDescription: string;
  /** What to include in a request, so the first quote is accurate. */
  requestChecklist: string;
  groups: { name: string; items: string[] }[];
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
    name: "Vehicles",
    slug: "automotive",
    description:
      "New and used cars, electric and hybrid models, pickups and commercial vehicles.",
    introduction:
      "We source new and used vehicles from Chinese and international manufacturers. Choose from the listings below, or tell us the make, model, year and budget you have in mind.",
    metaTitle: "New, Used, Electric and Hybrid Vehicle Sourcing in Nigeria",
    metaDescription:
      "Source new, used, electric and hybrid vehicles through S.B Sourcing in Abuja. Chinese and international makes, with a quote before you order.",
    requestChecklist:
      "Make, model, year, new or used, fuel type, transmission and budget.",
    groups: [
      {
        name: "Electric and hybrid",
        items: ["Electric cars", "Hybrids", "Plug-in hybrids"],
      },
      {
        name: "Cars and SUVs",
        items: ["Sedans", "SUVs and crossovers", "Luxury vehicles"],
      },
      {
        name: "Work vehicles",
        items: ["Pickup trucks", "Light commercial vehicles"],
      },
      {
        name: "Parts",
        items: ["Vehicle parts", "Accessories"],
      },
    ],
    brands: vehicleBrands,
  },
  {
    name: "Building Materials",
    slug: "building-materials",
    description:
      "Doors, windows, lighting, electrical, plumbing, tiles and interior finishes.",
    introduction:
      "We source materials for a single room or a whole building. You can list several product types in one request.",
    metaTitle: "Building Materials Sourcing: Doors, Lighting, Tiles, Plumbing",
    metaDescription:
      "Source doors, windows, lighting, electrical, plumbing, tiles and finishes through S.B Sourcing in Abuja, for single rooms or whole projects.",
    requestChecklist:
      "Product type, dimensions, material or finish, quantity and where it will be used.",
    groups: [
      {
        name: "Doors and windows",
        items: ["Doors", "Windows", "Aluminium systems"],
      },
      {
        name: "Lighting",
        items: ["Indoor lighting", "Outdoor lighting", "Fittings"],
      },
      {
        name: "Electrical",
        items: ["Cables", "Sockets and switches", "Electrical fittings"],
      },
      {
        name: "Plumbing and sanitary ware",
        items: ["Pipes and fittings", "Sanitary ware"],
      },
      {
        name: "Tiles and flooring",
        items: ["Tiles", "Stone", "Flooring", "Carpets and rugs"],
      },
      {
        name: "Walls and ceilings",
        items: ["Wall coverings", "Ceiling systems", "Paints", "Insulation"],
      },
      {
        name: "Kitchens and interiors",
        items: ["Kitchen cabinets", "Interior fittings"],
      },
    ],
  },
  {
    name: "Furniture",
    slug: "furniture",
    description: "Furniture for homes, offices and hospitality projects.",
    introduction:
      "We source furniture for homes, offices, hotels and restaurants, from a single piece to a full project.",
    metaTitle: "Home, Office and Hospitality Furniture Sourcing",
    metaDescription:
      "Source sofas, chairs, tables and full furniture projects for homes, offices and hospitality through S.B Sourcing in Abuja.",
    requestChecklist:
      "Type of furniture, dimensions, fabric or material, colour and quantity.",
    groups: [
      { name: "Home", items: ["Sofas and chairs", "Tables", "Bedroom furniture"] },
      { name: "Office", items: ["Desks", "Office chairs", "Meeting furniture"] },
      {
        name: "Hospitality",
        items: ["Hotel furniture", "Restaurant furniture"],
      },
    ],
  },
  {
    name: "Medical Equipment",
    slug: "healthcare",
    description:
      "Hospital furniture, patient monitoring, laboratory, imaging and surgical equipment.",
    introduction:
      "We source equipment and supplies for hospitals, clinics and laboratories. Include any certification or approval the equipment must have in your request.",
    metaTitle: "Medical Equipment Sourcing for Hospitals and Clinics",
    metaDescription:
      "Source hospital beds, patient monitors, laboratory, imaging and surgical equipment through S.B Sourcing in Abuja, Nigeria.",
    requestChecklist:
      "Equipment type, intended use, required certification, quantity and power supply.",
    groups: [
      {
        name: "Beds and medical furniture",
        items: ["Hospital beds", "Medical furniture"],
      },
      { name: "Monitoring", items: ["Patient monitors"] },
      {
        name: "Diagnostics and laboratory",
        items: ["Diagnostic equipment", "Laboratory equipment"],
      },
      { name: "Imaging", items: ["Medical imaging equipment"] },
      {
        name: "Surgical and consumables",
        items: ["Surgical equipment", "Healthcare devices", "Consumables"],
      },
    ],
  },
  {
    name: "Industrial Machinery",
    slug: "machinery",
    description:
      "Forklifts, production lines, packaging, construction and agricultural machinery.",
    introduction:
      "We source machinery for warehouses, factories, farms and construction sites. Tell us what the machine must do, and we will compare suitable options.",
    metaTitle: "Forklift and Industrial Machinery Sourcing in Nigeria",
    metaDescription:
      "Source forklifts, production, packaging, construction and agricultural machinery through S.B Sourcing in Abuja, Nigeria.",
    requestChecklist:
      "Application, capacity, power source, new or used, and any site limits.",
    groups: [
      {
        name: "Forklifts and handling",
        items: ["Forklifts", "Material-handling equipment"],
      },
      {
        name: "Production",
        items: [
          "Processing machinery",
          "CNC and manufacturing machines",
          "Automation equipment",
        ],
      },
      { name: "Packaging", items: ["Packaging equipment"] },
      {
        name: "Construction and agriculture",
        items: ["Construction machinery", "Agricultural machinery"],
      },
      {
        name: "Parts and tools",
        items: ["Engineering spare parts", "Industrial tools", "Components"],
      },
    ],
  },
];

export function getProductCategory(slug: string) {
  return productCategories.find((category) => category.slug === slug);
}
