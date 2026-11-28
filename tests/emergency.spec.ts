import { request } from "@playwright/test";
import type { Browser, Locator, Page } from "@playwright/test";
import {
  test,
  expect,
  resetDb,
  loginCitizen,
  loginGP,
  loginBMC,
  pickLang,
  SEEDED_CITIZEN,
  BASE_URL,
} from "./helpers";
import type { Lang } from "./helpers";

/**
 * Emergency triage, run on both screen sizes (the "desktop" and "mobile" projects) and, because
 * AI_MODE is passed through to the server, in both AI modes:
 *
 *   AI_MODE=mock npx playwright test tests/emergency.spec.ts
 *   AI_MODE=off  npx playwright test tests/emergency.spec.ts
 *
 * Every test starts from the same freshly seeded database (resetDb in beforeEach) and the
 * console-error fixture in helpers.ts fails a test if the page logs an error or throws.
 */

/** Centre of Saheed Nagar (ward 12) — the seeded demo citizen's BMC area, used as an "inside" pin. */
const WARD_12 = { lat: 20.2887, lng: 85.8488 };
/** Centre of Chandaka (ward 1) — a Gram Panchayat area, used for the GP-vs-BMC scoping test. */
const GP_WARD_1 = { lat: 20.3218, lng: 85.7193 };

/** What the server says it is using to decide: "claude" in mock mode, "rules" in off mode. */
async function aiEngine(): Promise<"claude" | "rules"> {
  const ctx = await request.newContext({ baseURL: BASE_URL });
  try {
    const res = await ctx.get("/api/ai/status");
    const body = (await res.json()) as { engine?: string };
    return body.engine === "claude" ? "claude" : "rules";
  } finally {
    await ctx.dispose();
  }
}

/** Open the report form, fill it, place a pin and move on to the review screen (step 2). */
async function toReview(
  page: Page,
  opts: { text: string; lang?: Lang; emergency?: boolean; lat: number; lng: number },
): Promise<void> {
  await page.locator('[data-view="report"]:visible').first().click();
  await expect(page.locator("#v-report")).toBeVisible();

  if (opts.lang) await pickLang(page, opts.lang);
  await page.fill("#c-text", opts.text);

  await page.context().grantPermissions(["geolocation"]);
  await page.context().setGeolocation({ latitude: opts.lat, longitude: opts.lng });
  await page.click("#c-locate");
  await expect(page.locator("#c-coords .tag-ok")).toBeVisible();

  if (opts.emergency) await page.check("#c-emerg");
  await page.check("#c-consent");
  await page.click("#c-next");
  await expect(page.locator("#r-step2")).toBeVisible();
}

/** Submit the report from the review screen and return its complaint number. */
async function submit(page: Page): Promise<string> {
  await page.click("#r-submit");
  await expect(page.locator("#r-done")).toBeVisible();
  return (await page.getAttribute("#r-done [data-ref]", "data-ref")) || "";
}

/** Sign in as an official in a fresh context and open the admin (officer) view. */
async function openOfficer(browser: Browser, kind: "gp" | "bmc", id: string): Promise<Page> {
  const ctx = await browser.newContext({ baseURL: BASE_URL });
  const page = await ctx.newPage();
  if (kind === "gp") await loginGP(page, id);
  else await loginBMC(page, id);
  await page.locator('[data-view="admin"]:visible').first().click();
  await expect(page.locator("#v-admin")).toBeVisible();
  return page;
}

/** A fresh citizen context, for filing complaints in a different area (GP vs BMC). */
async function citizenPage(browser: Browser, phone: string, name: string, ward: number): Promise<Page> {
  const ctx = await browser.newContext({ baseURL: BASE_URL });
  const page = await ctx.newPage();
  await loginCitizen(page, phone, { name, ward });
  return page;
}

/**
 * Click an officer control. The officer screens refresh live over SSE, so a coordinate-based click
 * can race with a re-render and land on the sticky top bar instead of the button. Calling the
 * element's own click() runs the very same delegated handler without depending on hit-testing.
 */
async function clickControl(target: Locator): Promise<void> {
  await target.evaluate((el) => (el as HTMLElement).click());
}

const TAAR = "Bijli ka taar toot kar sadak par gira hai, current aa raha hai";
const KACHRA = "Kachra 2 din se nahi utha hai";
const ODIA_MANHOLE = "ରାସ୍ତା ପାଖରେ ମ୍ୟାନହୋଲ ଖୋଲା ଅଛି, ପିଲାମାନେ ପଡ଼ିଯିବେ";

test.beforeEach(async () => {
  await resetDb();
});

test("1 · a live wire the resident did not flag is moved up to the emergency queue", async ({ page, browser }) => {
  await loginCitizen(page, SEEDED_CITIZEN);
  await toReview(page, { text: TAAR, lang: "hinglish", emergency: false, lat: WARD_12.lat, lng: WARD_12.lng });

  // The review screen says it has been moved to the emergency queue.
  await expect(page.locator("#r-step2")).toContainText("Moved to the emergency queue");

  const ref = await submit(page);
  expect(ref).toMatch(/^BBS\/BMC\/2026\/\d{6}$/);

  // And it shows up in the BMC emergency queue.
  const officer = await openOfficer(browser, "bmc", "BMC-NORTH");
  await expect(officer.locator("#a-emerg")).toContainText(ref);
  await officer.context().close();
});

test("2 · a non-danger the resident flagged is moved down to the normal queue", async ({ page, browser }) => {
  await loginCitizen(page, SEEDED_CITIZEN);
  await toReview(page, { text: KACHRA, lang: "hinglish", emergency: true, lat: WARD_12.lat, lng: WARD_12.lng });

  const review = page.locator("#r-step2");
  await expect(review).toContainText("Moved to the normal queue");
  await expect(review).toContainText("112");

  const ref = await submit(page);
  expect(ref).toMatch(/^BBS\/BMC\/2026\/\d{6}$/);

  // The officer sees it under "moved to the normal queue".
  const officer = await openOfficer(browser, "bmc", "BMC-NORTH");
  const down = officer.locator("#a-emerg details.why").first();
  await expect(down.locator("summary")).toContainText("moved to the normal queue");
  await clickControl(down.locator("summary"));
  await expect(down.locator(".eitem", { hasText: ref })).toBeVisible();
  await officer.context().close();
});

test("3 · an Odia open-manhole report the resident flagged is confirmed as an emergency", async ({ page }) => {
  await loginCitizen(page, SEEDED_CITIZEN);
  await toReview(page, { text: ODIA_MANHOLE, lang: "od", emergency: true, lat: WARD_12.lat, lng: WARD_12.lng });

  const review = page.locator("#r-step2");
  await expect(review).toContainText("Emergency confirmed");
  await expect(review).not.toContainText("Moved to the emergency queue");
});

test("4 · the review names whichever engine decided", async ({ page }) => {
  const engine = await aiEngine();
  const expected = engine === "claude" ? "Decided by Claude AI" : "Decided by the built-in safety check";

  await loginCitizen(page, SEEDED_CITIZEN);
  await toReview(page, { text: TAAR, lang: "hinglish", emergency: false, lat: WARD_12.lat, lng: WARD_12.lng });
  await expect(page.locator("#r-step2")).toContainText(expected);
});

test("5 · an officer sending a crew moves the status to Work in progress, which the citizen sees", async ({ page, browser }) => {
  await loginCitizen(page, SEEDED_CITIZEN);
  await toReview(page, { text: TAAR, lang: "hinglish", emergency: false, lat: WARD_12.lat, lng: WARD_12.lng });
  const ref = await submit(page);

  const officer = await openOfficer(browser, "bmc", "BMC-NORTH");
  const item = officer.locator("#a-emerg .eitem", { hasText: ref }).first();
  await expect(item).toBeVisible();
  await clickControl(item.locator('[data-to="3"]'));
  await expect(officer.locator("#a-emerg .eitem", { hasText: ref }).first()).toContainText("Work in progress");
  await officer.context().close();

  // The citizen sees the new status on Track.
  await page.reload();
  await page.locator('[data-view="track"]').first().evaluate((el) => (el as HTMLElement).click());
  await expect(page.locator("#v-track")).toBeVisible();
  await page.fill("#t-ref", ref);
  await page.click("#t-go");
  await expect(page.locator("#t-detail")).toContainText("Work in progress");
});

test("6 · an officer can promote a moved-down complaint back into the emergency queue", async ({ page, browser }) => {
  await loginCitizen(page, SEEDED_CITIZEN);
  await toReview(page, { text: KACHRA, lang: "hinglish", emergency: true, lat: WARD_12.lat, lng: WARD_12.lng });
  const ref = await submit(page);

  const officer = await openOfficer(browser, "bmc", "BMC-NORTH");
  const down = officer.locator("#a-emerg details.why").first();
  await clickControl(down.locator("summary"));
  const downItem = down.locator(".eitem", { hasText: ref });
  await expect(downItem).toBeVisible();

  await clickControl(downItem.locator('[data-to="up"]'));

  // It returns to the emergency queue, marked as moved by an officer.
  const emItem = officer.locator("#a-emerg .eitem", { hasText: ref }).first();
  await expect(emItem).toBeVisible();
  await expect(emItem).toContainText("moved by an officer");
  await officer.context().close();
});

test("7 · a Gram Panchayat emergency and a BMC emergency stay in their own queues", async ({ page, browser }) => {
  // A GP emergency in Chandaka (ward 1).
  const gpCitizen = await citizenPage(browser, "9000000070", "GP Resident", 1);
  await toReview(gpCitizen, { text: TAAR, lang: "hinglish", emergency: false, lat: GP_WARD_1.lat, lng: GP_WARD_1.lng });
  const gpRef = await submit(gpCitizen);
  expect(gpRef).toMatch(/^BBS\/GP\/2026\/\d{6}$/);
  await gpCitizen.context().close();

  // A BMC emergency in Saheed Nagar (ward 12).
  await loginCitizen(page, SEEDED_CITIZEN);
  await toReview(page, { text: TAAR, lang: "hinglish", emergency: false, lat: WARD_12.lat, lng: WARD_12.lng });
  const bmcRef = await submit(page);
  expect(bmcRef).toMatch(/^BBS\/BMC\/2026\/\d{6}$/);

  // The BMC officer sees only the BMC one.
  const bmcOfficer = await openOfficer(browser, "bmc", "BMC-NORTH");
  await expect(bmcOfficer.locator("#a-emerg")).toContainText(bmcRef);
  await expect(bmcOfficer.locator("#a-emerg")).not.toContainText(gpRef);
  await bmcOfficer.context().close();

  // The Gram Panchayat officer sees only the GP one.
  const gpOfficer = await openOfficer(browser, "gp", "GP-CHANDAKA");
  await expect(gpOfficer.locator("#a-emerg")).toContainText(gpRef);
  await expect(gpOfficer.locator("#a-emerg")).not.toContainText(bmcRef);
  await gpOfficer.context().close();
});
