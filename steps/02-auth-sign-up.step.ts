import { clerkClient } from "@clerk/express";
import { ApiRouteConfig, Handlers } from "motia";
import { initialiseDB } from "../src/database/sqlite-db-setup";

import { z } from "zod";

const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type SignUpBody = z.infer<typeof signUpSchema>;

export const config: ApiRouteConfig = {
  name: "UserSignUp",
  type: "api",
  path: "/meeting-scheduler/auth/sign-up",
  method: "POST",
  emits: [],
  flows: ["sign-up"],
};

export const handler: Handlers["UserSignUp"] = async (req, { logger }) => {
  const body = signUpSchema.parse(req.body);
  const { email, username, password }: SignUpBody = body;

  if (!email || !username || !password) {
    return { status: 400, body: { error: "All fields required" } };
  }

  // Create the user in Clerk (The Auth Layer)
  let clerkUser;
  try {
    clerkUser = await clerkClient.users.createUser({
      emailAddress: [email],
      username,
      password,
      publicMetadata: { role: "admin" },
    });
  } catch (err: any) {
    logger.error("Clerk Creation Error");
    return { status: 400, body: { error: "Clerk Creations" } };
  }

  try {
    const db = await initialiseDB();

    if (!db) {
      throw new Error("The database don't exists");
    }

    const result = await db.run(
      "INSERT INTO users (clerk_user_id, username, email) VALUES (?, ?, ?)",
      [clerkUser.id, username, email]
    );

    // Verify that the record was actually created
    if (result.changes === 0) {
      throw new Error("Local database insertion failed: No rows affected");
    }

    logger.info(`New User Synchronized: ${username} saved to SQLite`);
    return {
      status: 201,
      body: {
        message: "Registration successful",
        userId: clerkUser.id,
        username: clerkUser.username,
      },
    };
  } catch (error: any) {
    return {
      status: 500,
      body: {
        error:
          "Account created in Auth provider but failed to sync locally. Please contact support.",
        clerkId: clerkUser.id,
      },
    };
  }
};
