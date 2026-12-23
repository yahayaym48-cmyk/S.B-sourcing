import { getSpecifications, type Product } from "./products";

type FilterField = {
  key: string;
  label: string;
  /** "min" and "max" compare numbers; "match" needs the same value. */
  mode: "match" | "min" | "max";
  value: (product: Product) => string | number | undefined;
  format?: (value: string | number) => string;
};

export type Filter = {
  key: string;
  label: string;
  options: { value: string; label: string }[];
};

/** Reads a field that only some kinds of product have. */
const read = (key: string) => (product: Product) =>
  (product as unknown as Record<string, string | number | undefined>)[key];

const match = (key: string, label: string): FilterField => ({
  key,
  label,
  mode: "match",
  value: read(key),
});

const fields: FilterField[] = [
  match("type", "Type"),
  match("make", "Make"),
  match("manufacturer", "Manufacturer"),
  match("model", "Model"),
  {
    key: "year",
    label: "Year",
    mode: "min",
    value: read("year"),
    format: (value) => `${value} or newer`,
  },
  {
    key: "mileageKm",
    label: "Mileage",
    mode: "max",
    value: read("mileageKm"),
    format: (value) => `Up to ${value.toLocaleString("en-NG")} km`,
  },
  match("powertrain", "Fuel type"),
  match("transmission", "Transmission"),
  match("condition", "Condition"),
  match("capacity", "Capacity"),
  match("powerSource", "Power source"),
  match("setting", "Setting"),
  match("material", "Material"),
  match("dimensions", "Dimensions"),
  match("application", "Application"),
];

const priceField = (currency: string): FilterField => ({
  key: "price",
  label: "Price",
  mode: "max",
  value: (product) => product.price?.amount,
  format: (value) => `Up to ${currency} ${value.toLocaleString("en-NG")}`,
});

/** Prices can only be compared when every priced item uses one currency. */
function getSharedCurrency(products: Product[]) {
  const currencies = new Set(
    products.flatMap(({ price }) => (price ? [price.currency] : [])),
  );
  return currencies.size === 1 ? [...currencies][0] : undefined;
}

function getFields(products: Product[]) {
  const currency = getSharedCurrency(products);
  return currency ? [...fields, priceField(currency)] : fields;
}

/** Only offers filters that would narrow this list. */
export function getFilters(products: Product[]): Filter[] {
  return getFields(products).flatMap(({ key, label, mode, value, format }) => {
    const values = [
      ...new Set(
        products.map(value).filter((item) => item !== undefined && item !== ""),
      ),
    ] as (string | number)[];
    if (values.length < 2) return [];

    values.sort((a, b) =>
      typeof a === "number" && typeof b === "number"
        ? mode === "min"
          ? b - a
          : a - b
        : String(a).localeCompare(String(b), "en", { numeric: true }),
    );
    return [
      {
        key,
        label,
        options: values.map((item) => ({
          value: String(item),
          label: format ? format(item) : String(item),
        })),
      },
    ];
  });
}

export function filterProducts(
  products: Product[],
  search: string,
  selected: Record<string, string>,
) {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const active = getFields(products).filter(({ key }) => selected[key]);

  return products.filter((product) => {
    const text = [
      product.name,
      product.type,
      product.category,
      product.summary,
      product.reference,
      ...getSpecifications(product).map(([, value]) => value),
    ]
      .join(" ")
      .toLowerCase();

    return (
      words.every((word) => text.includes(word)) &&
      active.every(({ key, mode, value }) => {
        const actual = value(product);
        if (actual === undefined) return false;
        if (mode === "min") return Number(actual) >= Number(selected[key]);
        if (mode === "max") return Number(actual) <= Number(selected[key]);
        return String(actual) === selected[key];
      })
    );
  });
}

export type Sort = "default" | "name" | "price" | "year";

export function getSorts(
  products: Product[],
): { value: Sort; label: string }[] {
  const several = (key: string) =>
    new Set(products.map(read(key)).filter((value) => value !== undefined))
      .size > 1;
  const prices = new Set(
    products.flatMap(({ price }) => (price ? [price.amount] : [])),
  );

  return [
    { value: "default", label: "Our order" },
    { value: "name", label: "Name, A to Z" },
    ...(getSharedCurrency(products) && prices.size > 1
      ? [{ value: "price" as const, label: "Price, lowest first" }]
      : []),
    ...(several("year")
      ? [{ value: "year" as const, label: "Year, newest first" }]
      : []),
  ];
}

/** Items without a price or year go last. */
export function sortProducts(products: Product[], sort: Sort) {
  const year = read("year");
  switch (sort) {
    case "name":
      return products.toSorted((a, b) => a.name.localeCompare(b.name, "en"));
    case "price":
      return products.toSorted(
        (a, b) =>
          (a.price?.amount ?? Infinity) - (b.price?.amount ?? Infinity) || 0,
      );
    case "year":
      return products.toSorted(
        (a, b) => Number(year(b) ?? 0) - Number(year(a) ?? 0),
      );
    default:
      return products;
  }
}
