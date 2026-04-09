import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  timeout: 60000,
  use: {
    baseURL: "http://localhost:8080",
    headless: true,
    browserName: "chromium",
    ...devices["Desktop Chrome"],
  },
});
