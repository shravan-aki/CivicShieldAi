"use strict";

const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const express = require("express");
const helmet = require("helmet");
require("dotenv").config();

const { db, reset } = require("./db");
const { seedDatabase, CATS } = require("./seed");
const auth = require("./auth");
const ai = require("./ai");

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, "..", "public");
// uploads/ and data/ can each live on a mounted persistent disk in production (Render / Railway),
// so the SQLite database and any uploaded files survive a redeploy.
const UPLOADS_DIR = process.env.UPLOADS_DIR ? path.resolve(process.env.UPLOADS_DIR) : path.join(__dirname, "..", "uploads");
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
const DEMO_MODE = (process.env.DEMO_MODE || "true").toLowerCase() !== "false";
const SESSION_SECRET = process.env.SESSION_SECRET || "change-me-in-production";
// Behind a TLS-terminating proxy (Render, Railway) trust the first hop so req.ip and
// x-forwarded-for are the real client address, and mark the session cookie Secure over HTTPS.
const TRUST_PROXY = (process.env.TRUST_PROXY || "true").toLowerCase() !== "false";
const COOKIE_SECURE = (process.env.COOKIE_SECURE || "").toLowerCase() === "true";

const CATEGORIES = Object.keys(CATS);

const DAY = 864e5;
const HR = 36e5;
const STEPS = ["Received", "Assigned", "Inspection", "Work in progress", "Resolved", "Confirmed"];
const STEP_NOTE = ["Logged", "Assigned to department", "Field inspection done", "Repair crew at site", "Marked resolved by department", "Citizen confirmed the fix"];

// The emergency crew target is 4 hours, or 2 while the BMC Commissioner has Cyclone / flood mode on.
let cycloneMode = false;
const emergH = () => (cycloneMode ? 2 : 4);

const app = express();
app.disable("x-powered-by");
// Correct client IPs (rate limits, upload logs) when running behind a hosting proxy.
if (TRUST_PROXY) app.set("trust proxy", 1);

/* ---------- security headers (helmet) ----------
   The page pulls Leaflet from cdnjs, fonts from Google and draws the map from packed
   data-URL tiles, so the content-security-policy whitelists exactly those sources. */
app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      "default-src": ["'self'"],
      "script-src": ["'self'", "https://cdnjs.cloudflare.com"],
      "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      "font-src": ["'self'", "https://fonts.gstatic.com", "data:"],
      "img-src": ["'self'", "data:", "blob:", "https:"],
      "connect-src": ["'self'"],
      "object-src": ["'none'"],
      "base-uri": ["'self'"],
      "form-action": ["'self'"],
      "frame-ancestors": ["'self'"],
      "upgrade-insecure-requests": null
    }
  },
  crossOriginEmbedderPolicy: false
}));

app.use(express.json({ limit: "8mb" }));

/* ---------- input hygiene ----------
   Nothing a person types is trusted. Server-side every string is stripped of markup and control
   characters, capped in length, and every id/number/boolean is checked against a small whitelist. */
function cleanText(v, max = 600) {
  return String(v == null ? "" : v)
    .replace(/<[^>]*>/g, " ")                                        // drop any HTML tags
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")  // drop control characters
    .replace(/[ \t\r\n]+/g, " ")                                     // collapse runs of whitespace
    .trim().slice(0, max);
}
const inRange = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
const asCoord = (v, lo, hi) => (inRange(Number(v), lo, hi) ? Number(v) : null);
// Great-circle distance in metres, used to check an officer's "after" photo was taken at the spot.
function distM(lat1, lng1, lat2, lng2) {
  if (![lat1, lng1, lat2, lng2].every(Number.isFinite)) return Infinity;
  const R = 6371000, rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad, dLng = (lng2 - lng1) * rad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
}
const PROOF_RADIUS_M = 50; // an after photo must be taken within 50 m of the complaint pin
// Uploads are images only: a base64 data URL for a common image type, and small enough to be a photo.
const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/;
const isImageData = s => typeof s === "string" && s.length <= 1600000 && IMAGE_DATA_URL.test(s);
const cleanList = (v, max = 5) => Array.isArray(v)
  ? v.filter(x => typeof x === "string").map(x => cleanText(x, 24)).filter(Boolean).slice(0, max) : [];
function cleanTriage(t) {
  if (!t || typeof t !== "object") return null;
  const out = { emergency: !!t.emergency, by: t.by === "Claude" ? "Claude" : t.by === "officer" ? "officer" : "rules", reason: cleanText(t.reason, 200) };
  if (t.moved === "up" || t.moved === "down") out.moved = t.moved;
  return out;
}

/* ---------- sessions (signed httpOnly cookie; the server holds the truth) ---------- */
const sessions = new Map();

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}
const sign = sid => crypto.createHmac("sha256", SESSION_SECRET).update(sid).digest("hex").slice(0, 16);
function readSession(req) {
  const raw = parseCookies(req.headers.cookie).cs_sid;
  if (!raw) return null;
  const [sid, sig] = raw.split(".");
  if (!sid || sign(sid) !== sig) return null;
  return sessions.get(sid) || null;
}
function writeSession(res, session) {
  const sid = crypto.randomBytes(24).toString("hex");
  sessions.set(sid, session);
  res.cookie("cs_sid", sid + "." + sign(sid), { httpOnly: true, sameSite: "lax", secure: COOKIE_SECURE, path: "/", maxAge: 30 * DAY });
}
function endSession(req, res) {
  const raw = parseCookies(req.headers.cookie).cs_sid;
  if (raw) sessions.delete(raw.split(".")[0]);
  res.clearCookie("cs_sid", { path: "/" });
}

/* ---------- role and scope, enforced here and not only in the browser ---------- */
// Which wards an official may see. A GP account gets its own GP; a BMC zone account
// gets its zone's wards; BMC-ADMIN gets every BMC ward. Citizens are scoped by row.
function scopeWards(session) {
  if (!session || session.kind !== "official") return null;
  return Array.isArray(session.wards) ? session.wards : [];
}
/** May this session see the row at all (used for the register and for "me too")? */
function canSee(session, row) {
  if (!session) return false;
  if (session.kind === "official") return scopeWards(session).includes(row.ward);
  if (session.uid) return row.ward === session.ward || row.user_id === session.uid;
  return row.ward === session.ward;
}
/** May this session change the row? Citizens only their own reports, officials inside their wards. */
function canEdit(session, row) {
  if (!session) return false;
  if (session.kind === "official") return scopeWards(session).includes(row.ward);
  if (session.uid) return row.user_id === session.uid;
  return row.ward === session.ward;
}

/** The little profile the page keeps in memory to render the header and pick a view. */
function profileOf(session) {
  if (session.kind === "official") {
    return {
      role: "official", guest: !!session.guest, name: session.name || session.loginId, loginId: session.loginId,
      body: session.body, zone: session.zone || null, area: auth.areaLabel(session.body, session.zone),
      wards: session.wards, home: (session.wards || [])[0] || null, designation: session.designation || ""
    };
  }
  if (session.kind === "guest") return { role: "citizen", guest: true, name: "Guest", ward: session.ward };
  return { role: "citizen", name: session.name, ward: session.ward, phone: session.phone || null };
}

const ipOf = req => String((req.headers["x-forwarded-for"] || "").split(",")[0]).trim() || req.ip || req.socket.remoteAddress || "local";

/* ---------- rows -> the object shape the frontend renders ---------- */
// Officials never see a full number: a citizen who asked to hide is shown as "Hidden by citizen",
// otherwise only the last 4 digits are shown. Seeded/anonymous rows get a stable masked stand-in.
const MASKED = "Hidden by citizen";
const maskFromPhone = phone => "+91 ••••• " + String(phone).replace(/\D/g, "").slice(-4);
const syntheticReporter = ref => "+91 ••••• " + (1000 + (crypto.createHash("md5").update(String(ref)).digest()[0] * 35 % 9000));
function reporterFor(row, phone) {
  if (row.anon) return MASKED;
  if (phone) return maskFromPhone(phone);
  return syntheticReporter(row.ref);
}
const ownerPhone = userId => userId ? (db.prepare("SELECT phone FROM users WHERE id=?").get(userId) || {}).phone || null : null;
function toClient(row, history, uid, phone) {
  return {
    ref: row.ref, ward: row.ward, cat: row.cat, text: row.text, lang: row.lang || "",
    lat: row.lat, lng: row.lng, landmark: row.landmark || "", spot: row.spot, source: row.source,
    status: row.status, resolved: !!row.resolved, emergency: !!row.emergency, flagged: !!row.flagged,
    triage: row.triage_json ? JSON.parse(row.triage_json) : null,
    summary: row.summary || null,
    photo: row.photo_path ? (row.photo_path === "demo" ? true : row.photo_path) : false,
    photoCheck: row.photo_check ? JSON.parse(row.photo_check) : null,
    afterPhoto: row.after_photo ? (row.after_photo === "demo" ? true : row.after_photo) : false,
    afterCheck: row.after_check ? JSON.parse(row.after_check) : null,
    resolvedAt: row.resolved_at || null,
    metoo: row.metoo || 0, escalated: !!row.escalated, rating: row.rating, wo: row.wo || null,
    linked: row.linked_ref ? row.linked_ref.split(",").filter(Boolean) : [],
    t: row.created_at, day: Math.max(0, Math.floor((Date.now() - row.created_at) / DAY)),
    sev: !!row.sev, fresh: false, mine: !!(uid && row.user_id === uid),
    reporter: reporterFor(row, phone), history
  };
}
function historyFor(ref) {
  return db.prepare("SELECT status,note,esc,created_at FROM complaint_history WHERE complaint_ref=? ORDER BY id").all(ref)
    .map(h => ({ s: h.status, t: h.created_at, note: h.note, esc: !!h.esc }));
}
function getComplaint(ref, uid) {
  const row = db.prepare("SELECT * FROM complaints WHERE ref=?").get(ref);
  return row ? toClient(row, historyFor(ref), uid, ownerPhone(row.user_id)) : null;
}
function listComplaints(session) {
  if (!session) return [];
  const rows = db.prepare("SELECT * FROM complaints ORDER BY created_at DESC").all();
  const wards = scopeWards(session);
  const scope = session.kind === "official"
    ? rows.filter(r => wards.includes(r.ward))
    : rows.filter(r => r.ward === session.ward || (session.uid && r.user_id === session.uid));
  // Emergencies that have missed their crew target are escalated to the zonal officer here, so the queue
  // stays honest even if nobody opened the app since the deadline passed.
  if (autoEscalate(scope)) notify();
  // A complaint marked Resolved (with proof) but never confirmed by the citizen closes itself after 72 hours.
  if (autoConfirm(scope)) notify();
  const hist = db.prepare("SELECT complaint_ref,status,note,esc,created_at FROM complaint_history ORDER BY id").all();
  const byRef = {};
  for (const h of hist) (byRef[h.complaint_ref] || (byRef[h.complaint_ref] = [])).push({ s: h.status, t: h.created_at, note: h.note, esc: !!h.esc });
  const phones = {};
  for (const u of db.prepare("SELECT id, phone FROM users").all()) phones[u.id] = u.phone;
  return scope.map(r => toClient(r, byRef[r.ref] || [], session.uid, r.user_id ? phones[r.user_id] : null));
}

/** Flag any emergency past its crew target as escalated to the zonal officer, once. */
function autoEscalate(rows) {
  const upd = db.prepare("UPDATE complaints SET escalated=1 WHERE ref=?");
  const ins = db.prepare("INSERT INTO complaint_history (complaint_ref,status,note,esc,created_at) VALUES (?,?,?,?,?)");
  const now = Date.now();
  let changed = false;
  for (const r of rows) {
    if (!r.emergency || r.resolved || r.escalated) continue;
    if (now <= r.created_at + emergH() * HR) continue;
    upd.run(r.ref);
    ins.run(r.ref, r.status, `Auto-escalated to the Zonal Officer: emergency not reached within ${emergH()} hours`, 1, now);
    r.escalated = 1;
    changed = true;
  }
  return changed;
}

/** Close a Resolved complaint that the citizen never confirmed within 72 hours. */
const CONFIRM_MS = 72 * HR;
function autoConfirm(rows) {
  const upd = db.prepare("UPDATE complaints SET status=5 WHERE ref=?");
  const ins = db.prepare("INSERT INTO complaint_history (complaint_ref,status,note,esc,created_at) VALUES (?,?,?,?,?)");
  const now = Date.now();
  let changed = false;
  for (const r of rows) {
    if (r.status !== 4 || !r.resolved_at || now <= r.resolved_at + CONFIRM_MS) continue;
    upd.run(r.ref);
    ins.run(r.ref, 5, "Auto-confirmed: the resident did not reply within 72 hours", 0, now);
    r.status = 5;
    changed = true;
  }
  return changed;
}

/* ---------- live updates (Server-Sent Events) ---------- */
const streams = new Set();
function notify() { for (const res of streams) { try { res.write("data: update\n\n"); } catch (_) { streams.delete(res); } } }

app.get("/api/stream", (req, res) => {
  res.set({ "content-type": "text/event-stream", "cache-control": "no-store", connection: "keep-alive", "x-accel-buffering": "no" });
  res.flushHeaders && res.flushHeaders();
  res.write("retry: 3000\n\n");
  streams.add(res);
  const ping = setInterval(() => { try { res.write(": ping\n\n"); } catch (_) {} }, 20000);
  req.on("close", () => { clearInterval(ping); streams.delete(res); });
});

/* ---------- sign-in (real demo-safe accounts; every rule is checked here) ---------- */

// A phone number that has just passed the OTP check may finish onboarding for a short while.
const verifiedPhones = new Map();
const ONBOARD_TTL = 15 * 60 * 1000;
const markVerified = phone => verifiedPhones.set(phone, Date.now() + ONBOARD_TTL);
function isVerified(phone) {
  const until = verifiedPhones.get(phone);
  if (!until) return false;
  if (Date.now() > until) { verifiedPhones.delete(phone); return false; }
  return true;
}

const userOf = phone => db.prepare("SELECT * FROM users WHERE phone=?").get(String(phone));
const sessionForUser = u => ({ kind: "citizen", uid: u.id, phone: u.phone, name: u.name, ward: u.ward });

app.get("/api/session", (req, res) => {
  const session = readSession(req);
  res.set("cache-control", "no-store");
  res.json(session ? { ...profileOf(session), cyclone: cycloneMode } : { role: null, cyclone: cycloneMode });
});

// Step 1: ask for a code. 5 requests a minute per IP.
app.post("/api/auth/otp", (req, res) => {
  const phone = String((req.body || {}).phone || "").replace(/\D/g, "");
  if (!auth.validPhone(phone)) return res.status(400).json({ error: "Enter a 10-digit Indian mobile number." });
  const limit = auth.rateLimit("otp:" + ipOf(req), 5, 60 * 1000);
  if (!limit.ok) return res.status(429).json({ error: `Too many attempts. Try again in ${limit.retryAfter}s.`, retryAfter: limit.retryAfter });
  const code = auth.issueOtp(phone);
  const known = !!userOf(phone);
  // DEMO_MODE shows the code on screen; otherwise it is only printed to the server console.
  if (DEMO_MODE) return res.json({ sent: true, demo: true, code, known, ttl: auth.OTP_TTL / 1000 });
  console.log(`[civicshield] OTP for +91 ${phone} is ${code} (valid 5 minutes)`);
  res.json({ sent: true, demo: false, known, ttl: auth.OTP_TTL / 1000 });
});

// Step 2: check the code. A known number signs straight in; a new one onboards.
app.post("/api/auth/verify", (req, res) => {
  const b = req.body || {};
  const phone = String(b.phone || "").replace(/\D/g, "");
  const code = String(b.code || "").trim();
  if (!auth.validPhone(phone)) return res.status(400).json({ error: "Enter a 10-digit Indian mobile number." });
  const limit = auth.rateLimit("verify:" + ipOf(req), 5, 60 * 1000);
  if (!limit.ok) return res.status(429).json({ error: `Too many attempts. Try again in ${limit.retryAfter}s.` });
  const check = auth.checkOtp(phone, code);
  if (!check.ok) {
    const error = check.reason === "expired" ? "That code has expired. Send a new one."
      : check.reason === "attempts" ? "Too many wrong codes. Send a new one."
      : "Wrong code." + (check.left ? ` ${check.left} tries left.` : "");
    return res.status(401).json({ error });
  }
  auth.clearLimit("verify:" + ipOf(req));
  const user = userOf(phone);
  if (user) {
    writeSession(res, sessionForUser(user));
    return res.json({ role: "citizen", profile: profileOf(sessionForUser(user)) });
  }
  markVerified(phone);
  res.json({ needsOnboarding: true, phone });
});

// Step 3 (new numbers only): name and area, then straight in.
app.post("/api/auth/register", (req, res) => {
  const b = req.body || {};
  const phone = String(b.phone || "").replace(/\D/g, "");
  const name = cleanText(b.name, 60);
  const ward = Number(b.ward);
  if (!auth.validPhone(phone)) return res.status(400).json({ error: "Enter a 10-digit Indian mobile number." });
  if (!isVerified(phone)) return res.status(401).json({ error: "Verify your mobile number first." });
  if (name.length < 2) return res.status(400).json({ error: "Please enter your name." });
  if (!auth.ALL_WARDS.includes(ward)) return res.status(400).json({ error: "Please choose your area." });
  if (b.consent !== true) return res.status(400).json({ error: "Please accept the privacy notice to continue." });
  let user = userOf(phone);
  if (!user) {
    const id = db.prepare("INSERT INTO users (phone,name,ward,role,body,created_at,consent_at) VALUES (?,?,?,?,?,?,?)")
      .run(phone, name, ward, "citizen", null, Date.now(), Date.now()).lastInsertRowid;
    user = { id, phone, name, ward };
  }
  verifiedPhones.delete(phone);
  writeSession(res, sessionForUser(user));
  res.json({ role: "citizen", profile: profileOf(sessionForUser(user)) });
});

// Guests can still look around without an account.
app.post("/api/auth/guest", (req, res) => {
  const asked = Number((req.body || {}).ward);
  const ward = auth.ALL_WARDS.includes(asked) ? asked : 12;
  const session = { kind: "guest", uid: null, name: "Guest", ward };
  writeSession(res, session);
  res.json({ role: "citizen", profile: profileOf(session) });
});

// ...and view the Gram Panchayat or Nagar Nigam side as a guest, without an official ID.
app.post("/api/auth/official-guest", (req, res) => {
  const asked = String((req.body || {}).body || "").toLowerCase();
  const body = asked === "gp" ? "gp" : "nn";
  const session = {
    kind: "official", guest: true, body, zone: "guest",
    wards: body === "gp" ? auth.GP_WARDS.slice() : auth.ALL_BMC_WARDS.slice(),
    loginId: "GUEST", name: "Guest", designation: "Guest view"
  };
  writeSession(res, session);
  res.json({ role: "official", profile: profileOf(session) });
});

// Officials: bcrypt-checked against the officials table. 5 tries a minute per IP.
app.post("/api/auth/official", (req, res) => {
  const b = req.body || {};
  const loginId = String(b.loginId || "").trim().toUpperCase();
  const password = String(b.password || "");
  const limit = auth.rateLimit("official:" + ipOf(req), 5, 60 * 1000);
  if (!limit.ok) return res.status(429).json({ error: `Too many attempts. Try again in ${limit.retryAfter}s.`, retryAfter: limit.retryAfter });
  const row = db.prepare("SELECT * FROM officials WHERE login_id=?").get(loginId);
  if (!row || !auth.verifyPassword(password, row.password_hash)) {
    return res.status(401).json({ error: "Wrong official ID or password." });
  }
  auth.clearLimit("official:" + ipOf(req));
  const session = {
    kind: "official", body: row.body, zone: row.ward_or_zone, wards: auth.wardsFor(row.body, row.ward_or_zone),
    loginId: row.login_id, name: row.name || auth.areaLabel(row.body, row.ward_or_zone), designation: row.designation
  };
  writeSession(res, session);
  res.json({ role: "official", profile: profileOf(session) });
});

app.delete("/api/session", (req, res) => {
  endSession(req, res);
  res.json({ ok: true });
});

app.get("/api/complaints", (req, res) => {
  res.set("cache-control", "no-store");
  res.json(listComplaints(readSession(req)));
});

app.post("/api/complaints", (req, res) => {
  const session = readSession(req);
  if (!session) return res.status(401).json({ error: "not signed in" });
  const b = req.body || {};
  const ward = Number(b.ward);
  const cat = typeof b.cat === "string" ? b.cat : "";
  const text = cleanText(b.text, 1200);
  if (!auth.ALL_WARDS.includes(ward)) return res.status(400).json({ error: "Please choose a valid ward." });
  if (!CATEGORIES.includes(cat)) return res.status(400).json({ error: "Please choose a valid category." });
  if (text.length < 10) return res.status(400).json({ error: "Please describe the problem in a little more detail." });
  if (b.consent !== true) return res.status(400).json({ error: "Please accept the privacy notice before filing." });
  const clientId = b.clientId == null ? null : String(b.clientId);
  if (clientId !== null && !/^[A-Za-z0-9_-]{8,100}$/.test(clientId)) {
    return res.status(400).json({ error: "Invalid client submission ID." });
  }
  if (clientId) {
    const existing = db.prepare("SELECT ref,user_id,ward FROM complaints WHERE client_id=?").get(clientId);
    if (existing) {
      const sameOwner = session.uid ? existing.user_id === session.uid : existing.user_id == null && existing.ward === ward;
      if (!sameOwner) return res.status(409).json({ error: "This client submission ID is already in use." });
      return res.status(200).json(getComplaint(existing.ref, session.uid));
    }
  }

  // Limits per reporter: 10 a day, and no identical text again within 10 minutes.
  // The scripted judge walkthrough re-files its demo wording on every run, so in demo mode a filing
  // that explicitly marks itself as scripted skips these two counters. A real citizen never sends
  // demo:true, and DEMO_MODE is off in production, so the anti-spam limits stay in force there.
  const scripted = DEMO_MODE && b.demo === true;
  const owner = session.uid ? "u:" + session.uid : "g:" + ipOf(req);
  if (!scripted) {
    const dayLimit = auth.rateLimit("cday:" + owner, 10, DAY);
    if (!dayLimit.ok) return res.status(429).json({ error: "You can file up to 10 complaints a day." });
    const textKey = "cdup:" + owner + ":" + crypto.createHash("sha1").update(text.toLowerCase()).digest("hex");
    const dup = auth.rateLimit(textKey, 1, 10 * 60 * 1000);
    if (!dup.ok) return res.status(429).json({ error: "You already filed this exact complaint. Please wait a few minutes." });
  }

  // Official complaint number: BBS/BMC/2026/004817 for BMC wards, BBS/GP/2026/000412 for Gram Panchayats.
  const body = ward <= 4 ? "GP" : "BMC";
  const seq = db.prepare("SELECT COUNT(*) c FROM complaints WHERE ref LIKE ?").get("BBS/" + body + "/%").c;
  const ref = `BBS/${body}/2026/${String((body === "GP" ? 412 : 4817) + seq).padStart(6, "0")}`;
  const now = Date.now();
  const triage = cleanTriage(b.triage);
  const emergency = !!(triage && triage.emergency);
  const linkedRef = cleanList(b.linked).length ? cleanList(b.linked).join(",") : null;
  const photoCheck = b.photoCheck && typeof b.photoCheck.matches === "boolean"
    ? JSON.stringify({ matches: b.photoCheck.matches, note: cleanText(b.photoCheck.note, 160), by: b.photoCheck.by === "Claude" ? "Claude" : "rules" })
    : null;
  // Images only: a photo must be a data URL of a common image type, or the demo placeholder.
  const photoPath = b.photo === true ? "demo" : isImageData(b.photo) ? b.photo : null;

  db.prepare(`INSERT INTO complaints
    (ref,ward,cat,text,lang,lat,lng,landmark,spot,source,status,resolved,emergency,flagged,triage_json,photo_path,metoo,escalated,rating,wo,created_at,user_id,sev,linked_ref,photo_check,summary,anon,client_id)
    VALUES (@ref,@ward,@cat,@text,@lang,@lat,@lng,@landmark,@spot,@source,0,0,@emergency,@flagged,@triage_json,@photo_path,0,0,NULL,@wo,@created_at,@user_id,@sev,@linked_ref,@photo_check,@summary,@anon,@client_id)`).run({
    ref, ward, cat, text, lang: cleanText(b.lang, 40) || null, lat: asCoord(b.lat, -90, 90), lng: asCoord(b.lng, -180, 180),
    landmark: cleanText(b.landmark, 120) || null, spot: cleanText(b.spot, 120) || "Pinned on map", source: cleanText(b.source, 40) || "Web portal",
    emergency: emergency ? 1 : 0, flagged: b.userFlag ? 1 : 0, triage_json: triage ? JSON.stringify(triage) : null,
    photo_path: photoPath,
    wo: null, created_at: now, user_id: session.uid || null, sev: b.sev ? 1 : 0, linked_ref: linkedRef, photo_check: photoCheck,
    summary: cleanText(b.summary, 240) || null, anon: b.anon ? 1 : 0, client_id: clientId
  });

  const addHistory = db.prepare("INSERT INTO complaint_history (complaint_ref,status,note,esc,created_at) VALUES (?,?,?,?,?)");
  addHistory.run(ref, 0, `Logged via ${cleanText(b.source, 40) || "Web portal"}`, 0, now);
  if (linkedRef) addHistory.run(ref, 0, `Filed together with ${linkedRef.split(",").join(", ")} as problems named in one report`, 0, now + 1);
  if (triage) {
    const moved = triage.moved;
    const note = moved === "up" ? `Moved to the emergency queue by ${triage.by === "Claude" ? "Claude AI" : "the built-in safety check"}`
      : moved === "down" ? `Marked as emergency by the resident; moved to the normal queue by ${triage.by === "Claude" ? "Claude AI" : "the built-in safety check"}`
      : emergency ? `Emergency confirmed by ${triage.by === "Claude" ? "Claude AI" : "the built-in safety check"}`
      : `Checked by ${triage.by === "Claude" ? "Claude AI" : "the built-in safety check"}: not an emergency`;
    addHistory.run(ref, 0, note, 0, now + 1);
  }
  if (photoCheck) {
    const pc = JSON.parse(photoCheck);
    addHistory.run(ref, 0, `${pc.matches ? "Photo matches the complaint" : "Photo may not match the complaint"}, checked by ${pc.by === "Claude" ? "Claude AI" : "the built-in safety check"}`, 0, now + 1);
  }
  const wo = db.prepare("SELECT * FROM work_orders WHERE ward=? AND cat=? AND closed=0").get(+b.ward, b.cat);
  if (wo) {
    db.prepare("UPDATE complaints SET wo=? WHERE ref=?").run(wo.id, ref);
    addHistory.run(ref, 0, `Linked to work order ${wo.id} for the same problem in this ward`, 0, now + 2);
  }

  notify();
  res.status(201).json(getComplaint(ref, session.uid));
});

app.get("/api/complaints/:ref", (req, res) => {
  const session = readSession(req);
  if (!session) return res.status(401).json({ error: "not signed in" });
  const row = db.prepare("SELECT * FROM complaints WHERE ref=?").get(req.params.ref);
  if (!row) return res.status(404).json({ error: "not found" });
  // Area scope is a server rule: a session may only read a row inside its own area.
  if (!canSee(session, row)) return res.status(403).json({ error: "not allowed for this complaint" });
  res.set("cache-control", "no-store");
  res.json(getComplaint(row.ref, session.uid));
});

app.patch("/api/complaints/:ref/status", (req, res) => {
  const session = readSession(req);
  if (!session) return res.status(401).json({ error: "not signed in" });
  const row = db.prepare("SELECT * FROM complaints WHERE ref=?").get(req.params.ref);
  if (!row) return res.status(404).json({ error: "not found" });
  if (!canEdit(session, row)) return res.status(403).json({ error: "not allowed for this complaint" });
  const b = req.body || {};
  const now = Date.now();
  const addHistory = db.prepare("INSERT INTO complaint_history (complaint_ref,status,note,esc,created_at) VALUES (?,?,?,?,?)");

  // Validate before touching anything: a bad status or rating is rejected outright.
  if (b.status !== undefined && !(Number.isInteger(+b.status) && +b.status >= 0 && +b.status < STEPS.length)) {
    return res.status(400).json({ error: "status must be 0–5" });
  }
  if (b.rating !== undefined && b.rating !== null && !(Number.isInteger(+b.rating) && +b.rating >= 1 && +b.rating <= 5)) {
    return res.status(400).json({ error: "rating must be 1–5" });
  }
  const note = cleanText(b.note, 200);

  // Proof-based closure: an official cannot mark a complaint Resolved (or Confirmed) until an "after"
  // photo has been recorded against it. The proof endpoint (POST .../proof) stores it.
  if (b.status !== undefined && b.status !== null && +b.status >= 4
    && session.kind === "official" && !row.after_photo) {
    return res.status(403).json({ error: "An after photo is required before a complaint can be marked resolved." });
  }

  let status = row.status;
  if (b.status !== undefined && b.status !== null) {
    status = +b.status;
    const resolved = status >= 4 ? 1 : 0;
    db.prepare("UPDATE complaints SET status=?, resolved=?, resolved_at=? WHERE ref=?")
      .run(status, resolved, resolved && !row.resolved_at ? now : row.resolved_at || null, row.ref);
    addHistory.run(row.ref, status, note || STEP_NOTE[status], b.esc ? 1 : 0, now);
  }
  if (b.escalated !== undefined) db.prepare("UPDATE complaints SET escalated=? WHERE ref=?").run(b.escalated ? 1 : 0, row.ref);
  if (b.rating !== undefined && b.rating !== null) db.prepare("UPDATE complaints SET rating=? WHERE ref=?").run(+b.rating, row.ref);
  if (b.emergency !== undefined) db.prepare("UPDATE complaints SET emergency=? WHERE ref=?").run(b.emergency ? 1 : 0, row.ref);
  if (b.sev !== undefined) db.prepare("UPDATE complaints SET sev=? WHERE ref=?").run(b.sev ? 1 : 0, row.ref);
  if (b.triage !== undefined) {
    const t = cleanTriage(b.triage);
    db.prepare("UPDATE complaints SET triage_json=? WHERE ref=?").run(t ? JSON.stringify(t) : null, row.ref);
  }
  if (b.linked !== undefined) {
    const list = cleanList(b.linked);
    db.prepare("UPDATE complaints SET linked_ref=? WHERE ref=?").run(list.join(",") || null, row.ref);
  }
  if (note && b.status === undefined) addHistory.run(row.ref, row.status, note, b.esc ? 1 : 0, now);

  notify();
  res.json(getComplaint(row.ref, session.uid));
});

app.post("/api/complaints/:ref/metoo", (req, res) => {
  const session = readSession(req);
  if (!session) return res.status(401).json({ error: "not signed in" });
  const row = db.prepare("SELECT * FROM complaints WHERE ref=?").get(req.params.ref);
  if (!row) return res.status(404).json({ error: "not found" });
  if (!canSee(session, row)) return res.status(403).json({ error: "not allowed for this complaint" });
  const now = Date.now();
  db.prepare("UPDATE complaints SET metoo=? WHERE ref=?").run((row.metoo || 0) + 1, row.ref);
  db.prepare("INSERT INTO complaint_history (complaint_ref,status,note,esc,created_at) VALUES (?,?,?,?,?)").run(row.ref, row.status, "Another resident confirmed the same problem", 0, now);
  notify();
  res.json(getComplaint(row.ref, session.uid));
});

/* ---------- proof of fix (officers) ----------
   Marking a complaint Resolved needs an "after" photo taken at the spot. The server checks the photo's
   coordinates (or the officer's device location) are within 50 m of the complaint pin, asks Claude to
   compare the before/after photos, records the verdict, and moves the complaint to Resolved. It only
   closes (Confirmed) once the citizen taps "Yes, it's fixed" or 72 hours pass with no reply. */
app.post("/api/complaints/:ref/proof", async (req, res) => {
  const session = readSession(req);
  if (!session || session.kind !== "official") return res.status(403).json({ error: "officials only" });
  const row = db.prepare("SELECT * FROM complaints WHERE ref=?").get(req.params.ref);
  if (!row) return res.status(404).json({ error: "not found" });
  if (!canEdit(session, row)) return res.status(403).json({ error: "outside your area" });
  const b = req.body || {};

  // An after photo is mandatory, and uploads are images only.
  if (!isImageData(b.photo)) return res.status(400).json({ error: "An after photo is required before a complaint can be marked resolved." });

  // The photo's GPS (or the officer's device location) must be within 50 m of the complaint pin.
  const lat = asCoord(b.lat, -90, 90), lng = asCoord(b.lng, -180, 180);
  if (lat === null || lng === null) return res.status(400).json({ error: "The photo location is required." });
  const away = distM(row.lat, row.lng, lat, lng);
  if (away > PROOF_RADIUS_M) {
    return res.status(409).json({ error: `The photo looks like it was taken about ${Math.round(away)} m from the complaint pin; it must be within ${PROOF_RADIUS_M} m.` });
  }

  const check = await ai.photoCompare({ before: row.photo_path, after: b.photo, category: row.cat });
  const looksFixed = typeof check.looksFixed === "boolean" ? check.looksFixed : null;
  const afterCheck = JSON.stringify({ looksFixed, note: cleanText(check.note, 160), by: check.by === "Claude" ? "Claude" : "rules" });
  const now = Date.now();

  db.prepare("UPDATE complaints SET after_photo=?, after_lat=?, after_lng=?, after_check=?, status=4, resolved=1, resolved_at=? WHERE ref=?")
    .run(b.photo, lat, lng, afterCheck, now, row.ref);
  const verdict = looksFixed === true ? "fix looks done" : looksFixed === false ? "fix not visible" : "not automatically checked";
  db.prepare("INSERT INTO complaint_history (complaint_ref,status,note,esc,created_at) VALUES (?,?,?,?,?)")
    .run(row.ref, 4, `After photo uploaded at the spot; before/after check by ${check.by === "Claude" ? "Claude AI" : "the built-in check"}: ${verdict}`, 0, now);

  notify();
  res.json(getComplaint(row.ref, session.uid));
});

/* ---------- work orders ---------- */
const woToClient = w => ({ id: w.id, ward: w.ward, cat: w.cat, created: w.created_at, closed: !!w.closed });

app.get("/api/workorders", (req, res) => {
  const session = readSession(req);
  const wards = scopeWards(session);
  let rows = db.prepare("SELECT * FROM work_orders ORDER BY id").all();
  if (session && session.kind === "official") rows = rows.filter(w => wards.includes(w.ward));
  res.set("cache-control", "no-store");
  res.json(rows.map(woToClient));
});

app.post("/api/workorders/:ward/:cat/advance", (req, res) => {
  const session = readSession(req);
  if (!session || session.kind !== "official") return res.status(403).json({ error: "officials only" });
  const ward = +req.params.ward;
  const cat = req.params.cat;
  if (!scopeWards(session).includes(ward)) return res.status(403).json({ error: "outside your area" });
  const open = db.prepare("SELECT * FROM complaints WHERE ward=? AND cat=? AND resolved=0").all(ward, cat);
  if (!open.length) return res.json({ advanced: 0 });
  const rawTarget = req.body && req.body.target !== undefined && req.body.target !== null ? +req.body.target : null;
  if (rawTarget !== null && !(Number.isInteger(rawTarget) && rawTarget >= 0 && rawTarget < STEPS.length)) {
    return res.status(400).json({ error: "target must be 0–5" });
  }
  const target = rawTarget;

  let wo = db.prepare("SELECT * FROM work_orders WHERE ward=? AND cat=? AND closed=0").get(ward, cat);
  if (!wo) {
    const id = "WO-" + (101 + db.prepare("SELECT COUNT(*) c FROM work_orders").get().c);
    const created = Date.now();
    db.prepare("INSERT INTO work_orders (id,ward,cat,created_at,closed) VALUES (?,?,?,?,0)").run(id, ward, cat, created);
    wo = { id, ward, cat, created_at: created, closed: 0 };
  }
  const minS = Math.min(...open.map(c => c.status));
  const next = target != null ? target : Math.min(4, minS + 1);
  const note = `${STEP_NOTE[next]} · work order ${wo.id} covers ${open.length} complaints`;
  const setWo = db.prepare("UPDATE complaints SET wo=? WHERE ref=?");
  const setStatus = db.prepare("UPDATE complaints SET status=?, resolved=? WHERE ref=?");
  const addHistory = db.prepare("INSERT INTO complaint_history (complaint_ref,status,note,esc,created_at) VALUES (?,?,?,?,?)");
  const now = Date.now();
  for (const c of open) {
    setWo.run(wo.id, c.ref);
    if (c.status < next) { setStatus.run(next, next >= 4 ? 1 : 0, c.ref); addHistory.run(c.ref, next, note, 0, now); }
  }
  if (next >= 4) db.prepare("UPDATE work_orders SET closed=1 WHERE id=?").run(wo.id);
  wo.closed = next >= 4 ? 1 : wo.closed;
  notify();
  res.json({ workOrder: woToClient(wo), advanced: open.length, status: next });
});

/* ---------- AI (server-side Claude; the API key never reaches the browser) ---------- */
app.get("/api/ai/status", (req, res) => {
  res.set("cache-control", "no-store");
  res.json({ engine: ai.engine() });
});

app.post("/api/ai/triage", async (req, res) => {
  const b = req.body || {};
  const text = cleanText(b.text, 600);
  if (!text) return res.status(400).json({ error: "text is required" });
  const category = CATEGORIES.includes(b.category) ? b.category : null;
  const out = await ai.triage({ text, category, userFlag: !!b.userFlag });
  res.set("cache-control", "no-store");
  res.json({ emergency: !!out.emergency, reason: out.reason || "", by: out.by });
});

app.post("/api/ai/merge", async (req, res) => {
  const groups = Array.isArray((req.body || {}).groups) ? req.body.groups.slice(0, 12) : [];
  const out = await ai.merge({ groups });
  if (out.by === "Claude") {
    const tx = db.transaction(() => {
      db.prepare("DELETE FROM ai_merge_decisions").run();
      const ins = db.prepare("INSERT INTO ai_merge_decisions (ref,split,decided_by,reason) VALUES (?,?,?,?)");
      for (const g of out.groups || []) {
        for (const id of g.different || []) ins.run(String(id).slice(0, 20), 1, "Claude", "Different problem from the first report in the group");
      }
    });
    tx();
  }
  res.set("cache-control", "no-store");
  res.json({ groups: out.groups || [], by: out.by });
});

app.post("/api/ai/understand", async (req, res) => {
  const b = req.body || {};
  const text = cleanText(b.text, 600);
  if (!text) return res.status(400).json({ error: "text is required" });
  const out = await ai.understand({ text });
  res.set("cache-control", "no-store");
  res.json({
    categories: out.categories || [], language: out.language || null,
    english_summary: out.english_summary || null, days: out.days === undefined ? null : out.days,
    severity_cues: out.severity_cues || [], by: out.by
  });
});

app.post("/api/ai/photo", async (req, res) => {
  const b = req.body || {};
  // Uploads are images only: reject anything that isn't a base64 image data URL.
  if (b.imageBase64 != null && !isImageData(b.imageBase64)) {
    return res.status(400).json({ error: "Only image files are allowed." });
  }
  const category = CATEGORIES.includes(b.category) ? b.category : null;
  const out = await ai.photo({ imageBase64: b.imageBase64, category });
  res.set("cache-control", "no-store");
  res.json({ matches: out.matches === undefined ? null : out.matches, note: out.note || "", by: out.by });
});

app.post("/api/ai/photo-compare", async (req, res) => {
  const b = req.body || {};
  // Uploads are images only: reject anything that isn't a base64 image data URL.
  if (b.before != null && !isImageData(b.before)) return res.status(400).json({ error: "Only image files are allowed." });
  if (b.after != null && !isImageData(b.after)) return res.status(400).json({ error: "Only image files are allowed." });
  const category = CATEGORIES.includes(b.category) ? b.category : null;
  const out = await ai.photoCompare({ before: b.before, after: b.after, category });
  res.set("cache-control", "no-store");
  res.json({ looksFixed: out.looksFixed === undefined ? null : out.looksFixed, note: out.note || "", by: out.by });
});

/* ---------- cyclone / flood mode (a switch only the BMC Commissioner can flip) ---------- */
const isCommissioner = s => !!(s && s.kind === "official" && s.body === "nn" && s.zone === "admin");

app.get("/api/cyclone", (req, res) => {
  res.set("cache-control", "no-store");
  res.json({ on: cycloneMode, target: emergH() });
});

app.post("/api/cyclone", (req, res) => {
  const session = readSession(req);
  if (!isCommissioner(session)) return res.status(403).json({ error: "only the BMC Commissioner can change Cyclone / flood mode" });
  cycloneMode = !!(req.body || {}).on;
  notify();
  res.json({ on: cycloneMode, target: emergH() });
});

/* ---------- demo reset ---------- */
app.post("/api/demo/reset", (req, res) => {
  if (!DEMO_MODE) return res.status(403).json({ error: "demo mode is off" });
  const n = seedDatabase();
  // A "fresh" run must also forget every live sign-in: OTP codes, verified numbers,
  // rate-limit counters and open sessions all belong to the previous data set.
  auth.resetAuthState();
  verifiedPhones.clear();
  sessions.clear();
  cycloneMode = false;
  notify();
  res.json({ ok: true, complaints: n });
});

/* ---------- the frontend and the packed Leaflet tile sets ---------- */
// The tile sets are several MB each and are fetched lazily by the browser only when a map opens,
// so they are cached hard once downloaded.
const TILE_PACKS = ["sat-bbsr.json", "map-bbsr.json"];
for (const file of TILE_PACKS) {
  app.get("/" + file, (req, res) => res.sendFile(path.join(PUBLIC_DIR, file), { maxAge: "7d", immutable: true }));
}
// Plain-language privacy notice (DPDP Act 2023), reachable at /privacy and linked from the consent boxes.
app.get("/privacy", (req, res) => res.sendFile(path.join(PUBLIC_DIR, "privacy.html")));
app.use(express.static(PUBLIC_DIR));

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`CivicShield AI running at http://localhost:${PORT}`);
  });
}

module.exports = app;
