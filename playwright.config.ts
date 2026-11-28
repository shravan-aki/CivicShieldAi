import { defineConfig, devices } from "@playwright/test";
import { BASE_URL, PORT, TEST_DB } from "./tests/helpers";

/**
 * CivicShield AI end-to-end tests.
 *
 * Every run starts from the same data: the webServer command re-seeds a dedicated
 * database (data/test.db) before the server boots, and each test file can call
 * resetDb() to re-seed again through POST /api/demo/reset.
 *
 * AI_MODE=mock makes the /api/ai/* endpoints return fixed, predictable answers, so the
 * suite never depends on the Claude API or the network. Set AI_MODE=off to check the
 * rule-based backup instead; the same spec runs in both modes.
 */
const SERVER_ENV = `DB_PATH=${TEST_DB} PORT=${PORT} DEMO_MODE=true AI_MODE=${process.env.AI_MODE || "mock"}`;

export default defineConfig({
  testDir: "./tests",
  // One shared, re-seeded database means test files must not run in parallel.
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 5"], viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true },
    },
  ],
  webServer: {
    command: `${SERVER_ENV} npm run seed && ${SERVER_ENV} node server/index.js`,
    url: `${BASE_URL}/api/session`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
