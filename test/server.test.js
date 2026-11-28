"use strict";

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../server/index.js");
const ai = require("../server/ai.js");

/** Triage with the Claude call forced off, so the deterministic rules (the backup) decide. */
async function offlineTriage(payload) {
  const saved = process.env.ANTHROPIC_API_KEY;
  delete process.env.ANTHROPIC_API_KEY;
  try { return await ai.triage(payload); }
  finally { if (saved !== undefined) process.env.ANTHROPIC_API_KEY = saved; }
}

let server;
let base;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

test("serves the frontend shell", async () => {
  const res = await fetch(base + "/");
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /text\/html/);
  const html = await res.text();
  assert.match(html, /CivicShield AI/);
  assert.match(html, /css\/app\.css/);
  assert.match(html, /js\/app\.js/);
});

test("serves the stylesheet", async () => {
  const res = await fetch(base + "/css/app.css");
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /text\/css/);
});

test("serves the app script", async () => {
  const res = await fetch(base + "/js/app.js");
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /javascript/);
});

for (const pack of ["sat-bbsr.json", "map-bbsr.json"]) {
  test(`serves tile pack ${pack}`, async () => {
    const res = await fetch(base + "/" + pack);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type"), /application\/json/);
    const tiles = await res.json();
    const keys = Object.keys(tiles);
    assert.ok(keys.length > 0, "tile pack is not empty");
    assert.match(keys[0], /^\d+\/\d+\/\d+$/, "keys look like z/x/y");
  });
}

test("an unticked live wire is still an emergency", async () => {
  const r = await offlineTriage({ text: "There is a live wire hanging low over the lane", category: "light", userFlag: false });
  assert.equal(r.emergency, true, "a live wire must be an emergency even when the box is unticked");
  assert.equal(r.by, "rules");
});

test("a ticked garbage complaint stays normal", async () => {
  const r = await offlineTriage({ text: "The garbage bin on our lane has not been cleared for four days", category: "waste", userFlag: true });
  assert.equal(r.emergency, false, "ticking the box cannot turn rubbish into an emergency");
});

test("an Odia report of an open manhole is an emergency", async () => {
  const r = await offlineTriage({ text: "ଆମ ଗଳିରେ ମ୍ୟାନହୋଲ ଖୋଲା ଅଛି, ପିଲା ପଡ଼ିଯିବ", category: "drain", userFlag: false });
  assert.equal(r.emergency, true, "the Odia words for an open manhole must be recognised");
});

test("a complaint naming two problems yields two categories", async () => {
  const cats = ai.rulesCategories("no light and no water in our lane");
  assert.ok(cats.includes("light"), "the street-light problem must be detected");
  assert.ok(cats.includes("water"), "the water problem must be detected");
  assert.ok(cats.length >= 2, "both problems must be reported");
});
