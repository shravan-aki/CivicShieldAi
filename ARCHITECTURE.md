# CivicShield AI — Architecture

Single-file HTML prototype for HIMOVATION 2026. A civic-complaint + welfare-scheme tool for
Bhubaneswar (BMC wards 5–12) and 4 Gram Panchayats (Chandaka, Mendhasal, Gangapada, Balianta; wards 1–4).

> Note: the request mentioned `civicshield.html`, but no such file exists in the workspace. The whole app
> is [index.html](file:///Users/shravan/Desktop/CivicShield%20AI/index.html) (1,797 lines). Everything below
> refers to that file. It embeds all CSS (including Leaflet 1.9.4's stylesheet), all JS, and an inline SVG
> sign-in scene. Leaflet JS and Google Fonts are the only external loads.

## 1. Files

| File | Role |
|---|---|
| `index.html` | The entire app: markup, styles, logic, synthetic data seeding. |
| `sat-bbsr.json` | Satellite (Esri/Maxar) map tiles, base64 JPEG, keys `"z/x/y"`, zooms 11–16. **Used.** |
| `map-bbsr.json` | OpenStreetMap street tiles, base64 PNG, same key format. **Used.** |
| `sat-tiles.json`, `map-tiles.json` | Same format, different tile set (268 vs 210 tiles). **Not referenced by the page** — leftover/duplicates. |

Tile loader: [TILESETS + tileSet()](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1294-L1303) `fetch()`es the JSON on first use and serves tiles from an in-memory `L.GridLayer`.

## 2. Views

One `<section class="view">` per screen; only one is visible at a time. Login is a separate full-screen
panel (`#login`) shown before sign-in. The router map is `VIEWS` at [line 1114](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1114).

| View id | Shown to | Render fn | What it does |
|---|---|---|---|
| `#login` | everyone | `setRole`, `signIn` | 3-role sign-in: Citizen (OTP), Gram Panchayat (ID+password), BMC officer (ID+password). Simulated. |
| `#v-home` | citizen | [`renderHome()`](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1345) | Profile card, area map with open problems, per-category bars, GP/BMC work list, my complaints. |
| `#v-report` | citizen | [`renderReport()`](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1441) → `renderReview` → `done()` | 2-step wizard: write (4 languages, voice, photo, pin) → review (triage + duplicate check + priority) → submitted. |
| `#v-track` | citizen | [`renderTrack()`](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1515) | Look up by ref or list my complaints; progress steps, timeline, escalate, confirm fix, star rating. |
| `#v-schemes` | citizen | [`renderSchemes()`](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1592) | SchemeSense: profile form → rule-based eligibility with met/unmet/verify conditions + document checklist. |
| `#v-dashboard` | officials | [`renderDashboard()`](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1677) | KPIs, satellite heat map, ward drill-down, intervention queue with 7-day forecast, live feed, under-reported wards. |
| `#v-admin` | officials | [`renderAdmin()`](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1716) | Complaint control room: KPIs, emergency queue, sources, "same problem same area" groups, filterable register, bulk move, merge UI, detail pane. |
| `#v-depts` | officials | [`renderDepts()`](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1772) | Department scorecard (open/resolved/avg time/within target/overdue/rating), escalations, rating histogram. |

## 3. Main functions

**Shell / routing** — `renderShell` (1117), `markNav` (1130), `updateCounts` (1136), `updateBell` (1138),
`renderNotif` (1139), `setLang` (1146), `go()` router (1791), `render()` dispatcher (1790).

**Auth** — `setRole` (1247), `officialSubmit` (1275), `signIn` (1282), `signOut` (1286), OTP handlers (1254–1269), `drawScene` (1154).

**Data model / helpers** — `rng` (882), `add()` complaint factory (894), seed IIFE (912), `due` (927),
`overdue` (928), `resolvedAt` (929), `setStatus` (930), `byRef` (932), `fmtTime`/`fmtDur` (933–934), `reporters` (936).

**AI / triage / merge** — `rulesTriage` (955), `askClaude` (960), `triage` (962), `applyTriage` (974),
`issuesOf` (1002), `issueOf` (1008), `verifyMerges` (1009).

**Scoring / analytics** — `clusterScore` (1039), `allClusters` (1059), `wardTop` (1060), `forecast` (1062),
`wardRate` (1065), `underReported` (1066), `level`/`heat` (1057–1058), `spark` (1100), `gauge` (1097), `factorsHTML` (1099).

**Report understanding** — `normDigits` (1072), `analyse` (1073), `detect` (1415), `buildDraft` (1448),
`setPin` (1425), `renderReportMap` (1432), `renderReview` (1460), `fileComplaint` (1488), `done` (1495).

**Work orders / bulk** — `ensureWO` (1029), `bulkAdvance` (1030).

**Maps** — `baseMap` (1310), `tileLayer` (1300), `areaRing` (1321), `areaBounds` (1323), `dot` (1325), `pinMap` (1327), `distM`/`inArea` (1307–1308).

**Welfare rules** — `SCHEMES[]` + per-scheme `rule(p,r)` (1557–1586), `profile()` (1588), `evaluate()` (1589).

## 4. Where data lives (all in memory)

There is **no backend, no database, no localStorage**. Every write is lost on reload. State:

| Store | Line | Contents |
|---|---|---|
| `complaints[]` | 892 | All complaints (id/ref, ward, category, text, lat/lng, status 0–5, history, triage, metoo, rating, wo). |
| `notes[]` | 892 | Bell notifications for the signed-in citizen. |
| `workOrders{}` | 1028 | Per `ward:cat` work orders (`WO-1xx`). |
| `welfare{}` | 1024 | Per-ward opt-in scheme-search counts (synthetic baseline + live increments). |
| `POP{}`, `NEED{}` | 884 | Per-ward population + deprivation index (seeded). |
| `aiMerge`, `manualSplit` | 999 | Merge state machine + Sets of report refs split out by AI/officer. |
| `aSel` | 1689 | Admin multi-select Set. |
| `MAPS{}` | 1309 | Live Leaflet instances by element id. |
| `TILESETS[k].data` | 1294 | Tile packs loaded from the `-bbsr.json` files at runtime. |
| `user`, `lang`, `view` + view-locals | 831, 1116, 1394–1395 | Session user, language, current view; `current`, `pin`, `trackRef`, `detailRef`, `selectedWard`, `mapCat`, `schemeCat`, `rLang`, `photo`, `lastFiled`. |
| Reference constants | 838–890, 1396–1404, 1551–1557 | `WARDS`, `AREA`, `CATS`, `GDEPT`, `LEX`, `SEV`, `STEPS`, `SOURCES`, `SAMPLES`, `LANGS`, `EXAMPLES`, `DOCS`, `SCHEMES`. |

Seed data is deterministic per page load via a fixed-seed RNG (`rng(20261114)`), so the same demo
complaints reappear on every reload. "Reset demo data" (sidebar) simply calls `location.reload()`.

## 5. Where the AI is called

The host exposes an AI capability on `window.claude`; the app only uses it when present.

- **Initialisation:** `if(window.claude&&claude.use)claude.use("sample").then(s=>{sampler=s})` — [line 959](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L959).
- **Single wrapper:** `askClaude(prompt, ms)` → `sampler.json(prompt, {signal, modelTier:"quick"})`, with an `AbortController` timeout; returns `null` on any failure — [960–961](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L960-L961).
- **Call 1 — emergency triage:** [`triage()`](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L962-L972) asks for `{emergency, reason}` in a 9 s budget; invoked from the report "Continue to review" button ([1451](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1451)). Fallback = `rulesTriage()` (danger-word lists for EN/Hinglish/Hindi/Odia).
- **Call 2 — duplicate merging:** [`verifyMerges()`](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1009-L1021) sends auto-formed groups and asks which reports are a different problem; 25 s budget; auto-run once from `renderAdmin` ([1718](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1718)).
- **Call 3 — voice dictation:** `claude.use("dictation")` → `dict` for the mic button — [1505–1512](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1505-L1512).
- The UI always labels which path decided: `triageBy()` returns "Claude AI" or "the built-in safety check".
- Note: the *seeded* complaints are triaged by rules only ([977](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L977)); Claude only runs live on new reports and on the admin merge check.

## 6. What looks broken / risky

Ordered by likely impact.

1. **Maps are blank unless served over HTTP.** `tileSet()` uses `fetch(file)` ([1297](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1297)); opening `index.html` directly via `file://` makes `fetch` fail, the `catch` yields `{}`, and every tile falls back to the 1×1 `BLANK` GIF (grey map). Must be served (e.g. `python3 -m http.server`) or embedded differently.
2. **Thin high-zoom tile coverage.** Tiles exist for z11–z16, but z16 is only **16 tiles around Saheed Nagar** (lon 85.836–85.858). The report map opens at zoom 16 for city wards ([1433](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1433)), so all BMC wards except ~ward 12 render grey at that zoom. z11–z13 cover all wards; z14–z15 are decent.
3. **Two unused tile files** (`sat-tiles.json`, `map-tiles.json`, 268 tiles each) are never fetched — the page only loads `*-bbsr.json`. Dead weight (~9 MB combined).
4. **Odia i18n gap in sign-in.** `T.or` defines `login.official` but the markup asks for `login.nn` ([524](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L524)), so Odia users see the English "Municipal Corp."; `login.official` is never used. Translation is also partial overall — only nav + a handful of labels are keyed; most UI strings (login help text, "Forgot password?", toasts, report copy) are English-only in all languages.
5. **Invalid document structure.** `</head>` closes on line 1, then `<title>`, `<meta charset>`, two `<meta viewport>`s, the `preconnect` and the font `<link>` sit inside `<body>` ([L1–7](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1-L7)). Browsers tolerate it, but it's malformed and the viewport meta is duplicated.
6. **Nested `<label>`s** at [line 631](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L631) and [line 692](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L692) (`<label class="checks"><label>…`). Invalid HTML and can confuse assistive tech / click targets.
7. **"Remove photo" also opens the file picker.** The remove button lives inside the `<label for="c-photo">` drop zone, so clicking Remove still triggers the hidden `<input type=file>` ([1424](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1424)).
8. **Guest sees an empty complaint list.** `isMine` requires `c.guestOwned` for guests ([832](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L832)), but the seeded "mine" complaints don't set it, so Track/Home show nothing for a guest — looks like missing data even though it may be intentional.
9. **AI features silently no-op outside the host.** Without `window.claude`, triage falls back to rules and merge shows "unavailable" — by design, but there is no visible error, and `askClaude` swallows all exceptions and timeouts, making failures hard to diagnose.
10. **No history integration.** `go()` uses `history.replaceState` ([1791](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1791)) and there is no `hashchange`/`popstate` listener, so browser Back/Forward never changes views.
11. **Complaint text is truncated on save.** `fileComplaint` stores `d.raw` capped at ~120 chars ([1489](file:///Users/shravan/Desktop/CivicShield%20AI/index.html#L1489)), so the office register shows a shortened version of what the citizen wrote.
12. **External dependencies.** Leaflet from `cdnjs` and fonts from Google Fonts are the only remote loads; offline they fail (map shows the "couldn't load" message, fonts fall back). Minor: `maxNativeZoom`/`native` arguments vary per call but effectively don't change which tiles are requested given the packs.
