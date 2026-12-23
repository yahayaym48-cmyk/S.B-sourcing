import type { DivisionId } from "./divisions";
import { stockPhotos } from "./photos";

export type GalleryPhoto = {
  src: string;
  alt: string;
  /** Size of the file, so the gallery can lay it out without cropping. */
  width: number;
  height: number;
};

export type PortfolioPhoto = GalleryPhoto & {
  /** Left out when a photo does not belong to one division. */
  division?: DivisionId;
};

/**
 * Our own photos only. Visitors read these as evidence of our work, so stock
 * photos belong in medicalPhotos, which the page introduces as stock.
 */
export const portfolioPhotos: PortfolioPhoto[] = [
  {
    src: "/portfolio/gweike-visit.webp",
    alt: "Two people in front of a screen that welcomes the Silicon Base Limited team to Gweike",
    width: 960,
    height: 720,
    division: "automobiles-machinery",
  },
  {
    src: "/products/mercedes-g-class.webp",
    alt: "Mercedes-Benz G-Class parked outdoors",
    width: 810,
    height: 650,
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/pipe-coiler.webp",
    alt: "Blue plastic pipe being wound onto an orange reel in a factory",
    width: 810,
    height: 750,
    division: "automobiles-machinery",
  },
  {
    src: "/products/forklift.webp",
    alt: "Yellow and black forklift parked in a yard",
    width: 720,
    height: 690,
    division: "automobiles-machinery",
  },
  {
    src: "/china/factory-walk.webp",
    alt: "Three people walking through a large factory hall",
    width: 1080,
    height: 720,
    division: "automobiles-machinery",
  },
  {
    src: "/products/toyota-camry.webp",
    alt: "White Toyota Camry parked outdoors",
    width: 1080,
    height: 810,
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/container-machinery.webp",
    alt: "Wrapped machinery strapped down inside a shipping container",
    width: 808,
    height: 700,
    division: "automobiles-machinery",
  },
  {
    src: "/products/curved-sofa-console.webp",
    alt: "Curved grey sofa with a centre console and side table",
    width: 1080,
    height: 810,
    division: "building",
  },
  {
    src: "/portfolio/extrusion-line.webp",
    alt: "Plastics extrusion machine with its control panel in a factory",
    width: 810,
    height: 1080,
    division: "automobiles-machinery",
  },
  {
    src: "/products/changan-suv.webp",
    alt: "White Changan SUV in a car park",
    width: 1080,
    height: 810,
    division: "automobiles-machinery",
  },
  {
    src: "/china/engine-viewing.webp",
    alt: "Two people standing beside large red engines in a factory",
    width: 810,
    height: 540,
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/new-forklifts.webp",
    alt: "Two yellow and black forklifts parked in a yard",
    width: 810,
    height: 607,
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/plastics-machinery.webp",
    alt: "Person standing in front of plastics machinery in a factory",
    width: 768,
    height: 1024,
    division: "automobiles-machinery",
  },
  {
    src: "/products/jetour-suv.webp",
    alt: "Black Jetour SUV seen from the front",
    width: 1080,
    height: 810,
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/loading-rolls.webp",
    alt: "Workers loading wrapped rolls into a red shipping container",
    width: 1080,
    height: 810,
  },
  {
    src: "/products/lounge-chairs.webp",
    alt: "Two light grey lounge chairs with dark frames",
    width: 780,
    height: 585,
    division: "building",
  },
  {
    src: "/china/container-unit.webp",
    alt: "Two people looking inside a white container unit in a factory",
    width: 810,
    height: 540,
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/mercedes-suv.webp",
    alt: "Black Mercedes-Benz SUV seen from the front",
    width: 960,
    height: 720,
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/container-frame.webp",
    alt: "Wrapped steel-framed machinery strapped inside a shipping container",
    width: 808,
    height: 660,
    division: "automobiles-machinery",
  },
  {
    src: "/portfolio/goofoo-visit.webp",
    alt: "Four people in front of the Goofoo company sign",
    width: 880,
    height: 567,
  },
  {
    src: "/portfolio/forklift-loading.webp",
    alt: "Forklift lifting a wrapped machine onto a truck",
    width: 960,
    height: 540,
    division: "automobiles-machinery",
  },
  {
    src: "/products/changan-sedan.webp",
    alt: "White Changan sedan parked outdoors",
    width: 810,
    height: 607,
    division: "automobiles-machinery",
  },
  {
    src: "/products/wall-socket.webp",
    alt: "White wall socket with a universal outlet and USB ports",
    width: 700,
    height: 560,
    division: "building",
  },
  {
    src: "/china/supplier-meeting.webp",
    alt: "Two people talking at a meeting table in a factory office",
    width: 607,
    height: 405,
    division: "automobiles-machinery",
  },
  {
    src: "/china/container-loading.webp",
    alt: "Open shipping container filled with wrapped rolls",
    width: 699,
    height: 466,
  },
  {
    src: "/portfolio/toyota-sedan.webp",
    alt: "White Toyota sedan in a car park",
    width: 1080,
    height: 680,
    division: "automobiles-machinery",
  },
  {
    src: "/china/engine-factory.webp",
    alt: "Two people on a factory floor with a row of red engines ahead",
    width: 1080,
    height: 720,
    division: "automobiles-machinery",
  },
];

/** Stock photos, until we have enough medical photos of our own. */
export const medicalPhotos: GalleryPhoto[] = [
  { ...stockPhotos.imagingRoom, width: 1024, height: 679 },
  { ...stockPhotos.mriScanner, width: 1024, height: 573 },
  { ...stockPhotos.operatingTheatre, width: 819, height: 680 },
  { ...stockPhotos.laboratoryAnalyser, width: 1400, height: 933 },
  { ...stockPhotos.dentalChair, width: 1024, height: 684 },
];
