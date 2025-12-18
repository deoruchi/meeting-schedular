import { clerkClient } from "@clerk/express";
import { ApiRouteConfig, Handlers } from "motia";
import { initialiseDB } from "../src/database/sqlite-db-setup";
import z from "zod";

export const config: ApiRouteConfig = {
  name: "UserSignIn",
  type: "api",
  path: "/meeting-scheduler/auth/sign-in",
  method: "POST",
  emits: [],
  flows: ["sign-in"],
};

const signInSchema = z.object({
  email: z.email("Invalid email address"),
});

type SignInBody = z.infer<typeof signInSchema>;

export const handler: Handlers["UserSignIn"] = async (req, { logger }) => {
  try {
    const { email } = signInSchema.parse(req.body);

    const db = await initialiseDB();

    // Step A: Verify existence in Clerk
    const clerkUsers = await clerkClient.users.getUserList({
      emailAddress: [email],
    });

    const clerkUser = clerkUsers.data[0];

    if (!clerkUser) {
      return { status: 401, body: { error: "Authentication failed" } };
    }

    // Step B: Ensure SQLite record is in sync
    const localUser = await db.get(
      "SELECT * FROM users WHERE clerk_user_id = ?",
      [clerkUser.id]
    );

    if (!localUser) {
      await db.run("INSERT INTO users (id, username, email) VALUES (?, ?, ?)", [
        clerkUser.id,
        clerkUser.username,
        email,
      ]);
      logger.info(`Synced missing SQLite record for ${email}`);
    }

    return {
      status: 200,
      body: {
        message: "Login verified",
        userId: clerkUser.id,
        role: clerkUser.publicMetadata.role || "user",
      },
    };
  } catch (error: any) {
    return { status: 500, body: { error: "Server error during login" } };
  }
};
