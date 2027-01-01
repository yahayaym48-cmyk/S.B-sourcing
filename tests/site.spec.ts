import { expect, test, type Page } from "@playwright/test";
import { stockPhotos } from "../lib/photos";
import { getProductsByCategory } from "../lib/products";
import { vehicleBrands } from "../lib/vehicles";

const site = "https://www.sbsourcing.com.ng";

const messageIn = (address: string) =>
  new URL(address).searchParams.get("text") ?? "";

/** Stops WhatsApp from being contacted and returns the address opened. */
async function openedAddress(page: Page, action: () => Promise<void>) {
  await page.context().route(/wa\.me/, (route) => route.fulfill({ body: "" }));
  const popup = page.context().waitForEvent("page");
  await action();
  const opened = await popup;
  await opened.waitForURL(/wa\.me/);
  return opened.url();
}

test("every page in the sitemap works", async ({ page, request }) => {
  test.setTimeout(90_000);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const addresses = [...sitemap.matchAll(/<loc>([^<]+)/g)].map(
    ([, address]) => address,
  );
  expect(addresses.length).toBeGreaterThan(8);

  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));

  const titles = new Set<string>();
  for (const address of addresses) {
    expect(address.startsWith(site)).toBe(true);
    const response = await page.goto(address.slice(site.length) || "/");
    expect(response?.status(), address).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      address,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    titles.add(await page.title());
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, address).toBeLessThanOrEqual(0);
  }
  expect(titles.size).toBe(addresses.length);
  expect(problems).toEqual([]);
});

test("a visitor can go from the home page to a product enquiry", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Overview of Automobiles" }).click();
  await page
    .locator("main")
    .getByRole("link", { name: "Browse automobiles" })
    .click();
  await page.getByRole("link", { name: /Toyota Camry/ }).click();
  // Next.js keeps the previous page hidden in the document, so match by role.
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Toyota Camry",
  );

  const message = messageIn(
    await openedAddress(page, () =>
      page.getByRole("link", { name: "Enquire on WhatsApp" }).click(),
    ),
  );
  expect(message).toContain("Reference: SB-V-001");
  expect(message).toContain(`${site}/products/toyota-camry`);
});

test("quote form reports errors, keeps the draft and opens WhatsApp", async ({
  page,
}) => {
  await page.goto("/furniture");
  const open = page.locator("main").getByRole("button", {
    name: "Request a quote",
  });
  const dialog = page.getByRole("dialog", { name: "Request a quote" });
  const need = dialog.getByLabel("What do you need?");
  await open.click();
  await expect(need).toBeFocused();
  await expect(dialog.getByLabel("Category")).toHaveValue("Furniture");

  await dialog.getByRole("button", { name: "Continue to WhatsApp" }).click();
  await expect(dialog.getByRole("alert")).toBeVisible();
  await expect(need).toBeFocused();
  await expect(need).toHaveAttribute("aria-invalid", "true");

  await need.fill("20 office chairs");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
  await open.click();
  await expect(need).toHaveValue("20 office chairs");

  const message = messageIn(
    await openedAddress(page, () =>
      dialog.getByRole("button", { name: "Continue to WhatsApp" }).click(),
    ),
  );
  expect(message).toBe(
    "Hello S.B Sourcing, I would like a quote.\n\nWhat I need: 20 office chairs\nCategory: Furniture",
  );
});

test("keyboard focus never reaches the page behind the quote form", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .locator("main")
    .getByRole("button", { name: "Request a quote" })
    .click();
  for (let press = 0; press < 25; press++) {
    await page.keyboard.press("Tab");
    const isBehind = await page.evaluate(() => {
      const active = document.activeElement;
      return !!active && active !== document.body && !active.closest("dialog");
    });
    expect(isBehind).toBe(false);
  }
});

test("search and filters narrow the product list", async ({ page }) => {
  await page.goto("/products");
  const cards = page.locator('main a[href^="/products/"]');
  const total = await cards.count();
  const search = page.getByRole("searchbox", { name: "Search" });

  await search.fill("changan");
  await expect(cards).toHaveCount(2);
  await page.getByRole("combobox", { name: "Type" }).selectOption("Sedans");
  await expect(cards).toHaveCount(1);
  await expect(page.locator("main").getByRole("status")).toHaveText(
    "1 product",
  );

  await search.fill("submarine");
  await expect(page.getByText("No listed product matches")).toBeVisible();
  await page.getByRole("button", { name: "Clear search and filters" }).click();
  await expect(cards).toHaveCount(total);
});

test("unknown addresses return a helpful 404", async ({ page }) => {
  for (const address of ["/nothing-here", "/products/nothing-here", "/a/b"]) {
    const response = await page.goto(address);
    expect(response?.status(), address).toBe(404);
    await expect(page.locator("h1")).toHaveText("Page not found");
  }
});

test("older addresses still lead somewhere useful", async ({ request }) => {
  const redirects = {
    "/china": "/about",
    "/products/universal-wall-socket-usb": "/building-materials",
    "/furniture/sofas": "/furniture",
    "/industrial-machinery": "/machinery",
    "/medical-equipment": "/healthcare",
    "/catalogue?category=furniture": "/furniture",
  };
  for (const [from, to] of Object.entries(redirects)) {
    const response = await request.get(from);
    expect(response.status(), from).toBe(200);
    expect(new URL(response.url()).pathname, from).toBe(to);
  }
});

test("security headers are sent", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("phone menu opens, closes with Escape and marks the page", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "The menu button is for small screens");
  await page.goto("/furniture");
  const button = page.getByRole("button", { name: "Menu" });
  const menu = page.locator("#mobile-navigation");
  await button.click();
  await expect(menu.locator("[aria-current]")).toHaveText(
    "Building & Construction",
  );
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(button).toBeFocused();
});

test("home and portfolio photos load", async ({ page }) => {
  for (const [path, count] of [
    ["/", 5],
    ["/portfolio", 32],
  ] as const) {
    await page.goto(path);
    const photos = page.locator('main img[src*="_next/image"]:visible');
    await expect(photos).toHaveCount(count);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await expect
        .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);
    }
  }
});

test("every stock photo is credited", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Photo credits" })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Photo credits",
  );
  await expect(page.locator('main a[href*="flickr.com"]')).toHaveCount(
    Object.keys(stockPhotos).length,
  );
});

test("cars can be browsed by brand and model", async ({ page }) => {
  await page.goto("/automotive");
  const crv = page.getByRole("link", { name: "about Honda CR-V" });
  await expect(crv).toBeHidden();
  await page.locator("summary", { hasText: /^Honda/ }).click();
  await expect(crv).toBeVisible();
  expect(decodeURIComponent((await crv.getAttribute("href"))!)).toContain(
    "Vehicle: Honda CR-V",
  );

  const search = page.getByLabel("Search brand or model");
  await search.fill("crv");
  await expect(page.locator("main details")).toHaveCount(1);
  await expect(crv).toBeVisible();
  await search.fill("zzz");
  await expect(page.getByText("Not in this list")).toBeVisible();
});

test("every car model link names its own car", async ({ page }) => {
  await page.goto("/automotive");
  const links = await page
    .locator('main details a[href^="https://wa.me/"]')
    .evaluateAll((all) => all.map((link) => (link as HTMLAnchorElement).href));
  const cars = vehicleBrands.flatMap(({ name, items }) =>
    items.map((item) => `${name} ${item}`),
  );
  expect(links).toHaveLength(cars.length);
  links.forEach((link, index) => {
    expect(new URL(link).pathname).toBe("/2348126154899");
    expect(messageIn(link)).toBe(
      `Hello S.B Sourcing, I would like a quote.\n\nVehicle: ${cars[index]}\nLink: ${site}/automotive\n\nYear, new or used, and budget: `,
    );
  });
});

test("every listed vehicle opens WhatsApp with its own details", async ({
  page,
}) => {
  for (const { slug, name, reference } of getProductsByCategory("automotive")) {
    await page.goto(`/products/${slug}`);
    const address = await openedAddress(page, () =>
      page.getByRole("link", { name: "Enquire on WhatsApp" }).click(),
    );
    expect(new URL(address).pathname).toBe("/2348126154899");
    expect(messageIn(address)).toContain(`Product: ${name}\n`);
    expect(messageIn(address)).toContain(`Reference: ${reference}\n`);
    expect(messageIn(address)).toContain(`${site}/products/${slug}`);
  }
});

test("a new car search replaces the last one in the quote form", async ({
  page,
}) => {
  await page.goto("/automotive");
  const search = page.getByLabel("Search brand or model");
  const dialog = page.getByRole("dialog", { name: "Request a quote" });
  for (const car of ["Rolls-Royce Ghost", "Lotus Eletre"]) {
    await search.fill(car);
    await page
      .locator("main section", { hasText: "Not in this list" })
      .getByRole("button", { name: "Request a quote" })
      .click();
    await expect(dialog.getByLabel("What do you need?")).toHaveValue(car);
    await page.keyboard.press("Escape");
  }
});

test("supplier visit and product photos load", async ({ page }) => {
  for (const [path, folder, count] of [
    ["/about", "visits", 3],
    ["/products", "products", 8],
    ["/products/curved-sectional-sofa", "products", 2],
  ] as const) {
    await page.goto(path);
    const photos = page.locator(`main img[src*="%2F${folder}%2F"]:visible`);
    await expect(photos).toHaveCount(count);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await expect
        .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);
    }
  }
});

test("medical equipment can be browsed like the cars", async ({ page }) => {
  await page.goto("/healthcare");
  await expect(page.locator("main details")).toHaveCount(7);
  const ventilators = page.getByRole("link", { name: /Ventilators$/ });
  await expect(ventilators).toBeHidden();
  await page
    .locator("summary", { hasText: "Patient monitoring & life support" })
    .click();
  await expect(ventilators).toBeVisible();
  expect(decodeURIComponent((await ventilators.getAttribute("href"))!)).toMatch(
    /Equipment: .*\nCategory: Patient monitoring & life support/,
  );
});

test("home page links open the chosen group", async ({ page }) => {
  for (const [division, name, path] of [
    ["Medical", "Dental equipment", "/healthcare"],
    ["Automobiles", "Industrial pipes", "/machinery"],
    ["Building", "Roofing materials", "/building-materials"],
  ]) {
    await page.goto("/");
    const link = page.locator("main").getByRole("link", { name });
    await expect(link).toBeHidden();
    await page.getByRole("button", { name: `Overview of ${division}` }).click();
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${path}#`));
    const group = page.locator("main details", { hasText: name });
    await expect(group).toHaveAttribute("open", "");
    await expect(group.getByRole("link").first()).toBeInViewport();
  }
});

test("divisions link their categories", async ({ page }) => {
  await page.goto("/automotive");
  const tabs = page.getByRole("navigation", {
    name: "Automobiles & Industrial Machinery",
  });
  await tabs.getByRole("link", { name: "Industrial Machinery" }).click();
  await expect(page).toHaveURL(/\/machinery$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Industrial Machinery",
  );
});

test("the gallery filters by division", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore our gallery" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Our gallery",
  );
  const photos = page.locator("main li img:visible");
  const medical = page.getByRole("heading", {
    name: "Medical equipment we can source",
  });
  const building = page.getByRole("button", { name: "Building" });
  await building.click();
  await expect(building).toHaveAttribute("aria-pressed", "true");
  await expect(photos).toHaveCount(3);
  await expect(medical).toBeHidden();
  await page.getByRole("button", { name: "Medical" }).click();
  await expect(photos).toHaveCount(5);
  await expect(medical).toBeVisible();
});

test("gallery photos open in a viewer", async ({ page }) => {
  await page.goto("/portfolio");
  const first = page.getByRole("button", { name: /^Enlarge/ }).first();
  await first.click();
  const viewer = page.getByRole("dialog", { name: "Photo viewer" });
  await expect(viewer.getByRole("status")).toHaveText("1 of 27");
  await viewer.getByRole("button", { name: "Next photo" }).click();
  await expect(viewer.getByRole("status")).toHaveText("2 of 27");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(viewer.getByRole("status")).toHaveText("27 of 27");
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(first).toBeFocused();
});

test("About Us explains the process and links the gallery", async ({
  page,
}) => {
  await page.goto("/about");
  const main = page.locator("main");
  await expect(main.locator("ol > li")).toHaveCount(7);
  await main.getByRole("link", { name: "Industrial machinery" }).click();
  await expect(page).toHaveURL(/\/machinery$/);
  await page.goto("/about");
  await main.getByRole("link", { name: "Explore our gallery" }).click();
  await expect(page).toHaveURL(/\/portfolio$/);
});
