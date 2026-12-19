import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

export const authConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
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
