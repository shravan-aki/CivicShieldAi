"use strict";

/**
 * npm run qr
 *
 * Renders docs/qr.png — a QR code that points at the live deployment, for the
 * presentation slide. Set the URL with QR_URL (or APP_URL) and override the output
 * path with QR_OUT if you like:
 *
 *   QR_URL=https://civicshield-ai.onrender.com npm run qr
 *
 * Without a URL it falls back to the placeholder below, so the file still builds
 * (the console warns that it is a placeholder).
 */

const fs = require("fs");
const path = require("path");
require("dotenv").config();

let QRCode;
try {
  QRCode = require("qrcode");
} catch (_) {
  console.error("The `qrcode` package is missing. Run `npm install` first.");
  process.exit(1);
}

const PLACEHOLDER = "https://civicshield-ai.onrender.com";
const url = String(process.env.QR_URL || process.env.APP_URL || "").trim() || PLACEHOLDER;
const out = process.env.QR_OUT ? path.resolve(process.env.QR_OUT) : path.join(__dirname, "..", "docs", "qr.png");

fs.mkdirSync(path.dirname(out), { recursive: true });

QRCode.toFile(out, url, { errorCorrectionLevel: "M", margin: 2, width: 1024, color: { dark: "#121613", light: "#FFFFFF" } })
  .then(() => {
    console.log(`wrote   ${path.relative(path.join(__dirname, ".."), out)}`);
    console.log(`target  ${url}`);
    if (url === PLACEHOLDER) {
      console.log("\nThat is the placeholder URL. Re-run with your live address, e.g.\n  QR_URL=https://your-app.onrender.com npm run qr");
    }
  })
  .catch(err => { console.error("Could not write the QR code:", err.message); process.exit(1); });
