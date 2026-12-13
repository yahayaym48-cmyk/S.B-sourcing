export type CatalogueGroup = {
  id: string;
  title: string;
  description: string;
  image: string;
  products: string[];
  brands?: {
    region: "Chinese manufacturers" | "International manufacturers";
    names: string[];
  }[];
};

export type CatalogueIndustry = {
  name: string;
  slug: string;
  description: string;
  image: string;
  groups: CatalogueGroup[];
};

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`;

export const catalogue: CatalogueIndustry[] = [
  {
    name: "Automotive",
    slug: "automotive",
    description:
      "Explore passenger, electric and commercial vehicle sourcing, automotive parts and a broad range of Chinese and international makes.",
    image: photo("photo-1492144534655-ae79c964c9d7"),
    groups: [
      {
        id: "passenger-vehicles",
        title: "Passenger Vehicles",
        description:
          "Vehicle sourcing guided by preferred body style, make, model and destination requirements.",
        image: photo("photo-1503376780353-7e6692767b70"),
        products: ["Sedans", "SUVs", "Crossovers", "Hatchbacks", "Coupés", "Luxury vehicles"],
      },
      {
        id: "electric-vehicles",
        title: "Electric & Hybrid Vehicles",
        description:
          "Explore electric and hybrid vehicle categories and share the specifications you are looking for.",
        image: photo("photo-1593941707882-a5bba14938c7"),
        products: [
          "Electric SUVs",
          "Electric sedans",
          "Electric crossovers",
          "Plug-in hybrid vehicles",
          "Hybrid vehicles",
        ],
      },
      {
        id: "commercial-vehicles",
        title: "Commercial Vehicles",
        description:
          "Commercial vehicle sourcing for passenger transport, delivery, trade and heavy-duty applications.",
        image: photo("photo-1586190848861-99aa4a171e90"),
        products: [
          "Pickup trucks",
          "Vans",
          "Minibuses",
          "Buses",
          "Light commercial vehicles",
          "Heavy-duty trucks",
        ],
      },
      {
        id: "automotive-parts",
        title: "Automotive Parts & Accessories",
        description:
          "Parts and accessories sourced according to vehicle details, application and client specifications.",
        image: photo("photo-1486262715619-67b85e0b08d3"),
        products: [
          "Engine components",
          "Transmission components",
          "Suspension systems",
          "Brake systems",
          "Batteries",
          "Tyres and wheels",
          "Exterior accessories",
          "Interior accessories",
          "Vehicle electronics",
        ],
      },
      {
        id: "vehicle-brands",
        title: "Vehicle Brands",
        description:
          "Select a make to start an enquiry. These are brand categories, not statements of current stock or availability.",
        image: photo("photo-1493238792000-8113da705763"),
        products: [],
        brands: [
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
        ],
      },
    ],
  },
  {
    name: "Building & Construction",
    slug: "building-construction",
    description:
      "A broad architectural and building materials catalogue for residential, commercial and project requirements.",
    image: photo("photo-1503387762-592deb58ef4e"),
    groups: [
      {
        id: "doors-hardware",
        title: "Doors & Door Hardware",
        description: "Door styles, systems and compatible hardware for interior and exterior applications.",
        image: photo("photo-1502005229762-cf1b2da7c5d6"),
        products: [
          "Interior doors", "Exterior doors", "Security doors", "Fire-rated doors", "Aluminium doors",
          "Glass doors", "Door handles", "Door locks", "Hinges", "Door closers", "Door accessories",
        ],
      },
      {
        id: "windows-aluminium",
        title: "Windows & Aluminium Systems",
        description: "Window types and aluminium systems selected around project dimensions and requirements.",
        image: photo("photo-1511818966892-d7d671e672a2"),
        products: [
          "Aluminium windows", "Aluminium sliding windows", "Sliding windows", "Casement windows", "Louvre windows",
          "Glass window systems", "Curtain wall systems", "Aluminium profiles", "Window fittings and accessories",
        ],
      },
      {
        id: "lighting",
        title: "Lighting Solutions",
        description: "Lighting categories for residential, outdoor, commercial and architectural use.",
        image: photo("photo-1513506003901-1e6a229e2d15"),
        products: [
          "LED lighting", "Ceiling lights", "Chandeliers", "Pendant lights", "Wall lights",
          "Outdoor lighting", "Floodlights", "Commercial lighting", "Architectural lighting", "Industrial lighting",
        ],
      },
      {
        id: "electrical",
        title: "Electrical Materials",
        description: "Electrical installation materials and accessories for building and project needs.",
        image: photo("photo-1621905251918-48416bd8575a"),
        products: [
          "Electrical cables and wires", "Switches and sockets", "Distribution boards", "Circuit breakers",
          "Electrical conduits", "PVC electrical fittings", "Cable trays", "Lighting accessories",
          "Electrical installation materials",
        ],
      },
      {
        id: "plumbing-sanitary",
        title: "Plumbing & Sanitary Ware",
        description: "Bathroom fixtures, pipework and water systems for construction and renovation requirements.",
        image: photo("photo-1620626011761-996317b8d101"),
        products: [
          "Toilets and water closets", "Washbasins", "Bathtubs", "Shower systems", "Faucets and mixers",
          "Concealed cisterns", "Bathroom accessories", "PPR pipes", "PVC pipes", "HDPE pipes", "PEX pipes",
          "Valves and fittings", "Floor drains", "Water tanks", "Water pumps", "Water heaters",
          "Water filtration systems",
        ],
      },
      {
        id: "flooring",
        title: "Flooring Materials",
        description: "Flooring options for different interior, commercial and exterior applications.",
        image: photo("photo-1523413651479-597eb2da0ad6"),
        products: [
          "Porcelain tiles", "Ceramic tiles", "Marble", "Granite", "Travertine", "SPC flooring",
          "Vinyl flooring", "Laminate flooring", "Engineered wood flooring", "Carpets", "Outdoor decking",
        ],
      },
      {
        id: "wall-finishes",
        title: "Wall Finishes",
        description: "Decorative, acoustic and protective finish categories for interior and exterior walls.",
        image: photo("photo-1616486338812-3dadae4b4ace"),
        products: [
          "Wallpaper", "PVC wall panels", "WPC panels", "Decorative wall panels", "3D wall panels",
          "Acoustic wall panels", "Stone wall finishes", "Wall cladding", "Decorative mouldings", "Skirting boards",
        ],
      },
      {
        id: "ceiling-systems",
        title: "Ceiling Systems",
        description: "Suspended and fixed ceiling systems for a range of building interiors.",
        image: photo("photo-1600210492486-724fe5c67fb0"),
        products: [
          "Gypsum ceiling systems", "PVC ceilings", "Aluminium ceilings", "Suspended ceilings",
          "Acoustic ceilings", "Mineral fibre ceilings",
        ],
      },
      {
        id: "paints-coatings",
        title: "Paints, Coatings & Insulation",
        description: "Surface finishing and insulation materials for project specifications.",
        image: photo("photo-1562259949-e8e7689d7828"),
        products: [
          "Interior paints", "Exterior paints", "Protective coatings", "Waterproofing materials",
          "Thermal insulation", "Sound insulation", "Adhesives", "Grouts", "Sealants", "Bonding agents",
        ],
      },
      {
        id: "kitchen-interior",
        title: "Kitchen, Wardrobe & Interior Fittings",
        description: "Cabinetry, fittings, glass and interior accessories for kitchen and living spaces.",
        image: photo("photo-1600607687920-4e2a09cf159d"),
        products: [
          "Modular kitchen cabinets", "Kitchen sinks", "Kitchen faucets", "Countertops", "Cabinet handles",
          "Drawer systems", "Pull-out baskets", "Wardrobe systems", "Storage systems", "Tempered glass",
          "Laminated glass", "Decorative glass", "Glass partitions", "LED mirrors", "Bathroom mirrors",
          "Shower enclosures", "Cabinet hinges", "Drawer slides", "Soft-close mechanisms",
          "Furniture connectors", "Decorative hardware",
        ],
      },
    ],
  },
  {
    name: "Industrial & Engineering",
    slug: "industrial-engineering",
    description:
      "Machinery, production systems, equipment and engineering components sourced to project requirements.",
    image: photo("photo-1565793298595-6a879b1d9492"),
    groups: [
      {
        id: "machinery-production",
        title: "Machinery & Production",
        description: "Equipment categories for manufacturing, construction, agriculture and packaging.",
        image: photo("photo-1581092160607-ee22621dd758"),
        products: [
          "Industrial machinery", "Manufacturing equipment", "CNC machines", "Production machinery",
          "Packaging equipment", "Agricultural machinery", "Construction machinery",
        ],
      },
      {
        id: "power-fluid",
        title: "Power & Fluid Equipment",
        description: "Power generation and fluid-handling equipment for industrial applications.",
        image: photo("photo-1581092921461-eab62e97a780"),
        products: ["Generators", "Compressors", "Pumps", "Motors"],
      },
      {
        id: "engineering-components",
        title: "Tools, Components & Automation",
        description: "Industrial tools, engineered parts and automation-related equipment.",
        image: photo("photo-1567789884554-0b844b597180"),
        products: [
          "Industrial tools", "Mechanical components", "Electrical equipment", "Automation equipment",
          "Engineering spare parts",
        ],
      },
    ],
  },
  {
    name: "Medical & Healthcare",
    slug: "medical-healthcare",
    description:
      "Medical equipment, furniture, hospital supplies and healthcare product sourcing. We do not provide medical services.",
    image: photo("photo-1584982751601-97dcc096659c"),
    groups: [
      {
        id: "hospital-equipment",
        title: "Hospital Equipment & Furniture",
        description: "Equipment and furniture categories for hospitals and healthcare facilities.",
        image: photo("photo-1586773860418-d37222d8fce3"),
        products: ["Hospital beds", "Medical furniture", "Hospital supplies"],
      },
      {
        id: "diagnostic-lab",
        title: "Diagnostic & Laboratory Equipment",
        description: "Diagnostic, laboratory and imaging equipment categories for sourcing enquiries.",
        image: photo("photo-1581093458791-9d42e3c9c4b8"),
        products: [
          "Patient monitoring equipment", "Diagnostic equipment", "Laboratory equipment",
          "Medical imaging equipment",
        ],
      },
      {
        id: "clinical-supplies",
        title: "Surgical & Healthcare Supplies",
        description: "Surgical equipment, healthcare devices and general medical consumables.",
        image: photo("photo-1583911860205-72f8ac8ddcbe"),
        products: ["Surgical equipment", "Healthcare devices", "General medical consumables"],
      },
    ],
  },
  {
    name: "General Procurement",
    slug: "general-procurement",
    description:
      "Electronics, appliances, office and commercial equipment, business supplies and specialised products.",
    image: photo("photo-1497366811353-6870744d04b2"),
    groups: [
      {
        id: "electronics-computers",
        title: "Electronics & Computers",
        description: "Consumer and business technology categories sourced to stated requirements.",
        image: photo("photo-1519389950473-47ba0277781c"),
        products: ["Consumer electronics", "Computers and accessories", "Communication equipment"],
      },
      {
        id: "office-commercial",
        title: "Office & Commercial",
        description: "Workplace equipment, furniture and supplies for business environments.",
        image: photo("photo-1497366754035-f200968a6e72"),
        products: ["Office equipment", "Commercial furniture", "Business supplies"],
      },
      {
        id: "appliances-security",
        title: "Appliances & Specialised Products",
        description: "General household and specialised commercial sourcing categories.",
        image: photo("photo-1558002038-1055907df827"),
        products: ["Home appliances", "Security equipment", "Specialised commercial products"],
      },
    ],
  },
];
