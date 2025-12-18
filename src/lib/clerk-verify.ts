import { verifyToken } from "@clerk/express";

export const verifyClerkToken = (token: string) => {
  return verifyToken(token, {
    secretKey: process.env.CLERK_SECRET_KEY!,
  });
};
