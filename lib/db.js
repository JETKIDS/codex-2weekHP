import Database from "better-sqlite3";

const dbFilePath = process.env.LEADS_DB_PATH || (process.env.VERCEL ? "/tmp/leads.db" : "leads.db");
let db = null;

try {
  db = new Database(dbFilePath);
} catch {
  db = null;
}

if (db) {
  // Ensure table exists for lead persistence.
  db.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      product TEXT NOT NULL DEFAULT '',
      weekly_bottles INTEGER NOT NULL DEFAULT 1,
      product_selections TEXT NOT NULL DEFAULT '[]',
      total_weekly_bottles INTEGER NOT NULL DEFAULT 0,
      postal_code TEXT NOT NULL,
      address TEXT NOT NULL,
      note TEXT,
      created_at TEXT NOT NULL
    )
  `);
}

function ensureColumn(columnName, ddl) {
  if (!db) {
    return;
  }
  const columns = db.prepare("PRAGMA table_info(leads)").all();
  const exists = columns.some((column) => column.name === columnName);
  if (!exists) {
    db.exec(ddl);
  }
}

ensureColumn("product", "ALTER TABLE leads ADD COLUMN product TEXT NOT NULL DEFAULT ''");
ensureColumn("weekly_bottles", "ALTER TABLE leads ADD COLUMN weekly_bottles INTEGER NOT NULL DEFAULT 1");
ensureColumn("product_selections", "ALTER TABLE leads ADD COLUMN product_selections TEXT NOT NULL DEFAULT '[]'");
ensureColumn("total_weekly_bottles", "ALTER TABLE leads ADD COLUMN total_weekly_bottles INTEGER NOT NULL DEFAULT 0");

export function saveLead(data) {
  if (!db) {
    return;
  }

  const selectedNames = data.productSelections.map((item) => item.name).join(", ");
  const totalWeeklyBottles = data.productSelections.reduce((sum, item) => sum + item.quantity, 0);

  const stmt = db.prepare(`
    INSERT INTO leads (
      name, phone, email, product, weekly_bottles, product_selections, total_weekly_bottles,
      postal_code, address, note, created_at
    )
    VALUES (
      @name, @phone, @email, @product, @weeklyBottles, @productSelections, @totalWeeklyBottles,
      @postalCode, @address, @note, @createdAt
    )
  `);

  stmt.run({
    ...data,
    product: selectedNames,
    weeklyBottles: totalWeeklyBottles,
    productSelections: JSON.stringify(data.productSelections),
    totalWeeklyBottles,
    createdAt: new Date().toISOString(),
  });
}
