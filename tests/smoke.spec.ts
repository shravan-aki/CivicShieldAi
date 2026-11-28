import { test, expect, resetDb } from "./helpers";

/**
 * Smoke test: the sign-in page must load cleanly — the login shell is visible and the
 * page logs no console errors or uncaught exceptions. It runs in both projects
 * (desktop 1440x900 and mobile 375x812); the no-console-error check is automatic.
 */
test.beforeEach(async () => {
  await resetDb();
});

test("sign-in page loads with no console errors", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("#login")).toBeVisible();
  await expect(page.locator("#lg-phone")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Send OTP/i })).toBeVisible();
});
