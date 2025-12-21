import { createClerkClient } from "@clerk/backend";

const clerk = createClerkClient({
  secretKey: "sk_test_T85ygMGJ0OksHc9uT2NApaO8nEz7dt9VnQEVQJejmm",
});

async function generateToken() {
  const USER_ID = "user_379pmfR6BAoOtEyM5XblPloqukA";
  const session = await clerk.sessions.createSession({
    userId: USER_ID,
  });
  const token = await clerk.sessions.getToken(session.id);
  console.log("JWT TOKEN:\n", token);
}

generateToken().catch(console.error);
