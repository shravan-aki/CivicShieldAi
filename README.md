# CivicShield AI

Civic-complaint and welfare-scheme platform for Bhubaneswar (Bhubaneswar Municipal Corporation)
and 4 nearby Gram Panchayats (Chandaka, Mendhasal, Gangapada, Balianta). Prototype for HIMOVATION 2026.

One panel, three logins — **Citizen** (OTP), **Gram Panchayat officer** and **BMC officer** — with
satellite/street maps (Leaflet), complaints in 4 languages (English, Hinglish, Hindi, Odia), AI emergency
triage, AI duplicate merging, SchemeSense welfare matching, work orders, deadlines and escalation.

**Live app:** <https://civicshield-ai.onrender.com> · **QR for the deck:** [`docs/qr.png`](docs/qr.png)

## The problem

Bhubaneswar's civic complaints are scattered across phone calls, WhatsApp groups and paper registers.
Residents write in Odia, Hindi, Hinglish or English; the same pothole is reported a dozen times; and a
genuine emergency — a live wire lying on the road, an open manhole, flash flooding — sits in the same
queue as a missed streetlight, so it misses its 4-hour crew target. Officials have no single, live view
of what is open, what is overdue, and where the hotspots are.

CivicShield AI puts the citizen's complaint, the AI triage that routes it, and the officer's live
register into one panel: a resident reports in their own language, the assistant flags emergencies and
merges duplicates, and the officer sees the queue update in real time — with a deadline and automatic
escalation on every job.

## What it does

- **Report in your own language** — English, Hinglish, Hindi or native/transliterated Odia, typed or
  dictated; the app detects the language and the problem type itself.
- **AI emergency triage** — live wires, open manholes, flooding and fallen trees are moved to an
  emergency queue with a reason; a multi-lingual danger-word check is the fallback.
- **AI duplicate merging** — reports of the same problem within ~50 m (across languages) merge into one
  issue with a “+N merged” badge; distinct problems split back out.
- **Officer control room** — a live register (SSE), priority map, work orders, bulk “Resolve all”,
  department scorecards, phone masking and jurisdiction fencing.
- **Citizen tracking** — follow a complaint by its `BBS/…` number, watch the timeline, confirm the fix
  and rate it.
- **SchemeSense** — welfare-scheme matching with met/unmet conditions and a document checklist.
- **Cyclone / flood mode** — the Commissioner can cut the emergency crew target from 4 hours to 2.
- **Privacy by design** — consent capture, a plain-language `/privacy` notice (DPDP Act 2023), masked
  officer views, and photos compressed in-browser before upload.

## AI disclosure

Built with AI coding assistants; runtime AI uses Anthropic Claude for emergency triage, duplicate merging
and complaint understanding, with a rule-based fallback.

## Architecture

```mermaid
flowchart LR
  subgraph Client["Browser · public/ (vanilla JS)"]
    UI["index.html + app.js<br/>4 languages · Leaflet maps<br/>SSE live register"]
  end

  subgraph Server["Node.js · Express · server/"]
    API["REST API + SSE<br/>/api/stream"]
    AUTH["auth.js<br/>OTP · official passwords · scoping"]
    AII["ai.js<br/>triage · merge · understanding"]
  end

  DB[("SQLite (better-sqlite3)<br/>data/civicshield.db")]
  DISK[("Persistent disk<br/>/var/data + uploads/")]
  CLAUDE["Anthropic Claude API"]

  UI -->|fetch / EventSource| API
  API --> AUTH
  API --> AII
  API --> DB
  DB --- DISK
  AII -->|ANTHROPIC_API_KEY| CLAUDE
  AII -.->|rule-based fallback| API
```

The browser never sees the API key: every AI call is proxied through `server/ai.js` using the official
`@anthropic-ai/sdk`, with a hard timeout and a deterministic fallback, so the app keeps working with no
key, no network or a slow API. Only the complaint text, the problem type and (optionally) the photo are
ever sent — never the citizen's name or phone number.

## Requirements

- Node.js 18 or newer (the test script uses the built-in test runner and `fetch`).

## Setup

```bash
npm install
cp .env.example .env
npm run seed
npm run dev
```

Then open <http://localhost:3000>.

## Demo accounts

Accounts are demo-safe but real: citizens sign in with an OTP, officials with a
bcrypt-hashed password stored in the `officials` table. The same list appears on
the sign-in card behind the small **Show demo accounts** link.

| Login | Credentials |
|---|---|
| Citizen | any 10-digit Indian mobile number. In `DEMO_MODE` the 6-digit code is shown on screen; otherwise it is printed to the server console. A new number then picks a name and area (onboarding). |
| Gram Panchayat officer | **GP-CHANDAKA**, **GP-MENDHASAL**, **GP-GANGAPADA** or **GP-BALIANTA** / password **demo1234**. Sees only their own GP (wards 1–4). |
| BMC zonal officer | **BMC-NORTH** (Patia, Chandrasekharpur, Rasulgarh, Saheed Nagar), **BMC-SOUTHEAST** (Old Town) or **BMC-SOUTHWEST** (Nayapalli, Baramunda, Khandagiri) / password **demo1234**. Sees only their zone's wards. |
| BMC Commissioner | **BMC-ADMIN** / password **demo1234**. Sees all 8 BMC wards. |

There is also **Continue as guest** on the Citizen tab, and passwordless **Continue as guest** on the
Gram Panchayat and Municipal Corporation tabs (read + update within that body's scope only).

## Judge demo

The **Judge demo** button on the sign-in card opens a six-step guided walkthrough that runs on the live
app — each step has a **Do it for me** button:

1. a citizen files a complaint in Odia →
2. the AI moves a live wire to the emergency queue →
3. the zonal officer's register updates live →
4. a second report merges into the same issue →
5. the officer resolves the whole work order in one tap →
6. the resident confirms the fix and rates it.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start the server with nodemon (auto-restart on changes) |
| `npm run start` | Start the server once |
| `npm run seed` | Create `data/` and `uploads/`, check the tile packs, print the demo accounts |
| `npm run build:offline` | Produce `dist/civicshield-offline.html` (see below) |
| `npm run qr` | Write `docs/qr.png`, the QR code for the live URL |
| `npm run test` | Run the Playwright end-to-end suite |

## Offline backup

```bash
npm run build:offline
```

Produces **`dist/civicshield-offline.html`** — one self-contained file (Leaflet and both map-tile packs
baked in, rule-based AI, in-memory data) that runs with no server and no internet. Hand it to a judge and
open it by double-clicking.

## QR code

```bash
QR_URL=https://civicshield-ai.onrender.com npm run qr
```

Writes `docs/qr.png` for the presentation slide. It defaults to the public URL above.

## Deploying (Render or Railway)

Both blueprints are in the repo and mount a **persistent disk** so `data/civicshield.db` and `uploads/`
survive a redeploy. HTTPS is terminated by the host, so "Use my location" and sign-in work over HTTPS.

- **Render** — push the repo, then *New + → Blueprint* and point it at the repo; Render reads
  [`render.yaml`](render.yaml), creates the web service, mounts the disk and asks only for
  `ANTHROPIC_API_KEY` (leave it empty to run on the rule-based fallback).
- **Railway** — create a project from the repo, add a Volume mounted at `/var/data`, and set the
  variables listed in [`railway.toml`](railway.toml).

Environment (see [`.env.example`](.env.example)):

| Key | Purpose |
|---|---|
| `ANTHROPIC_API_KEY` | Server-side Claude key. Empty ⇒ rule-based fallback. |
| `SESSION_SECRET` | Signs session cookies. |
| `DEMO_MODE=true` | Keeps the simulated sign-in and demo accounts on. |
| `DATA_DIR` / `UPLOADS_DIR` | Point at the mounted disk, e.g. `/var/data` and `/var/data/uploads`. |
| `TRUST_PROXY=true` · `COOKIE_SECURE=true` | Trust the TLS proxy and mark the session cookie `Secure`. |

## Project layout

```
server/index.js        Express server: REST API, SSE live stream, static frontend, tile packs
server/db.js           SQLite (better-sqlite3) — data/civicshield.db or DATA_DIR
server/auth.js         OTP, bcrypt password checks, rate limits, session signing
server/ai.js           Claude calls (triage, merge, understanding, photo) + rule-based fallback
server/seed.js         Deterministic demo data (complaints, officials, work orders)
public/index.html      The app markup (incl. the Judge demo overlay)
public/css/app.css     All app styles (incl. the inlined Leaflet 1.9.4 stylesheet)
public/js/app.js       All app logic (single IIFE)
public/privacy.html    Plain-language privacy notice + public/js/privacy.js (bilingual)
public/sat-bbsr.json   Packed satellite map tiles (keys "z/x/y", base64 JPEG)
public/map-bbsr.json   Packed OpenStreetMap street tiles (base64 PNG)
scripts/build-offline.js  npm run build:offline → dist/civicshield-offline.html
scripts/qr.js             npm run qr → docs/qr.png
scripts/seed.js           Demo prep
render.yaml · railway.toml  Hosting blueprints (persistent disk, HTTPS, env vars)
tests/                    Playwright end-to-end suite (desktop 1440×900 + mobile 375×812)
index.html, sat-tiles.json, map-tiles.json  The original single-file prototype (source of the offline build)
```

## Notes

- **Data is persisted server-side.** Complaints, work orders and scheme searches live in
  `data/civicshield.db` (or `DATA_DIR` on a hosted disk), so a restart keeps them. "Reset demo data"
  re-seeds the demo set.
- **AI calls are optional.** With `ANTHROPIC_API_KEY` set, the server calls Claude for triage, duplicate
  merging, complaint understanding and the photo check. Without a key (or with `AI_MODE=off`) it falls
  back to the built-in rules; `AI_MODE=mock` returns fixed answers for tests.
- **Maps use packed tiles.** The two `public/*-bbsr.json` packs are served by the app; the offline build
  bakes the same packs straight into the file so the maps draw over `file://` too.
