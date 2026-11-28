import { test, expect, resetDb, loginCitizen, loginGP, loginBMC, SEEDED_CITIZEN } from "./helpers";
import type { Page } from "@playwright/test";

/*
 * Language coverage.
 *
 * The interface ships in English, Hindi and Odia. This file checks that, once a reader picks
 * Hindi or Odia, no common English interface word is left on the page, that the choice survives
 * a reload, and that the sign-in screen itself switches language.
 */

type UiLang = "or" | "hi";

/* Common interface words that must never survive on a translated page. */
const FORBIDDEN = ["Submit", "Next", "Track", "Report", "Home", "Schemes", "Status", "Emergency", "Sign out", "Location"];

/* Brand, agency and place names that stay in Latin script on purpose. */
const PROPER = [
  "CivicShield", "BMC", "WATCO", "TPCODL", "PMGSY", "RWSS", "EPFO", "ESIC", "NPS", "SchemeSense",
  "Aadhaar", "Odisha", "Bhubaneswar", "WhatsApp", "CSC", "IVR", "SMS", "OTP", "AI", "Claude",
  "PMAY", "MGNREGA", "Ujjwala", "SVANidhi", "KISAN", "Ayushman", "Gopabandhu", "Awaas", "SECC",
  "Kalinga", "KIIT", "Esri", "Maxar", "OpenStreetMap", "CRP", "IRC",
  "Nagar", "Patia", "Chandrasekharpur", "Rasulgarh", "Baramunda", "Khandagiri", "Nayapalli",
  "Chandaka", "Mendhasal", "Gangapada", "Balianta", "Lingaraj", "Kalpana", "Damana", "Sailashree",
  "Bomikhal", "Dumduma", "Jagamara", "Ekamra", "Jaydev", "Nandankanan",
];

const esc = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** English interface words still visible in `text` (proper names ignored). */
function englishLeaks(text: string): string[] {
  let t = text;
  for (const p of PROPER) t = t.replace(new RegExp(`\\b${esc(p)}\\b`, "g"), " ");
  return FORBIDDEN.filter((w) => new RegExp(`\\b${esc(w)}\\b`).test(t));
}

/** Switch the interface language using whichever selector the current screen shows. */
async function chooseLang(page: Page, lang: UiLang): Promise<void> {
  await page.locator("#lg-lang:visible, #lang:visible, #lang-m:visible").first().selectOption(lang);
}

/*
 * Click through the DOM. On a phone the fixed bottom tab bar is covered by the toast and by the
 * card underneath it, so a normal Playwright click never passes the pointer-events check; the
 * navigation listens for a bubble-phase click on any `a[href^="#"]`, so a dispatched click works.
 */
async function openView(page: Page, view: string): Promise<void> {
  await page.locator(`[data-view="${view}"]`).first().evaluate((el) => (el as HTMLElement).click());
  await expect(page.locator(`#v-${view}`)).toBeVisible();
}

/** Open a view from the navigation and assert it shows no English interface word. */
async function checkView(page: Page, view: string): Promise<void> {
  await openView(page, view);
  const leaks = englishLeaks(await bodyText(page));
  expect(leaks, `"${view}" still shows English words: ${leaks.join(", ")}`).toEqual([]);
}

/* The seeded citizen's own area (Saheed Nagar, BMC ward 12), so the pin is always accepted. */
const HOME = { lat: 20.2887, lng: 85.8488 };

/** Fill the report form and continue to the review step, pinning from the device location. */
async function enterReview(page: Page): Promise<void> {
  await openView(page, "report");
  await page.fill("#c-text", "Garbage has not been collected on our lane for four days and it smells.");
  await page.context().grantPermissions(["geolocation"]);
  await page.context().setGeolocation({ latitude: HOME.lat, longitude: HOME.lng });
  await page.click("#c-locate");
  await expect(page.locator("#c-coords .tag-ok")).toBeVisible();
  await page.check("#c-consent");
  await page.click("#c-next");
  await expect(page.locator("#r-step2")).toBeVisible();
}

const bodyText = (page: Page): Promise<string> =>
  page.evaluate(() => (document.body as HTMLElement).innerText);

test.beforeEach(async () => {
  await resetDb();
});

test("the sign-in screen switches to Odia and then Hindi", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#login")).toBeVisible();

  const heading = page.locator(".lg-h1");
  const send = page.locator('#f-phone button[type=submit] [data-i18n="login.send"]');
  const citizen = page.locator('#tab-citizen b[data-i18n="login.citizen"]');

  const enHeading = (await heading.innerText()).trim();
  const enSend = (await send.innerText()).trim();
  const enCitizen = (await citizen.innerText()).trim();

  await chooseLang(page, "or");
  expect(await page.locator("html").getAttribute("lang")).toBe("or");
  const orHeading = (await heading.innerText()).trim();
  expect(orHeading, "the heading changes to Odia").not.toBe(enHeading);
  expect((await send.innerText()).trim(), "the send button changes to Odia").not.toBe(enSend);
  expect((await citizen.innerText()).trim(), "the role label changes to Odia").not.toBe(enCitizen);
  expect(englishLeaks(await bodyText(page)), "no English interface word on the Odia sign-in screen").toEqual([]);

  await chooseLang(page, "hi");
  expect(await page.locator("html").getAttribute("lang")).toBe("hi");
  expect((await heading.innerText()).trim(), "the heading changes to Hindi").not.toBe(orHeading);
  expect((await send.innerText()).trim(), "the send button changes to Hindi").not.toBe(enSend);
  expect(englishLeaks(await bodyText(page)), "no English interface word on the Hindi sign-in screen").toEqual([]);
});

test("a citizen sees every page in Odia and Hindi with no English interface words", async ({ page }) => {
  await loginCitizen(page, SEEDED_CITIZEN);

  for (const lang of ["or", "hi"] as UiLang[]) {
    await chooseLang(page, lang);
    // Reload so each page starts from its first step and the saved language is re-applied.
    await page.reload();
    await expect(page.locator("#app")).toBeVisible();

    await checkView(page, "home");
    await checkView(page, "report");
    await enterReview(page);
    const leaks = englishLeaks(await bodyText(page));
    expect(leaks, `"review" still shows English words: ${leaks.join(", ")} (${lang})`).toEqual([]);
    await checkView(page, "track");
    await checkView(page, "schemes");
  }
});

test("a Gram Panchayat officer sees every page in Odia and Hindi with no English interface words", async ({ page }) => {
  await loginGP(page, "GP-GANGAPADA");
  await officerPages(page, "GP-GANGAPADA");
});

test("a BMC officer sees every page in Odia and Hindi with no English interface words", async ({ page }) => {
  await loginBMC(page, "BMC-NORTH");
  await officerPages(page, "BMC-NORTH");
});

async function officerPages(page: Page, who: string): Promise<void> {
  for (const lang of ["or", "hi"] as UiLang[]) {
    await chooseLang(page, lang);
    await page.reload();
    await expect(page.locator("#app")).toBeVisible();
    for (const view of ["dashboard", "admin", "depts"]) {
      await checkView(page, view);
      // Re-check the register body, where the default detail panel shows the full history.
      if (view === "admin") {
        const leaks = englishLeaks(await bodyText(page));
        expect(leaks, `the ${who} register still shows English words: ${leaks.join(", ")} (${lang})`).toEqual([]);
      }
    }
  }
}

test("the chosen language is remembered after a page reload", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#login")).toBeVisible();

  const heading = page.locator(".lg-h1");
  const enHeading = (await heading.innerText()).trim();

  await chooseLang(page, "or");
  const orHeading = (await heading.innerText()).trim();
  expect(orHeading).not.toBe(enHeading);

  await page.reload();
  await expect(page.locator("#login")).toBeVisible();
  expect((await heading.innerText()).trim(), "the Odia heading survives a reload").toBe(orHeading);
  await expect(page.locator("#lg-lang")).toHaveValue("or");

  // The same holds inside the app, after signing in.
  await loginCitizen(page, SEEDED_CITIZEN);
  await chooseLang(page, "hi");
  await page.reload();
  await expect(page.locator("#app")).toBeVisible();
  expect(await page.locator("html").getAttribute("lang"), "Hindi is remembered inside the app").toBe("hi");
  await expect(page.locator("#page-title")).toHaveText("होम");
});
