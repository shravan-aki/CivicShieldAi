"use strict";

/**
 * Deterministic demo data for CivicShield AI.
 *
 * This is the generator that used to live in public/js/app.js (the seed() loops,
 * the explicit emergencies and the market-gate duplicate reports), moved here so
 * that `npm run seed` writes exactly the same demo complaints into the database.
 * The fixed-seed RNG keeps the data identical on every run.
 *
 * The mix is tuned so the demo tells a believable story:
 *   - complaints ease across the BMC over the fortnight (an improving 14-day trend),
 *   - most closed work finished inside its service target,
 *   - only a handful of open reports are past their deadline,
 *   - and Saheed Nagar's waste pile-up is the one live hotspot.
 */

const { db, reset } = require("./db");
const { hashPassword } = require("./auth");

/* ---------- reference data (kept identical to the frontend) ---------- */
const WARDS = ["Chandaka", "Mendhasal", "Gangapada", "Balianta", "Patia", "Chandrasekharpur", "Old Town", "Nayapalli", "Rasulgarh", "Baramunda", "Khandagiri", "Saheed Nagar"];
const AREA = { 1: [20.3218, 85.7193, 1500], 2: [20.2712, 85.6982, 1500], 3: [20.2074, 85.6735, 1500], 4: [20.2716, 85.9089, 1500], 5: [20.3605, 85.8248, 650], 6: [20.3422, 85.8201, 650], 7: [20.2383, 85.8317, 650], 8: [20.2832, 85.8187, 600], 9: [20.2954, 85.8581, 550], 10: [20.2731, 85.7953, 600], 11: [20.2661, 85.7832, 580], 12: [20.2887, 85.8488, 560] };
const isGP = w => w <= 4;
const CATS = {
  waste: { label: "Waste management", dept: "BMC · Sanitation", sla: 48, act: "", gist: "", need: "Sanitation" },
  roads: { label: "Roads", dept: "BMC · Engineering (Roads)", sla: 168, act: "", gist: "", need: "Roads" },
  water: { label: "Water supply", dept: "WATCO (Water Corporation of Odisha)", sla: 24, act: "", gist: "", need: "Water supply" },
  light: { label: "Street lighting", dept: "BMC · Street lighting", sla: 72, act: "", gist: "", need: "Streetlights" },
  drain: { label: "Drainage", dept: "BMC · Drainage", sla: 72, act: "", gist: "", need: "Drainage" }
};
const GDEPT = { waste: "Gram Panchayat · Sanitation", roads: "Rural Works / PMGSY · Rural roads", water: "RWSS · Rural Water Supply & Sanitation", light: "Gram Panchayat · Street lighting", drain: "Gram Panchayat · Drainage" };
const deptOf = (cat, w) => (isGP(w) ? GDEPT[cat] : CATS[cat].dept);
const STEPS = ["Received", "Assigned", "Inspection", "Work in progress", "Resolved", "Confirmed"];
const STEP_NOTE = ["Logged", "Assigned to department", "Field inspection done", "Repair crew at site", "Marked resolved by department", "Citizen confirmed the fix"];
const SOURCES = [["Web portal", .28], ["Mobile app", .25], ["WhatsApp", .2], ["IVR phone call", .1], ["CSC kiosk", .09], ["Voice (web)", .08]];

// Real places residents name when they complain. Each ward keeps its own list, so the
// register, the map popups and the pin all read like an actual Bhubaneswar locality.
const SPOTS = {
  1: ["Chandaka bridge", "Chandaka colony", "Munda Sahi lane"],
  2: ["Mendhasal chhak", "Mendhasal haat", "Mendhasal school road"],
  3: ["Gangapada square", "Gangapada school road", "Gangapada canal bridge"],
  4: ["Balianta market", "Balianta chhak", "Balianta school lane"],
  5: ["Patia Big Bazaar", "Patia square", "KIIT Square", "Nandankanan road"],
  6: ["Chandrasekharpur KIIT road", "Sailashree Vihar", "Damana chhak"],
  7: ["Lingaraj Temple road", "Kalpana Square", "Master Canteen", "Kedar Gouri chhak"],
  8: ["Nayapalli CRP Square", "Jaydev Vihar", "IRC Village road", "Ekamra Kanan road"],
  9: ["Rasulgarh flyover", "Rasulgarh square", "Bomikhal", "Ekamra Haat road"],
  10: ["Baramunda bus stand", "Baramunda haat", "Baramunda fire station road"],
  11: ["Khandagiri chhak", "Khandagiri square", "Dumduma road", "Jagamara chhak"],
  12: ["Saheed Nagar market", "Saheed Nagar gate", "Janpath", "Market Building"]
};

// What residents actually write: a mix of Odia, Hindi and English, often in the same
// line, with the small spelling slips you get on a phone keyboard.
const TEXT = {
  waste: [
    "Kachra 4 din se nahi utha bhai, market paakhare bahut badbu asuchi",
    "Garbage not picked from our lane since Sunday, stray dogs are spreading it everywhere",
    "Market ke pichhe kachra ka dher pada hai, koi sunwai nahi kar raha",
    "ଆମ ଗଳିରେ ୩ ଦିନ ହେଲା ଅଳିଆ ଉଠାଯାଇନି, ଦୁର୍ଗନ୍ଧ ହେଉଛି",
    "Dustbin overflwing near the chhak, please send the gaadi once",
    "Ama gali re kachra uthuni, 2 dina hela, bahut gandagi heigala"
  ],
  roads: [
    "Bada gadhha on the road near Patia Big Bazaar, mera scooter slip kar gaya kal",
    "Sadak tuti gayi hai near the bus stand, please repair before someone falls",
    "Road full of potholes after the rain, gaadi ka suspension kharab ho raha",
    "ମୁଖ୍ୟ ରାସ୍ତାରେ ବଡ଼ ଗାତ ଅଛି, ଗାଡ଼ି ଖସିପଡୁଛି",
    "Road caved in near the culvert, half the lane is closed since three days"
  ],
  water: [
    "Nal mein paani nahi aa raha 2 din se, tanki bilkul khali",
    "Pipeline leaking since morning, bahut paani waste ho raha hai",
    "Pani ka pressure bahut kam hai subah, 9 baje ke baad bilkul band",
    "ଆମ ଗାଁରେ ପାଣି ଆସୁନି, ନଳ ଶୁଖିଲା ପଡ଼ିଛି",
    "Water muddy for 3 days, we are buying bottles for drinking"
  ],
  light: [
    "Streetlight band hai 5 din se near the school, raat me andhera",
    "Batti jal nahi ho rahi chhak pe, ladies unsafe feel kar rahe hain",
    "Two poles dark near the market, poora lane andhera ho gaya",
    "ଛକରେ ଲାଇଟ ନାହିଁ, ରାତିରେ ଅନ୍ଧାର ହେଉଛି",
    "Street light flickering since a week, very irritating at night"
  ],
  drain: [
    "Nali block ho gayi, pani road pe baig raha hai",
    "Drain overflowing since yesterday, mosquitoes problem badh gayi",
    "Gutter choked near the school gate, badbu aa rahi hai",
    "ନାଳୀ ବନ୍ଦ ହୋଇଛି, ପାଣି ରାସ୍ତାରେ ବହୁଛି",
    "Drain in front of the shop is choked, water collecting since two days"
  ]
};
// Village wording for the four Gram Panchayats.
const GTEXT = {
  waste: ["Gaon me kooda uthane wala 3 din se aaya nahi", "Garbage heaps behind the panchayat office, nobody lifts it", "ଗାଁରେ ଅଳିଆ ଉଠାଯାଉନି, ମାଛି ବଢ଼ିଗଲା"],
  roads: ["Gaon ki sadak barish ke baad bah gayi, kichad me chala nahi jata", "Village road washed out near the culvert, tractor phas gaya", "PMGSY road me bada gadhha, school bus ruk gaya"],
  water: ["Jal Jeevan Mission nal 4 din se sukha hai", "Nal mein paani nahi aa raha, tanker bhejo didi", "Village tank not filled since Monday, ladies are waiting whole morning"],
  light: ["Gaon ki gali me light nahi hai, andhera rehta hai", "Panchayat pole ki batti band padi hai 5 din se", "Streetlight near the village pond is not working"],
  drain: ["Gaon ki nali band ho gayi, paani ruk raha hai", "Drain choked near the school, pani jama ho raha hai", "ନାଳୀ ବନ୍ଦ ହୋଇଛି, ପାଣି ରାସ୍ତାରେ ରହୁଛି"]
};

const EMERG_H = 4;
const DANGER = [
  { k: ["live wire", "bare wire", "naked wire", "wire hanging", "hanging wire", "wire fell", "wire fallen", "wire broken", "taar toot", "taar gir", "taar latak", "bijli ka taar", "bijli ka khamba gir", "khamba gir", "current", "shock", "electrocut", "sparks", "sparking", "sparking pole", "करंट", "करंट लग", "बिजली का तार", "बिजली का खंभा गिर", "खंभा गिर", "तार टूट", "तार गिर", "तार लटक", "ବିଦ୍ୟୁତ ତାର", "ବିଦ୍ୟୁତ ଖୁଣ୍ଟ", "ତାର ଛିଣ୍ଡି", "କରେଣ୍ଟ", "ଖୁଣ୍ଟ ପଡ଼ି", "ଖୁଣ୍ଟ", "khunta padi", "taar chhindi", "current lagila"], why: "a live electric wire or shock risk" },
  { k: ["open manhole", "manhole open", "manhole khula", "khula manhole", "manhole cover", "cover missing", "मैनहोल", "ढक्कन नहीं", "ମ୍ୟାନହୋଲ", "ଖୋଲା ଗାତ", "manhole khula"], why: "an open manhole that someone could fall into" },
  { k: ["fire", "aag", "आग", "ନିଆଁ", "burning", "jal raha"], why: "a fire" },
  { k: ["gas leak", "gas leakage", "gas ki smell", "गैस", "ଗ୍ୟାସ"], why: "a gas leak" },
  { k: ["collapse", "collapsed", "collapsing", "wall fell", "deewar gir", "दीवार गिर", "ढह", "ଭାଙ୍ଗି ପଡ଼ି", "କାନ୍ଥ ଭାଙ୍ଗି"], why: "a collapsing wall or structure" },
  { k: ["tree fell", "tree fallen", "fallen tree", "ped gir", "पेड़ गिर", "पेड गिर", "ଗଛ ପଡ଼ି", "ଗଛ ଭାଙ୍ଗି", "gachha pudi", "gachha bhangi"], why: "a fallen tree" },
  { k: ["flood", "flooding", "flooded", "water entering", "entering houses", "ghar mein paani", "paani ghus", "घर में पानी", "पानी घुस", "बाढ़", "ବନ୍ୟା", "ଘରେ ପାଣି", "ଘର ଭିତରେ ପାଣି", "ପାଣି ପଶୁଛି", "ghare pani", "pani pasuchi"], why: "water flooding into homes" },
  { k: ["contaminated", "sewage in drinking", "dirty drinking water", "ganda paani", "गंदा पानी", "diarrhoea", "diarrhea", "cholera", "दस्त", "ଝାଡ଼ା", "ଦୂଷିତ ପାଣି"], why: "contaminated drinking water" },
  { k: ["cyclone", "toofan", "तूफान", "ବାତ୍ୟା"], why: "storm or cyclone damage" }
];
function rulesTriage(text) {
  const low = (text || "").toLowerCase();
  const why = DANGER.filter(d => d.k.some(k => (/^[a-z ]+$/.test(k) ? new RegExp(`\\b${k}\\b`, "i").test(low) : text.includes(k)))).map(d => d.why);
  return { emergency: why.length > 0, why };
}

/* ---------- deterministic generator ---------- */
function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296 } }

function build() {
  const R = rng(20261114);
  const NOW = Date.now(), DAY = 864e5, HR = 36e5;

  // Consumed first so the RNG reaches the same state the frontend had before seeding.
  const POP = {}, NEED = {};
  for (let w = 1; w <= 12; w++) { POP[w] = 18000 + Math.floor(R() * 24000); NEED[w] = +(.25 + R() * .4).toFixed(2) }
  NEED[12] = .71; NEED[9] = .76; POP[9] = 36400;
  for (let w = 1; w <= 4; w++) POP[w] = 2400 + Math.floor(R() * 4200);
  NEED[2] = .78;

  const complaints = [];
  let nextId = 1;
  // Official complaint numbers: BBS/BMC/2026/004817 for BMC wards, BBS/GP/2026/000412 for Gram Panchayats.
  const refSeq = { GP: 411, BMC: 4816 };
  const nextRef = ward => { const body = ward <= 4 ? "GP" : "BMC"; return `BBS/${body}/2026/${String(++refSeq[body]).padStart(6, "0")}` };
  const pickSource = () => { let x = R(); for (const [s, p] of SOURCES) { if ((x -= p) < 0) return s } return SOURCES[0][0] };
  const slaH = c => (c.emergency ? EMERG_H : CATS[c.cat].sla);
  const due = c => c.t + slaH(c) * HR;

  // The fortnight leans hard on the older week: the last few days carry far fewer
  // reports than the first, so the BMC trend reads as clearly improving week on week.
  const WEIGHT = [2, 2, 2, 3, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10];
  const WSUM = WEIGHT.reduce((a, b) => a + b, 0);
  const pickDay = () => { let x = R() * WSUM; for (let d = 0; d < 14; d++) if ((x -= WEIGHT[d]) < 0) return d; return 0 };

  // Closed or still open: fresh reports are often still pending, older ones are almost
  // all closed, and the pending ones stay inside their service target so the overdue
  // share stays small.
  function pending(cat, day) {
    const window = CATS[cat].sla / 24;             // days the crew is allowed
    if (day >= window) return R() < .008;          // past target: nearly all closed
    if (day >= window * .5) return R() < .22;
    return R() < .5;                               // fresh: usually still open
  }

  function add(ward, cat, day, opts = {}) {
    const gp = isGP(ward);
    const sev = opts.sev !== undefined ? opts.sev : R() < .25;
    const resolved = opts.resolved !== undefined ? opts.resolved : !pending(cat, day);
    const source = opts.source || pickSource();
    const tm = opts.fresh ? Date.now() : NOW - day * DAY - (opts.hoursAgo !== undefined ? opts.hoursAgo : Math.floor(R() * 8)) * HR;
    const spots = SPOTS[ward] || SPOTS[12];
    const texts = gp ? GTEXT[cat] : TEXT[cat];
    const c = {
      id: nextId, ref: nextRef(ward), ward, cat, day, sev, text: opts.text || texts[Math.floor(R() * texts.length)], u: R(), v: R(), fresh: !!opts.fresh, mine: !!opts.mine,
      source, spot: opts.spot || spots[Math.floor(R() * spots.length)], reporter: opts.anon ? "Hidden by citizen" : "+91 ••••• " + (1000 + Math.floor(R() * 9000)), t: tm, status: 0, resolved: false, wo: null, anon: !!opts.anon,
      lat: 0, lng: 0, landmark: opts.landmark || "", lang: opts.lang || "",
      metoo: opts.metoo !== undefined ? opts.metoo : (R() < .22 ? 1 + Math.floor(R() * 2) : 0), photo: opts.photo !== undefined ? opts.photo : R() < .35, escalated: false, rating: null, history: [{ s: 0, t: tm, note: `Logged via ${source}` }]
    };
    nextId++;
    if (opts.lat) { c.lat = opts.lat; c.lng = opts.lng } else { const [la, lo, rad] = AREA[ward], a = R() * Math.PI * 2, d = Math.sqrt(R()) * rad * .85; c.lat = +(la + d * Math.cos(a) / 111320).toFixed(6); c.lng = +(lo + d * Math.sin(a) / (111320 * Math.cos(la * Math.PI / 180))).toFixed(6) }
    const target = opts.status !== undefined ? opts.status : resolved ? (R() < .6 ? 5 : 4) : day >= 3 ? Math.floor(R() * 4) : day >= 1 ? Math.floor(R() * 2) : 0;
    // Most crews finish inside the service target; a few run over it.
    const span = target >= 4 ? Math.min(Date.now() - tm, CATS[cat].sla * HR * (.22 + R() * 1)) : Date.now() - tm;
    for (let s = 1; s <= target; s++) c.history.push({ s, t: Math.min(Date.now() - 6e4, tm + span * (s / (target >= 4 ? 4 : target + 1)) * (s > 4 ? 1.05 : 1)), note: s === 1 ? `Assigned to ${deptOf(cat, ward)}` : STEP_NOTE[s] });
    c.status = target; c.resolved = target >= 4; if (target === 5) c.rating = opts.rating || 3 + Math.floor(R() * 3);
    complaints.push(c); return c;
  }

  // ---- everyday volume across the BMC wards (Saheed Nagar waste is handled below) ----
  for (let w = 5; w <= 12; w++) for (const cat of Object.keys(CATS)) {
    if (w === 12 && cat === "waste") continue;
    const n = 3 + Math.floor(R() * 5);
    for (let i = 0; i < n; i++) add(w, cat, pickDay());
  }
  // ---- everyday volume across the Gram Panchayats ----
  for (let w = 1; w <= 4; w++) for (const cat of Object.keys(CATS)) {
    const n = R() < .55 ? 1 : 2;
    for (let i = 0; i < n; i++) add(w, cat, pickDay());
  }

  // ---- the live hotspot: Saheed Nagar's waste pile-up ----
  // A burst of market-lane waste reports building across the last week, most still open,
  // so the ward rises while every other cluster in the city eases. They sit on one pile in
  // the market lane, a few blocks from the gate cluster, so the two stories never merge
  // into each other.
  const LANE = [20.2865, 85.8515];
  const laneAt = i => {
    const a = i * 1.1, d = 25 + i * 8;
    return [+(LANE[0] + d * Math.cos(a) / 111320).toFixed(6), +(LANE[1] + d * Math.sin(a) / (111320 * Math.cos(LANE[0] * Math.PI / 180))).toFixed(6)];
  };
  const hotOpen = [[0, 3], [0, 2], [1, 2], [1, 1], [0, 1], [1, 0]];
  hotOpen.forEach(([day, metoo], i) => add(12, "waste", day, { resolved: false, sev: i < 3, metoo, photo: i < 2, lat: laneAt(i)[0], lng: laneAt(i)[1] }));
  for (let i = 0; i < 4; i++) add(12, "waste", [2, 3, 4, 6][i], { resolved: true, metoo: i === 0 ? 2 : 1 });
  for (let i = 0; i < 3; i++) add(12, "waste", [8, 10, 12][i], { resolved: true });

  // ---- the demo citizen's own complaints, so the Track page has history ----
  add(12, "waste", 1, { mine: true, resolved: false, status: 2, source: "Mobile app", spot: "Saheed Nagar market", sev: true, metoo: 3, photo: true, text: "Kachra market ke saamne 2 din se pada hai, bahut badbu aa rahi hai" });
  add(12, "light", 9, { mine: true, status: 4, source: "WhatsApp", spot: "Saheed Nagar gate", metoo: 1, text: "Streetlight outside our house is not working since last week" });

  // ---- built-in safety check on everything filed so far ----
  const applyTriage = (c, tr, userFlag) => { c.emergency = tr.emergency; c.flagged = !!userFlag; c.triage = { by: tr.by, reason: tr.reason, moved: tr.emergency && !userFlag ? "up" : !tr.emergency && userFlag ? "down" : null } };
  complaints.forEach(c => { const r = rulesTriage(c.text); applyTriage(c, { emergency: r.emergency, reason: r.emergency ? `It mentions ${r.why.join(" and ")}.` : "", by: "rules" }, false) });
  // an open report twice past its service target is escalated to the zonal officer
  complaints.forEach(c => { if (!c.resolved && NOW - due(c) > CATS[c.cat].sla * HR) { c.escalated = true; c.history.push({ s: c.status, t: due(c) + CATS[c.cat].sla * HR, note: "Auto-escalated to Zonal Officer: service target missed", esc: true }) } });

  // ---- the reports that carry the story ----
  // Emergencies. Two are still inside the 4-hour crew target; two are past it and have
  // gone up to the zonal officer.
  [
    [9, "light", "Live wire hanging low near the Rasulgarh flyover after last night's storm, sparks are visible", 2, "WhatsApp", "English"],
    [6, "water", "ପାଣି ପାଇପ ଫାଟି ଘରେ ପାଣି ପଶୁଛି, ରାତିରୁ ବନ୍ଦ ହେଉନି", 3, "IVR phone call", "ଓଡ଼ିଆ"],
    [8, "drain", "Manhole open on the main lane near Nayapalli CRP Square, cover missing, children walk here", 6, "Mobile app", "English"],
    [3, "drain", "Nali band hai, raat se ghar mein paani ghus raha hai", 7, "CSC kiosk", "Hinglish"]
  ].forEach(([w, cat, text, hours, source, lang]) => {
    const c = add(w, cat, 0, { resolved: false, status: 0, text, source, lang, sev: true, hoursAgo: hours, metoo: 1, photo: true });
    const r = rulesTriage(text);
    applyTriage(c, { emergency: r.emergency, reason: r.emergency ? `It mentions ${r.why.join(" and ")}.` : "Nothing in it points to immediate danger to life or property.", by: "rules" }, false);
    c.history.push({ s: 0, t: c.t + 6e4, note: "Emergency confirmed by the built-in safety check" });
  });
  // Unticked by the resident but obviously dangerous: moved up by the safety check.
  const up = add(10, "light", 0, { resolved: false, status: 0, source: "Mobile app", sev: true, hoursAgo: 1, metoo: 1, photo: true, text: "Bijli ka taar toot kar sadak pe latak raha hai, Baramunda bus stand ke paas" });
  applyTriage(up, { emergency: true, reason: "It mentions a live electric wire or shock risk.", by: "rules" }, false);
  up.history.push({ s: 0, t: up.t + 6e4, note: "Moved to the emergency queue by the built-in safety check" });
  // Ticked as an emergency by mistake, then moved back down by the safety check.
  const down = add(12, "light", 1, { resolved: false, status: 0, source: "Web portal", sev: false, text: "Streetlight near my house is a bit dim, please check once" });
  applyTriage(down, { emergency: false, reason: "Nothing in it points to immediate danger to life or property.", by: "rules" }, true);
  down.history.push({ s: 0, t: down.t + 6e4, note: "Marked as emergency by the resident; moved to the normal queue by the built-in safety check" });

  // Four residents report the same garbage pile outside the Saheed Nagar market gate,
  // three of them in different languages, plus one different problem a few metres away.
  [["Garbage dumped near the Saheed Nagar market gate, not lifted for 3 days, bad smell", 20.28932, 85.84812, 0, "Mobile app", "English"],
  ["ବଜାର ଗେଟ ପାଖରେ ଅଳିଆ ଗଦା ହୋଇଛି, ତିନି ଦିନ ହେଲା ଉଠାଯାଇନି", 20.28941, 85.84826, 1, "WhatsApp", "ଓଡ଼ିଆ"],
  ["Market ke gate paas kachra ka dher, bahut badbu aa rahi hai", 20.28925, 85.84835, 1, "IVR phone call", "Hinglish"],
  ["Dead dog lying near the market gate, please remove it, our children play here", 20.28955, 85.84798, 1, "Web portal", "English"]
  ].forEach(([text, lat, lng, day, source, lang]) => { const c = add(12, "waste", day, { resolved: false, status: 0, text, lat, lng, source, lang, spot: "Saheed Nagar market gate", metoo: 0 }); applyTriage(c, { emergency: false, reason: "", by: "rules" }, false) });

  complaints.forEach(c => { if (c.emergency && !c.resolved && !c.escalated && Date.now() > due(c)) { c.escalated = true; c.history.push({ s: c.status, t: due(c), note: "Auto-escalated to the Zonal Officer: emergency not reached within 4 hours", esc: true }) } });

  return complaints;
}

/* ---------- the official accounts (bcrypt-hashed) ---------- */
// One Gram Panchayat account per GP and one BMC account per zone, plus the
// Commissioner, who can see every BMC ward. `ward_or_zone` holds the GP ward
// number for a GP account, or "north" | "southeast" | "southwest" | "admin".
const OFFICIALS = [
  ["GP-CHANDAKA", "gp", "1", "Santosh Kumar Behera", "Gram Panchayat Executive Officer"],
  ["GP-MENDHASAL", "gp", "2", "Pratima Pradhan", "Gram Panchayat Executive Officer"],
  ["GP-GANGAPADA", "gp", "3", "Ramesh Chandra Das", "Gram Panchayat Executive Officer"],
  ["GP-BALIANTA", "gp", "4", "Bishnupriya Nayak", "Gram Panchayat Executive Officer"],
  ["BMC-NORTH", "nn", "north", "Srikanta Mohapatra", "BMC Zonal Officer (North)"],
  ["BMC-SOUTHEAST", "nn", "southeast", "Nibedita Swain", "BMC Zonal Officer (South-East)"],
  ["BMC-SOUTHWEST", "nn", "southwest", "Ajaya Kumar Jena", "BMC Zonal Officer (South-West)"],
  ["BMC-ADMIN", "nn", "admin", "Dr. Bijaya Kumar Mishra", "BMC Commissioner"]
];

/* ---------- write to the database ---------- */
function seed() {
  const complaints = build();

  const insertUser = db.prepare("INSERT INTO users (phone,name,ward,role,body,created_at) VALUES (?,?,?,?,?,?)");
  const insertOfficial = db.prepare("INSERT INTO officials (login_id,password_hash,name,body,ward_or_zone,designation) VALUES (?,?,?,?,?,?)");
  const insertComplaint = db.prepare(`INSERT INTO complaints
    (ref,ward,cat,text,lang,lat,lng,landmark,spot,source,status,resolved,emergency,flagged,triage_json,photo_path,metoo,escalated,rating,wo,created_at,user_id,sev,anon)
    VALUES (@ref,@ward,@cat,@text,@lang,@lat,@lng,@landmark,@spot,@source,@status,@resolved,@emergency,@flagged,@triage_json,@photo_path,@metoo,@escalated,@rating,@wo,@created_at,@user_id,@sev,@anon)`);
  const insertHistory = db.prepare("INSERT INTO complaint_history (complaint_ref,status,note,esc,created_at) VALUES (?,?,?,?,?)");

  const tx = db.transaction(() => {
    const citizenId = insertUser.run("9876543210", "Prakash Sahoo", 12, "citizen", null, Date.now()).lastInsertRowid;
    for (const [id, body, zone, name, designation] of OFFICIALS) {
      insertOfficial.run(id, hashPassword("demo1234"), name, body, zone, designation);
    }

    for (const c of complaints) {
      insertComplaint.run({
        ref: c.ref, ward: c.ward, cat: c.cat, text: c.text, lang: c.lang || null, lat: c.lat, lng: c.lng,
        landmark: c.landmark || null, spot: c.spot, source: c.source, status: c.status, resolved: c.resolved ? 1 : 0,
        emergency: c.emergency ? 1 : 0, flagged: c.flagged ? 1 : 0, triage_json: c.triage ? JSON.stringify(c.triage) : null,
        photo_path: c.photo === true ? "demo" : (c.photo || null), metoo: c.metoo || 0, escalated: c.escalated ? 1 : 0,
        rating: c.rating == null ? null : c.rating, wo: c.wo || null, created_at: c.t, user_id: c.mine ? citizenId : null, sev: c.sev ? 1 : 0, anon: c.anon ? 1 : 0
      });
      for (const h of c.history) insertHistory.run(c.ref, h.s, h.note, h.esc ? 1 : 0, h.t);
    }
  });
  tx();
  return complaints.length;
}

/** Empty the database and write the deterministic demo data back. */
function seedDatabase() {
  reset();
  return seed();
}

module.exports = { seed, seedDatabase, build, CATS, AREA };

if (require.main === module) {
  const n = seedDatabase();
  console.log(`Seeded ${n} complaints into the database.`);
}
