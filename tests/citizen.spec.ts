import { request } from "@playwright/test";
import type { Page } from "@playwright/test";
import {
  test,
  expect,
  resetDb,
  loginCitizen,
  fileComplaint,
  pickLang,
  SEEDED_CITIZEN,
  BASE_URL,
  OFFICIAL_PASSWORD,
} from "./helpers";

/**
 * Citizen journeys, run on both screen sizes (the "desktop" and "mobile" projects).
 *
 * Every test starts from the same freshly seeded database (resetDb in beforeEach) and the
 * console-error fixture in helpers.ts fails a test if the page logs an error or throws.
 */

/** Centre of Saheed Nagar (ward 12) — the seeded demo citizen's area, used as an "inside" pin. */
const WARD_12 = { lat: 20.2887, lng: 85.8488 };
/** A point in the far south-west of the city, well outside ward 12 — used as an "outside" pin. */
const OUTSIDE = { lat: 20.2, lng: 85.7 };

/** A brand-new mobile number (valid Indian mobile, not in the seed) for the onboarding journey. */
const NEW_CITIZEN = { phone: "9000000001", name: "Ananya Das", ward: 8 };

/** Place a pin from the (stubbed) device location, exactly as the test helper does. */
async function placePin(page: Page, lat: number, lng: number): Promise<void> {
  await page.context().grantPermissions(["geolocation"]);
  await page.context().setGeolocation({ latitude: lat, longitude: lng });
  await page.click("#c-locate");
}

/** Open the report view from the navigation. */
async function openReport(page: Page): Promise<void> {
  await page.locator('[data-view="report"]:visible').first().click();
  await expect(page.locator("#v-report")).toBeVisible();
}

/** Open a citizen view (home / report / track / schemes) from the navigation. */
async function gotoView(page: Page, view: string): Promise<void> {
  await page.locator(`[data-view="${view}"]:visible`).first().click();
  await expect(page.locator(`#v-${view}`)).toBeVisible();
}

/** A 1×1 PNG data URL — a valid "after" photo for the proof-of-fix endpoint. */
const AFTER_PHOTO =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";

/**
 * An officer marks a complaint Resolved (status 4) with proof of fix: an "after" photo taken at the pin.
 * Signed in as the BMC North zonal officer whose zone covers ward 12. The server checks the photo
 * location is within 50 m of the complaint pin and runs the before/after check, so the citizen-side
 * confirm-and-rate flow below is the thing under test.
 */
async function officerResolve(ref: string, at: { lat: number; lng: number } = WARD_12): Promise<void> {
  const ctx = await request.newContext({ baseURL: BASE_URL });
  try {
    const login = await ctx.post("/api/auth/official", {
      data: { loginId: "BMC-NORTH", password: OFFICIAL_PASSWORD },
    });
    expect(login.ok(), "officer sign-in failed").toBeTruthy();
    const res = await ctx.post(`/api/complaints/${encodeURIComponent(ref)}/proof`, {
      data: { photo: AFTER_PHOTO, lat: at.lat, lng: at.lng },
    });
    expect(res.ok(), "officer could not submit proof of fix").toBeTruthy();
  } finally {
    await ctx.dispose();
  }
}

test.beforeEach(async () => {
  await resetDb();
});

test("1 · a new number gets an OTP, onboards, and lands on home with its own name and area", async ({ page }) => {
  await loginCitizen(page, NEW_CITIZEN.phone, { name: NEW_CITIZEN.name, ward: NEW_CITIZEN.ward });

  await expect(page.locator("#v-home")).toBeVisible();
  await expect(page.locator("#v-home .pcard h2")).toHaveText(NEW_CITIZEN.name);
  // The chosen area (ward 8 = Nayapalli) is shown, not the demo citizen's.
  await expect(page.locator("#v-home .pcard")).toContainText("Nayapalli");
  await expect(page.locator("#v-home")).not.toContainText("Prakash Sahoo");
});

test("2 · a returning number signs straight in with its saved name", async ({ page }) => {
  await loginCitizen(page, SEEDED_CITIZEN);

  await expect(page.locator("#v-home")).toBeVisible();
  await expect(page.locator("#v-home .pcard h2")).toHaveText("Prakash Sahoo");
  // A returning number never sees onboarding.
  await expect(page.locator("#f-onboard")).toBeHidden();
});

test("3 · a wrong OTP is rejected and does not sign the citizen in", async ({ page }) => {
  await page.goto("/");
  await page.fill("#lg-phone", "9000000002");
  await page.click("#f-phone button[type=submit]");
  await expect(page.locator("#f-otp")).toBeVisible();

  // Pick a code that is definitely not the one on screen.
  const shown = ((await page.locator("#lg-democode").textContent()) || "").trim();
  const wrong = shown === "000000" ? "111111" : "000000";
  for (let i = 0; i < 6; i++) await page.fill(`#otp-${i}`, wrong[i]);

  await expect(page.locator("#e-otp")).toBeVisible();
  await expect(page.locator("#e-otp")).toContainText(/wrong code/i);
  await expect(page.locator("#app")).toBeHidden();
});

test("4 · the category is detected correctly in all four languages", async ({ page }) => {
  await loginCitizen(page, SEEDED_CITIZEN);
  await openReport(page);

  const cases = [
    { lang: "en", label: "Roads",
      text: "There is a big pothole on the main road near the school gate." },
    { lang: "hinglish", label: "Water supply",
      text: "Hamari gali mein paani ki pipeline leak ho rahi hai, teen din se paani beh raha hai." },
    { lang: "hi", label: "Street lighting",
      text: "गली की स्ट्रीट लाइट एक हफ्ते से बंद है, अंधेरा रहता है।" },
    { lang: "od", label: "Drainage",
      text: "ଆମ ଗାଁର ନାଳ ବନ୍ଦ ହୋଇ ପାଣି ଉଛୁଳୁଛି, ଡ୍ରେନ ଭରି ଯାଉଛି।" },
  ];

  for (const c of cases) {
    await pickLang(page, c.lang as "en" | "hinglish" | "hi" | "od");
    await page.fill("#c-text", c.text);
    await expect(page.locator("#c-detect"), `wrong type for ${c.lang}`).toContainText(c.label);
  }
});

test("5 · a pin outside the citizen's area is refused, a pin inside is accepted", async ({ page }) => {
  await loginCitizen(page, SEEDED_CITIZEN);
  await openReport(page);
  await page.fill("#c-text", "There is a large pothole on the road outside my house that needs fixing.");

  // Outside the ward: the report is refused with the "outside" message and no pin is accepted.
  await placePin(page, OUTSIDE.lat, OUTSIDE.lng);
  await expect(page.locator("#c-err")).toBeVisible();
  await expect(page.locator("#c-err")).toContainText(/outside/i);
  await expect(page.locator("#c-coords .tag-ok")).toHaveCount(0);

  // Inside the ward: the pin is accepted and the area tag appears.
  await placePin(page, WARD_12.lat, WARD_12.lng);
  await expect(page.locator("#c-coords .tag-ok")).toBeVisible();
  await expect(page.locator("#c-err")).toBeHidden();
});

test("6 · the review shows the text, category, department and map, and submitting gives a number", async ({ page }) => {
  await loginCitizen(page, SEEDED_CITIZEN);
  await openReport(page);

  const text = "There is a deep pothole on the main road near the market gate.";
  await pickLang(page, "en");
  await page.fill("#c-text", text);
  await placePin(page, WARD_12.lat, WARD_12.lng);
  await expect(page.locator("#c-coords .tag-ok")).toBeVisible();
  await page.check("#c-consent");
  await page.click("#c-next");

  const review = page.locator("#r-step2");
  await expect(review).toBeVisible();
  await expect(review).toContainText(text);                       // the text they wrote
  await expect(review).toContainText("Problem type");             // category row
  await expect(review).toContainText("Roads");
  await expect(review).toContainText("Goes to");                  // department row
  await expect(review).toContainText("BMC · Engineering (Roads)");
  await expect(page.locator("#r-map")).toBeVisible();             // the location map

  await page.click("#r-submit");
  await expect(page.locator("#r-done")).toBeVisible();
  const ref = await page.getAttribute("#r-done [data-ref]", "data-ref");
  expect(ref, "no complaint number was shown").toMatch(/^BBS\/BMC\/2026\/\d{6}$/);
});

test("7 · Track shows the new complaint with its map and status", async ({ page }) => {
  await loginCitizen(page, SEEDED_CITIZEN);
  const ref = await fileComplaint(page, {
    text: "Garbage has not been collected on our lane for five days and it smells terrible.",
    lang: "en",
    lat: WARD_12.lat,
    lng: WARD_12.lng,
  });
  expect(ref).toMatch(/^BBS\/BMC\/2026\/\d{6}$/);

  await gotoView(page, "track");
  await page.fill("#t-ref", ref);
  await page.click("#t-go");

  const detail = page.locator("#t-detail");
  await expect(detail).toContainText(ref);                 // the complaint number
  await expect(detail).toContainText("Waste management");  // its type
  await expect(detail).toContainText("Received");          // its status
  await expect(page.locator("#t-map")).toBeVisible();      // its map
});

test("8 · after an officer resolves it, the citizen confirms the fix, rates it, and Track shows the rating", async ({ page }) => {
  await loginCitizen(page, SEEDED_CITIZEN);
  const ref = await fileComplaint(page, {
    text: "The streetlight near the chhak has not worked for a week and the lane is dark at night.",
    lang: "en",
    lat: WARD_12.lat,
    lng: WARD_12.lng,
  });

  await officerResolve(ref);

  // The citizen comes back and tracks the complaint: it now reads "Resolved" and offers the confirm buttons.
  await page.reload();
  await gotoView(page, "track");
  await page.fill("#t-ref", ref);
  await page.click("#t-go");
  await expect(page.locator("#t-detail")).toContainText("Resolved");

  // Confirm the fix...
  await page.click("#t-yes");
  await expect(page.locator("#t-stars")).toBeVisible();

  // ...and rate the service.
  await page.click('#t-stars [data-star="4"]');
  await expect(page.locator("#t-detail")).toContainText("Your rating");
  await expect(page.locator('#t-stars [data-star="4"]')).toHaveClass(/on/);
});
