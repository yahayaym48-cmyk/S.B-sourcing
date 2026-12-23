import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import {
  filterProducts,
  getFilters,
  getSorts,
  sortProducts,
} from "../lib/filters";
import { productCategories } from "../lib/catalogue";
import { divisions } from "../lib/divisions";
import { getGroupId, searchGroups } from "../lib/groups";
import { medicalPhotos, portfolioPhotos } from "../lib/portfolio";
import { products, type Product } from "../lib/products";
import { vehicleBrands } from "../lib/vehicles";
import { getProductEnquiry, getQuoteEnquiry } from "../lib/whatsapp";

test.skip(({ isMobile }) => isMobile, "Not affected by screen size");

const vehicle = (values: Partial<Product>): Product =>
  ({
    kind: "vehicle",
    slug: "example",
    reference: "SB-V-900",
    name: "Example",
    category: "automotive",
    type: "Sedans",
    summary: "",
    availability: "to-order",
    make: "Example",
    ...values,
  }) as Product;

test("addresses and references are unique", () => {
  for (const key of ["slug", "reference"] as const) {
    const values = products.map((product) => product[key]);
    expect(new Set(values).size, key).toBe(values.length);
  }
  for (const { slug } of products) expect(slug).toMatch(/^[a-z0-9-]+$/);
});

test("product photos exist", () => {
  for (const { photos = [] } of products) {
    for (const { src } of photos) {
      expect(existsSync(join("public", src)), src).toBe(true);
    }
  }
  for (const { src } of [...portfolioPhotos, ...medicalPhotos]) {
    expect(existsSync(join("public", src)), src).toBe(true);
  }
});

test("public images stay under 400 KB", () => {
  const images = readdirSync("public", { recursive: true })
    .map((file) => join("public", String(file)))
    .filter((file) => /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(file));
  for (const file of images) {
    expect(statSync(file).size, file).toBeLessThan(400 * 1024);
  }
});

test("product enquiry names the item, reference and link", () => {
  const product = vehicle({ year: 2024, mileageKm: 12000 } as Partial<Product>);
  expect(getProductEnquiry(product)).toBe(
    [
      "Hello S.B Sourcing, I am interested in this item.",
      "",
      "Product: Example",
      "Category: Automobiles, Sedans",
      "Specifications: Make: Example; Year: 2024; Mileage: 12,000 km",
      "Reference: SB-V-900",
      "Link: https://www.sbsourcing.com.ng/products/example",
    ].join("\n"),
  );
});

test("quote enquiry leaves out empty answers", () => {
  expect(
    getQuoteEnquiry({
      product: "Tiles",
      category: "",
      quantity: " ",
      destination: "Kano",
      name: "",
      company: "",
    }),
  ).toBe(
    "Hello S.B Sourcing, I would like a quote.\n\nWhat I need: Tiles\nDelivery city: Kano",
  );
});

test("vehicle filters use year, mileage and price as limits", () => {
  const price = (amount: number) => ({ amount, currency: "USD" as const });
  const list = [
    vehicle({ slug: "a", year: 2020, mileageKm: 90000, price: price(9000) }),
    vehicle({ slug: "b", year: 2024, mileageKm: 5000, price: price(20000) }),
    vehicle({ slug: "c" }),
  ] as Product[];
  const slugs = (selected: Record<string, string>) =>
    filterProducts(list, "", selected).map(({ slug }) => slug);

  expect(getFilters(list).map(({ key }) => key)).toEqual([
    "year",
    "mileageKm",
    "price",
  ]);
  expect(slugs({ year: "2020" })).toEqual(["a", "b"]);
  expect(slugs({ year: "2024" })).toEqual(["b"]);
  expect(slugs({ mileageKm: "5000" })).toEqual(["b"]);
  expect(slugs({ price: "9000" })).toEqual(["a"]);
  expect(getSorts(list).map(({ value }) => value)).toEqual([
    "default",
    "name",
    "price",
    "year",
  ]);
  expect(sortProducts(list, "year").map(({ slug }) => slug)).toEqual([
    "b",
    "a",
    "c",
  ]);
  expect(sortProducts(list, "price").map(({ slug }) => slug)).toEqual([
    "a",
    "b",
    "c",
  ]);
});

test("vehicle list has 50 brands with 1 to 10 models and no repeats", () => {
  expect(vehicleBrands).toHaveLength(50);
  expect(new Set(vehicleBrands.map(({ name }) => name)).size).toBe(50);
  for (const { name, items } of vehicleBrands) {
    expect(items.length, name).toBeGreaterThan(0);
    expect(items.length, name).toBeLessThanOrEqual(10);
    expect(new Set(items).size, name).toBe(items.length);
  }
});

test("vehicle search ignores spaces, hyphens and accents", () => {
  expect(searchGroups(vehicleBrands, "honda crv")).toEqual([
    { name: "Honda", items: ["CR-V"] },
  ]);
  expect(searchGroups(vehicleBrands, "skoda")[0].items).toHaveLength(10);
  expect(searchGroups(vehicleBrands, "zzz")).toEqual([]);
});

test("every category is in one division", () => {
  expect(divisions.flatMap(({ categories }) => categories).sort()).toEqual(
    productCategories.map(({ slug }) => slug).sort(),
  );
});

test("catalogue groups have unique addresses and items", () => {
  for (const { slug, groups } of productCategories) {
    const ids = groups.map(({ name }) => getGroupId(name));
    expect(new Set(ids).size, slug).toBe(ids.length);
    for (const { name, items } of groups) {
      expect(items.length, name).toBeGreaterThan(0);
      expect(new Set(items).size, name).toBe(items.length);
    }
  }
});

test("the portfolio only uses our own photos", () => {
  for (const { src } of portfolioPhotos) {
    expect(src).not.toContain("/photos/");
  }
});

test("photo descriptions do not name suppliers", () => {
  for (const { src, alt } of portfolioPhotos) {
    expect(`${src} ${alt}`).not.toMatch(/gweike|goofoo|wings/i);
  }
});
