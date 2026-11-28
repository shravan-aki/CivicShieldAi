import { request } from "@playwright/test";
import type { APIRequestContext, BrowserContext, Locator, Page } from "@playwright/test";
import {
  test,
  expect,
  resetDb,
  loginGP,
  loginBMC,
  loginCommissioner,
  loginCitizen,
  fileComplaint,
  BASE_URL,
  OFFICIAL_PASSWORD,
} from "./helpers";

/**
 * officials.spec.ts — who may see and change what.
 *
 * The whole point of these cases is that area scope is enforced on the server, so the tests
 * check the same boundary from two directions: through the officer's screens (dashboard,
 * register, map, emergency queue) and straight at the API with an official's own session.
 */

/* ---------- reference data (mirrors public/js/app.js) ---------- */
const WARD_NAMES = [
  "Chandaka", "Mendhasal", "Gangapada", "Balianta",
  "Patia", "Chandrasekharpur", "Old Town", "Nayapalli",
  "Rasulgarh", "Baramunda", "Khandagiri", "Saheed Nagar",
];
const NORTH = [5, 6, 9, 12];        // Patia, Chandrasekharpur, Rasulgarh, Saheed Nagar
const SOUTHWEST = [8, 10, 11];      // Nayapalli, Baramunda, Khandagiri
const BMC_ALL = [5, 6, 7, 8, 9, 10, 11, 12];
const nameOf = (w: number): string => WARD_NAMES[w - 1];

interface Row {
  ref: string;
  ward: number;
  cat: string;
  emergency: boolean;
  resolved: boolean;
}

function toRows(json: unknown): Row[] {
  const list = json as Array<{ ref: string; ward: number; cat: string; emergency?: boolean; resolved?: boolean }>;
  return list.map((c) => ({ ref: c.ref, ward: c.ward, cat: c.cat, emergency: !!c.emergency, resolved: !!c.resolved }));
}

/* ---------- API sessions (a second way in, so a bug in the UI cannot hide a scope leak) ---------- */

async function officialApi(loginId: string): Promise<APIRequestContext> {
  const ctx = await request.newContext({ baseURL: BASE_URL });
  const res = await ctx.post("/api/auth/official", { data: { loginId, password: OFFICIAL_PASSWORD } });
  expect(res.ok(), `official sign-in failed for ${loginId} (${res.status()})`).toBeTruthy();
  return ctx;
}

/** The passwordless guest view: GP guests see all four villages, NN guests every BMC ward. */
async function guestApi(body: "gp" | "nn"): Promise<APIRequestContext> {
  const ctx = await request.newContext({ baseURL: BASE_URL });
  const res = await ctx.post("/api/auth/official-guest", { data: { body } });
  expect(res.ok(), `guest sign-in failed for ${body} (${res.status()})`).toBeTruthy();
  return ctx;
}

async function listRows(ctx: APIRequestContext): Promise<Row[]> {
  const res = await ctx.get("/api/complaints");
  expect(res.ok()).toBeTruthy();
  return toRows(await res.json());
}

/* ---------- officer-screen helpers ---------- */

async function openRegister(page: Page): Promise<void> {
  await page.locator('[data-view="admin"]:visible').first().click();
  await expect(page.locator("#v-admin")).toBeVisible();
  await expect(page.locator("#a-count")).not.toBeEmpty();
}

async function openDashboard(page: Page): Promise<void> {
  await page.locator('[data-view="dashboard"]:visible').first().click();
  await expect(page.locator("#v-dashboard")).toBeVisible();
}

/** Turn off "Merge duplicate reports" so the register is one row per complaint, not one row per issue. */
async function showEveryComplaint(page: Page): Promise<void> {
  const merge = page.locator("#a-merge");
  if (await merge.isChecked()) {
    await merge.evaluate((el: HTMLInputElement) => {
      el.checked = false;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    });
  }
  await expect(merge).not.toBeChecked();
  await expect(page.locator("#a-count")).toContainText("complaint");
}

/** The "N complaint(s)" number above the register. */
async function registerCount(page: Page): Promise<number> {
  const txt = await page.locator("#a-count").innerText();
  const m = txt.match(/\d+/);
  return m ? Number(m[0]) : -1;
}

/** The "N open complaint(s) in …" number that opens the dashboard summary. */
async function dashboardOpen(page: Page): Promise<number> {
  const txt = await page.locator("#d-kpis").innerText();
  const m = txt.match(/\d+/);
  return m ? Number(m[0]) : -1;
}

/** How many open emergencies the officer's queue is showing (from its header pill). */
async function emergencyCount(page: Page): Promise<number> {
  const txt = await page.locator("#a-emerg .row .pill").innerText();
  const m = txt.match(/\d+/);
  return m ? Number(m[0]) : -1;
}

/** The area labels Leaflet prints on the dashboard map, for the wards this officer may see. */
async function mapLabels(page: Page): Promise<string[]> {
  await page.waitForFunction(() => document.querySelectorAll("#dmap .arealabel").length > 0);
  return page.locator("#dmap .arealabel").allInnerTexts();
}

/** No ward outside the officer's area may be named anywhere inside this element. */
async function assertNoForeignWards(locator: Locator, scope: number[]): Promise<void> {
  const text = await locator.innerText();
  const foreign = WARD_NAMES.filter((_, i) => !scope.includes(i + 1));
  for (const name of foreign) {
    expect(text, `"${name}" leaked into an area the officer cannot see`).not.toContain(name);
  }
}

/** Dispatch the click on the element itself, so a sticky header can never intercept the tap. */
async function rawClick(target: Locator): Promise<void> {
  await target.evaluate((el) => (el as HTMLElement).click());
}

const openIn = (rows: Row[], ward: number, cat: string): number =>
  rows.filter((r) => r.ward === ward && r.cat === cat && !r.resolved).length;

/* ---------- lifecycle ---------- */

const extraContexts: BrowserContext[] = [];

test.beforeEach(async () => {
  await resetDb();
});

test.afterEach(async () => {
  await Promise.all(extraContexts.splice(0).map((c) => c.close().catch(() => undefined)));
});

/* ------------------------------------------------------------------ */
/* 1. A Gram Panchayat officer is fenced into their own village        */
/* ------------------------------------------------------------------ */

test("1. GP-GANGAPADA only ever sees Gangapada complaints", async ({ page }) => {
  // Ground truth: the GP guest may see all four villages, so its list is the full GP picture.
  const gpAll = await listRows(await guestApi("gp"));
  const gangapada = gpAll.filter((r) => r.ward === 3);
  expect(gangapada.length, "the seed should contain Gangapada complaints").toBeGreaterThan(0);

  const seen = await listRows(await officialApi("GP-GANGAPADA"));
  expect(seen.every((r) => r.ward === 3)).toBeTruthy();
  expect(new Set(seen.map((r) => r.ref))).toEqual(new Set(gangapada.map((r) => r.ref)));

  await loginGP(page, "GP-GANGAPADA");

  // register
  await openRegister(page);
  await showEveryComplaint(page);
  expect(await registerCount(page)).toBe(seen.length);
  await assertNoForeignWards(page.locator("#a-rows"), [3]);

  // emergency queue
  expect(await emergencyCount(page)).toBe(seen.filter((r) => r.emergency && !r.resolved).length);
  await assertNoForeignWards(page.locator("#a-emerg"), [3]);

  // dashboard
  await openDashboard(page);
  expect(await dashboardOpen(page)).toBe(seen.filter((r) => !r.resolved).length);
  await assertNoForeignWards(page.locator("#d-feed"), [3]);
  await assertNoForeignWards(page.locator("#d-queue"), [3]);

  // map: the only labelled area is Gangapada
  const labels = await mapLabels(page);
  expect(labels.length).toBeGreaterThan(0);
  for (const l of labels) expect(l).toContain("Gangapada");
});

/* ------------------------------------------------------------------ */
/* 2. Zonal officers see exactly their zone                            */
/* ------------------------------------------------------------------ */

async function expectZoneScope(page: Page, loginId: string, zone: number[], allBmc: Row[]): Promise<void> {
  const seen = await listRows(await officialApi(loginId));
  expect(seen.every((r) => zone.includes(r.ward)), `${loginId} saw a ward outside its zone`).toBeTruthy();
  expect(new Set(seen.map((r) => r.ref))).toEqual(new Set(allBmc.filter((r) => zone.includes(r.ward)).map((r) => r.ref)));

  await loginBMC(page, loginId);

  await openRegister(page);
  await showEveryComplaint(page);
  expect(await registerCount(page)).toBe(seen.length);
  await assertNoForeignWards(page.locator("#a-rows"), zone);

  expect(await emergencyCount(page)).toBe(seen.filter((r) => r.emergency && !r.resolved).length);
  await assertNoForeignWards(page.locator("#a-emerg"), zone);

  await openDashboard(page);
  expect(await dashboardOpen(page)).toBe(seen.filter((r) => !r.resolved).length);
  await assertNoForeignWards(page.locator("#d-feed"), zone);
  await assertNoForeignWards(page.locator("#d-queue"), zone);

  const labels = await mapLabels(page);
  expect(labels.length).toBeGreaterThan(0);
  for (const l of labels) {
    expect(zone.some((w) => l.includes(nameOf(w))), `map label "${l}" is outside ${loginId}`).toBeTruthy();
  }
}

test("2a. BMC-NORTH sees only Patia, Chandrasekharpur, Rasulgarh and Saheed Nagar", async ({ page }) => {
  const allBmc = await listRows(await officialApi("BMC-ADMIN"));
  await expectZoneScope(page, "BMC-NORTH", NORTH, allBmc);
});

test("2b. BMC-SOUTHWEST sees only Nayapalli, Baramunda and Khandagiri", async ({ page }) => {
  const allBmc = await listRows(await officialApi("BMC-ADMIN"));
  await expectZoneScope(page, "BMC-SOUTHWEST", SOUTHWEST, allBmc);
});

/* ------------------------------------------------------------------ */
/* 3. The Commissioner sees the whole city                             */
/* ------------------------------------------------------------------ */

test("3. BMC-ADMIN (Commissioner) sees all eight BMC wards", async ({ page }) => {
  const seen = await listRows(await officialApi("BMC-ADMIN"));
  expect(seen.every((r) => BMC_ALL.includes(r.ward))).toBeTruthy();
  expect(new Set(seen.map((r) => r.ward))).toEqual(new Set(BMC_ALL));

  await loginCommissioner(page);

  await openRegister(page);
  await showEveryComplaint(page);
  expect(await registerCount(page)).toBe(seen.length);
  const wards = await page.locator("#a-rows tr td:nth-child(4)").allInnerTexts();
  for (const w of BMC_ALL) expect(wards.join("\n")).toContain(nameOf(w));

  expect(await emergencyCount(page)).toBe(seen.filter((r) => r.emergency && !r.resolved).length);

  await openDashboard(page);
  expect(await dashboardOpen(page)).toBe(seen.filter((r) => !r.resolved).length);
  // No village area may show up anywhere on the city-wide dashboard.
  await assertNoForeignWards(page.locator("#d-feed"), BMC_ALL);
  const labels = await mapLabels(page);
  expect(labels.length).toBeGreaterThan(0);
  for (const l of labels) {
    expect(BMC_ALL.some((w) => l.includes(nameOf(w))), `map label "${l}" is not a BMC ward`).toBeTruthy();
  }
});

/* ------------------------------------------------------------------ */
/* 4. Scope is a server rule, not a UI trick                           */
/* ------------------------------------------------------------------ */

test("4. a GP session cannot GET or PATCH a BMC complaint (403)", async () => {
  const allBmc = await listRows(await officialApi("BMC-ADMIN"));
  const bmcRef = allBmc[0].ref;

  const gp = await officialApi("GP-GANGAPADA");
  // A ref holds slashes (BBS/BMC/2026/004817); the page sends it URL-encoded, so one path segment.
  const path = (ref: string): string => encodeURIComponent(ref);
  try {
    const get = await gp.get(`/api/complaints/${path(bmcRef)}`);
    expect(get.status(), "GET on another body's complaint must be refused").toBe(403);

    const patch = await gp.patch(`/api/complaints/${path(bmcRef)}/status`, { data: { status: 3 } });
    expect(patch.status(), "PATCH on another body's complaint must be refused").toBe(403);

    // …but the same session is allowed its own village's complaint, so this is scope, not auth.
    const own = (await listRows(gp))[0];
    const ownGet = await gp.get(`/api/complaints/${path(own.ref)}`);
    expect(ownGet.status()).toBe(200);

    // and the BMC row is untouched by the refused PATCH
    const after = allBmc.find((r) => r.ref === bmcRef);
    const stillThere = await listRows(await officialApi("BMC-ADMIN"));
    expect(stillThere.find((r) => r.ref === bmcRef)?.resolved).toBe(after?.resolved);
  } finally {
    await gp.dispose();
  }
});

/* ------------------------------------------------------------------ */
/* 5. Repeated wrong passwords lock the account out                    */
/* ------------------------------------------------------------------ */

test("5. five wrong passwords get the official blocked with a clear message", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#login")).toBeVisible();
  await page.click("#tab-nn");
  await page.fill("#nn-id", "BMC-NORTH");

  // Five wrong tries: each is turned away with the ordinary message.
  for (let i = 0; i < 5; i++) {
    await page.fill("#nn-pass", "not-the-password");
    await page.click("#f-nn button[type=submit]");
    await expect(page.locator("#e-nn")).toContainText("Wrong official ID or password");
  }

  // The next attempt — even with the right password — is refused with an explicit lock-out.
  await page.fill("#nn-pass", OFFICIAL_PASSWORD);
  await page.click("#f-nn button[type=submit]");
  await expect(page.locator("#e-nn")).toContainText("Too many attempts");
  await expect(page.locator("#app")).toBeHidden();
});

/* ------------------------------------------------------------------ */
/* 6. "Resolve all" closes every complaint in the work order           */
/* ------------------------------------------------------------------ */

test('6. "Resolve all" on a work order resolves every complaint and the dashboard counts drop', async ({ page }) => {
  const api = await officialApi("BMC-ADMIN");
  try {
    await loginCommissioner(page);
    await openDashboard(page);
    const openBefore = await dashboardOpen(page);
    expect(openBefore).toBeGreaterThan(0);

    await openRegister(page);

    const resolveBtn = page.locator('#a-groups button[data-act="resolve"]').first();
    await expect(resolveBtn).toBeVisible();
    const group = (await resolveBtn.getAttribute("data-g")) || "";
    const [wardStr, cat] = group.split(":");
    const ward = Number(wardStr);
    const n = Number(((await resolveBtn.innerText()).match(/\d+/) || [])[0]);
    expect(n).toBeGreaterThanOrEqual(2);

    const before = await listRows(api);
    expect(openIn(before, ward, cat)).toBe(n);

    await rawClick(resolveBtn);
    await expect
      .poll(async () => openIn(await listRows(api), ward, cat), { timeout: 10_000 })
      .toBe(0);

    // every complaint in the work order now shows as resolved in the register
    await openDashboard(page);
    const openAfter = await dashboardOpen(page);
    expect(openAfter).toBe(openBefore - n);
  } finally {
    await api.dispose();
  }
});

/* ------------------------------------------------------------------ */
/* 7. A new complaint reaches an open officer screen within 5 seconds  */
/* ------------------------------------------------------------------ */

test("7. a citizen's complaint appears live in an open officer register", async ({ page, browser }) => {
  await loginBMC(page, "BMC-NORTH");
  await openRegister(page);
  await showEveryComplaint(page);

  const project = test.info().project.use as Record<string, unknown>;
  const ctx = await browser.newContext({
    baseURL: BASE_URL,
    viewport: project.viewport as { width: number; height: number },
    isMobile: project.isMobile as boolean,
    hasTouch: project.hasTouch as boolean,
    userAgent: project.userAgent as string,
  });
  extraContexts.push(ctx);

  const citizen = await ctx.newPage();
  await loginCitizen(citizen, "9000000301", { name: "Live Reporter", ward: 12 });
  const ref = await fileComplaint(citizen, {
    text: "Live update check: garbage pile near the ward market lane, not lifted since Monday",
    lang: "en",
    lat: 20.29,
    lng: 85.85,
  });
  expect(ref).not.toBe("");

  // No reload, no click — the open register picks it up on its own, inside five seconds.
  await expect(page.locator("#a-rows")).toContainText(ref, { timeout: 5000 });
});
