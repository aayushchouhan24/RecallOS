import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { randomUUID } from "crypto";
import { authConfig } from "./auth.config";
import dbConnect from "@/lib/dbConnect";
import User from "@/lib/models/User";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  // Google when configured, and always a guest sign-in.
  providers: [
        ...authConfig.providers,
        Credentials({
          id: "guest",
          name: "Guest",
          credentials: {},
          // Every guest gets a fresh account to try the app with.
          async authorize() {
            await dbConnect();
            const user = await User.create({ email: `guest-${randomUUID()}@recallos.local`, name: "Guest" });
            return { id: user._id.toString(), email: user.email, name: user.name };
          },
        }),
  ],
  trustHost: true,
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          await dbConnect();
          const existingUser = await User.findOne({ email: user.email });
          if (!existingUser) {
            await User.create({
              email: user.email,
              name: user.name,
              role: "Operator"
            });
          }
        } catch (error) {
          console.error("Error in signIn callback:", error);
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        // First time login, fetch user from DB to get the ObjectId
        await dbConnect();
        const dbUser = await User.findOne({ email: user.email });
        if (dbUser) {
          token.id = dbUser._id.toString();
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (token.id && session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
});
