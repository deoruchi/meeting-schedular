import { getDB } from "./sqlite-db-setup";

export async function initDB() {
  const db = await getDB();

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      clerk_user_id TEXT UNIQUE NOT NULL,
      email TEXT NOT NULL,
      username TEXT NOT NULL,
      role TEXT DEFAULT 'admin',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,

      admin_id INTEGER NOT NULL,
      admin_email TEXT NOT NULL,

      booker_name TEXT NOT NULL,
      booker_email TEXT NOT NULL,
      purpose TEXT,

      booking_date TEXT NOT NULL,
      slot_start TEXT NOT NULL,
      slot_end TEXT NOT NULL,

      status TEXT DEFAULT 'confirmed',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

      FOREIGN KEY (admin_id) REFERENCES users(id)
    );
  `);
}
