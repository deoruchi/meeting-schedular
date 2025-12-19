import { verifyToken } from "@clerk/backend";
import { getDB } from "../../src/database/sqlite-db-setup";
import { ApiMiddleware } from "motia";

export const requireAuth: ApiMiddleware = async (req, ctx, next) => {
  const { logger } = ctx;

  if (!req.headers.authorization) {
    return { status: 401, body: { error: "Unauthorized" } };
  }

  const authHeader = req.headers.authorization as string;

  if (!authHeader) {
    return {
      status: 401,
      body: { error: "Not authenticated" },
    };
  }

  const token = authHeader.slice(7);
  let payload;

  try {
    payload = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY!,
    });
  } catch (err) {
    logger.error("Token verification failed:", err);
    return {
      status: 401,
      body: { error: "Invalid or expired session" },
    };
  }

  const clerkUserId = payload.sub;

  if (!clerkUserId) {
    return {
      status: 401,
      body: { error: "Invalid authentication token" },
    };
  }

  const db = await getDB();

  let user = await db?.get("SELECT * FROM users WHERE clerk_user_id = ?", [
    clerkUserId,
  ]);

  req.user = {
    id: user.id,
    clerkUserId,
    email: user.email,
    role: user["role"],
  };

  return next();
};
