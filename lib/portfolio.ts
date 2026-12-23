import type { DivisionId } from "./divisions";
import { type StockPhoto, stockPhotos } from "./photos";

export type PortfolioPhoto = {
  src: string;
  alt: string;
  caption: string;
  /** Left out when a photo does not belong to one division. */
  division?: DivisionId;
};

/**
 * Our own photos only. Visitors read these as evidence of our work, so stock
 * photos belong in illustrativePhotos, where the page labels them.
 */
export const portfolioPhotos: PortfolioPhoto[] = [
  {
    src: "/portfolio/gweike-visit.webp",
    alt: "Two people in front of a screen that welcomes the Silicon Base Limited team to Gweike",
    caption: "Visiting the Gweike showroom",
    division: "automobiles-machinery",
  },
  {
    src: "/products/mercedes-g-class.webp",
    alt: "Mercedes-Benz G-Class parked outdoors",
    caption: "Mercedes-Benz G-Class",
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/pipe-coiler.webp",
    alt: "Blue plastic pipe being wound onto an orange reel in a factory",
    caption: "Pipe coiling machine at a supplier's factory",
    division: "automobiles-machinery",
  },
  {
    src: "/products/forklift.webp",
    alt: "Yellow and black forklift parked in a yard",
    caption: "Forklift ready in a supplier's yard",
    division: "automobiles-machinery",
  },
  {
    src: "/china/factory-walk.webp",
    alt: "Three people walking through a large factory hall",
    caption: "Walking through a factory with a supplier",
    division: "automobiles-machinery",
  },
  {
    src: "/products/toyota-camry.webp",
    alt: "White Toyota Camry parked outdoors",
    caption: "Toyota Camry",
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/container-machinery.webp",
    alt: "Wrapped machinery strapped down inside a shipping container",
    caption: "Machinery secured inside a container",
    division: "automobiles-machinery",
  },
  {
    src: "/products/curved-sofa-console.webp",
    alt: "Curved grey sofa with a centre console and side table",
    caption: "Curved sectional sofa",
    division: "building",
  },
  {
    src: "/portfolio/extrusion-line.webp",
    alt: "Plastics extrusion machine with its control panel in a factory",
    caption: "Plastics extrusion machine",
    division: "automobiles-machinery",
  },
  {
    src: "/products/changan-suv.webp",
    alt: "White Changan SUV in a car park",
    caption: "Changan SUV",
    division: "automobiles-machinery",
  },
  {
    src: "/china/engine-viewing.webp",
    alt: "Two people standing beside large red engines in a factory",
    caption: "Going over large engines with a supplier",
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/new-forklifts.webp",
    alt: "Two yellow and black forklifts parked in a yard",
    caption: "Two forklifts at a supplier's yard",
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/plastics-machinery.webp",
    alt: "Person standing in front of plastics machinery in a factory",
    caption: "Visiting a plastics machinery factory",
    division: "automobiles-machinery",
  },
  {
    src: "/products/jetour-suv.webp",
    alt: "Black Jetour SUV seen from the front",
    caption: "Jetour SUV",
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/loading-rolls.webp",
    alt: "Workers loading wrapped rolls into a red shipping container",
    caption: "Loading wrapped rolls into a container",
  },
  {
    src: "/products/lounge-chairs.webp",
    alt: "Two light grey lounge chairs with dark frames",
    caption: "Upholstered lounge chairs",
    division: "building",
  },
  {
    src: "/china/container-unit.webp",
    alt: "Two people looking inside a white container unit in a factory",
    caption: "Looking inside a container unit",
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/mercedes-suv.webp",
    alt: "Black Mercedes-Benz SUV seen from the front",
    caption: "Mercedes-Benz SUV",
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/container-frame.webp",
    alt: "Wrapped steel-framed machinery strapped inside a shipping container",
    caption: "Steel-framed machinery packed for shipping",
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/goofoo-visit.webp",
    alt: "Four people in front of the Goofoo company sign",
    caption: "With the team at Goofoo",
  },
  {
    src: "/portfolio/forklift-loading.webp",
    alt: "Forklift lifting a wrapped machine onto a truck",
    caption: "Loading a wrapped machine onto a truck",
    division: "automobiles-machinery",
  },
  {
    src: "/products/changan-sedan.webp",
    alt: "White Changan sedan parked outdoors",
    caption: "Changan sedan",
    division: "automobiles-machinery",
  },
  {
    src: "/products/wall-socket.webp",
    alt: "White wall socket with a universal outlet and USB ports",
    caption: "Universal wall socket with USB",
    division: "building",
  },
  {
    src: "/china/supplier-meeting.webp",
    alt: "Two people talking at a meeting table in a factory office",
    caption: "Meeting a supplier at the factory office",
    division: "automobiles-machinery",
  },
  {
    src: "/china/container-loading.webp",
    alt: "Open shipping container filled with wrapped rolls",
    caption: "A container loaded with wrapped rolls",
  },
  {
    src: "/portfolio/toyota-sedan.webp",
    alt: "White Toyota sedan in a car park",
    caption: "Toyota sedan",
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/changan-front.webp",
    alt: "White Changan vehicle seen from the front",
    caption: "Changan vehicle",
    division: "automobiles-machinery",
  },
];

/** Stock photos for a division without enough photos of our own yet. */
export const illustrativePhotos: {
  division: DivisionId;
  photos: { photo: StockPhoto; caption: string }[];
} = {
  division: "medical",
  photos: [
    { photo: stockPhotos.imagingRoom, caption: "X-ray imaging system" },
    { photo: stockPhotos.mriScanner, caption: "MRI scanner" },
    { photo: stockPhotos.operatingTheatre, caption: "Operating theatre" },
    { photo: stockPhotos.laboratoryAnalyser, caption: "Laboratory equipment" },
    { photo: stockPhotos.dentalChair, caption: "Dental chair and X-ray unit" },
  ],
};
