export type Photo = {
  src: string;
  alt: string;
  /** Which part to keep when the photo is cropped, e.g. "50% 70%". */
  position?: string;
};

export type StockPhoto = Photo & {
  /** The licence requires this credit wherever the photo is used. */
  credit: { title: string; author: string; source: string };
};

export const photoLicence = {
  name: "Creative Commons Attribution 2.0",
  url: "https://creativecommons.org/licenses/by/2.0/",
};

/** Supplied by the company, so it is not in the list of credited photos. */
export const constructionPhoto: Photo = {
  src: "/photos/housing-construction.webp",
  alt: "Aerial view of houses and flats under construction",
  position: "50% 70%",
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
  forklift: {
    src: "/photos/forklift.webp",
    alt: "Yellow rough-terrain forklift outside a workshop",
    credit: {
      title: "Repaint Forklift by RHL Blast & Paint",
      author: "blastpaintrestore",
      source: "https://www.flickr.com/photos/blastpaintrestore/14043251250",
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
  carShowroom: {
    src: "/photos/car-showroom.webp",
    alt: "Cars on display in a bright, glass-walled showroom",
    credit: {
      title: "Street Level Showroom from the 2nd Floor",
      author: "Mercedes-Benz of Encino",
      source: "https://www.flickr.com/photos/mercedesbenzencino/8346975220",
    },
  },
  structuralSteel: {
    src: "/photos/structural-steel.webp",
    alt: "Two people in hard hats beside a steel beam and a steel building frame",
    position: "50% 30%",
    credit: {
      title: "Blue Grass Chemical Agent-Destruction Pilot Plant Control and Support Building Final Structural Steel Beam",
      author: "PEO ACWA",
      source: "https://www.flickr.com/photos/acwa/4362576651",
    },
  },
  radiotherapyRoom: {
    src: "/photos/radiotherapy-room.webp",
    alt: "Clinician operating a radiotherapy machine beside a patient on the treatment table",
    credit: {
      title: "Acelerador linear de partículas",
      author: "Fotos GOVBA",
      source: "https://www.flickr.com/photos/agecombahia/5669705609",
    },
  },
  rehabilitationRoom: {
    src: "/photos/rehabilitation-room.webp",
    alt: "Patient walking between parallel bars beside a rehabilitation table",
    credit: {
      title: "Inauguração das Novas Instalações do Creasi e Cepred",
      author: "Fotos GOVBA",
      source: "https://www.flickr.com/photos/agecombahia/5083302687/",
    },
  },
  mriScanner: {
    src: "/photos/mri-examination.webp",
    alt: "Clinician preparing a patient on the table of an MRI scanner",
    credit: {
      title: "Patient Undergoes Diagnostic Tests",
      author: "Nuclear Regulatory Commission",
      source: "https://www.flickr.com/photos/nrcgov/14492249949",
    },
  },
  laboratory: {
    src: "/photos/laboratory-technician.webp",
    alt: "Laboratory scientist placing sample tubes beside a centrifuge",
    position: "50% 40%",
    credit: {
      title: "Tropical Medicine Course 2010",
      author: "US Army Africa",
      source: "https://www.flickr.com/photos/usarmyafrica/5056988349",
    },
  },
  operatingTheatre: {
    src: "/photos/surgical-theatre.webp",
    alt: "Surgical team working under operating lights",
    credit: {
      title: "Medical Readiness Training Exercise 15-2",
      author: "US Army Africa",
      source: "https://www.flickr.com/photos/usarmyafrica/20294494551",
    },
  },
  patientMonitoring: {
    src: "/photos/patient-monitoring.webp",
    alt: "Two nurses at a hospital bed with a patient monitor, ventilator and infusion pumps",
    credit: {
      title: "Hospital Geral de São Mateus amplia ala de queimados",
      author: "Governo do Estado de São Paulo",
      source: "https://www.flickr.com/photos/governosp/13722147803",
    },
  },
  hospitalBeds: {
    src: "/photos/hospital-beds.webp",
    alt: "Hospital bed and examination couch in a bright ward",
    credit: {
      title: "EQG_2944",
      author: "CMRF Crumlin",
      source: "https://www.flickr.com/photos/cmrf_crumlin/4863124728",
    },
  },
  dentalTreatment: {
    src: "/photos/dental-treatment.webp",
    alt: "Two dental professionals treating a patient",
    credit: {
      title: "MEDREACH 11, Dental outreach, Malawi, May 2011",
      author: "US Army Africa",
      source: "https://www.flickr.com/photos/usarmyafrica/5707306178",
    },
  },
} satisfies Record<string, StockPhoto>;
