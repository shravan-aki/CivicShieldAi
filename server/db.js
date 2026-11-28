"use strict";

/**
 * SQLite persistence for CivicShield AI.
 *
 * One file, data/civicshield.db, opened with better-sqlite3 (synchronous, so the
 * request handlers stay simple). The schema is created on first open; `reset()`
 * empties every table so the seed can be re-run from scratch.
 */

const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");

const ROOT = path.join(__dirname, "..");
// DATA_DIR can point at a mounted persistent disk in production (e.g. /var/data on Render or a Railway
// volume); it falls back to ./data for local runs. DB_PATH, when set, wins over both.
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(ROOT, "data");
fs.mkdirSync(DATA_DIR, { recursive: true });
// DB_PATH lets a test run point at its own file (e.g. data/test.db) without touching the dev database.
const DB_PATH = process.env.DB_PATH
  ? (path.isAbsolute(process.env.DB_PATH) ? process.env.DB_PATH : path.resolve(ROOT, process.env.DB_PATH))
  : path.join(DATA_DIR, "civicshield.db");
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  phone      TEXT,
  name       TEXT,
  ward       INTEGER,
  role       TEXT,
  body       TEXT,
  created_at INTEGER
);

CREATE TABLE IF NOT EXISTS officials (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  login_id      TEXT UNIQUE,
  password_hash TEXT,
  name          TEXT,            -- the officer's own name, shown in the header
  body          TEXT,            -- 'gp' | 'nn'
  ward_or_zone  TEXT,
  designation   TEXT
);

CREATE TABLE IF NOT EXISTS complaints (
  ref         TEXT PRIMARY KEY,
  ward        INTEGER,
  cat         TEXT,
  text        TEXT,
  lang        TEXT,
  lat         REAL,
  lng         REAL,
  landmark    TEXT,
  spot        TEXT,
  source      TEXT,
  status      INTEGER,
  resolved    INTEGER,
  emergency   INTEGER,
  flagged     INTEGER,
  triage_json TEXT,
  photo_path  TEXT,
  metoo       INTEGER,
  escalated   INTEGER,
  rating      INTEGER,
  wo          TEXT,
  created_at  INTEGER,
  user_id     INTEGER,
  sev         INTEGER,
  linked_ref  TEXT
);

CREATE TABLE IF NOT EXISTS complaint_history (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  complaint_ref TEXT,
  status        INTEGER,
  note          TEXT,
  esc           INTEGER,
  created_at    INTEGER
);

CREATE TABLE IF NOT EXISTS work_orders (
  id         TEXT PRIMARY KEY,
  ward       INTEGER,
  cat        TEXT,
  created_at INTEGER,
  closed     INTEGER
);

CREATE TABLE IF NOT EXISTS ai_merge_decisions (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  ref        TEXT,
  split      INTEGER,
  decided_by TEXT,
  reason     TEXT
);

CREATE INDEX IF NOT EXISTS idx_complaints_ward ON complaints(ward);
CREATE INDEX IF NOT EXISTS idx_complaints_user ON complaints(user_id);
CREATE INDEX IF NOT EXISTS idx_history_ref ON complaint_history(complaint_ref);
-- one account per mobile number (NULL rows, if any, stay unconstrained)
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_phone ON users(phone) WHERE phone IS NOT NULL;
`);

const TABLES = ["ai_merge_decisions", "work_orders", "complaint_history", "complaints", "officials", "users"];

/** Add a column to an existing table when it is missing (simple migration). */
function ensureColumn(table, column, decl) {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all();
  if (!cols.some(c => c.name === column)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${decl}`);
}
ensureColumn("complaints", "linked_ref", "TEXT");
ensureColumn("complaints", "photo_check", "TEXT");
ensureColumn("complaints", "summary", "TEXT");
// Proof of fix: the officer's "after" photo, where it was taken, Claude's before/after verdict, and
// when the work was marked resolved (the 72-hour confirmation clock runs from here).
ensureColumn("complaints", "after_photo", "TEXT");
ensureColumn("complaints", "after_lat", "REAL");
ensureColumn("complaints", "after_lng", "REAL");
ensureColumn("complaints", "after_check", "TEXT");
ensureColumn("complaints", "resolved_at", "INTEGER");
ensureColumn("complaints", "anon", "INTEGER");       // citizen asked to hide their number from officials
ensureColumn("complaints", "client_id", "TEXT");     // client-generated idempotency key for offline submissions
db.exec("CREATE UNIQUE INDEX IF NOT EXISTS idx_complaints_client_id ON complaints(client_id) WHERE client_id IS NOT NULL");
ensureColumn("officials", "name", "TEXT");
ensureColumn("users", "consent_at", "INTEGER");      // when the citizen accepted the privacy notice

/** Empty every table (and reset AUTOINCREMENT counters) so a seed starts clean. */
function reset() {
  const tx = db.transaction(() => {
    for (const t of TABLES) db.prepare(`DELETE FROM ${t}`).run();
    db.prepare("DELETE FROM sqlite_sequence").run();
  });
  tx();
}

module.exports = { db, DB_PATH, reset };
