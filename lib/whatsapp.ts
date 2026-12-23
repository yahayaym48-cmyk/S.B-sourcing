import { getProductCategory, type ProductCategory } from "./catalogue";
import { getSpecifications, type Product } from "./products";
import { siteConfig } from "./site";

export type QuoteRequest = {
  product: string;
  category: string;
  quantity: string;
  destination: string;
  name: string;
  company: string;
};

const greeting = `Hello ${siteConfig.shortName}`;

export function getWhatsAppUrl(message?: string) {
  const url = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}

export function getProductUrl(product: Product) {
  return `${siteConfig.siteUrl}/products/${product.slug}`;
}

/** Joins "Label: value" lines and leaves out the empty ones. */
function lines(rows: [string, string | undefined][]) {
  return rows
    .filter(([, value]) => value?.trim())
    .map(([label, value]) => `${label}: ${value?.trim()}`)
    .join("\n");
}

export function getProductEnquiry(product: Product) {
  const category = getProductCategory(product.category)?.name;
  const specifications = getSpecifications(product)
    .map(([label, value]) => `${label}: ${value}`)
    .join("; ");

  return `${greeting}, I am interested in this item.\n\n${lines([
    ["Product", product.name],
    ["Category", `${category}, ${product.type}`],
    ["Specifications", specifications],
    ["Reference", product.reference],
    ["Link", getProductUrl(product)],
  ])}`;
}

export function getGroupEnquiry(category: ProductCategory, group: string) {
  return `${greeting}, I would like a quote.\n\n${lines([
    ["Category", `${category.name}, ${group}`],
    ["Link", `${siteConfig.siteUrl}/${category.slug}`],
  ])}\n\nWhat I need: `;
}

export type CatalogueEnquiry = {
  /** What an item is called in the message, e.g. "Equipment". */
  label: string;
  /** Page the enquiry came from, e.g. "/healthcare". */
  path: string;
  /** What the customer should add, so the first quote is accurate. */
  ask: string;
  /** True when the group is part of the name, as in "Honda CR-V". */
  joinNames?: boolean;
};

export function getCatalogueEnquiry(
  { label, path, ask, joinNames }: CatalogueEnquiry,
  group: string,
  item: string,
) {
  return `${greeting}, I would like a quote.\n\n${lines([
    [label, joinNames ? `${group} ${item}` : item],
    ["Category", joinNames ? undefined : group],
    ["Link", `${siteConfig.siteUrl}${path}`],
  ])}\n\n${ask}: `;
}

export function getQuoteEnquiry(request: QuoteRequest) {
  return `${greeting}, I would like a quote.\n\n${lines([
    ["What I need", request.product],
    ["Category", request.category],
    ["Quantity", request.quantity],
    ["Delivery city", request.destination],
    ["Name", request.name],
    ["Company", request.company],
  ])}`;
}
