import type { CatalogueGroup } from "./groups";
import { constructionPhoto, type Photo, stockPhotos } from "./photos";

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
  /** Illustrates the category. */
  photo: Photo;
  /** What to include in a request, so the first quote is accurate. */
  requestChecklist: string;
  /** Edit these lists to add categories or items to the catalogue. */
  groups: CatalogueGroup[];
};

export const productCategories: ProductCategory[] = [
  {
    name: "Automobiles",
    slug: "automotive",
    photo: {
      src: "/portfolio/mercedes-suv.webp",
      alt: "Black Mercedes-Benz SUV seen from the front",
    },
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
        name: "Electric & hybrid",
        items: ["Electric cars", "Hybrids", "Plug-in hybrids"],
      },
      {
        name: "Cars & SUVs",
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
  },
  {
    name: "Building & Construction Materials",
    slug: "building-materials",
    photo: constructionPhoto,
    description:
      "Bricks, doors, windows, roofing, plumbing, electrical, lighting, tiles and finishes.",
    introduction:
      "We source materials for a single room or a whole building. You can list several product types in one request.",
    metaTitle: "Building Materials Sourcing: Bricks, Doors, Tiles, Roofing",
    metaDescription:
      "Source bricks, doors, windows, roofing, plumbing, electrical, lighting, tiles and finishes through S.B Sourcing in Abuja, for rooms or whole projects.",
    requestChecklist:
      "Product type, dimensions, material or finish, quantity and where it will be used.",
    groups: [
      {
        name: "Bricks & blocks",
        photo: stockPhotos.stackedBricks,
        items: ["Clay bricks", "Concrete blocks", "Paving bricks"],
      },
      {
        name: "Doors & windows",
        items: ["Doors", "Windows", "Aluminium systems"],
      },
      {
        name: "Roofing materials",
        items: ["Roofing sheets", "Roof tiles", "Waterproofing"],
      },
      {
        name: "Plumbing materials",
        items: ["Pipes and fittings", "Sanitary ware", "Taps and mixers"],
      },
      {
        name: "Electrical materials",
        items: ["Cables", "Sockets and switches", "Electrical fittings"],
      },
      {
        name: "Lighting & fixtures",
        items: ["Indoor lighting", "Outdoor lighting", "Light fittings"],
      },
      {
        name: "Tiles & flooring",
        photo: stockPhotos.floorTiles,
        items: ["Tiles", "Stone", "Flooring", "Carpets and rugs"],
      },
      {
        name: "Interior finishing materials",
        items: [
          "Wall coverings",
          "Ceiling systems",
          "Paints",
          "Insulation",
          "Kitchen cabinets",
        ],
      },
      {
        name: "Structural materials",
        items: ["Steel sections", "Reinforcement bars", "Timber and boards"],
      },
      {
        name: "Architectural components",
        items: ["Facade panels", "Glass panels", "Railings and balustrades"],
      },
    ],
  },
  {
    name: "Furniture",
    slug: "furniture",
    photo: stockPhotos.furniture,
    description: "Furniture for homes, offices and hospitality projects.",
    introduction:
      "We source furniture for homes, offices, hotels and restaurants, from a single piece to a full project.",
    metaTitle: "Home, Office and Hospitality Furniture Sourcing",
    metaDescription:
      "Source sofas, chairs, tables and full furniture projects for homes, offices and hospitality through S.B Sourcing in Abuja.",
    requestChecklist:
      "Type of furniture, dimensions, fabric or material, colour and quantity.",
    groups: [
      {
        name: "Home",
        items: ["Sofas and chairs", "Tables", "Bedroom furniture"],
      },
      {
        name: "Office",
        items: ["Desks", "Office chairs", "Meeting furniture"],
      },
      {
        name: "Hospitality",
        items: ["Hotel furniture", "Restaurant furniture"],
      },
    ],
  },
  {
    name: "Medical Equipment & Healthcare Technology",
    slug: "healthcare",
    photo: stockPhotos.imagingRoom,
    description:
      "Therapy, diagnostic, laboratory, surgical, patient monitoring, hospital and dental equipment.",
    introduction:
      "We source equipment and supplies for hospitals, clinics and laboratories. Include any certification or approval the equipment must have in your request.",
    metaTitle: "Medical Equipment Sourcing for Hospitals and Clinics",
    metaDescription:
      "Source therapy, imaging, laboratory, surgical, monitoring and dental equipment and hospital furniture through S.B Sourcing in Abuja, Nigeria.",
    requestChecklist:
      "Equipment type, intended use, required certification, quantity and power supply.",
    groups: [
      {
        name: "Therapy & rehabilitation equipment",
        items: [
          "Physiotherapy machines",
          "Electrotherapy machines",
          "Ultrasound therapy machines",
          "Shockwave therapy machines",
          "Traction machines",
          "Rehabilitation equipment",
        ],
        photo: stockPhotos.therapyCouches,
      },
      {
        name: "Diagnostic & imaging equipment",
        items: [
          "Ultrasound scanners",
          "X-ray machines",
          "CT scanners",
          "MRI machines",
          "ECG machines",
          "Diagnostic systems",
        ],
        photo: stockPhotos.mriScanner,
      },
      {
        name: "Laboratory equipment",
        items: [
          "Laboratory analysers",
          "Centrifuges",
          "Microscopes",
          "Haematology analysers",
          "Biochemistry analysers",
          "Laboratory refrigerators",
        ],
        photo: stockPhotos.laboratoryAnalyser,
      },
      {
        name: "Surgical & operating theatre equipment",
        items: [
          "Operating tables",
          "Surgical lights",
          "Anaesthesia machines",
          "Electrosurgical units",
          "Surgical instruments",
        ],
        photo: stockPhotos.operatingTheatre,
      },
      {
        name: "Patient monitoring & life support",
        items: [
          "Multiparameter monitors",
          "Vital signs monitors",
          "Ventilators",
          "Oxygen concentrators",
          "Defibrillators",
          "Infusion pumps",
        ],
        photo: stockPhotos.bedsideMonitors,
      },
      {
        name: "Hospital furniture & general equipment",
        items: [
          "Hospital beds",
          "Examination couches",
          "Wheelchairs",
          "Medical trolleys",
          "Patient stretchers",
        ],
        photo: stockPhotos.hospitalStretchers,
      },
      {
        name: "Dental equipment",
        items: [
          "Dental chairs",
          "Dental X-ray machines",
          "Dental compressors",
          "Autoclaves",
          "Dental instruments",
        ],
        photo: stockPhotos.dentalChair,
      },
    ],
  },
  {
    name: "Industrial Machinery",
    slug: "machinery",
    photo: stockPhotos.forklift,
    description:
      "Generators, forklifts, industrial pipes, production machinery and heavy-duty equipment.",
    introduction:
      "We source machinery for warehouses, factories, farms and construction sites. Tell us what the machine must do, and we will compare suitable options.",
    metaTitle: "Forklift and Industrial Machinery Sourcing in Nigeria",
    metaDescription:
      "Source generators, forklifts, industrial pipes, production machinery and heavy-duty equipment through S.B Sourcing in Abuja, Nigeria.",
    requestChecklist:
      "Application, capacity, power source, new or used, and any site limits.",
    groups: [
      {
        name: "Generators & power equipment",
        items: [
          "Generators",
          "Containerised generators",
          "Engines",
          "Power equipment",
        ],
      },
      {
        name: "Forklifts & material handling",
        items: ["Forklifts", "Pallet trucks", "Material-handling equipment"],
      },
      {
        name: "Industrial pipes",
        items: ["COD pipes", "Steel pipes", "Pipe fittings"],
      },
      {
        name: "Industrial machinery",
        items: [
          "Processing machinery",
          "CNC and manufacturing machines",
          "Automation equipment",
          "Packaging equipment",
        ],
      },
      {
        name: "Heavy-duty equipment",
        items: ["Construction machinery", "Agricultural machinery"],
      },
      {
        name: "Parts & specialised machinery",
        items: [
          "Engineering spare parts",
          "Industrial tools",
          "Specialised machinery",
        ],
      },
    ],
  },
];

export function getProductCategory(slug: string) {
  return productCategories.find((category) => category.slug === slug);
}
