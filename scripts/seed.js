"use strict";

/**
 * npm run seed
 *
 * Prepares everything the demo needs to run: the folders, the packed Leaflet tile
 * sets, and the deterministic demo data in data/civicshield.db.
 */

const fs = require("fs");
const path = require("path");

require("dotenv").config();

const { DB_PATH } = require("../server/db");
const { seedDatabase } = require("../server/seed");

const ROOT = path.join(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");

// 1. Folders that .gitignore expects to exist.
for (const dir of ["uploads", "data"]) {
  fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
}

// 2. The two packed Leaflet tile sets the frontend fetches from the server.
for (const file of ["sat-bbsr.json", "map-bbsr.json"]) {
  const dest = path.join(PUBLIC_DIR, file);
  const src = path.join(ROOT, file);
  if (!fs.existsSync(dest) && fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`copied  ${file} -> public/`);
  } else if (fs.existsSync(dest)) {
    console.log(`ok      public/${file}`);
  } else {
    console.log(`MISSING ${file} (put it in public/)`);
  }
}

// 3. Write the demo data into SQLite.
const n = seedDatabase();
console.log(`seeded  ${n} complaints -> ${path.relative(ROOT, DB_PATH)}`);

// 4. Report the demo state.
const demoMode = (process.env.DEMO_MODE || "true").toLowerCase() !== "false";
console.log(`\nDEMO_MODE=${demoMode ? "true" : "false"}`);
if (demoMode) {
  console.log("\nDemo accounts (also listed behind “Show demo accounts” on the sign-in card):");
  console.log("  Citizen            any 10-digit mobile number (OTP shown on screen)");
  console.log("  Gram Panchayat     GP-CHANDAKA · GP-MENDHASAL · GP-GANGAPADA · GP-BALIANTA");
  console.log("  BMC zonal officer  BMC-NORTH · BMC-SOUTHEAST · BMC-SOUTHWEST");
  console.log("  BMC Commissioner   BMC-ADMIN (all 8 BMC wards)");
  console.log("  Password           demo1234 (every official account)");
}
console.log("\nRun `npm run dev` and open http://localhost:3000");
