import { authMiddleware } from "@clerk/nextjs/server";

export default authMiddleware({
  // publicRoutes: pages that can be accessed without authentication
  publicRoutes: [
    "/",
    "/sign-in", 
    "/sign-up", 
    "/sso-callback"],
});

export const config = {
  matcher: ["/((?!.+.[w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};