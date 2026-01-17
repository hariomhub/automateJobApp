import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    // Apply Clerk ONLY to internal app pages, NOT external URLs
    "/((?!_next|static|public|favicon.ico|.*\\..*|api/webhooks|res.cloudinary.com).*)",
    "/api/(.*)",
  ],
};
