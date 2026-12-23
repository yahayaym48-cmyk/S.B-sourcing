import { searchVehicles, vehicleBrands } from "../lib/vehicles";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import {
  filterProducts,
  getFilters,
  getSorts,
  sortProducts,
} from "../lib/filters";
import { products, type Product } from "../lib/products";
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
      "Category: Vehicles, Sedans",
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
  for (const { name, models } of vehicleBrands) {
    expect(models.length, name).toBeGreaterThan(0);
    expect(models.length, name).toBeLessThanOrEqual(10);
    expect(new Set(models).size, name).toBe(models.length);
  }
});

test("vehicle search ignores spaces, hyphens and accents", () => {
  expect(searchVehicles("honda crv")).toEqual([
    { name: "Honda", models: ["CR-V"] },
  ]);
  expect(searchVehicles("skoda")[0].models).toHaveLength(10);
  expect(searchVehicles("zzz")).toEqual([]);
});
