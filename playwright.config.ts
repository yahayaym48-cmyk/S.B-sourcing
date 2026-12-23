import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

const localBrowser = "/opt/pw-browsers/chromium";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3100",
    launchOptions: existsSync(localBrowser)
      ? { executablePath: localBrowser }
      : {},
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm run start -- -p 3100",
    url: "http://localhost:3100",
    reuseExistingServer: false,
  },
});
