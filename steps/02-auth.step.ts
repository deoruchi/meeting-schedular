import { clerkClient } from "@clerk/express";
import { ApiRouteConfig, Handlers } from "motia";

export const config: ApiRouteConfig = {
  name: "Auth",
  type: "api",
  path: "/meeting-scheduler/sign-up",
  method: "POST",
  emits: [],
  flows: ["sign-up"],
};

import { z } from "zod";

const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type SignUpBody = z.infer<typeof signUpSchema>;

export const handler: Handlers["Auth"] = async (req, { logger }) => {
  try {
    const body = signUpSchema.parse(req.body);
    const { email, username, password }: SignUpBody = body;

    if (!email || !username || !password) {
      return { status: 400, body: { error: "All fields required" } };
    }

    // 1. Create the user in Clerk (The Auth Layer)
    const clerkUser = await clerkClient.users.createUser({
      emailAddress: [email],
      username,
      password,
      publicMetadata: { role: "admin" },
    });

    logger.info(clerkUser.id);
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
      status: 400,
      body: { error: "Sign-up failed" },
    };
  }
};
