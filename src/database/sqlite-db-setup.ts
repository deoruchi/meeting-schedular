import sqlite3 from "sqlite3";
import { Database, open } from "sqlite";

let db: Database | null = null;
export async function initialiseDB() {
  if (db) return;

  db = await open({
    filename: "database.sqlite",
    driver: sqlite3.Database,
  });

  await db.exec(`PRAGMA foreign_keys = ON;`);
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      clerk_user_id TEXT UNIQUE NOT NULL,
      email TEXT,
      username TEXT,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return db;
}

export function getDB() {
  if (!db) {
    throw new Error("DB not initialized. Did init-db.step run?");
  }
  return db;
}
