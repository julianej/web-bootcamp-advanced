
export async function register() {
  console.log("INSTRUMENTATION REGISTER CALLED");
  console.log("NEXT RUNTIME:", process.env.NEXT_RUNTIME);

  if (process.env.NEXT_RUNTIME !== "nodejs") {
    return;
  }

  // Import the shared SQLite connection
  const { default: db } = await import("./lib/services/db");

  // CREATE TABLE
  db.exec(`
    CREATE TABLE IF NOT EXISTS deliveries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pickup TEXT NOT NULL,
      destination TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'active'
    )
  `);

  console.log("DELIVERIES TABLE INITIALIZED");

  // CHECK EXISTING RECORDS
  const count = db
    .prepare("SELECT COUNT(*) AS count FROM deliveries")
    .get() as { count: number };

  // INSERT DEMO DATA ONLY IF TABLE IS EMPTY
  if (count.count === 0) {
    const insert = db.prepare(`
      INSERT INTO deliveries (pickup, destination, status)
      VALUES (?, ?, ?)
    `);

    const insertDemoData = db.transaction(() => {
      insert.run("Bakery", "Clock Tower", "active");
      insert.run("Harbour", "Hillside Cafe", "accepted");
      insert.run("Bookshop", "Lighthouse", "denied");
      insert.run("Market Square", "Train Station", "fulfilled");
    });

    insertDemoData();

    console.log("DEMO DELIVERIES INSERTED");
  }

  // VERIFY
  const tables = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table'")
    .all();

  console.log("DATABASE TABLES:", tables);
  console.log("DATABASE INITIALIZATION COMPLETE");
}
