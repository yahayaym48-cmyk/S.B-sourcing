import type { CategorySlug } from "./catalogue";

export type DivisionId = "automobiles-machinery" | "building" | "medical";

export type Division = {
  id: DivisionId;
  name: string;
  /** For the menu. */
  shortName: string;
  /** Pages in this division. The menu opens the first one. */
  categories: CategorySlug[];
};

export const divisions: Division[] = [
  {
    id: "automobiles-machinery",
    name: "Automobiles & Industrial Machinery",
    shortName: "Automobiles & Machinery",
    categories: ["automotive", "machinery"],
  },
  {
    id: "building",
    name: "Building & Construction Materials",
    shortName: "Building & Construction",
    categories: ["building-materials", "furniture"],
  },
  {
    id: "medical",
    name: "Medical Equipment & Healthcare Technology",
    shortName: "Medical Equipment",
    categories: ["healthcare"],
  },
];

export const getDivision = (slug: CategorySlug) =>
  divisions.find(({ categories }) => categories.includes(slug))!;
