import { defineConfig, devices } from "@playwright/test";

// Production config — no mocking, hits the real production app
export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.staging.spec.ts", // reuse the same real E2E tests
  fullyParallel: false,
  retries: 1,
  workers: 1,
  reporter: "html",

  use: {
    baseURL: process.env.PRODUCTION_URL ?? "http://localhost:5173",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
