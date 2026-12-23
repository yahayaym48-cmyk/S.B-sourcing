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
  containerPort: {
    src: "/photos/container-port.webp",
    alt: "Container ship being loaded by cranes at a port",
    credit: {
      title: "Freeport; Malta",
      author: "John Haslam",
      source: "https://www.flickr.com/photos/foxypar4/3101540679",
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
  buildingMaterials: {
    src: "/photos/building-materials.webp",
    alt: "Bathroom with marble floor tiles, wall tiles, a basin and a bath",
    position: "50% 70%",
    credit: {
      title: "Polesden Lacey",
      author: "John W. Schulze",
      source: "https://www.flickr.com/photos/gruenemann/14513094545",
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
  medicalEquipment: {
    src: "/photos/medical-equipment.webp",
    alt: "Medical scanner in a hospital imaging room",
    position: "50% 70%",
    credit: {
      title: "New UPMC East",
      author: "daveynin",
      source: "https://www.flickr.com/photos/daveynin/7417096292",
    },
  },
  industrialMachinery: {
    src: "/photos/industrial-machinery.webp",
    alt: "Forklift working beside stacked crates in a warehouse",
    position: "50% 80%",
    credit: {
      title: "Forklift inside Nine Mile Fresh pack house DSC_9106",
      author: "Apple and Pear Australia Ltd",
      source: "https://www.flickr.com/photos/applesnpearsau/16873489476",
    },
  },
} satisfies Record<string, StockPhoto>;
