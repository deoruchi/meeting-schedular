import { ApiRouteConfig } from "motia";
import { z } from "zod";
import { getDB } from "../src/database/sqlite-db-setup";
import { initDB } from "../src/database/init";
import { sendEmail } from "../src/utils/email";

const schema = z.object({
  adminId: z.number(),
  name: z.string().min(1),
  email: z.string().email(),
  purpose: z.string().optional(),
  bookingDate: z.string(),
  slotStart: z.string(),
  slotEnd: z.string(),
});

export const config: ApiRouteConfig = {
  name: "BookSession",
  type: "api",
  path: "/meeting-scheduler/book",
  method: "POST",
  emits: [],
};

export const handler = async (ctx: any) => {
  try {
    const data = schema.parse(ctx.event.input);

    await initDB();
    const db = await getDB();

    const admin = await db.get(
      "SELECT id, email FROM users WHERE id = ?",
      data.adminId
    );

    if (!admin) {
      ctx.send({
        status: 404,
        body: { error: "Admin not found" },
      });
      return;
    }

    await db.run(
      `
      INSERT INTO bookings (
        admin_id,
        admin_email,
        booker_name,
        booker_email,
        purpose,
        booking_date,
        slot_start,
        slot_end
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        admin.id,
        admin.email,
        data.name,
        data.email,
        data.purpose ?? "",
        data.bookingDate,
        data.slotStart,
        data.slotEnd,
      ]
    );

    await sendEmail({
      to: [data.email, admin.email],
      subject: "Session booked successfully",
      html: `
        <p><strong>Date:</strong> ${data.bookingDate}</p>
        <p><strong>Time:</strong> ${data.slotStart} - ${data.slotEnd}</p>
        <p><strong>Purpose:</strong> ${data.purpose ?? "N/A"}</p>
      `,
    });

    ctx.send({
      status: 201,
      body: { message: "Booking confirmed" },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      ctx.send({
        status: 400,
        body: { error: "Invalid input", details: error.issues },
      });
    } else {
      console.error("Booking error:", error);
      ctx.send({
        status: 500,
        body: { error: "Failed to create booking" },
      });
    }
  }
};