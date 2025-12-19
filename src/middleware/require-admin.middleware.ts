import { ApiMiddleware } from "motia";

export const requireAdmin: ApiMiddleware = async (req, ctx, next) => {
  const { logger } = ctx;

  if (!req.user) {
    logger.error("Not a user");
    return {
      status: 500,
      body: { error: "Auth middleware missing" },
    };
  }

  if (req.user.role !== "admin") {
    logger.warn("Forbidden: admin access required", {
      userId: req.user.id,
      role: req.user.role,
    });

    return {
      status: 403,
      body: { error: "Admin access required" },
    };
  }

  return next();
};
