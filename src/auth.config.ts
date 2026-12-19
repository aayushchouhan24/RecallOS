import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

export const authConfig = {
  // Shared by the middleware and the server so both read the same session cookie.
  // A fixed secret only in local dev; production must set AUTH_SECRET (sessions would be forgeable otherwise).
  secret: process.env.AUTH_SECRET || (process.env.NODE_ENV === "production" ? undefined : "recallos-local-dev-secret"),
  trustHost: true,
  // Google when configured; without it, auth.ts adds a guest sign-in (it needs the DB, so not here in the edge config).
  providers: process.env.GOOGLE_CLIENT_ID
    ? [Google({ clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET })]
    : [],
  callbacks: {
    // Only Edge-compatible logic here
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isDashboardRoute = nextUrl.pathname === "/" || 
        (nextUrl.pathname.startsWith("/") && 
         !nextUrl.pathname.startsWith("/login") && 
         !nextUrl.pathname.startsWith("/signup") && 
         !nextUrl.pathname.startsWith("/api") &&
         !nextUrl.pathname.startsWith("/onboarding"));

      if (isDashboardRoute && !isLoggedIn) {
        return false; // Will redirect to login
      }
      return true;
    },
  },
  pages: {
    signIn: "/login",
  },
} satisfies NextAuthConfig;
