
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

// Read database path from .env
const databasePath = process.env.DATABASE_PATH ?? "data/kikis.sqlite";

// Resolve absolute database path
const absolutePath = path.resolve(databasePath);
const directory = path.dirname(absolutePath);

// Create directory if it doesn't exist
fs.mkdirSync(directory, { recursive: true });

// Open SQLite database
const db = new Database(absolutePath);

console.log("DATABASE PATH:", absolutePath);

// Enable Write-Ahead Logging
db.pragma("journal_mode = WAL");

export default db;
