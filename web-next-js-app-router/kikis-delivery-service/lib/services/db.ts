
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const databasePath = process.env.DATABASE_PATH;

if (!databasePath) {
  throw new Error("DATABASE_PATH is not defined");
}

const absolutePath = path.resolve(databasePath);
const directory = path.dirname(absolutePath);

// Create the parent directory if it doesn't exist
fs.mkdirSync(directory, { recursive: true });

// Open SQLite database
const db = new Database(absolutePath);

// Enable Write-Ahead Logging
db.pragma("journal_mode = WAL");

export default db;
