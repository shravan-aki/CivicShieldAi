import { request } from "@playwright/test";
import type { Browser, BrowserContext, Locator, Page } from "@playwright/test";
import {
  test,
  expect,
  resetDb,
  loginCitizen,
  loginBMC,
  fileComplaint,
  BASE_URL,
} from "./helpers";
import type { Lang } from "./helpers";

/**
 * Duplicate-report merging, run on both screen sizes (the "desktop" and "mobile" projects) and,
 * because AI_MODE is passed through to the server, in both AI modes:
 *
 *   AI_MODE=mock npx playwright test tests/duplicates.spec.ts
 *   AI_MODE=off  npx playwright test tests/duplicates.spec.ts
 *
 * Grouping happens inside the officer's browser: open reports in the same ward and category, within
 * 200 m of the group's first report and 7 days of it, are shown as one issue with a "+N merged" tag.
 * The AI review (Claude, or its mock) can split a report that names a different problem out of the
 * group; the rule-based backup only splits when both reports name a specific, different problem, so a
 * dead animal found in a garbage pile stays in the pile.
 *
 * Every test starts from the same freshly seeded database (resetDb in beforeEach) and the
 * console-error fixture in helpers.ts fails a test if the page logs an error or throws.
 */

/* ---------- places (ward 12 · Saheed Nagar, comfortably inside its 560 m BMC area) ---------- */
/** Three reports of one garbage pile, within 50 m of each other. */
const PILE = { lat: 20.2848, lng: 85.8472 };
/** A dead animal lying at the very same spot as the pile. */
const DOG = { lat: 20.2849, lng: 85.8473 };
/** The same kind of problem, but 511 m away — too far to be the same visit. */
const FAR = { lat: 20.2885, lng: 85.8443 };

/* ---------- the three reports of one pile, in three languages ---------- */
const PILE_TEXT: Record<"en" | "od" | "hinglish", { text: string; lang: Lang }> = {
  en: { text: "Garbage pile lying near the Janpath turning for three days, bad smell", lang: "en" },
  od: { text: "ଏଠାରେ ଅଳିଆ ଗଦା ପଡ଼ିଛି ଓ ଦୁର୍ଗନ୍ଧ ଆସୁଛି", lang: "od" },
  hinglish: { text: "Yahan kachra teen din se pada hai, bahut badbu aa rahi hai", lang: "hinglish" },
};
const DOG_TEXT = "Dead dog lying on the road behind the market";

/* ---------- browser contexts we open for the extra citizens ---------- */
const extraContexts: BrowserContext[] = [];

/** The device options of the running project, so the extra citizen also gets the right screen size. */
function deviceOptions(): Record<string, unknown> {
  const u = test.info().project.use as Record<string, unknown>;
  return {
    viewport: u.viewport,
    isMobile: u.isMobile,
    hasTouch: u.hasTouch,
    userAgent: u.userAgent,
  };
}

/* ---------- server ---------- */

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

/* ---------- filing as several citizens ---------- */

/**
 * Sign in as a brand-new citizen in a fresh context and file one complaint. Returns the new
 * complaint number together with the page, so the same citizen can later check their Track page.
 */
async function fileAsNewCitizen(
  browser: Browser,
  opts: { phone: string; name: string; text: string; lang: Lang; at: { lat: number; lng: number } },
): Promise<{ ref: string; page: Page }> {
  const ctx = await browser.newContext({ baseURL: BASE_URL, ...deviceOptions() });
  extraContexts.push(ctx);
  const page = await ctx.newPage();
  await loginCitizen(page, opts.phone, { name: opts.name, ward: 12 });
  const ref = await fileComplaint(page, { text: opts.text, lang: opts.lang, lat: opts.at.lat, lng: opts.at.lng });
  return { ref, page };
}

/** The same garbage pile, reported by three different citizens in three different languages. */
async function filePile(browser: Browser): Promise<{ ref: string; page: Page }[]> {
  const who = [
    { phone: "9000000101", name: "Rakesh Nayak", key: "en" as const },
    { phone: "9000000102", name: "Sujata Behera", key: "od" as const },
    { phone: "9000000103", name: "Imran Khan", key: "hinglish" as const },
  ];
  const filed: { ref: string; page: Page }[] = [];
  for (const w of who) {
    filed.push(
      await fileAsNewCitizen(browser, { phone: w.phone, name: w.name, at: PILE, ...PILE_TEXT[w.key] }),
    );
  }
  return filed;
}

/* ---------- officer helpers ---------- */

/** Sign in as the BMC North officer and open the complaint register, waiting for the merge review. */
async function openRegister(page: Page): Promise<void> {
  await loginBMC(page, "BMC-NORTH");
  await page.locator('[data-view="admin"]:visible').first().click();
  await expect(page.locator("#v-admin")).toBeVisible();
  await expect(page.locator("#a-mergestate")).toContainText("Checked by");
}

/**
 * Click an officer control. The officer screens refresh live over SSE, so a coordinate-based click
 * can race with a re-render and land on the sticky top bar instead of the button. Calling the
 * element's own click() runs the very same delegated handler without depending on hit-testing.
 */
async function clickControl(target: Locator): Promise<void> {
  await target.evaluate((el) => (el as HTMLElement).click());
}

/** Of the given complaint numbers, exactly one should be the visible (lead) row of the merged issue. */
async function onlyMergedRow(page: Page, refs: string[]): Promise<{ lead: string; others: string[] }> {
  const visible: string[] = [];
  for (const r of refs) {
    if ((await page.locator(`#a-rows tr[data-ref="${r}"]`).count()) > 0) visible.push(r);
  }
  expect(visible.length, `exactly one of ${refs.join(", ")} should be a merged row`).toBe(1);
  return { lead: visible[0], others: refs.filter((r) => r !== visible[0]) };
}

/** The "N duplicate report(s) merged" figure shown beside the register heading. */
async function mergedDuplicates(page: Page): Promise<number> {
  const text = (await page.locator("#a-count").textContent()) || "";
  const m = text.match(/(\d+)\s+duplicate/);
  return m ? Number(m[1]) : 0;
}

/** Toggle the "Merge duplicate reports" switch the way the filter bar does (an input event). */
async function setMerge(page: Page, on: boolean): Promise<void> {
  await page.locator("#a-merge").evaluate((el, v) => {
    const cb = el as HTMLInputElement;
    cb.checked = v;
    cb.dispatchEvent(new Event("input", { bubbles: true }));
  }, on);
}

test.beforeEach(async () => {
  await resetDb();
});

test.afterEach(async () => {
  await Promise.all(extraContexts.splice(0).map((c) => c.close().catch(() => undefined)));
});

test("1 · three reports of one pile, in three languages, become a single issue", async ({ page, browser }) => {
  const pile = await filePile(browser);
  const refs = pile.map((p) => p.ref);

  await openRegister(page);
  const { lead } = await onlyMergedRow(page, refs);

  // One row carries the "+2 merged" tag.
  const leadRow = page.locator(`#a-rows tr[data-ref="${lead}"]`);
  await expect(leadRow).toContainText("+2 merged");

  // Its detail lists all three reports.
  await clickControl(leadRow);
  const dup = page.locator("#a-detail .dup");
  await expect(dup).toBeVisible();
  await expect(dup).toContainText("3 reports merged into one issue");
  for (const r of refs) await expect(dup).toContainText(r);
});

test("2 · a dead animal in the pile is split out by the AI but kept by the rules", async ({ page, browser }) => {
  const pile = await filePile(browser);
  const refs = pile.map((p) => p.ref);
  const dog = await fileAsNewCitizen(browser, {
    phone: "9000000104",
    name: "Manas Patra",
    text: DOG_TEXT,
    lang: "en",
    at: DOG,
  });

  await openRegister(page);
  const engine = await aiEngine();
  const { lead } = await onlyMergedRow(page, refs);
  const leadRow = page.locator(`#a-rows tr[data-ref="${lead}"]`);

  if (engine === "claude") {
    // The AI reads the dead animal as a different problem, so it stands alone on its own row.
    const dogRow = page.locator(`#a-rows tr[data-ref="${dog.ref}"]`);
    await expect(dogRow).toBeVisible();
    await expect(dogRow).not.toContainText("merged");
    await expect(leadRow).toContainText("+2 merged");
    await clickControl(leadRow);
    const dup = page.locator("#a-detail .dup");
    await expect(dup).toBeVisible();
    await expect(dup).not.toContainText(dog.ref);
  } else {
    // The rules keep a dead animal in the same pile: it is not on its own row, and it is listed.
    await expect(page.locator(`#a-rows tr[data-ref="${dog.ref}"]`)).toHaveCount(0);
    await expect(leadRow).toContainText("+3 merged");
    await clickControl(leadRow);
    const dup = page.locator("#a-detail .dup");
    await expect(dup).toBeVisible();
    await expect(dup).toContainText(dog.ref);
  }
});

test("3 · the same problem 500 m away is not merged", async ({ page, browser }) => {
  const pile = await filePile(browser);
  const refs = pile.map((p) => p.ref);
  const far = await fileAsNewCitizen(browser, {
    phone: "9000000105",
    name: "Laxmi Sahu",
    text: PILE_TEXT.en.text,
    lang: "en",
    at: FAR,
  });

  await openRegister(page);
  await onlyMergedRow(page, refs); // the pile is still one issue

  const farRow = page.locator(`#a-rows tr[data-ref="${far.ref}"]`);
  await expect(farRow).toBeVisible();
  await expect(farRow).not.toContainText("merged");
  await clickControl(farRow);
  await expect(page.locator("#a-detail .dup")).toHaveCount(0);
});

test("4 · splitting one report out of a merged issue leaves it on its own row", async ({ page, browser }) => {
  const pile = await filePile(browser);
  const refs = pile.map((p) => p.ref);

  await openRegister(page);
  const { lead, others } = await onlyMergedRow(page, refs);
  const before = await mergedDuplicates(page);

  const leadRow = page.locator(`#a-rows tr[data-ref="${lead}"]`);
  await clickControl(leadRow);
  const dup = page.locator("#a-detail .dup");
  await expect(dup).toBeVisible();

  const split = others[0];
  await clickControl(dup.locator(`button[data-split="${split}"]`));

  // The split report now has its own row, and the merged issue is one report smaller.
  await expect(page.locator(`#a-rows tr[data-ref="${split}"]`)).toBeVisible();
  await expect(leadRow).toContainText("+1 merged");
  expect(await mergedDuplicates(page)).toBe(before - 1);
  await expect(dup).toBeVisible();
  await expect(dup).not.toContainText(split);
});

test("5 · changing the issue's status moves every merged report, and every citizen sees it", async ({ page, browser }) => {
  const pile = await filePile(browser);
  const refs = pile.map((p) => p.ref);

  await openRegister(page);
  const { lead } = await onlyMergedRow(page, refs);
  await clickControl(page.locator(`#a-rows tr[data-ref="${lead}"]`));
  await expect(page.locator("#a-detail .dup")).toBeVisible();

  // Move the whole issue to "Work in progress".
  await page.selectOption("#a-dstatus", "3");
  await clickControl(page.locator("#a-dapply"));

  await expect(page.locator(`#a-rows tr[data-ref="${lead}"]`)).toContainText("Work in progress");
  await expect(page.locator("#a-detail .dup")).toBeVisible(); // still one merged issue

  // Each of the three citizens sees the new status on their own Track page.
  for (const p of pile) {
    await p.page.reload();
    await p.page.locator('[data-view="track"]:visible').first().click();
    await expect(p.page.locator("#v-track")).toBeVisible();
    await p.page.fill("#t-ref", p.ref);
    await p.page.click("#t-go");
    await expect(p.page.locator("#t-detail")).toContainText("Work in progress");
  }
});

test("6 · turning off Merge duplicate reports shows every report on its own row", async ({ page, browser }) => {
  const pile = await filePile(browser);
  const refs = pile.map((p) => p.ref);

  await openRegister(page);
  await onlyMergedRow(page, refs); // merged to begin with

  await setMerge(page, false);

  for (const r of refs) {
    const row = page.locator(`#a-rows tr[data-ref="${r}"]`);
    await expect(row).toBeVisible();
    await expect(row).not.toContainText("merged");
  }
  await expect(page.locator("#a-count")).toContainText("complaint");
});
