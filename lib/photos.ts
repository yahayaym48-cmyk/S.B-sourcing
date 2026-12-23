export type StockPhoto = {
  src: string;
  alt: string;
  /** Which part to keep when the photo is cropped, e.g. "50% 70%". */
  position?: string;
  /** The licence requires this credit wherever the photo is used. */
  credit: { title: string; author: string; source: string };
};

export const photoLicence = {
  name: "Creative Commons Attribution 2.0",
  url: "https://creativecommons.org/licenses/by/2.0/",
};

/** Stock photos that illustrate a category. They do not show items for sale. */
export const stockPhotos = {
  containerShip: {
    src: "/photos/container-ship.webp",
    alt: "Loaded container ship beside a port crane",
    credit: {
      title: "Container Ship MSC Texas",
      author: "Daniel Ramirez",
      source: "https://www.flickr.com/photos/danramarch/4423023837",
    },
  },
  vehicles: {
    src: "/photos/vehicles.webp",
    alt: "Red car on display at a motor show",
    position: "50% 60%",
    credit: {
      title: "Mondial de l'Automobile 2012, Paris - France",
      author: "Mic",
      source: "https://www.flickr.com/photos/micsworld/8648880253",
    },
  },
  forklift: {
    src: "/photos/forklift.webp",
    alt: "Yellow rough-terrain forklift outside a workshop",
    credit: {
      title: "Repaint Forklift by RHL Blast & Paint",
      author: "blastpaintrestore",
      source: "https://www.flickr.com/photos/blastpaintrestore/14043251250",
    },
  },
  materialsWarehouse: {
    src: "/photos/materials-warehouse.webp",
    alt: "Warehouse aisle with timber and boards stacked on racks",
    position: "50% 30%",
    credit: {
      title: "Floor Swirlies",
      author: "THX0477",
      source: "https://www.flickr.com/photos/59195512@N00/4392938550",
    },
  },
  stackedBricks: {
    src: "/photos/stacked-bricks.webp",
    alt: "Clay bricks stacked in rows",
    credit: {
      title: "Mount Vernon-Woodward Opera House (CORF)",
      author: "Ohio Redevelopment Projects - ODSA",
      source: "https://www.flickr.com/photos/63837784@N08/5955627670",
    },
  },
  clayPipes: {
    src: "/photos/clay-pipes.webp",
    alt: "Large clay pipes stacked and strapped together",
    credit: {
      title: "Pipes",
      author: "Billie Grace Ward",
      source: "https://www.flickr.com/photos/wwward0/14440789259",
    },
  },
  floorTiles: {
    src: "/photos/floor-tiles.webp",
    alt: "Patterned floor tiles in red, blue, white and gold",
    credit: {
      title: "Mosaic tiles",
      author: "Francois Jordaan",
      source: "https://www.flickr.com/photos/fjordaan/1921124",
    },
  },
  furniture: {
    src: "/photos/furniture.webp",
    alt: "Living and dining area with a corner sofa, coffee table and chairs",
    position: "50% 60%",
    credit: {
      title: "Park Inn Trysil Mountain Resort",
      author: "Trysil",
      source: "https://www.flickr.com/photos/trysil/6498609087/",
    },
  },
  imagingRoom: {
    src: "/photos/angiography-room.webp",
    alt: "Clinician working beside an X-ray imaging system with three screens",
    credit: {
      title: "Radiologie Interventionelle",
      author: "Clinique Beaulieu",
      source: "https://www.flickr.com/photos/cliniquebeaulieu/4345910813",
    },
  },
  therapyCouches: {
    src: "/photos/therapy-couches.webp",
    alt: "Physiotherapy room with adjustable red treatment couches",
    credit: {
      title: "Physio area",
      author: "Martin Thomas",
      source: "https://www.flickr.com/photos/martin_thomas/5613193258",
    },
  },
  mriScanner: {
    src: "/photos/mri-scanner.webp",
    alt: "MRI scanner with its patient table",
    credit: {
      title: "MRI",
      author: "liz west",
      source: "https://www.flickr.com/photos/calliope/7694882446",
    },
  },
  laboratoryAnalyser: {
    src: "/photos/laboratory-analyser.webp",
    alt: "Laboratory bench with an analyser and computer screens",
    credit: {
      title: "Biorad NGC",
      author: "Mark Nakasone",
      source: "https://www.flickr.com/photos/marknakasone/15150429795",
    },
  },
  operatingTheatre: {
    src: "/photos/operating-theatre.webp",
    alt: "Operating theatre with surgical lights and an operating table",
    position: "50% 70%",
    credit: {
      title: "New operating rooms at WPAFB Medical Center Complex",
      author: "LouisvilleUSACE",
      source: "https://www.flickr.com/photos/louisvilleusace/20520423101",
    },
  },
  bedsideMonitors: {
    src: "/photos/bedside-monitors.webp",
    alt: "Patient monitor and ventilator beside a hospital bed",
    credit: {
      title: "Inauguração do Serviço de Hepatologia do Hospital das Clínicas",
      author: "Fotos GOVBA",
      source: "https://www.flickr.com/photos/agecombahia/4553968675",
    },
  },
  hospitalStretchers: {
    src: "/photos/hospital-stretchers.webp",
    alt: "Clinic room with patient stretchers and medical trolleys",
    credit: {
      title: "Pueblo Chemical Agent-Destruction Pilot Plant Medical Clinic",
      author: "PEO ACWA",
      source: "https://www.flickr.com/photos/acwa/10086102725",
    },
  },
  dentalChair: {
    src: "/photos/dental-chair.webp",
    alt: "Dental treatment room with a chair, light and X-ray unit",
    credit: {
      title: "SunnyView Dental Georgetown operatory_2",
      author: "SunnyView Dental",
      source: "https://www.flickr.com/photos/sunnyviewdental/11042914985",
    },
  },
} satisfies Record<string, StockPhoto>;
