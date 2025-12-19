import "motia";
declare module "motia" {
  interface ApiRequest {
    user: {
      id: string;
      clerkUserId: string;
      email: string;
      role: string;
    };
  }
}
