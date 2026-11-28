import { test as base, expect, request } from "@playwright/test";
import type { Page } from "@playwright/test";

/* ---------- shared configuration ---------- */
export const PORT = Number(process.env.PW_PORT || 3100);
export const BASE_URL = process.env.PW_BASE_URL || `http://127.0.0.1:${PORT}`;
export const TEST_DB = "data/test.db";

/** Locally seeded demo citizen (Saheed Nagar) and every official password. */
export const SEEDED_CITIZEN = "9876543210";
export const OFFICIAL_PASSWORD = "demo1234";

/* ---------- database ---------- */

/**
 * Re-seed the test database via POST /api/demo/reset, so a test file always starts from the
 * same demo data. Returns the number of complaints that were written.
 */
export async function resetDb(): Promise<number> {
  const ctx = await request.newContext({ baseURL: BASE_URL });
  try {
    const res = await ctx.post("/api/demo/reset");
    if (!res.ok()) throw new Error(`resetDb failed: ${res.status()} ${await res.text()}`);
    const body = (await res.json()) as { complaints?: number };
    return body.complaints ?? 0;
  } finally {
    await ctx.dispose();
  }
}

/* ---------- sign-in helpers ---------- */

export type Lang = "en" | "hinglish" | "hi" | "od";

async function gotoSignin(page: Page): Promise<void> {
  await page.goto("/");
  await expect(page.locator("#login")).toBeVisible();
}

/**
 * Sign in as a citizen. A number that already exists (e.g. SEEDED_CITIZEN) signs straight in;
 * a new number completes onboarding with the given name and ward.
 */
export async function loginCitizen(
  page: Page,
  phone: string,
  opts: { name?: string; ward?: number } = {},
): Promise<void> {
  await gotoSignin(page);
  await page.fill("#lg-phone", phone.replace(/\D/g, ""));
  await page.click("#f-phone button[type=submit]");

  // The demo shows the one-time code on screen; "Fill it in" types it and submits.
  await expect(page.locator("#f-otp")).toBeVisible();
  await page.click("#lg-fill");

  const app = page.locator("#app");
  const onboard = page.locator("#f-onboard");
  // Either the app shell or the onboarding form appears next; wait for whichever shows up.
  // (.or() would resolve to both, and strict mode rejects that, so match non-hidden elements.)
  await page.locator("#f-onboard:not([hidden]), #app:not([hidden])").first().waitFor();
  if (await onboard.isVisible()) {
    await page.fill("#ob-name", opts.name || "Test Citizen");
    await page.selectOption("#ob-ward", String(opts.ward ?? 12));
    await page.check("#ob-consent");
    await page.click("#f-onboard button[type=submit]");
  }
  await expect(app).toBeVisible();
}

/** Sign in as a Gram Panchayat official, e.g. loginGP(page, "GP-CHANDAKA"). */
export async function loginGP(page: Page, gpId: string): Promise<void> {
  await gotoSignin(page);
  await page.click("#tab-gp");
  await page.fill("#gp-id", gpId);
  await page.fill("#gp-pass", OFFICIAL_PASSWORD);
  await page.click("#f-gp button[type=submit]");
  await expect(page.locator("#app")).toBeVisible();
}

/** Sign in as a BMC zonal officer, e.g. loginBMC(page, "BMC-NORTH"). */
export async function loginBMC(page: Page, zoneId: string): Promise<void> {
  await gotoSignin(page);
  await page.click("#tab-nn");
  await page.fill("#nn-id", zoneId);
  await page.fill("#nn-pass", OFFICIAL_PASSWORD);
  await page.click("#f-nn button[type=submit]");
  await expect(page.locator("#app")).toBeVisible();
}

/** Sign in as the BMC Commissioner (BMC-ADMIN), who sees every BMC ward. */
export async function loginCommissioner(page: Page): Promise<void> {
  await loginBMC(page, "BMC-ADMIN");
}

/* ---------- filing a complaint ---------- */

export interface ComplaintInput {
  text: string;
  lang?: Lang;
  emergency?: boolean;
  lat?: number;
  lng?: number;
  landmark?: string;
}

/**
 * Pick the writing language on the report form. The radio itself is visually hidden behind
 * its <label> (opacity:0, pointer-events:none), so a user clicks the label — click that too.
 */
export async function pickLang(page: Page, lang: Lang): Promise<void> {
  await page
    .locator("#r-langs label", { has: page.locator(`input[value="${lang}"]`) })
    .click();
}

/**
 * File a complaint through the report flow and return its official complaint number.
 * When lat/lng are given the pin is placed from the (stubbed) device location; otherwise
 * it is dropped on the centre of the map, which always sits inside the citizen's area.
 */
export async function fileComplaint(page: Page, opts: ComplaintInput): Promise<string> {
  await page.locator('[data-view="report"]:visible').first().click();
  await expect(page.locator("#v-report")).toBeVisible();

  if (opts.lang) await pickLang(page, opts.lang);
  await page.fill("#c-text", opts.text);
  if (opts.landmark) await page.fill("#c-landmark", opts.landmark);

  if (opts.lat != null && opts.lng != null) {
    await page.context().grantPermissions(["geolocation"]);
    await page.context().setGeolocation({ latitude: opts.lat, longitude: opts.lng });
    await page.click("#c-locate");
  } else {
    const box = await page.locator("#c-map").boundingBox();
    if (!box) throw new Error("the report map is not visible");
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  }
  await expect(page.locator("#c-coords .tag-ok")).toBeVisible();

  if (opts.emergency) await page.check("#c-emerg");
  await page.check("#c-consent");
  await page.click("#c-next");

  await expect(page.locator("#r-step2")).toBeVisible();
  await page.click("#r-submit");
  await expect(page.locator("#r-done")).toBeVisible();
  return (await page.getAttribute("#r-done [data-ref]", "data-ref")) || "";
}

/* ---------- fixtures ---------- */

/**
 * Every test using this `test` fails if the page logged a console error or threw an
 * uncaught error. The fixture is automatic, so no test has to opt in.
 */
export const test = base.extend<{ assertNoConsoleErrors: void }>({
  assertNoConsoleErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() !== "error") return;
        // The browser logs "Failed to load resource" for any non-2xx response (e.g. the
        // expected 401 from a wrong OTP). That is network noise, not an app error.
        if (/Failed to load resource/i.test(msg.text())) return;
        errors.push(`console.error: ${msg.text()}`);
      });
      page.on("pageerror", (err) => {
        errors.push(`pageerror: ${err.message}`);
      });

      await use();

      expect(errors, `the page reported errors:\n${errors.join("\n")}`).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
