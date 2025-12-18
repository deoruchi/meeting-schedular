import { ApiRouteConfig, Handlers } from "motia";
import { initialiseDB } from "../src/database/sqlite-db-setup";

export const config: ApiRouteConfig = {
  name: "user",
  type: "api",
  path: "/meeting-schedular",
  method: "GET",
  emits: [],
  flows: ["GetData"],
};

export const handler: Handlers["user"] = async (input: any, { logger }) => {
  let db = await initialiseDB();
  if (db === null) {
    logger.error("DB not initialised");
    throw new Error("DB not initialised");
  }
  logger.info("DB initialised successfully");
  return { status: 200, body: { message: "Hello world!" } };
};
