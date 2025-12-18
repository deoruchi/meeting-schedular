import sqlite3 from "sqlite3";
import { Database, open } from "sqlite";
import path from "path";

let db: Database | null = null;
export async function initialiseDB() {
  if (db) return db;

  const dbPath = path.join(process.cwd(), "database.sqlite");

  db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });

  await db.exec(`PRAGMA foreign_keys = ON;`);
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      clerk_user_id TEXT UNIQUE NOT NULL,
      email TEXT,
      username TEXT,
      role TEXT DEFAULT 'admin',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return db;
}
