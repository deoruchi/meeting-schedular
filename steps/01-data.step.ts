import { ApiRouteConfig, Handlers } from "motia";
import { getDB } from "../src/database/sqlite-db-setup";

export const config: ApiRouteConfig = {
  name: "user",
  type: "api",
  path: "/meeting-schedular",
  method: "GET",
  emits: [],
  flows: ["GetData"],
};

export const handler: Handlers["user"] = async (input: any, { logger }) => {
  let db = await getDB();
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
  if (db === null) {
    logger.error("DB not initialised");
    throw new Error("DB not initialised");
  }
  logger.info("DB initialised successfully");
  return { status: 200, body: { message: "Hello world!" } };
};
