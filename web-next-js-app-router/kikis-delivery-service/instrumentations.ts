
// Its responsibility is to ensure the database table exists 
// when the Next.js server starts.

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { default: db } = await import("./lib/services/db");

    db.exec(`
      CREATE TABLE IF NOT EXISTS deliveries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pickup TEXT NOT NULL,
        destination TEXT NOT NULL,
        status TEXT NOT NULL
      );
    `);
  }
}
