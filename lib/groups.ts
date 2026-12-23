import type { StockPhoto } from "./photos";

/**
 * One entry in a catalogue: a car brand with its models, or an equipment
 * category with its types. Add an entry to a list and it appears on the page.
 */
export type CatalogueGroup = {
  name: string;
  items: string[];
  photo?: StockPhoto;
};

/** Ignores case, accents, spaces and hyphens, so "crv" finds "CR-V". */
const simplify = (text: string) =>
  text
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^a-z0-9+]/g, "");

/** Where a group's items sit on the page, e.g. "group-honda". */
export const getGroupId = (name: string) => `group-${simplify(name)}`;

/**
 * Matches group, item, or both ("honda crv"). A group match keeps all of its
 * items; an item match keeps only the items that match.
 */
export function searchGroups(
  groups: CatalogueGroup[],
  search: string,
): CatalogueGroup[] {
  const query = simplify(search);
  if (!query) return groups;

  return groups.flatMap((group) => {
    const name = simplify(group.name);
    if (name.includes(query)) return [group];
    const items = group.items.filter((item) =>
      `${name}${simplify(item)}`.includes(query),
    );
    return items.length > 0 ? [{ ...group, items }] : [];
  });
}
