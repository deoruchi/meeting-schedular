import { ApiRouteConfig, Handlers } from "motia";
import { requireAdmin } from "../src/middleware/require-admin.middleware";
import { requireAuth } from "../src/middleware/require-auth.middleware";

export const config: ApiRouteConfig = {
  name: "AdminDashboard",
  type: "api",
  path: "/admin/dashboard",
  method: "GET",
  middleware: [requireAuth, requireAdmin],
  flows: ["admin-dashboard"],
  emits: [],
};

export const handler: Handlers["AdminDashboard"] = async (req) => {
  if (req.user?.role === "admin") {
    return { status: 200, body: { message: "Welcome Admin" } };
  }
  return { status: 403, body: { error: "Forbidden" } };
};
