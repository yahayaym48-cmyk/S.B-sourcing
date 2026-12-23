import { getProductCategory } from "./catalogue";
import { getSpecifications, type Product } from "./products";
import { siteConfig } from "./site";

export function getProductUrl(product: Product) {
  return `${siteConfig.siteUrl.replace(/\/$/, "")}/products/${product.slug}`;
}

export function getProductEnquiry(product: Product) {
  const category = getProductCategory(product.category)?.name;
  const specifications = getSpecifications(product);

  return [
    "Hello S.B Sourcing, I am interested in this item.",
    "",
    `Product: ${product.name}`,
    `Category: ${category}, ${product.type}`,
    specifications.length > 0 &&
      `Specifications: ${specifications
        .map(([label, value]) => `${label}: ${value}`)
        .join("; ")}`,
    `Reference: ${product.reference}`,
    `Link: ${getProductUrl(product)}`,
  ]
    .filter((line) => line !== false)
    .join("\n");
}

export function getProductWhatsAppUrl(product: Product) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(getProductEnquiry(product))}`;
}
