import { ApiRouteConfig } from "motia";
import { requireAuth } from "../src/middleware/require-auth.middleware";
import { requireAdmin } from "../src/middleware/require-admin.middleware";
import { getDB } from "../src/database/sqlite-db-setup";
import { sendEmail } from "../src/utils/email";
import { z } from "zod";

const schema = z.object({
  reason: z.string().min(3),
});

export const config: ApiRouteConfig = {
  name: "AdminDeleteBooking",
  type: "api",
  path: "/admin/bookings/:id",
  method: "DELETE",
  middleware: [requireAuth, requireAdmin],
  emits: [],
};

export const handler = async (ctx: any) => {
  try {
    const bookingId = Number(ctx.pathParams?.id);
    
    if (Number.isNaN(bookingId)) {
      ctx.send({
        status: 400,
        body: { error: "Invalid booking ID" },
      });
      return;
    }

    const { reason } = schema.parse(ctx.event.input);

    if (!ctx.user?.id) {
      ctx.send({
        status: 401,
        body: { error: "Unauthorized" },
      });
      return;
    }

    const db = await getDB();

    const booking = await db.get(
      "SELECT * FROM bookings WHERE id = ? AND admin_id = ?",
      [bookingId, ctx.user.id]
    );

    if (!booking) {
      ctx.send({
        status: 404,
        body: { error: "Booking not found" },
      });
      return;
    }

    await db.run("DELETE FROM bookings WHERE id = ?", bookingId);

    await sendEmail({
      to: booking.booker_email,
      subject: "Session cancelled",
      html: `
        <p>Your session on <strong>${booking.booking_date}</strong></p>
        <p><strong>Time:</strong> ${booking.slot_start} - ${booking.slot_end}</p>
        <p><strong>Reason:</strong> ${reason}</p>
      `,
    });

    ctx.send({
      status: 200,
      body: { message: "Booking cancelled" },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      ctx.send({
        status: 400,
        body: { error: "Invalid input", details: error.issues },
      });
    } else {
      console.error("Failed to delete booking:", error);
      ctx.send({
        status: 500,
        body: { error: "Failed to delete booking" },
      });
    }
  }
};