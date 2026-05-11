import { defineConfig, devices } from "@playwright/test";

// Staging config — no mocking, hits the real deployed staging app and Supabase
export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.staging.spec.ts",
  fullyParallel: false, // run sequentially to avoid data conflicts
  retries: 1,
  workers: 1,
  reporter: "html",

  use: {
    baseURL: process.env.STAGING_URL ?? "http://localhost:5173",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  // No webServer — tests run against already-deployed staging URL
});
