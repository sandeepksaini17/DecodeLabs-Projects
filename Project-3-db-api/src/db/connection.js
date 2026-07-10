const path = require("node:path");
const fs = require("node:fs");
const { DatabaseSync } = require("node:sqlite");

const DB_PATH = path.join(__dirname, "..", "..", "data", "chapters.db");
const SCHEMA_PATH = path.join(__dirname, "schema.sql");

// Ensure the data directory exists (SQLite won't create it for us).
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new DatabaseSync(DB_PATH);

// Apply the schema on every boot. All statements use IF NOT EXISTS,
// so this is safe to run repeatedly without wiping existing data.
const schema = fs.readFileSync(SCHEMA_PATH, "utf8");
db.exec(schema);

module.exports = db;
