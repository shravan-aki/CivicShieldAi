import { test, expect, resetDb, loginCitizen, loginBMC, SEEDED_CITIZEN, BASE_URL } from "./helpers";

test.beforeEach(async () => {
  await resetDb();
});

test("manifest, app icons, service worker and offline tile packs are available", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto("/");

  const manifest = await page.evaluate(async () => {
    const response = await fetch("/manifest.webmanifest");
    return response.json();
  });
  expect(manifest).toMatchObject({
    name: "CivicShield Bhubaneswar",
    short_name: "CivicShield",
    start_url: "/",
    display: "standalone",
    theme_color: "#3FA34D",
    background_color: "#F4F5F1",
    orientation: "portrait",
  });
  expect(manifest.icons.map((icon: { sizes: string; purpose?: string }) => [icon.sizes, icon.purpose || "any"])).toEqual([
    ["192x192", "any"],
    ["512x512", "any"],
    ["512x512", "maskable"],
  ]);

  const workerState = await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    const cache = await caches.open("civicshield-shell-v3");
    return {
      active: !!registration.active,
      manifest: !!(await cache.match("/manifest.webmanifest")),
      leaflet: !!(await cache.match("/js/leaflet.js")),
      street: !!(await cache.match("/map-bbsr.json")),
      satellite: !!(await cache.match("/sat-bbsr.json")),
    };
  });
  expect(workerState).toEqual({
    active: true,
    manifest: true,
    leaflet: true,
    street: true,
    satellite: true,
  });
});

test("installation guidance appears for installable browsers and iPhone", async ({ page, browser }) => {
  await page.goto("/");
  const installButton = page.locator("#lg-install");
  await expect(installButton).toBeHidden();

  await page.evaluate(() => {
    const event = new Event("beforeinstallprompt", { cancelable: true }) as Event & {
      prompt: () => void;
      userChoice: Promise<{ outcome: string }>;
    };
    (event as any).prompt = () => { (window as any).__installPrompted = true; };
    (event as any).userChoice = Promise.resolve({ outcome: "accepted" });
    window.dispatchEvent(event);
  });
  await expect(installButton).toBeVisible();
  await installButton.click();
  await expect.poll(() => page.evaluate(() => (window as any).__installPrompted)).toBe(true);

  const iosContext = await browser.newContext({
    baseURL: BASE_URL,
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  });
  try {
    const iosPage = await iosContext.newPage();
    await iosPage.goto("/");
    await expect(iosPage.locator("#lg-ios-tip")).toBeVisible();
    await expect(iosPage.locator("#lg-ios-tip")).toContainText("Tap Share");
    await expect(iosPage.locator("#lg-ios-tip")).toContainText("Add to Home Screen");
  } finally {
    await iosContext.close();
  }
});

test("a complaint saved in airplane mode syncs to the officer register when online returns", async ({ page, browser }) => {
  test.setTimeout(180_000);
  await loginCitizen(page, SEEDED_CITIZEN);
  await page.evaluate(async () => navigator.serviceWorker.ready);
  await page.reload();
  await expect(page.locator("#app")).toBeVisible();

  await page.context().grantPermissions(["geolocation"]);
  await page.context().setGeolocation({ latitude: 20.2887, longitude: 85.8488 });
  await page.context().setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#app")).toBeVisible();

  await page.locator('[data-view="report"]:visible').first().click();
  const text = "A pothole near the school gate is blocking our lane and needs repair today.";
  await page.fill("#c-text", text);
  await page.click("#c-locate");
  await expect(page.locator("#c-coords .tag-ok")).toBeVisible();
  await page.check("#c-consent");
  await page.click("#c-next");
  await expect(page.locator("#r-step2")).toBeVisible();
  await page.click("#r-submit");
  await expect(page.locator("#r-done")).toContainText("Complaint saved offline");
  await expect(page.locator("#offline-banner")).toContainText("Saved offline — will send when you're back online");

  const pendingRef = await page.getAttribute("#r-done a[data-ref]", "data-ref");
  expect(pendingRef).toMatch(/^PENDING-[A-Z0-9]+$/);
  await page.locator("#r-done a[data-ref]").click();
  await expect(page.locator("#t-list")).toContainText(pendingRef!);

  await page.context().setOffline(false);
  await expect(page.locator("#offline-banner")).toContainText(/Complaint BBS\/BMC\/2026\/\d{6} sent to the ward office/, {
    timeout: 30_000,
  });
  const syncedRef = (await page.locator("#offline-banner").textContent())?.match(/BBS\/BMC\/2026\/\d{6}/)?.[0];
  expect(syncedRef).toBeTruthy();

  const officerContext = await browser.newContext({ baseURL: BASE_URL });
  try {
    const officerPage = await officerContext.newPage();
    await loginBMC(officerPage, "BMC-NORTH");
    await officerPage.locator('[data-view="admin"]:visible').first().click();
    await officerPage.fill("#a-q", syncedRef!);
    await expect(officerPage.locator(`#a-rows tr[data-ref="${syncedRef}"]`)).toBeVisible();
    await expect(officerPage.locator(`#a-rows tr[data-ref="${syncedRef}"]`)).toContainText("Roads");
  } finally {
    await officerContext.close();
  }
});
