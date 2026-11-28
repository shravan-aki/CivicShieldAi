"use strict";

/**
 * Demo-safe accounts for CivicShield AI.
 *
 * Everything that decides who a visitor is and what an official may see lives
 * here, so the routes in server/index.js stay thin and no rule is ever enforced
 * only in the browser.
 */

const crypto = require("crypto");
const bcrypt = require("bcryptjs");

/* ---------- areas and zones (ward numbers match public/js/app.js) ---------- */
// 1-4 are the Gram Panchayats, 5-12 the BMC wards.
const GP_WARDS = [1, 2, 3, 4];
const GP_NAMES = { 1: "Chandaka", 2: "Mendhasal", 3: "Gangapada", 4: "Balianta" };
const ZONES = {
  north: { label: "North", wards: [5, 6, 9, 12] },        // Patia, Chandrasekharpur, Rasulgarh, Saheed Nagar
  southeast: { label: "South-East", wards: [7] },          // Old Town
  southwest: { label: "South-West", wards: [8, 10, 11] }   // Nayapalli, Baramunda, Khandagiri
};
const ALL_BMC_WARDS = [5, 6, 7, 8, 9, 10, 11, 12];
const ALL_WARDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

/** The wards an official account is allowed to work on. */
function wardsFor(body, wardOrZone) {
  if (body === "gp") {
    const w = Number(wardOrZone);
    return GP_WARDS.includes(w) ? [w] : [];
  }
  if (wardOrZone === "admin") return ALL_BMC_WARDS.slice();
  const z = ZONES[wardOrZone];
  return z ? z.wards.slice() : [];
}
/** A short label for an official's area, e.g. "GP Chandaka" or "BMC · North". */
function areaLabel(body, wardOrZone) {
  if (wardOrZone === "guest") return body === "gp" ? "All Gram Panchayats" : "BMC · All wards";
  if (body === "gp") return "GP " + (GP_NAMES[Number(wardOrZone)] || wardOrZone);
  if (wardOrZone === "admin") return "BMC · All wards";
  const z = ZONES[wardOrZone];
  return z ? "BMC · " + z.label : "BMC";
}

/* ---------- passwords (bcrypt) ---------- */
const hashPassword = pw => bcrypt.hashSync(String(pw), 10);
function verifyPassword(pw, hash) {
  try { return bcrypt.compareSync(String(pw), String(hash || "")); } catch (_) { return false; }
}

/* ---------- Indian mobile numbers ---------- */
const PHONE_RE = /^[6-9]\d{9}$/;
const validPhone = p => PHONE_RE.test(String(p || "").trim());

/* ---------- one-time codes ---------- */
const OTP_TTL = 5 * 60 * 1000;      // 5 minutes
const OTP_MAX_ATTEMPTS = 5;
const otps = new Map();             // phone -> { hash, expires, attempts }

// The code is stored only as an HMAC, never in the clear, so a leaked store is useless.
const hashCode = (phone, code) => crypto.createHmac("sha256", "cs-otp:" + phone).update(String(code)).digest("hex");

/** Make a fresh 6-digit code for a number, replacing any earlier one. */
function issueOtp(phone) {
  const code = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
  otps.set(phone, { hash: hashCode(phone, code), expires: Date.now() + OTP_TTL, attempts: 0 });
  return code;
}

/** Check a code. Wrong guesses are counted; the code dies after 5 of them or 5 minutes. */
function checkOtp(phone, code) {
  const rec = otps.get(phone);
  if (!rec) return { ok: false, reason: "expired" };
  if (Date.now() > rec.expires) { otps.delete(phone); return { ok: false, reason: "expired" }; }
  if (rec.attempts >= OTP_MAX_ATTEMPTS) { otps.delete(phone); return { ok: false, reason: "attempts" }; }
  const given = Buffer.from(hashCode(phone, code));
  const want = Buffer.from(rec.hash);
  if (given.length !== want.length || !crypto.timingSafeEqual(given, want)) {
    rec.attempts += 1;
    if (rec.attempts >= OTP_MAX_ATTEMPTS) { otps.delete(phone); return { ok: false, reason: "attempts" }; }
    return { ok: false, reason: "wrong", left: OTP_MAX_ATTEMPTS - rec.attempts };
  }
  otps.delete(phone);
  return { ok: true };
}

/* ---------- simple sliding-window rate limiting ---------- */
const hits = new Map();             // key -> [timestamps]

/** Allow at most `max` hits per `windowMs` for a key. */
function rateLimit(key, max, windowMs) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter(t => now - t < windowMs);
  if (list.length >= max) {
    hits.set(key, list);
    return { ok: false, retryAfter: Math.max(1, Math.ceil((windowMs - (now - list[0])) / 1000)) };
  }
  list.push(now);
  hits.set(key, list);
  return { ok: true };
}
/** Forget a key's hits, e.g. after a successful sign-in. */
const clearLimit = key => hits.delete(key);

/** Drop every in-memory sign-in artefact (codes and rate limits).
 *  Used by the demo reset so a freshly seeded run starts from a truly clean slate. */
function resetAuthState() {
  otps.clear();
  hits.clear();
}

module.exports = {
  GP_WARDS, GP_NAMES, ZONES, ALL_BMC_WARDS, ALL_WARDS,
  wardsFor, areaLabel, hashPassword, verifyPassword, validPhone,
  issueOtp, checkOtp, OTP_TTL, OTP_MAX_ATTEMPTS, rateLimit, clearLimit, resetAuthState
};
