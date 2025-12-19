import sqlite3 from "sqlite3";
import { Database, open } from "sqlite";
import path from "path";

const dbPath = path.join(process.cwd(), "database.sqlite");

export async function getDB(): Promise<Database> {
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });
  return db;
}
