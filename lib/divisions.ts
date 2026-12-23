import type { CategorySlug } from "./catalogue";

export type DivisionId = "automobiles-machinery" | "building" | "medical";

export type Division = {
  id: DivisionId;
  name: string;
  /** For the menu. */
  shortName: string;
  /** One short line, shown before the overview is opened. */
  summary: string;
  overview: string;
  /** Pages in this division. The menu opens the first one. */
  categories: CategorySlug[];
};

export const divisions: Division[] = [
  {
    id: "automobiles-machinery",
    name: "Automobiles & Industrial Machinery",
    shortName: "Automobiles & Machinery",
    summary: "Cars, generators, forklifts and heavy equipment.",
    overview:
      "We source passenger and commercial vehicles, generators, forklifts and heavy-duty equipment. Tell us the job, the budget and the specification, and we compare what manufacturers and suppliers can offer.",
    categories: ["automotive", "machinery"],
  },
  {
    id: "building",
    name: "Building & Construction Materials",
    shortName: "Building & Construction",
    summary: "From structural materials to the final finishes.",
    overview:
      "From structural materials to the final finishes, we source for single rooms and whole buildings. You can put several product types in one request.",
    categories: ["building-materials", "furniture"],
  },
  {
    id: "medical",
    name: "Medical Equipment & Healthcare Technology",
    shortName: "Medical Equipment",
    summary: "For hospitals, clinics, laboratories and dentists.",
    overview:
      "We source equipment for hospitals, clinics, laboratories and dental practices. Tell us the certification and power supply you need, and we include them in the search.",
    categories: ["healthcare"],
  },
];

export const getDivision = (slug: CategorySlug) =>
  divisions.find(({ categories }) => categories.includes(slug))!;
