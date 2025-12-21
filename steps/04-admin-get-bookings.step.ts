import { ApiRouteConfig } from "motia";
import { requireAuth } from "../src/middleware/require-auth.middleware";
import { requireAdmin } from "../src/middleware/require-admin.middleware";
import { getDB } from "../src/database/sqlite-db-setup";

export const config: ApiRouteConfig = {
  name: "AdminGetBookings",
  type: "api",
  path: "/admin/bookings",
  method: "GET",
  middleware: [requireAuth, requireAdmin],
  emits: [],
};

export const handler = async (ctx: any) => {
  try {
    const db = await getDB();

    const bookings = await db.all(
      "SELECT * FROM bookings WHERE admin_id = ? ORDER BY created_at DESC",
      ctx.user?.id
    );

    ctx.send({
      status: 200,
      body: bookings,
    });
  } catch (error) {
    console.error("Failed to fetch bookings:", error);
    ctx.send({
      status: 500,
      body: { error: "Failed to fetch bookings" },
    });
  }
};